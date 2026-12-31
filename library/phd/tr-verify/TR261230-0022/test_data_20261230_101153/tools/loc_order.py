"""Order check in another locale: navigate, map labels via l10n sheet, enumerate, compare to a sheet.
usage: python tools/loc_order.py <l10n col> <android locale> <sheet.csv> <tag>
"""
import sys, json, csv, subprocess
sys.path.insert(0, "tools")
from loc_nav import go
from i2v_lib import Device, SER

col, loc, sheet, tag = sys.argv[1:5]
assert go(loc, True), "nav failed"
src = open("tools/grid_enum.py", encoding="utf-8").read().split("out = {}")[0]
sys.argv = ["x", "order/_tmp.json"]
exec(src)
labels = {}
ns = d.dump()
tabs = sorted([n for n in ns if n["text"] and 225 < n["cy"] < 360], key=lambda n: n["cx"])
tabnames = [t["text"] for t in tabs][:3]
tap_text(tabnames[0], 225, 360)
ch_all = chips()
EN_ALL = ['Favorites', 'Hot', 'Life', 'Her Vibe', 'Fun', 'Pet', 'Christmas', 'Halloween', 'Birthday', 'Festival', 'Transform', 'Figurine']
assert len(ch_all) == len(EN_ALL), ("chip count differs", ch_all)
rows = list(csv.reader(open("sheet/l10n.csv", encoding="utf-8")))
k = rows[0].index(col)
m = {r[k].strip(): r[2].strip() for r in rows[2:] if r[2].strip() and r[k].strip()}
m.update(dict(zip(tabnames, ["All", "Female", "Male"]))); m.update(dict(zip(ch_all, EN_ALL)))
json.dump(m, open(f"order/map_{tag}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
inv = {v: kk for kk, v in m.items()}
specs = [f"{inv[t]}:{inv[c]}" for t, c in [("All", "Life"), ("All", "Fun"), ("All", "Transform"), ("Female", "Fun"), ("Male", "Life"), ("Male", "Transform")]]
subprocess.run([sys.executable, "-u", "tools/grid_enum.py", f"order/{tag}_grid.json", *specs])
subprocess.run([sys.executable, "tools/cmp_grid.py", sheet, f"order/{tag}_grid.json", f"order/map_{tag}.json"])
