"""Save the listed cards from My AI Artwork > Recent > Video. usage: save5.py TAG=Name ..."""
import sys, os, re, json; sys.path.insert(0, "tools")
from i2v_lib import *
from cards import cards
VD = "/sdcard/DCIM/PhotoDirector/Video"
adb = lambda *a: subprocess.run(["adb", "-s", SER, *a], capture_output=True, text=True).stdout
files = lambda: set(adb("shell", "ls", VD).split())
d = Device(SER)
try: log = json.load(open("save_log.json", encoding="utf-8"))
except Exception: log = []
for a in sys.argv[1:]:
    tag, name = a.split("=", 1); c = None
    for _ in range(3): d.swipe(540, 800, 540, 1900, 200)
    time.sleep(1)
    for _ in range(6):
        c = next((c for c in cards(d) if c["name"] == name and c["y2"] - c["y1"] > 400), None)
        if c: break
        d.swipe(540, 1900, 540, 1300, 700); time.sleep(1)
    if not c or c["proc"]: print(tag, "card not ready", c); continue
    d.tap(262, c["cy"]); time.sleep(5); ns = d.dump(); shot(f"outputs/{tag}_savepage.png")
    before = files(); s = node(ns, "save_btn"); rec = {"tag": tag, "card_name": name, "page_text": [n["text"] for n in ns if n["text"]][:20]}
    if not s: rec["result"] = "no_save_btn"; print(rec, [n["id"] for n in ns if n["id"]]); d.back(); time.sleep(2); continue
    d.tap(s["cx"], s["cy"]); new = set()
    for _ in range(20):
        time.sleep(1); new = files() - before
        if new: break
    time.sleep(2)
    if new:
        f = sorted(new)[-1]; adb("pull", f"{VD}/{f}", f"outputs/{tag}.mp4"); rec.update(device_file=f, result="saved")
    else: rec["result"] = "no_new_file"
    shot(f"outputs/{tag}_saved.png")
    for _ in range(3):
        if "ArtWork" in d.focus(): break
        d.back(); time.sleep(2)
    log.append(rec); json.dump(log, open("save_log.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1); print(json.dumps(rec, ensure_ascii=False), flush=True)
