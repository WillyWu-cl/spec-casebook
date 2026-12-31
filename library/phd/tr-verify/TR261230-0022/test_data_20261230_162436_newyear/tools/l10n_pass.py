"""Per-locale check of the 5 new template names against the l10n sheet.
usage: python tools/l10n_pass.py [col ...]      (default: all 28 columns)
Writes l10n/<col>.json and tile crops l10n/<col>_<n>.png; appends a summary line per locale.
"""
import sys, os, json, csv, time, subprocess, io
sys.path.insert(0, "tools")
from i2v_lib import Device, SER, node
from loc_nav import go, RTL
from PIL import Image

COLS = {"en": "en-US", "cht": "zh-TW", "chs": "zh-CN", "ja": "ja-JP", "es": "es-ES", "ko": "ko-KR", "de": "de-DE", "fr": "fr-FR",
        "it": "it-IT", "ru": "ru-RU", "pt": "pt-BR", "nl": "nl-NL", "id": "in-ID", "th": "th-TH", "ms": "ms-MY",
        "hi": "hi-IN", "ESM": "es-MX", "ARA": "ar-SA", "VIT": "vi-VN", "PLK": "pl-PL", "TRK": "tr-TR",
        "Fpo": "fil-PH", "FAR": "fa-IR", "HEB": "iw-IL", "SVE": "sv-SE", "DAN": "da-DK", "NOR": "nb-NO", "UKR": "uk-UA"}
NEW = ["NYC Night Run", "Disco DJ", "Ukiyo-e Surf", "Hero Morph", "Saber Swing"]
GLOBAL = ["Disco DJ", "Ukiyo-e Surf", "NYC Night Run", "Saber Swing", "Hero Morph"]          # sheet 1713981266
ASIA = ["Ukiyo-e Surf", "Disco DJ", "NYC Night Run", "Hero Morph", "Saber Swing"]            # sheet 98603966
rows = list(csv.reader(open("sheet/l10n.csv", encoding="utf-8")))
H = rows[0]
EXP = {c: {r[2].strip(): r[H.index(c) if c != 'en' else 2].strip() for r in rows[2:] if r[2].strip() in NEW} for c in COLS}
os.makedirs("l10n", exist_ok=True)
d = Device(SER)
Y = 1810


def screen():
    raw = subprocess.run(["adb", "-s", SER, "exec-out", "screencap", "-p"], capture_output=True).stdout
    return Image.open(io.BytesIO(raw)).convert("RGB")


def strip_scan(rtl):
    found, seen, stale = {}, [], 0
    back = (200, 900) if not rtl else (900, 200)
    for _ in range(6): d.swipe(back[0], Y, back[1], Y, 250); time.sleep(0.3)   # to the start
    time.sleep(1)
    for step in range(30):
        ns = d.dump()
        names = [n for n in ns if n["id"] == "template_name_text_view" and n["y1"] > 1880]
        tags = [n for n in ns if n["id"] == "template_new_tag_image_view" and n["y1"] > 1690]
        im = None
        add = False
        for n in names:
            if n["text"] not in seen: seen.append(n["text"]); add = True
            isnew = any(abs(t["cx"] - n["cx"]) < 130 for t in tags)
            if isnew and n["text"] not in found and 0 < n["x1"] and n["x2"] < 1080:
                im = im or screen()
                found[n["text"]] = {"pos": seen.index(n["text"]) + 1, "crop": im.crop((n["x1"] - 14, 1691, n["x2"] + 14, 2000))}
        if len(found) >= len(NEW): break
        stale = 0 if add else stale + 1
        if stale >= 3: break
        d.swipe(back[1], Y, back[0], Y, 800); time.sleep(0.8)
    return found, seen


cols = sys.argv[1:] or list(COLS)
for c in cols:
    loc = COLS[c]
    ok = go(loc)
    rtl = loc.split("-")[0] in RTL
    found, seen = strip_scan(rtl) if ok else ({}, [])
    exp = EXP[c]
    # NEW tiles are matched to content by their rank in the strip (sheet order), not by "name exists":
    # a swap between templates keeps every name present and would otherwise pass.
    order = ASIA if c in ("cht", "chs", "ja", "ko") else GLOBAL
    app_new = list(found)
    res = {"col": c, "locale": loc, "nav_ok": ok, "strip_seen": len(seen), "items": []}
    for i, en in enumerate(order):
        want = exp.get(en, ""); got = app_new[i] if i < len(app_new) else None
        p = f"l10n/{c}_{i + 1}.png"
        if got: found[got]["crop"].save(p)
        res["items"].append({"rank": i + 1, "content": en, "expected": want, "app": got, "strip_pos": got and found[got]["pos"],
                             "match": got == want, "app_name_belongs_to": next((e for e, v in exp.items() if v == got), None), "crop": p})
    res["names_present"] = all(exp.get(e) in found for e in NEW)
    res["pass"] = len(app_new) == len(NEW) and all(i["match"] for i in res["items"])
    json.dump(res, open(f"l10n/{c}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(c, loc, "PASS" if res["pass"] else "FAIL", "| names present:", res["names_present"], "|",
          [f"{i['content']}: want {i['expected']} got {i['app']}" for i in res["items"] if not i["match"]], flush=True)
go("")
print("L10N DONE", flush=True)
