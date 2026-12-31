"""Compare what the app received from the CMS (logcat) with the order sheet. usage: cms_cmp.py LOG sheet.csv OUT.json"""
import re, sys, csv, json, collections
sys.stdout.reconfigure(encoding="utf-8")
batches, last, cur = [], None, None
for l in open(sys.argv[1], encoding="utf-8", errors="replace"):
    mm = re.match(r"\S+ \S+\s+\d+\s+\d+ D (\w+)\s*: (.*)", l)
    if not mm: continue
    if "ImageToVideoTemplateContract DB" not in l:
        if batches and cur and mm.group(1) == cur and not mm.group(2).startswith("insert success"): batches[-1][-1] = batches[-1][-1].rstrip("\n") + " " + mm.group(2)
        elif mm.group(1) == cur: cur = None
        continue
    cur = mm.group(1)
    h, m, s = map(float, l[6:18].split(":")); t = h * 3600 + m * 60 + s
    if last is None or t - last > 1.5: batches.append([])
    last = t; batches[-1].append(l)
print("batches", [(b[0][6:14], len(b)) for b in batches])
D = {}
for l in batches[-1]:
    g = re.search(r" guid=(\S+)", l); c = re.search(r" categories=(\[.*?\])(?= \w+=|\s*$)", l); tt = re.search(r"targetTypes=(\[.*?\])", l); n = re.search(r" name=(.*?) \w+=", l)
    if not g: print("no guid", len(l), l[:60]); continue
    try: cats = json.loads(c.group(1)) if c else None
    except Exception: cats = "UNPARSED " + c.group(1)[:80]
    D[g.group(1)] = {"name": n and n.group(1), "cats": cats, "tt": [x.split("_")[-1] for x in json.loads(tt.group(1))], "new": "isNeedShowNewTag=1" in l, "pos": len(D)}
json.dump(D, open(sys.argv[3], "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print(len(D), "templates; sample", list(D.items())[0]); print("no/unparsed cats", [(k, v["cats"]) for k, v in D.items() if not isinstance(v["cats"], list)][:5])
print("categories", collections.Counter(c["name"] for v in D.values() if isinstance(v["cats"], list) for c in v["cats"]))
R = {r[1].strip(): r for r in csv.reader(open(sys.argv[2], encoding="utf-8")) if r[0].isdigit() and int(r[0]) > 0 and r[1]}
print("in sheet, not received", len(set(R) - set(D)), [(R[g][0], R[g][2], R[g][4], R[g][5]) for g in R if g not in D]); print("received, not in sheet", [(g, D[g]["name"]) for g in D if g not in R])
norm = lambda s: s.replace("\u200b", "").strip()
print("category differs", [(R[g][0], R[g][2], R[g][4], [c["guid"].split("Category_")[1] for c in D[g]["cats"]]) for g in R if g in D and isinstance(D[g]["cats"], list) and R[g][4].strip().replace(" ", "_") not in [c["guid"].split("Category_")[1] for c in D[g]["cats"]]])
print("target differs", [(R[g][2], R[g][5], D[g]["tt"]) for g in R if g in D and set(re.findall(r"All|Female|Male", R[g][5])) != set(D[g]["tt"])])
print("NEW differs", [(R[g][2], R[g][6], D[g]["new"]) for g in R if g in D and (R[g][6].strip().lower() == "new") != D[g]["new"]])
