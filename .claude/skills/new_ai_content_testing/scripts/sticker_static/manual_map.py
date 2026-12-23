"""Write app_map.json by hand after checking overview.py by eye (the auto map from
enum_tiles.py is replaced; it is kept as app_map_auto.json).

usage: TEST_OUTDIR=<root>/cat_<Cat> python manual_map.py SPEC [SPEC ...]
  SPEC = <rowA>-<rowB>:<appStart>   sheet rows rowA..rowB (ascending) -> app #appStart, appStart+1, ...
       | <row>:<app>                single row -> app slot
Rows are sheet 'order' values (sheet_list_all.json), so a row from another category
can be mapped here too (it gets a note that its sheet category differs).
example (TR261112-0041 Decoration): 626-655:1 381-393:41 251:54 256:55 257-258:56 ..."""
import json, os, sys, shutil
B = os.environ["TEST_OUTDIR"].replace("\\", "/")
CAT = os.path.basename(B)[4:]
A = {o["order"]: o for o in json.load(open(f"{os.path.dirname(B)}/sheet_list_all.json", encoding="utf-8"))}
pairs = []
for spec in sys.argv[1:]:
    rows, app = spec.split(":")
    app = int(app)
    if "-" in rows:
        a, b = map(int, rows.split("-"))
        pairs += [(r, app + k) for k, r in enumerate(range(a, b + 1))]
    else:
        pairs.append((int(rows), app))
if os.path.exists(f"{B}/app_map.json") and not os.path.exists(f"{B}/app_map_auto.json"):
    shutil.copy(f"{B}/app_map.json", f"{B}/app_map_auto.json")
M = []
for r, i in pairs:
    o = A[r]
    m = {"guid": o["guid"], "name": o["name"], "order": r, "usage": o["usage"], "app_idx": i, "manual": True}
    if o["category"] != CAT:
        m["note"] = f"sheet PHDM Category={o['category']} but app shows it in {CAT}"
    M.append(m)
M.sort(key=lambda m: m["app_idx"])
dup = sorted({m["app_idx"] for m in M if sum(1 for x in M if x["app_idx"] == m["app_idx"]) > 1})
json.dump(M, open(f"{B}/app_map.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
sheet_rows = {o["order"] for o in json.load(open(f"{B}/sheet_list.json", encoding="utf-8"))}
missing = sorted(sheet_rows - {m["order"] for m in M})
print(len(M), "mapped; duplicate app slots:", dup, "; sheet rows of this category not mapped:", missing)
