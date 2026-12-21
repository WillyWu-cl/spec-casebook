#!/usr/bin/env python3
"""gen.py - generate one seasonal-banner item from the detail page, verify, log, return.
Usage: python gen.py <serial> <outdir> <key> <tab prefix> <k 1-6> <photos: comma list of picker cells r.c, e.g. 1.1>
Only tiles 1-6 (first three rows, no scroll). Works for AI Creative Studio (Upload N Photo +) and AI Try-On
(Import). Logs to <outdir>/gen_log.jsonl: credits before/after, cost shown, wait, landing selection, shots."""
import json, os, subprocess, sys, time
sys.path.insert(0, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts"))
from uiauto import Device

serial, outdir, key, tab, k, photos = sys.argv[1:7]
k = int(k); photos = [tuple(int(v) for v in p.split(".")) for p in photos.split(",")]
d = Device(serial)
CAP = [sys.executable, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts/capture.py")]
DETAIL = "LauncherSeasonalBannerDetailActivity"
rec = {"key": key, "tab": tab, "k": k, "photos": photos, "t_start": time.strftime("%H:%M:%S")}


def shot(name):
    p = os.path.join(outdir, f"{key}_{name}.png"); subprocess.run(CAP + [p, "--serial", serial], capture_output=True)
    return os.path.basename(p)


def node(ns, rid=None, text=None):
    for n in ns:
        if (rid is None or n["id"].endswith(rid)) and (text is None or n["text"] == text):
            return n


def tapn(n):
    d.tap((n["x1"] + n["x2"]) // 2, (n["y1"] + n["y2"]) // 2)


def credits(ns):
    for rid in ("txtCreditRemain", "remain_point_textview", "credit_remain"):
        n = node(ns, rid)
        if n and n["text"].isdigit():
            return int(n["text"])


def done(r):
    rec.update(r); rec["t_end"] = time.strftime("%H:%M:%S")
    with open(os.path.join(outdir, "gen_log.jsonl"), "a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    print(json.dumps(rec, ensure_ascii=False))
    for _ in range(5):
        if DETAIL in d.focus():
            break
        d.back(); time.sleep(2)
    sys.exit(0)


# 1. open tile
assert DETAIL in d.focus(), d.focus()
for n in d.dump():
    if n["id"].endswith("category_name") and n["text"].startswith(tab):
        if not n["sel"]:
            tapn(n); time.sleep(2)
for _ in range(6):
    d.swipe(540, 700, 540, 2100, 250)
time.sleep(1)
total = int(os.environ.get("TOTAL", "0"))
if k > 6:  # count back from the end of the list
    for _ in range(5):
        d.swipe(540, 2000, 540, 600, 250)
    time.sleep(1.5)
tiles = sorted([n for n in d.dump() if n["id"].split("/")[-1] == "image" and n["y2"] - n["y1"] >= 500],
               key=lambda n: (n["y1"], n["x1"]))
tapn(tiles[k - 1] if k <= 6 else tiles[len(tiles) - 1 - (total - k)]); time.sleep(5)
ns = d.dump(); f = d.focus(); rec["landing"] = f.split(".")[-1]
rec["landing_selected"] = [n["text"] for n in ns if n["sel"] and n["text"]]
rec["credits_before"] = credits(ns)
rec["style_shot"] = shot("style")
tryon = "AITryOn" in f
# 2. add photo(s)
for i, (r, c) in enumerate(photos):
    ns = d.dump()
    if tryon:
        b = node(ns, text="Import") or node(ns, text="Upload")
    else:
        b = node(ns, "ai_creative_lab_normal_template_main") if i == 0 else None
        if b is None or i > 0:
            adds = [n for n in ns if "add" in n["id"].lower() or n["id"].endswith("template_main")]
            b = adds[-1] if adds else b
    if b is None:
        done({"status": "tooling_failure", "reason": "no add button"})
    tapn(b); time.sleep(3)
    ns = d.dump()
    cont = node(ns, "top_button", "Continue")
    if cont:
        tapn(cont); time.sleep(2)
    x = 24 + 346 * (c - 1) + 170; y = 403 + 346 * (r - 1) + 170
    d.tap(x, y); time.sleep(1.5)
    ns = d.dump(); nx = node(ns, text="Next")
    if nx and nx["enabled"]:
        tapn(nx); time.sleep(3)
    elif "LibraryPicker" in d.focus():
        time.sleep(2)
ns = d.dump()
rec["ready_shot"] = shot("ready")
gen = node(ns, "content", "Generate") or node(ns, text="Generate")
cost = node(ns, "credit_cost")
rec["cost_shown"] = cost and cost["text"]
if not gen or not gen["enabled"]:
    done({"status": "tooling_failure", "reason": "generate not enabled", "focus": d.focus().split(".")[-1]})
t0 = time.time(); tapn(gen)
# 3. wait
seen_processing = False
while time.time() - t0 < 300:
    time.sleep(4)
    ns = d.dump()
    if not ns:
        continue
    txt = " ".join(n["text"] for n in ns)
    if "Processing" in txt or "Generating" in txt:
        seen_processing = True; continue
    if "ArtWork" in d.focus() and (seen_processing or time.time() - t0 > 20):
        break
    if any(w in txt for w in ("could not", "failed", "Failed", "error", "Error", "try again")):
        rec["error_text"] = txt[:300]; break
rec["gen_seconds"] = int(time.time() - t0)
rec["result_shot"] = shot("result")
ns = d.dump(); rec["focus_after"] = d.focus().split(".")[-1]
if "ArtWork" in rec["focus_after"]:
    ims = sorted([n for n in ns if n["y1"] > 400 and n["y2"] - n["y1"] > 300 and n["x2"] - n["x1"] > 300
                  and n["y2"] < 2100], key=lambda n: (n["y1"], n["x1"]))
    if ims:
        tapn(ims[0]); time.sleep(4); rec["full_shot"] = shot("full"); d.back(); time.sleep(2)
# credits on the style page after Back
d.back(); time.sleep(2.5)
rec["credits_after"] = credits(d.dump())
st = "ok" if "ArtWork" in rec["focus_after"] and not rec.get("error_text") else "check"
done({"status": st})
