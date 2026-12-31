"""List the visible My AI Artwork video cards (name, state)."""
import sys; sys.path.insert(0, "tools")
from i2v_lib import *


def cards(d):
    ns = d.dump(); out = []
    for c in [n for n in ns if n["id"] == "pack_preview_description_and_image_layout"]:
        ins = [n for n in ns if c["y1"] <= n["cy"] <= c["y2"]]
        g = lambda i: next((n["text"] for n in ins if n["id"] == i), None)
        out.append({"name": g("template_name_text_view"), "proc": g("processing_text_view"), "dur": g("duration_time_text_view"),
                    "left": g("time_left_text_view"), "date": g("create_date_text_view"), "cy": c["cy"], "y1": c["y1"], "y2": c["y2"]})
    return out


if __name__ == "__main__":
    for c in cards(Device(SER)): print(c)
