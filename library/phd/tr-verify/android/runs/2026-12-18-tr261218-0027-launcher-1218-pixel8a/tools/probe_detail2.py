#!/usr/bin/env python3
"""probe_detail2.py - walk one seasonal-banner detail tab top to bottom; every fully visible tile not seen
before (dedupe by a small image hash of its crop) is cropped, tapped, its landing recorded, then Back.
Usage: python probe_detail2.py <serial> <outdir> <tab label prefix>
Writes <outdir>/probe2_<tab>.jsonl and tile crops T2_<tab>_<k>.png."""
import io, json, os, subprocess, sys, time
from PIL import Image
sys.path.insert(0, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts"))
from uiauto import Device

serial, outdir, tab = sys.argv[1], sys.argv[2], sys.argv[3]
d = Device(serial)
CAP = [sys.executable, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts/capture.py")]
slug = "".join(c for c in tab.lower() if c.isalnum())[:12]
log = open(os.path.join(outdir, f"probe2_{slug}.jsonl"), "w", encoding="utf-8")
DETAIL = "LauncherSeasonalBannerDetailActivity"
TOP, BOTTOM = 400, 2270


def screen():
    raw = subprocess.run(["adb", "-s", serial, "exec-out", "screencap", "-p"], capture_output=True).stdout
    return Image.open(io.BytesIO(raw)).convert("RGB")


def ahash(im):
    g = im.resize((12, 12)).convert("L"); px = list(g.getdata()); m = sum(px) / len(px)
    return [1 if p > m else 0 for p in px]


def same(a, b):
    return sum(x != y for x, y in zip(a, b)) <= 14


def select_tab():
    for _ in range(4):
        for n in d.dump():
            if n["id"].endswith("category_name") and n["text"].startswith(tab):
                if not n["sel"]:
                    d.tap((n["x1"] + n["x2"]) // 2, (n["y1"] + n["y2"]) // 2); time.sleep(2)
                return True
        d.swipe(900, 335, 200, 335); time.sleep(1)
    return False


select_tab()
for _ in range(6):
    d.swipe(540, 700, 540, 2100, 250)
time.sleep(1)
seen, k, stale = [], 0, 0
while stale < 2:
    ns = d.dump()
    tiles = sorted([n for n in ns if n["id"].split("/")[-1] == "image" and n["y1"] >= TOP and n["y2"] <= BOTTOM
                    and n["y2"] - n["y1"] >= 500], key=lambda n: (n["y1"], n["x1"]))
    im = screen()
    new = 0
    for n in tiles:
        crop = im.crop((n["x1"], n["y1"], n["x2"], n["y2"]))
        h = ahash(crop)
        if any(same(h, s) for s in seen):
            continue
        seen.append(h); k += 1; new += 1
        crop.resize((crop.width // 2, crop.height // 2)).save(os.path.join(outdir, f"T2_{slug}_{k:02d}.png"))
        d.tap((n["x1"] + n["x2"]) // 2, (n["y1"] + n["y2"]) // 2); time.sleep(5)
        f = d.focus(); nn = d.dump()
        sel = [x["text"] for x in nn if x["sel"] and x["text"]]
        shot = os.path.join(outdir, f"P2_{slug}_{k:02d}.png")
        subprocess.run(CAP + [shot, "--serial", serial], capture_output=True)
        rec = {"tab": tab, "k": k, "bounds": [n["x1"], n["y1"], n["x2"], n["y2"]], "focus": f.split("/")[-1],
               "selected": sel, "shot": os.path.basename(shot), "t": time.strftime("%H:%M:%S")}
        print(json.dumps(rec, ensure_ascii=False)); log.write(json.dumps(rec, ensure_ascii=False) + "\n"); log.flush()
        for _ in range(4):
            if DETAIL in d.focus():
                break
            d.back(); time.sleep(2)
        time.sleep(1)
        im = screen()  # page may have shifted a little; re-crop from a fresh frame next loop
        break  # re-dump after every tap so bounds stay true
    if new:
        stale = 0
    else:
        before = im.crop((0, TOP, 1080, BOTTOM)).resize((60, 100))
        d.swipe(540, 1700, 540, 1100, 800); time.sleep(1.5)
        after = screen().crop((0, TOP, 1080, BOTTOM)).resize((60, 100))
        moved = sum(abs(a - b) for a, b in zip(before.convert("L").getdata(), after.convert("L").getdata())) > 6000
        stale = 0 if moved else stale + 1
print("TOTAL", k)
