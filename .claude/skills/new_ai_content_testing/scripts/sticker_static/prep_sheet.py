"""Download the TR sticker sheet tab as CSV (link-shared sheets need no login),
build sheet_list_all.json + cat_<Category>/sheet_list.json, and download every thumbnail.

usage: python prep_sheet.py <TEST_ROOT> <sheet_id> <gid>
Columns used (header names in the CMS spec sheet): GUID, PDRPC Display Name,
PHDM Category, Usage Type, Thumbnail link. Rows with an empty GUID are skipped;
the '#' column is often blank, so 'order' = 1-based row position in the tab."""
import csv, json, os, sys, urllib.request, concurrent.futures as cf
from collections import Counter, defaultdict

root, sid, gid = sys.argv[1].replace("\\", "/"), sys.argv[2], sys.argv[3]
os.makedirs(root, exist_ok=True)
url = f"https://docs.google.com/spreadsheets/d/{sid}/export?format=csv&gid={gid}"
urllib.request.urlretrieve(url, f"{root}/sheet.csv")
rows = list(csv.DictReader(open(f"{root}/sheet.csv", encoding="utf-8")))
L = [{"order": k + 1, "num": r.get("#", ""), "guid": r["GUID"], "name": r.get("PDRPC Display Name", ""),
      "category": r["PHDM Category"], "usage": r.get("Usage Type", ""), "thumb": r["Thumbnail link"]}
     for k, r in enumerate(rows) if r.get("GUID")]
json.dump(L, open(f"{root}/sheet_list_all.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

os.makedirs(f"{root}/sheet_thumbs", exist_ok=True)
def get(o):
    p = f"{root}/sheet_thumbs/{o['guid']}.jpg"
    if os.path.exists(p) and os.path.getsize(p) > 0:
        return None
    try:
        urllib.request.urlretrieve(o["thumb"], p)
    except Exception as e:
        return (o["guid"], str(e))
with cf.ThreadPoolExecutor(12) as ex:
    errs = [e for e in ex.map(get, L) if e]

cats = defaultdict(list)
for o in L:
    cats[o["category"]].append(o)
for c, v in cats.items():
    os.makedirs(f"{root}/cat_{c}", exist_ok=True)
    json.dump(v, open(f"{root}/cat_{c}/sheet_list.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

print("items", len(L), "thumb errors", errs)
print("per category", {c: len(v) for c, v in cats.items()})
print("usage", dict(Counter(o["usage"] for o in L)))
print("dup guid", [g for g, n in Counter(o["guid"] for o in L).items() if n > 1])
print("-> compare these per-category counts with the TR text; differences are a finding")
