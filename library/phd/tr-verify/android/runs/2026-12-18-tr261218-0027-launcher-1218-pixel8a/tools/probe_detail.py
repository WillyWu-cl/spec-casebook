#!/usr/bin/env python3
"""probe_detail.py - open each item of a seasonal-banner detail tab, record where it lands.
Usage: python probe_detail.py <serial> <outdir> <tab label prefix> <count>
Starts from the detail page (LauncherSeasonalBannerDetailActivity) with the tab visible.
For item k: re-dump, scroll so item k is fully visible, tap, wait, record focus + selected/visible
template names, screenshot, back. Writes <outdir>/probe_<tab>.jsonl."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts"))
from uiauto import Device

serial, outdir, tab, count = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
start = int(os.environ.get("START", "1"))
d = Device(serial)
CAP = [sys.executable, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts/capture.py")]
slug = "".join(c for c in tab.lower() if c.isalnum())[:12]
log = open(os.path.join(outdir, f"probe_{slug}.jsonl"), "a", encoding="utf-8")
DETAIL = "LauncherSeasonalBannerDetailActivity"


def images(nodes):
    ims = [n for n in nodes if n["id"].endswith("image") and n["id"].split("/")[-1] == "image"]
    return sorted(ims, key=lambda n: (n["y1"], n["x1"]))


def select_tab():
    for _ in range(3):
        ns = d.dump()
        for n in ns:
            if n["id"].endswith("category_name") and n["text"].startswith(tab):
                if not n["sel"]:
                    d.tap((n["x1"] + n["x2"]) // 2, (n["y1"] + n["y2"]) // 2); time.sleep(2)
                return True
        d.swipe(900, 335, 200, 335); time.sleep(1)
    return False


def to_top():
    for _ in range(6):
        d.swipe(540, 700, 540, 2100, 250)
    time.sleep(1)


def open_item(k):
    """k is 1-based in reading order. Scroll by whole rows from top, then tap."""
    to_top()
    row = (k - 1) // 2
    col = (k - 1) % 2
    # each row ~537 px; scroll so target row is at y~460..976
    seen_rows = 0
    while seen_rows < row:
        step = min(2, row - seen_rows)
        d.swipe(540, 1500, 540, 1500 - 537 * step, 900); time.sleep(1.2)
        seen_rows += step
    ns = d.dump()
    ims = [n for n in images(ns) if n["y2"] - n["y1"] > 400]
    # choose the row whose top is closest to the expected row start after scroll
    rows = sorted({n["y1"] for n in ims})
    if not rows:
        return None
    # target: the first fully visible row (top-most) is our row
    y = rows[0]
    cand = [n for n in ims if n["y1"] == y]
    cand.sort(key=lambda n: n["x1"])
    if col >= len(cand):
        return None
    n = cand[col]
    d.tap((n["x1"] + n["x2"]) // 2, (n["y1"] + n["y2"]) // 2)
    return n


for k in range(start, count + 1):
    if DETAIL not in d.focus():
        print("not on detail page:", d.focus()); break
    select_tab()
    n = open_item(k)
    time.sleep(5)
    f = d.focus()
    ns = d.dump()
    sel = [x["text"] for x in ns if x["sel"] and x["text"]]
    names = [x["text"] for x in ns if x["text"] and any(s in x["id"] for s in ("name", "title"))][:30]
    shot = os.path.join(outdir, f"P_{slug}_{k:02d}.png")
    subprocess.run(CAP + [shot, "--serial", serial], capture_output=True)
    rec = {"tab": tab, "k": k, "tapped": n and [n["x1"], n["y1"], n["x2"], n["y2"]], "focus": f.split("/")[-1],
           "selected": sel, "names": names, "shot": os.path.basename(shot), "t": time.strftime("%H:%M:%S")}
    print(json.dumps(rec, ensure_ascii=False)); log.write(json.dumps(rec, ensure_ascii=False) + "\n"); log.flush()
    for _ in range(4):
        if DETAIL in d.focus():
            break
        d.back(); time.sleep(2)
