#!/usr/bin/env python3
"""Generate one output per template, in order, with bounded retries.

Per item the loop is always the same closed loop:

    ensure feature page -> ensure group tab -> read ledger (before)
    -> scroll to item, nudge it into a safe band, tap, VERIFY it reports
       selected  -> tap Generate -> poll until the result page appears
    -> poll until the busy/Processing marker clears -> screenshot
    -> return via the result page's back control -> read ledger (after)

The verification before submitting matters: without it a missed tap silently
generates the PREVIOUS item again and the run reports success for a template
that was never exercised.

Usage:
    python batch_generate.py CONFIG.json OUTDIR GROUP ITEMS.json --serial SERIAL
    START_IDX=19 python batch_generate.py ...      # resume part-way

Progress is appended to OUTDIR/batch_<group>.json after every item, so the run
is resumable and a crash never loses completed work.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import time

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from uiauto import (Device, find, find_all, tap_sel, texts,  # noqa: E402
                    has_any, wait_for)

HERE = os.path.dirname(os.path.abspath(__file__))


def slug(s):
    return re.sub(r"[^A-Za-z0-9]+", "_", s).strip("_")


class Runner:
    def __init__(self, cfg, dev, outdir, group, max_try):
        self.c = cfg
        self.d = dev
        self.out = outdir
        self.group = group
        self.max_try = max_try
        self.gr = next(x for x in cfg["groups"] if x["name"] == group)

    # ---------- page predicates ----------
    def on_feature(self, nodes):
        return find(nodes, {"id": self.c["feature_marker"]}) is not None

    def on_result(self, nodes):
        return any(find(nodes, {"id": m}) for m in self.c["result_markers"])

    def is_busy(self, nodes):
        return has_any(nodes, self.c.get("busy_texts", ["processing"])) is not None

    def failed(self, nodes):
        return has_any(nodes, self.c.get("fail_texts", []))

    def ledger(self, nodes):
        lid = self.c.get("ledger_id")
        if not lid:
            return None
        n = find(nodes, {"id": lid})
        if not n:
            return None
        try:
            return int(re.sub(r"\D", "", n["text"]))
        except ValueError:
            return None

    # ---------- navigation ----------
    def goto_feature(self):
        for _ in range(6):
            nodes = self.d.dump()
            if self.on_feature(nodes):
                return nodes
            if self.on_result(nodes):
                tap_sel(self.d, self.c["back_from_result"],
                        self.c.get("back_from_result_xy"), settle=0)
            else:
                self.d.back()
            time.sleep(2.5)
        return self.d.dump()

    def ensure_group(self, nodes):
        if len(self.c["groups"]) < 2:
            return nodes
        for n in nodes:
            if n["sel"] and (n["desc"] == self.group or n["text"] == self.group):
                return nodes
        tap_sel(self.d, self.gr["tab"], self.gr.get("tab_xy"), settle=2)
        return self.d.dump()

    def scroll_top(self):
        g = self.c["grid"]
        for _ in range(g.get("reset_swipes", 14)):
            self.d.swipe(540, g["up_from"], 540, g["up_to"], 260)
            time.sleep(0.4)
        time.sleep(1)

    # ---------- selection ----------
    def _label(self, name, nodes=None):
        nodes = nodes if nodes is not None else self.d.dump()
        for n in find_all(nodes, {"id": self.c["item_name_id"]}):
            if n["text"] == name:
                return n
        return None

    def _is_selected(self, name):
        """Selection can land on the label or its tile, and the grid animates
        the chosen tile towards the centre, so re-check for a moment."""
        for _ in range(4):
            nodes = self.d.dump()
            lab = self._label(name, nodes)
            if lab and lab["sel"]:
                return True
            if lab and self.c.get("item_tile_id"):
                for t in find_all(nodes, {"id": self.c["item_tile_id"]}):
                    if t["sel"] and t["y1"] <= lab["cy"] <= t["y2"] \
                            and t["x1"] <= lab["cx"] <= t["x2"]:
                        return True
            time.sleep(1.0)
        return False

    def select(self, name):
        """Find the item anywhere, nudge it into the safe band, tap, verify.

        A fixed-size swipe can step a whole row and jump the target straight
        over the tap window, which is why the nudge is proportional to the
        measured offset rather than a constant.
        """
        g = self.c["grid"]
        self.scroll_top()
        for _ in range(self.c.get("max_scrolls", 24)):
            n = self._label(name)
            if n is None:
                self.d.swipe(540, g["down_from"], 540, g["down_to"], 380)
                time.sleep(1.0)
                continue
            for _ in range(4):
                if abs(n["cy"] - g["sweet_y"]) <= g.get("tolerance", 220):
                    break
                start = min(max(n["cy"], g["min_y"] + 100), g["max_y"] - 100)
                end = min(max(start - (n["cy"] - g["sweet_y"]),
                              g["min_y"] + 50), g["max_y"] - 50)
                if abs(start - end) < 25:
                    break
                self.d.swipe(540, start, 540, end, 420)
                time.sleep(1.2)
                n2 = self._label(name)
                if n2 is None:
                    break
                n = n2
            if n is None or not (g["min_y"] < n["cy"] < g["max_y"]):
                continue
            self.d.tap(n["cx"], n["cy"] - g.get("label_to_tile", 400) // 2)
            if self._is_selected(name):
                return True
            self.d.tap(n["cx"], max(n["cy"] - 60, g["min_y"] + 50))
            return self._is_selected(name)
        return False

    # ---------- one item ----------
    def shot(self, fname):
        subprocess_out = os.path.join(self.out, fname)
        subprocess.run([sys.executable, os.path.join(HERE, "capture.py"),
                        subprocess_out, "--serial", self.d.serial],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return fname

    def run_item(self, idx, name):
        rec = {"index": idx, "group": self.group, "item": name,
               "attempts": [], "status": "", "screenshots": []}
        tag = "%s%02d_%s" % (self.group[0], idx, slug(name))

        for attempt in range(1, self.max_try + 1):
            a = {"attempt": attempt, "t_start": time.strftime("%H:%M:%S")}
            nodes = self.ensure_group(self.goto_feature())
            a["ledger_before"] = self.ledger(nodes)

            if not self.select(name):
                a["result"] = "item_not_selectable"
                a["note"] = ("Driver could not confirm selection. Treat as a "
                             "TOOLING failure until re-tried with a fixed "
                             "selector - do NOT report as a product defect.")
                rec["attempts"].append(a)
                continue

            tap_sel(self.d, self.c["generate"], self.c.get("generate_xy"), settle=0)

            ok, nodes = wait_for(
                self.d,
                lambda ns: self.on_result(ns) or self.failed(ns),
                limit=self.c.get("nav_timeout", 35), interval=3)

            if not self.on_result(nodes):
                f = self.shot(tag + "_a%d_nonav.png" % attempt)
                rec["screenshots"].append(f)
                kw = self.failed(nodes)
                a["result"] = "no_navigation" + ((" (%s)" % kw) if kw else "")
                a["screen_text"] = texts(nodes)
                rec["attempts"].append(a)
                self.goto_feature()
                continue

            ok, nodes = wait_for(
                self.d, lambda ns: not self.is_busy(ns),
                limit=self.c.get("generate_timeout", 180), interval=5)
            kw = self.failed(nodes)
            state = ("timeout" if not ok else
                     ("fail:" + kw) if kw else
                     "done" if self.on_result(nodes) else "unknown")

            f = self.shot(tag + "_a%d.png" % attempt)
            rec["screenshots"].append(f)
            a["state"] = state
            a["screen_text"] = texts(nodes)
            a["t_end"] = time.strftime("%H:%M:%S")

            after = self.ensure_group(self.goto_feature())
            a["ledger_after"] = self.ledger(after)
            if a["ledger_before"] is not None and a["ledger_after"] is not None:
                a["ledger_delta"] = a["ledger_after"] - a["ledger_before"]

            if state == "done":
                a["result"] = "success"
                rec["attempts"].append(a)
                rec["status"] = "success"
                rec["success_attempt"] = attempt
                return rec

            a["result"] = state
            rec["attempts"].append(a)

        rec["status"] = "failed_after_%d" % self.max_try
        return rec


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("config")
    ap.add_argument("outdir")
    ap.add_argument("group")
    ap.add_argument("items")
    ap.add_argument("--serial", required=True)
    ap.add_argument("--adb", default="adb")
    ap.add_argument("--max-try", type=int, default=3)
    a = ap.parse_args()

    cfg = json.load(open(a.config, encoding="utf-8"))
    items = json.load(open(a.items, encoding="utf-8"))[a.group]
    dev = Device(a.serial, a.adb)
    log = os.path.join(a.outdir, "batch_%s.json" % slug(a.group).lower())

    results = json.load(open(log, encoding="utf-8")) if os.path.exists(log) else []
    done = {r["item"] for r in results if r.get("status") == "success"}
    start = int(os.environ.get("START_IDX", "1"))

    r = Runner(cfg, dev, a.outdir, a.group, a.max_try)
    for i, name in enumerate(items, 1):
        if i < start or name in done:
            continue
        rec = r.run_item(i, name)
        results.append(rec)
        json.dump(results, open(log, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print("[%d/%d] %s -> %s" % (i, len(items), name, rec["status"]), flush=True)


main()
