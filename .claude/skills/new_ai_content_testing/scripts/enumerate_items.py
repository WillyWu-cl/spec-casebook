#!/usr/bin/env python3
"""Scroll a template / style grid and collect every item name, in screen order.

Run this once per group (tab) BEFORE generating anything, so the batch has a
complete, ordered work list and the final report can state coverage honestly.

Usage:
    python enumerate_items.py CONFIG.json --serial SERIAL --group Female
    python enumerate_items.py CONFIG.json --serial SERIAL --all --out styles.json
"""
import argparse
import json
import sys
import time
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from uiauto import Device, find, find_all, tap_sel  # noqa: E402


def scroll_top(dev, g):
    for _ in range(g.get("reset_swipes", 14)):
        dev.swipe(540, g["up_from"], 540, g["up_to"], 260)
        time.sleep(0.4)
    time.sleep(1)


def collect(dev, cfg):
    g = cfg["grid"]
    name_sel = {"id": cfg["item_name_id"]}
    scroll_top(dev, g)
    seen = []
    stale = 0
    for _ in range(cfg.get("max_scrolls", 30)):
        new = False
        for n in find_all(dev.dump(), name_sel):
            if n["text"] and n["text"] not in seen:
                seen.append(n["text"])
                new = True
        if not new:
            stale += 1
            if stale >= 2:
                break
        else:
            stale = 0
        dev.swipe(540, g["down_from"], 540, g["down_to"], 380)
        time.sleep(1.1)
    return seen


def select_group(dev, cfg, group):
    gr = next(x for x in cfg["groups"] if x["name"] == group)
    tap_sel(dev, gr["tab"], gr.get("tab_xy"), settle=2)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("config")
    ap.add_argument("--serial", required=True)
    ap.add_argument("--adb", default="adb")
    ap.add_argument("--group")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--out")
    a = ap.parse_args()

    cfg = json.load(open(a.config, encoding="utf-8"))
    dev = Device(a.serial, a.adb)

    groups = [g["name"] for g in cfg["groups"]] if a.all else [a.group]
    result = {}
    for g in groups:
        if len(cfg["groups"]) > 1:
            select_group(dev, cfg, g)
        items = collect(dev, cfg)
        result[g] = items
        print("%s: %d items" % (g, len(items)))
        for i, t in enumerate(items, 1):
            print("  %2d %s" % (i, t))

    if a.out:
        json.dump(result, open(a.out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        print("wrote", a.out)


main()
