"""Print the chip bar of each target tab. Start on See all."""
import sys, json; sys.path.insert(0, "tools")
src = open("tools/grid_enum.py", encoding="utf-8").read().split("out = {}")[0]; sys.argv = sys.argv[:1] + ["order/_t.json"]; exec(src)
tabs = [n["text"] for n in sorted([n for n in d.dump() if n["text"] and 225 < n["cy"] < 360], key=lambda n: n["cx"])]
for t in tabs: tap_text(t, 225, 360); print(t, chips(), flush=True)
