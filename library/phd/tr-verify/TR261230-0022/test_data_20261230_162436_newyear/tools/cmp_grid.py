"""Compare See-all enumerations with a CMS order sheet.
usage: python tools/cmp_grid.py SHEET.csv GRID.json [namemap.json] > report
Expected list for TAB:CHIP = rows whose Hot column == 'Hot' (CHIP Hot) or Category == CHIP,
and whose target type contains TAB (All tab = every row), sorted by Order.
namemap.json maps app labels (tab/chip/style names in another language) to the sheet's English.
"""
import csv, json, sys, difflib
sys.stdout.reconfigure(encoding="utf-8")
rows = [r for r in list(csv.reader(open(sys.argv[1], encoding="utf-8")))[1:] if r[0].strip().isdigit() and int(r[0]) > 0]
grid = json.load(open(sys.argv[2], encoding="utf-8"))
nm = json.load(open(sys.argv[3], encoding="utf-8")) if len(sys.argv) > 3 else {}
tr = lambda s: nm.get(s, s)
norm = lambda s: s.replace("​", "").strip()
NEWS = {norm(r[2]) for r in rows if r[6].strip().lower() == "new"}
res = {}
for spec, app in grid.items():
    if spec.startswith("__") or not isinstance(app, list):
        continue
    tab, chip = [tr(x) for x in spec.split(":", 1)]
    exp = []
    for r in rows:
        tt = r[5]
        if tab != "All" and tab not in tt: continue
        if chip == "Hot":
            if r[3].strip() != "Hot": continue
        elif r[4].strip() != chip: continue
        exp.append((int(r[0]), norm(r[2])))
    exp.sort()
    n = int(__import__('os').environ.get('MAXN', '9999'))
    if len(app) >= n: app = app[:n]; exp = exp[:n]
    E = [e[1] for e in exp]
    A = [norm(tr(a["name"])) for a in app]
    sm = difflib.SequenceMatcher(a=E, b=A, autojunk=False)
    ops = [(op, [f"#{exp[i][0]} {E[i]}" for i in range(i1, i2)], [f"app@{j+1} {A[j]}" for j in range(j1, j2)])
           for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal"]
    newflag = [(A[k], app[k]["new"]) for k in range(len(A)) if app[k]["new"] or A[k] in NEWS]
    bad_new = [x for x in newflag if (x[0] in NEWS) != x[1]]
    res[spec] = {"expected": len(E), "app": len(A), "diff": ops, "new_in_list": newflag, "new_flag_mismatch": bad_new}
    print(f"== {spec} ({tab}:{chip}) expected {len(E)} app {len(A)}  NEW: {[n for n,f in newflag if f]}  NEW-mismatch: {bad_new}")
    for o in ops: print("   ", o)
json.dump(res, open(sys.argv[2].replace(".json", "_cmp.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
