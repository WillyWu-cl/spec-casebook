"""Per-template I2V run on S23 (U2 source). Start on the I2V Templates tab.
  python tools/gen.py prep TAG "Template" "pexels query"   -> select+verify template, Pexels search, picker screenshot TAG_picker.png
  python tools/gen.py go   TAG "Template" X Y "input note"   -> pick photo, verify, open panel + probe, confirm (check), Generate, log
Panel only opens after a photo is loaded (tap the selected tile); it closes with the check mark at (940,2143).
"""
import sys, json, time
sys.path.insert(0, "tools")
from i2v_lib import Device, SER, node, shot, strip_select, read_panel, cost, pexels_search, strip_names, submit_current

d = Device(SER)
mode, tag, name = sys.argv[1], sys.argv[2], sys.argv[3]
ORDER = ["Ghost Step", "Muse Wave", "Bouncy Dance", "Cash Runaway", "Sleigh Express", "Santa Skydive"]


def load(p, default):
    try:
        return json.load(open(p, encoding="utf-8"))
    except Exception:
        return default


def select(name):
    # strip order is unknown beyond the first tiles: scan right until found
    for _ in range(6): d.swipe(200, 1810, 900, 1810, 250); time.sleep(0.2)
    for _ in range(80):
        vis = strip_names(d.dump())
        hit = next((n for n in vis if n["text"] == name), None)
        if hit:
            return strip_select(d, name, [n["text"] for n in sorted(vis, key=lambda n: n["x1"])])
        d.swipe(900, 1810, 350, 1810, 600); time.sleep(0.8)
    return False


if mode == "prep":
    ok = select(name); print("selected", ok)
    if not ok: sys.exit(2)
    print("search ok", pexels_search(d, sys.argv[4])); shot(f"{tag}_picker.png")
else:
    x, y, note = int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
    d.tap(x, y); time.sleep(8)
    ns = d.dump()
    sel = next((n for n in strip_names(ns) if n["sel"]), None)
    loaded = node(ns, "single_photo_change_btn") is not None
    print("loaded", loaded, "selected", sel and sel["text"])
    if not loaded or not sel or sel["text"] != name: shot(f"{tag}_notready.png"); sys.exit(3)
    d.tap(sel["cx"], 1810); time.sleep(3)
    ns = d.dump(); panel = read_panel(ns); shot(f"panel_{name.replace(' ', '_')}.png")
    probes = []
    for g, opts in panel.items():
        for o in opts:
            if not o["sel"]:
                d.tap(o["cx"], o["cy"]); time.sleep(1.5)
                ns2 = d.dump()
                probes.append({"group": g, "tapped": o["label"],
                               "selected_after": [a["label"] for a in read_panel(ns2).get(g, []) if a["sel"]], "cost_after": cost(ns2)})
    pp = load("panel_probe.json", {}); pp[name] = {"cost": cost(ns), "panel": panel, "probes": probes}
    json.dump(pp, open("panel_probe.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("panel", json.dumps(pp[name], ensure_ascii=False))
    d.tap(940, 2143); time.sleep(2)
    if node(d.dump(), "image_to_video_duration_title"): print("panel still open"); sys.exit(4)
    shot(f"{tag}_ready.png")
    r = submit_current(d, tag, name); r["input"] = note
    log = load("submit_log.json", []); log.append(r)
    json.dump(log, open("submit_log.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(json.dumps(r, ensure_ascii=False), d.focus())
