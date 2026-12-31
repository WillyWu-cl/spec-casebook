"""Chip bar + order check after the New Year / Halloween change.
usage: order2.py <l10n col> <locale> <sheet gid> <category tab> <TAG> TAB:CHIP[*] ...   (English names; * = whole list, else first MAXN)
"""
import sys, json, csv, subprocess, os, openpyxl
sys.path.insert(0, "tools")
from loc_nav import go
col, loc, gid, ctab, tag = sys.argv[1:6]; want = sys.argv[6:]
assert go(loc, True), "nav failed"
src = open("tools/grid_enum.py", encoding="utf-8").read().split("out = {}")[0]; sys.argv = ["x", "order/_t.json"]; exec(src)
ws = openpyxl.load_workbook("sheet/order.xlsx", read_only=True, data_only=True)[ctab]
R = [[str(c).strip() if c is not None else "" for c in r] for r in ws.iter_rows(max_row=13, values_only=True)]
K = {"en": 2, "cht": 3, "chs": 4, "ja": 5, "ko": 7}[col]; cats = [(r[2], r[K]) for r in R[2:] if r[0].isdigit()]
tabs = [n["text"] for n in sorted([n for n in d.dump() if n["text"] and 225 < n["cy"] < 360], key=lambda n: n["cx"])][:3]
bars = {}
for en, t in zip(("All", "Female", "Male"), tabs):
    tap_text(t, 225, 360); bars[en] = chips(); print("BAR", tag, en, "PASS" if bars[en][1:] == [c[1] for c in cats] else "DIFF", bars[en], flush=True)
json.dump({"expected": cats, "bars": bars}, open(f"order/{tag}_bar.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
if not want: sys.exit()
rows = list(csv.reader(open("sheet/l10n.csv", encoding="utf-8"))); k = rows[0].index(col) if col != "en" else 2
m = {r[k].strip(): r[2].strip() for r in rows[2:] if r[2].strip() and r[k].strip()} if col != "en" else {}
m.update(dict(zip(tabs, ("All", "Female", "Male")))); m.update({b: a for a, b in cats})
json.dump(m, open(f"order/map_{tag}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
T = dict(zip(("All", "Female", "Male"), tabs)); C = dict(cats)
for full in (True, False):
    specs = [f"{T[a]}:{C[b.rstrip('*')]}" for a, b in (w.split(":") for w in want) if b.endswith("*") == full]
    if not specs: continue
    f = f"order/{tag}_{'full' if full else 'top'}.json"; e = dict(os.environ, NOCHIPS="1", MAXN="9999" if full else os.environ.get("MAXN", "18"))
    subprocess.run([sys.executable, "-u", "tools/grid_enum.py", f, *specs], env=e)
    subprocess.run([sys.executable, "tools/cmp_grid.py", f"sheet/{gid}.csv", f, f"order/map_{tag}.json"], env=e)
