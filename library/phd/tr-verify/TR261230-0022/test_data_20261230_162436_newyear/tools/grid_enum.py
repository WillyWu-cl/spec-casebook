"""Enumerate I2V 'See all' lists. Must start on the See all page.
usage: python tools/grid_enum.py OUT.json TAB:CHIP [TAB:CHIP ...]
TAB/CHIP are the visible labels in the current app language (e.g. All:Hot, 女性:人気).
Also writes the chip bar of each tab under key '__chips__/<TAB>'.
"""
import sys, json, time
sys.path.insert(0, "tools")
from i2v_lib import Device, SER, node, shot

d = Device(SER)
CHIP_Y = (395, 480)
MAXN = int(__import__("os").environ.get("MAXN", "9999"))   # stop a list after N items (new items sit in the first ~15)


def tap_text(text, ymin, ymax):
    n = next((n for n in d.dump() if n["text"] == text and ymin < n["cy"] < ymax), None)
    if n:
        d.tap(n["cx"], n["cy"]); time.sleep(2.5); return True
    return False


def chips():
    for _ in range(4): d.swipe(250, 437, 950, 437, 300); time.sleep(0.3)
    order, stale = [], 0
    for _ in range(12):
        ns = sorted([n for n in d.dump() if n["text"] and CHIP_Y[0] < n["cy"] < CHIP_Y[1]], key=lambda n: n["x1"])
        add = [n["text"] for n in ns if n["text"] not in order]
        order += add
        stale = 0 if add else stale + 1
        if stale >= 2: break
        d.swipe(900, 437, 350, 437, 600); time.sleep(1)
    for _ in range(4): d.swipe(250, 437, 950, 437, 300); time.sleep(0.3)
    return order


def tap_chip(text):
    for _ in range(4): d.swipe(250, 437, 950, 437, 300); time.sleep(0.3)
    for _ in range(10):
        if tap_text(text, *CHIP_Y): return True
        d.swipe(900, 437, 450, 437, 600); time.sleep(1)
    return False


def tiles(ns):
    names = [n for n in ns if n["id"] == "template_name_text_view" and n["y1"] > 490]
    news = [n for n in ns if n["id"] == "template_new_tag_image_view"]
    mains = [n for n in ns if n["id"] == "image_to_video_template_selector_main_layout"]
    out = []
    for nm in names:
        m = next((m for m in mains if m["x1"] <= nm["cx"] <= m["x2"] and m["y1"] <= nm["cy"] <= m["y2"]), None)
        isnew = bool(m) and any(m["x1"] <= t["cx"] <= m["x2"] and m["y1"] <= t["cy"] <= m["y2"] for t in news)
        out.append((nm["y1"], nm["x1"], nm["text"], isnew))
    return sorted(out)


def enum_list():
    prev = None
    for _ in range(12):          # to the top: stop when the view no longer moves
        for _ in range(3): d.swipe(540, 700, 540, 2000, 120)
        time.sleep(0.6); cur = tiles(d.dump())
        if cur == prev: break
        prev = cur
    order, new, stale = [], {}, 0
    for step in range(200):
        ts = tiles(d.dump())
        for _ in range(4):           # accept a view only when two reads agree (a moving grid gives wrong ranks)
            t2 = tiles(d.dump())
            if t2 == ts and ts: break
            ts = t2; time.sleep(0.3)
        add = False
        for _, _, n, isn in ts:
            if n not in new: order.append(n); new[n] = isn; add = True
            elif isn: new[n] = True
        stale = 0 if add else stale + 1
        if stale >= 3 or len(order) >= MAXN: break
        d.swipe(540, 1900, 540, 1000, 700); time.sleep(0.7)
    return [{"idx": i + 1, "name": n, "new": new[n]} for i, n in enumerate(order)]


out = {}
try:
    out = json.load(open(sys.argv[1], encoding="utf-8"))
except Exception:
    pass
cur_tab = None
for spec in sys.argv[2:]:
    tab, chip = spec.split(":", 1)
    if tab != cur_tab:
        assert tap_text(tab, 225, 360), "tab not found " + tab
        cur_tab = tab
        out["__chips__/" + tab] = [] if __import__("os").environ.get("NOCHIPS") else chips()
    if not tap_chip(chip):
        out[spec] = "CHIP_NOT_FOUND"; print(spec, "chip not found", flush=True); continue
    out[spec] = enum_list()
    print(spec, len(out[spec]), "items,", sum(x["new"] for x in out[spec]), "NEW", flush=True)
    json.dump(out, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("GRID DONE", flush=True)
