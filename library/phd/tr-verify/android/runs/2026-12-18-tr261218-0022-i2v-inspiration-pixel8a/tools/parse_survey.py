#!/usr/bin/env python3
"""parse_survey.py - turn model_inspiration_raw.txt into model_inspiration.json (ordered unique prompts per model)."""
import json, sys, collections
raw = sys.argv[1]; out = sys.argv[2]
models = collections.OrderedDict(); cur = None
for l in open(raw, encoding="utf-8"):
    if l.startswith("### MODEL"):
        cur = l.split("|")[0].replace("### MODEL", "").strip(); models[cur] = {"shown_as": l.split("|")[1].strip(), "cost": None, "prompts": []}; continue
    p = l.rstrip("\n").split(" | ")
    if cur and len(p) > 3 and p[1] == "credit_cost": models[cur]["cost"] = p[2]
    if cur and len(p) > 3 and p[1] == "inspiration_thumbnail" and p[3] not in models[cur]["prompts"]:
        models[cur]["prompts"].append(p[3])
json.dump(models, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
allp = []
for m, v in models.items():
    for x in v["prompts"]:
        if x not in allp: allp.append(x)
for m, v in models.items():
    print(f"{m:24} cost={v['cost']:>4} n={len(v['prompts']):2}  " + ",".join(str(allp.index(x)+1) for x in v["prompts"]))
print("unique prompts:", len(allp))
for i, x in enumerate(allp, 1): print(i, x[:80].encode("ascii", "replace").decode())
