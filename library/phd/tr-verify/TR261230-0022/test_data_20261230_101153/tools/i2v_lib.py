"""Helpers for PhotoDirector Image to Video (Templates tab) on S23 1080x2340."""
import sys, time, subprocess
sys.path.insert(0, r"C:/Users/willy_wu/.claude/skills/new_ai_content_testing/scripts")
from uiauto import Device as _BaseDevice
import json, re, urllib.request
import xml.etree.ElementTree as ET
U2 = "http://127.0.0.1:8200"


class Device(_BaseDevice):
    """uiautomator dump is killed while the appium U2 server runs; read /source from it instead."""
    _sid = None

    def _u2(self, path, data=None):
        req = urllib.request.Request(U2 + path, data=json.dumps(data).encode() if data is not None else None,
                                     headers={"Content-Type": "application/json"}, method="POST" if data is not None else "GET")
        return json.loads(urllib.request.urlopen(req, timeout=40).read())

    def dump(self, retries=4):
        for _ in range(retries):
            try:
                if not Device._sid:
                    Device._sid = self._u2("/session", {"capabilities": {}})["sessionId"]
                    # animated tiles never go idle: without this every read waits for the idle timeout
                    self._u2(f"/session/{Device._sid}/appium/settings", {"settings": {"waitForIdleTimeout": 0}})
                raw = self._u2(f"/session/{Device._sid}/source")["value"]
                root = ET.fromstring(raw)
                break
            except Exception:
                Device._sid = None; time.sleep(1.5)
        else:
            return []
        out = []
        for n in root.iter():
            a = n.attrib
            m = re.findall(r"\[(\d+),(\d+)\]", a.get("bounds", ""))
            if len(m) != 2: continue
            (x1, y1), (x2, y2) = [(int(p[0]), int(p[1])) for p in m]
            out.append({"id": a.get("resource-id", "").split("/")[-1], "text": a.get("text", ""),
                        "desc": a.get("content-desc", ""), "cls": a.get("class", n.tag),
                        "clickable": a.get("clickable") == "true", "sel": a.get("selected") == "true",
                        "checked": a.get("checked") == "true", "enabled": a.get("enabled") != "false",
                        "x1": x1, "y1": y1, "x2": x2, "y2": y2, "cx": (x1 + x2) // 2, "cy": (y1 + y2) // 2})
        return out
SER = "RFCW2198L7B"
STRIP_Y = 1810


def node(ns, id_):
    return next((n for n in ns if n["id"] == id_), None)


def shot(path):
    subprocess.run(["adb", "-s", SER, "exec-out", "screencap", "-p"], stdout=open(path, "wb"))
    return path


def strip_names(ns):
    return [n for n in ns if n["id"] == "template_name_text_view" and n["y1"] > 1880]


def strip_select(d, name, order, log=print):
    """Find `name` in the horizontal template strip and tap it; verify selected."""
    tgt = order.index(name) if name in order else 0
    for step in range(80):
        ns = d.dump()
        if not ns:
            time.sleep(1); continue
        vis = strip_names(ns)
        hit = next((n for n in vis if n["text"] == name), None)
        if hit and 150 < hit["cx"] < 930:
            if hit["sel"]:
                return True
            d.tap(hit["cx"], STRIP_Y); time.sleep(2)
            h = next((n for n in strip_names(d.dump()) if n["text"] == name), None)
            if h and h["sel"]:
                return True
            continue
        if hit:   # visible but at an edge: centre it
            dx = hit["cx"] - 540
            d.swipe(540, STRIP_Y, 540 - dx, STRIP_Y, 700); time.sleep(1.2); continue
        idx = [order.index(n["text"]) for n in vis if n["text"] in order]
        if idx and tgt < min(idx):
            d.swipe(200, STRIP_Y, 900, STRIP_Y, 500)
        else:
            d.swipe(900, STRIP_Y, 200, STRIP_Y, 500)
        time.sleep(1.0)
    return False


GROUPS = [("duration", "image_to_video_duration_title"),
          ("quality", "image_to_video_quality_title"),
          ("sound", "image_to_video_bgm_title")]


def read_panel(ns):
    """Return {group: [{"label","sel","enabled","cx","cy"}]} from an open settings panel."""
    titles = [(g, node(ns, i)) for g, i in GROUPS]
    titles = [(g, t) for g, t in titles if t]
    out = {}
    for k, (g, t) in enumerate(titles):
        y0 = t["y2"]
        y1 = titles[k + 1][1]["y1"] if k + 1 < len(titles) else y0 + 200
        opts, seen = [], set()
        for n in sorted(ns, key=lambda n: n["x1"]):
            if n["desc"] and not n["id"] and y0 < n["cy"] < y1 and n["desc"] not in seen:
                seen.add(n["desc"]); opts.append(n)
        out[g] = [{"label": n["desc"], "sel": n["sel"], "enabled": n["enabled"], "clickable": n["clickable"],
                   "cx": n["cx"], "cy": n["cy"]} for n in opts]
    return out


def open_panel(d):
    for _ in range(3):
        ns = d.dump()
        if node(ns, "image_to_video_duration_title"):
            return ns
        sel = next((n for n in strip_names(ns) if n["sel"]), None)
        if sel:
            d.tap(sel["cx"], STRIP_Y)
        time.sleep(2.5)
    return d.dump()


def cost(ns):
    c = node(ns, "credit_cost")
    try:
        return int(c["text"])
    except Exception:
        return None


def ledger(d):
    for _ in range(4):
        n = node(d.dump(), "remain_point_textview")
        if n and n["text"].isdigit():
            return int(n["text"])
        time.sleep(1)


def pexels_search(d, query):
    """Open the picker from the I2V page and run a Pexels search; robust to a stale query."""
    ns = d.dump()
    b = node(ns, "single_photo_change_btn") or node(ns, "single_import_hint_text_view")
    d.tap(b["cx"], b["cy"])
    for _ in range(10):
        time.sleep(1.5)
        if "LibraryPicker" in d.focus(): break
    for _ in range(3):
        c = node(d.dump(), "top_button")
        if c and c["text"] == "Continue":
            d.tap(c["cx"], c["cy"]); time.sleep(2)
        else:
            break
    st = next((n for n in d.dump() if n["text"] == "Stock"), None)
    if st: d.tap(st["cx"], st["cy"]); time.sleep(2)
    d.tap(755, 462); time.sleep(2)
    e = node(d.dump(), "pexels_picker_edit_text")
    if e and e["text"] not in ("", "Search"):
        clr = next((n for n in d.dump() if n["cy"] == e["cy"] and n["x1"] > 900 and n["clickable"]), None)
        if clr: d.tap(clr["cx"], clr["cy"]); time.sleep(1)
        else: d.tap(990, 617); time.sleep(1)
    d.tap(540, 617); time.sleep(1)
    subprocess.run(["adb", "-s", SER, "shell", "input", "text", query.replace(" ", "%s")])
    subprocess.run(["adb", "-s", SER, "shell", "input", "keyevent", "66"]); time.sleep(6)
    e = node(d.dump(), "pexels_picker_edit_text")
    return "LibraryPicker" in d.focus() and e is not None and e["text"] == query


def pick_and_submit(d, tile_xy, tag, expect_name):
    """Pick a search result, verify the template, Generate, wait for My AI Artwork, come back."""
    d.tap(*tile_xy); time.sleep(8)
    ns = d.dump()
    rec = {"tag": tag, "template": expect_name}
    sel = next((n["text"] for n in strip_names(ns) if n["sel"]), None)
    rec["selected_template"] = sel
    rec["photo_loaded"] = node(ns, "single_photo_change_btn") is not None
    rec["cost"] = cost(ns); rec["ledger_before"] = ledger(d)
    shot(tag + "_ready.png")
    if sel != expect_name or not rec["photo_loaded"]:
        rec["result"] = "tooling:not_ready"; return rec
    g = node(d.dump(), "generate_btn"); d.tap(g["cx"], g["cy"]); t0 = time.time()
    for _ in range(30):
        time.sleep(2)
        if "ArtWork" in d.focus(): break
    rec["nav_s"] = round(time.time() - t0, 1)
    ns = d.dump(); shot(tag + "_submitted.png")
    rec["artwork_text"] = [n["text"] for n in ns if n["text"]][:20]
    b = node(ns, "back_btn"); d.tap(b["cx"], b["cy"]) if b else d.back(); time.sleep(3)
    rec["ledger_after"] = ledger(d)
    rec["submitted_at"] = time.strftime("%H:%M:%S")
    rec["result"] = "submitted" if "ArtWork" not in d.focus() else "?"
    return rec


def submit_current(d, tag, expect_name):
    ns = d.dump(); rec = {"tag": tag, "template": expect_name}
    rec["selected_template"] = next((n["text"] for n in strip_names(ns) if n["sel"]), None)
    rec["cost"] = cost(ns); rec["ledger_before"] = ledger(d)
    if rec["selected_template"] != expect_name:
        rec["result"] = "tooling:not_ready"; return rec
    g = node(d.dump(), "generate_btn"); d.tap(g["cx"], g["cy"]); t0 = time.time()
    for _ in range(30):
        time.sleep(2)
        if "ArtWork" in d.focus(): break
    rec["nav_s"] = round(time.time() - t0, 1); shot(tag + "_submitted.png")
    rec["artwork_text"] = [n["text"] for n in d.dump() if n["text"]][:12]
    for _ in range(3):
        if "ImageToVideo" in d.focus(): break
        ns = d.dump(); b = node(ns, "back_btn"); d.tap(b["cx"], b["cy"]) if b else d.back(); time.sleep(3)
    rec["ledger_after"] = ledger(d); rec["submitted_at"] = time.strftime("%H:%M:%S")
    rec["result"] = "submitted" if rec["ledger_after"] == (rec["ledger_before"] or 0) - (rec["cost"] or 0) else "check"
    return rec
