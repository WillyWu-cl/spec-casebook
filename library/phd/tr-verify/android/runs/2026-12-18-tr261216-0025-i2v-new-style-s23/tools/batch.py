"""Per template: select in the Templates strip, verify selected, open settings, record
Duration / Video Quality / sound options and cost, Generate, read the Mixpanel line, back."""
import sys, os, json, time, subprocess, re
sys.path.insert(0, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts"))
from uiauto import Device
S = "RFCW2198L7B"; d = Device(S)
RUN = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAP = os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts/capture.py")
LOG = os.path.join(RUN, "batch_log.jsonl")

def shot(name):
    subprocess.run([sys.executable, CAP, os.path.join(RUN, name + ".png"), "--serial", S], capture_output=True)

def by_id(nodes, rid): return [n for n in nodes if n["id"] == rid]
def txt(nodes, rid):
    m = by_id(nodes, rid); return m[0]["text"] if m else None

def section_options(nodes, layout_id):
    lay = by_id(nodes, layout_id)
    if not lay: return None
    L = lay[0]; out = []
    for n in nodes:
        if n["id"] == "" and n["text"] and L["y1"] <= n["cy"] <= L["y2"] and n["x2"] - n["x1"] < 300:
            key = (n["text"], n["sel"])
            if not out or out[-1]["text"] != n["text"]:
                out.append({"text": n["text"], "selected": n["sel"]})
    return out

def find_tile(name):
    for direction in (None, "left", "left", "left", "right", "right", "right", "right", "right", "right", "right", "right"):
        if direction == "left": d.swipe(150, 1840, 950, 1840, 400); time.sleep(1.2)
        if direction == "right": d.swipe(900, 1840, 300, 1840, 400); time.sleep(1.2)
        nodes = d.dump()
        for n in by_id(nodes, "template_name_text_view"):
            if n["text"] == name and n["x1"] >= 0 and n["x2"] <= 1080 and n["x2"] - n["x1"] > 200:
                return n
    return None

def one(name, slug):
    rec = {"template": name, "t0": time.strftime("%H:%M:%S")}
    nodes = d.dump(); rec["balance_before"] = txt(nodes, "remain_point_textview")
    tile = find_tile(name)
    if not tile: rec["status"] = "tooling:item_not_found"; return rec
    d.tap(tile["cx"], tile["cy"] - 120); time.sleep(2)
    nodes = d.dump()
    sel = [n for n in by_id(nodes, "template_name_text_view") if n["text"] == name and n["sel"]]
    if not sel: rec["status"] = "tooling:not_selected"; return rec
    adj = by_id(nodes, "adjust_btn_image_view")
    if not adj: rec["status"] = "tooling:no_adjust_btn"; return rec
    d.tap(adj[0]["cx"], adj[0]["cy"]); time.sleep(2.5)
    nodes = d.dump()
    rec["duration_options"] = section_options(nodes, "image_to_video_duration_section_layout")
    rec["quality_options"] = section_options(nodes, "image_to_video_quality_section_layout")
    rec["sound_options"] = section_options(nodes, "image_to_video_bgm_section_layout")
    rec["credit_cost"] = txt(nodes, "credit_cost")
    shot(f"{slug}_settings")
    c = by_id(nodes, "closeEditBtn")
    if c: d.tap(c[0]["cx"], c[0]["cy"]); time.sleep(1.5)
    d.sh("logcat", "-c")
    g = by_id(d.dump(), "generate_btn")
    d.tap(g[0]["cx"], g[0]["cy"])
    for _ in range(15):
        time.sleep(2); nodes = d.dump()
        if by_id(nodes, "artwork_title_textview"): break
    else:
        shot(f"{slug}_after_generate_unknown"); rec["status"] = "no_artwork_page"
        rec["screen_text"] = [n["text"] for n in nodes if n["text"]][:30]; return rec
    shot(f"{slug}_after_generate")
    first = by_id(nodes, "template_name_text_view")
    rec["artwork_first_item"] = first[0]["text"] if first else None
    log = d.sh("logcat", "-d").stdout.decode("utf-8", "replace")
    lines = [l for l in log.splitlines() if "[PHD-A][Mixpanel]" in l and "ImageToVideo_Result_Generate" in l]
    rec["mixpanel_generate"] = lines[-1].split("[PHD-A][Mixpanel]: ", 1)[-1] if lines else None
    m = re.search(r"\{.*\}", rec["mixpanel_generate"] or "")
    if m:
        j = json.loads(m.group(0)); rec["logged_quality"] = j.get("quality"); rec["logged_style"] = j.get("used_style"); rec["logged_duration"] = j.get("duration")
    b = by_id(nodes, "back_btn"); d.tap(b[0]["cx"], b[0]["cy"]); time.sleep(3)
    rec["balance_after"] = txt(d.dump(), "remain_point_textview")
    rec["status"] = "submitted"; return rec

if __name__ == "__main__":
    items = json.loads(sys.argv[1])
    for name, slug in items:
        r = one(name, slug)
        print(f"[{name}] {json.dumps(r, ensure_ascii=False)}", flush=True)
        with open(LOG, "a", encoding="utf-8") as f: f.write(json.dumps(r, ensure_ascii=False) + "\n")
