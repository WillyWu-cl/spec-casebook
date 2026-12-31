"""Category bar in each language (All tab) against Category_APP-Global. usage: bar_l10n.py col ... ; col = l10n_pass.COLS key"""
import sys, json, subprocess, time, openpyxl; sys.path.insert(0, "tools")
from loc_nav import go, RTL
from i2v_lib import Device, SER
A = sys.argv[1:]; COLS = {"en": "en-US", "cht": "zh-TW", "chs": "zh-CN", "ja": "ja-JP", "es": "es-ES", "ko": "ko-KR", "de": "de-DE", "fr": "fr-FR", "it": "it-IT", "ru": "ru-RU", "pt": "pt-BR", "nl": "nl-NL", "id": "in-ID", "th": "th-TH", "ms": "ms-MY", "hi": "hi-IN", "ESM": "es-MX", "ARA": "ar-SA", "VIT": "vi-VN", "PLK": "pl-PL", "TRK": "tr-TR", "Fpo": "fil-PH", "FAR": "fa-IR", "HEB": "iw-IL", "SVE": "sv-SE", "DAN": "da-DK", "NOR": "nb-NO", "UKR": "uk-UA"}
IDX = dict(zip("en cht chs ja es ko de fr it ru pt nl id th ms hi ESM ARA VIT PLK TRK Fpo FAR HEB SVE DAN NOR UKR".split(), range(2, 30)))
ws = openpyxl.load_workbook("sheet/order.xlsx", read_only=True, data_only=True)["Category_APP-Global"]
R = [[str(c).strip() if c is not None else "" for c in r] for r in ws.iter_rows(max_row=13, values_only=True)]
R = [r for r in R if r[0].isdigit()]; N = lambda s: s.replace("\u200b", "").replace("\u200f", "").strip()
for c in A or COLS:
    loc = COLS[c]
    if not go(loc, True): print(c, "NAV FAILED", flush=True); continue
    d = Device(SER); rtl = loc.split("-")[0] in RTL; order, stale = [], 0
    for _ in range(8):
        ns = sorted([n for n in d.dump() if n["text"] and 395 < n["cy"] < 480], key=lambda n: -n["cx"] if rtl else n["cx"])
        add = [N(n["text"]) for n in ns if N(n["text"]) not in order]; order += add
        if not _: open(f"l10n/bar_{c}.png", "wb").write(subprocess.run(["adb", "-s", SER, "exec-out", "screencap", "-p"], capture_output=True).stdout)
        stale = 0 if add else stale + 1
        if stale >= 2: break
        d.swipe(*((350, 437, 900, 437) if rtl else (900, 437, 350, 437)), 500); time.sleep(0.7)
    exp = [N(r[IDX[c]]) for r in R]; got = order[1:]; diff = [(e, g) for e, g in zip(exp, got) if e != g]
    ok = exp == got; json.dump({"pass": ok, "expected": exp, "app": got}, open(f"l10n/bar_{c}.json", "w", encoding="utf-8"), ensure_ascii=False)
    print(c, loc, "PASS" if ok else "DIFF", "New Year =", got[1] if len(got) > 1 else None, diff, len(got), flush=True)
print("BAR DONE")
