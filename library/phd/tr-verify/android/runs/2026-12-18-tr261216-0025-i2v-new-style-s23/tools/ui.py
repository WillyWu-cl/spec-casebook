"""Tiny CLI over uiauto: ui.py dump | tap <x> <y> | tapt <text> | tapid <id-suffix> | shot <name>"""
import sys, os, subprocess, time
sys.path.insert(0, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts"))
from uiauto import Device
S = "RFCW2198L7B"; d = Device(S)
RUN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def show():
    for n in d.dump():
        t = n.get("text") or n.get("desc") or ""
        rid = n["id"]
        if t or rid:
            print(f"{rid[:40]:40} | {t[:60]:60} | {n['x1']},{n['y1']},{n['x2']},{n['y2']} {'SEL' if n['sel'] else ''}{'' if n['enabled'] else ' DIS'}")
def find(pred):
    for n in d.dump():
        if pred(n): return n
cmd = sys.argv[1]
if cmd == "dump": show()
elif cmd == "tap": d.tap(sys.argv[2], sys.argv[3])
elif cmd in ("tapt", "tapid"):
    key = sys.argv[2]
    n = find(lambda n: ((n.get("text") or n.get("desc") or "") == key) if cmd == "tapt" else n["id"] == key)
    if not n: print("NOT FOUND", key); sys.exit(1)
    x, y = n["cx"], n["cy"]
    d.tap(x, y); print("tapped", key, x, y)
elif cmd == "shot":
    subprocess.run([sys.executable, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts/capture.py"), os.path.join(RUN, sys.argv[2] + ".png"), "--serial", S])
