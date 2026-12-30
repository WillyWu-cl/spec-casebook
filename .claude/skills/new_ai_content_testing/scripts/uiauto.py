#!/usr/bin/env python3
"""Shared ADB + uiautomator helpers for new_ai_content_testing.

Everything here exists because of a failure seen in a real run:

* `dump()` retries. A single uiautomator dump taken while a screen is
  animating returns malformed XML. Treating that empty result as "we are not
  on the result page" produced false failure reports in the first run.
* `find()` / `tap_sel()` resolve targets from the CURRENT dump every time.
  Never reuse a coordinate captured earlier in the session.
* `wait_for()` polls instead of sleeping a fixed amount, because the jump to
  a result screen is not instant and varies with load.
"""
import re
import subprocess
import sys
import time
import xml.etree.ElementTree as ET


class Device:
    def __init__(self, serial, adb="adb"):
        self.serial = serial
        self.adb = adb

    # ---------- raw ----------
    def sh(self, *args, timeout=90):
        return subprocess.run([self.adb, "-s", self.serial, *args],
                              capture_output=True, timeout=timeout)

    def tap(self, x, y):
        self.sh("shell", "input", "tap", str(int(x)), str(int(y)))

    def swipe(self, x1, y1, x2, y2, ms=350):
        self.sh("shell", "input", "swipe",
                str(int(x1)), str(int(y1)), str(int(x2)), str(int(y2)), str(int(ms)))

    def back(self):
        self.sh("shell", "input", "keyevent", "4")

    def focus(self):
        out = self.sh("shell", "dumpsys window").stdout.decode("utf-8", "replace")
        m = re.search(r"mCurrentFocus=Window\{[^}]*\s(\S+)\}", out)
        return m.group(1) if m else ""

    # ---------- hierarchy ----------
    def dump(self, retries=4):
        """Return a flat node list. Retries, because a dump taken during a
        transition animation comes back unparseable and an empty list would be
        misread as 'the screen is not what I expected'."""
        root = None
        for _ in range(retries):
            # Delete first: if `uiautomator dump` is killed (another UiAutomation
            # client such as an appium server holds the connection) the old file
            # stays behind and would be parsed as if it were the current screen.
            self.sh("shell", "rm", "-f", "/sdcard/ui.xml")
            self.sh("shell", "uiautomator", "dump", "/sdcard/ui.xml")
            raw = self.sh("exec-out", "cat", "/sdcard/ui.xml").stdout.decode("utf-8", "replace")
            i = raw.find("<?xml")
            if i >= 0:
                try:
                    root = ET.fromstring(raw[i:])
                    break
                except ET.ParseError:
                    pass
            time.sleep(1.5)
        if root is None:
            return []
        nodes = []
        for n in root.iter("node"):
            a = n.attrib
            m = re.findall(r"\[(\d+),(\d+)\]", a.get("bounds", ""))
            if len(m) != 2:
                continue
            (x1, y1), (x2, y2) = [(int(p[0]), int(p[1])) for p in m]
            nodes.append({
                "id": a.get("resource-id", "").split("/")[-1],
                "text": a.get("text", ""),
                "desc": a.get("content-desc", ""),
                "cls": a.get("class", ""),
                "clickable": a.get("clickable") == "true",
                "sel": a.get("selected") == "true",
                "checked": a.get("checked") == "true",
                "enabled": a.get("enabled") != "false",
                "x1": x1, "y1": y1, "x2": x2, "y2": y2,
                "cx": (x1 + x2) // 2, "cy": (y1 + y2) // 2,
            })
        return nodes


# ---------- selectors ----------
def match(node, sel):
    """sel is a dict: any of id / text / desc / cls (substring for cls)."""
    if "id" in sel and node["id"] != sel["id"]:
        return False
    if "text" in sel and node["text"] != sel["text"]:
        return False
    if "desc" in sel and node["desc"] != sel["desc"]:
        return False
    if "cls" in sel and sel["cls"] not in node["cls"]:
        return False
    return True


def find(nodes, sel):
    for n in nodes:
        if match(n, sel):
            return n
    return None


def find_all(nodes, sel):
    return [n for n in nodes if match(n, sel)]


def texts(nodes, limit=400):
    return " | ".join(n["text"] for n in nodes if n["text"])[:limit]


def blob(nodes):
    return " ".join((n["text"] + " " + n["desc"]).lower() for n in nodes)


def has_any(nodes, words):
    b = blob(nodes)
    for w in words:
        if w.lower() in b:
            return w
    return None


def wait_for(dev, pred, limit=40, interval=3):
    """Poll until pred(nodes) is truthy. Returns (ok, nodes)."""
    t0 = time.time()
    nodes = []
    while time.time() - t0 < limit:
        nodes = dev.dump()
        if nodes and pred(nodes):
            return True, nodes
        time.sleep(interval)
    return False, nodes


def tap_sel(dev, sel, fallback_xy=None, settle=1.5):
    """Resolve `sel` against a fresh dump and tap its centre. Falls back to a
    fixed coordinate only when the selector cannot be resolved."""
    n = find(dev.dump(), sel)
    if n is not None:
        dev.tap(n["cx"], n["cy"])
    elif fallback_xy:
        dev.tap(*fallback_xy)
    else:
        return False
    time.sleep(settle)
    return True
