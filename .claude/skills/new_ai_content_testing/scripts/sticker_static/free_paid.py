"""Free/paid check: crown badge on each mapped tile vs sheet Usage Type (free / purchase).
Uses the live tile from live_tile_mismatch/ when the enumerated tile was a stale thumbnail.
usage: python free_paid.py <TEST_ROOT>  -> <root>/free_paid_check.json + mismatch list
Crown = orange/yellow badge in the tile's top-right 50x50 (calibrated in dark appearance:
crowned tile ~590 px, plain 0; threshold 150). Spot-check one crowned and one plain tile first.
A crown check alone is not enough: confirm on device that a 'purchase' item opens the
Premium paywall at the ✓ step (compare with an existing crowned sticker), on a NON-subscribed account."""
import cv2, json, os, glob, sys
from collections import Counter
root = sys.argv[1].replace("\\", "/")
out, mis = [], []
for d in sorted(glob.glob(f"{root}/cat_*")):
    if not os.path.exists(f"{d}/app_map.json"):
        continue
    C = os.path.basename(d)[4:]
    for m in json.load(open(f"{d}/app_map.json", encoding="utf-8")):
        i = m["app_idx"]; p = f"{d}/live_tile_mismatch/{i:04d}_live.png"
        src = "live" if os.path.exists(p) else "enum"
        if src == "enum":
            p = f"{d}/app_tiles/{i:04d}.png"
        im = cv2.imread(p); w = im.shape[1]; r = im[0:50, w - 50:w]
        crown = int(((r[:, :, 2] > 200) & (r[:, :, 1] > 150) & (r[:, :, 0] < 120)).sum()) > 150
        exp = m.get("usage") or ""
        rec = {"cat": C, "app_idx": i, "name": m["name"], "usage": exp, "crown": crown, "src": src,
               "ok": crown == (exp == "purchase")}
        out.append(rec)
        if not rec["ok"]:
            mis.append(rec)
json.dump(out, open(f"{root}/free_paid_check.json", "w"), indent=1)
print(len(out), "items;", dict(Counter((r["usage"], r["crown"]) for r in out)))
print(len(mis), "mismatches", Counter((r["cat"], r["usage"]) for r in mis))
