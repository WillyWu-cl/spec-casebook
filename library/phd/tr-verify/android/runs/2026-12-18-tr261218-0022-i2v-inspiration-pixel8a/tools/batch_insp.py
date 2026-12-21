#!/usr/bin/env python3
"""batch_insp.py - submit one I2V generation per Kling 4.5 Inspiration (TR261218-0022).
Drives the phone through scripts/device-android.ts (Appium session of this run dir). For each item: push the chosen
photo(s) as newest gallery files, pick them, apply the Inspiration by its prompt prefix (accepting "Use Another
Inspiration?"), verify the prompt counter equals the Inspiration's full prompt length, read the balance, Generate,
confirm the My AI Artwork processing card, Create More, read the balance again. Appends one JSON line per attempt to
<outdir>/batch_log.jsonl. Usage: python batch_insp.py <run dir> <outdir> <plan.json> [start index]"""
import json, os, re, subprocess, sys, time
RUN, OUT, PLAN = sys.argv[1], sys.argv[2], sys.argv[3]
START = int(sys.argv[4]) if len(sys.argv) > 4 else 0
SERIAL = "42201JEKB02229"; HERE = os.path.dirname(os.path.abspath(__file__))
def D(*a, check=False):
    r = subprocess.run(["node", "scripts/device-android.ts", RUN, *a], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and r.returncode: raise RuntimeError(f"{a}: {r.stdout}{r.stderr}")
    return r.stdout
def els(f=""):
    out = []
    for l in D("els", f).splitlines():
        p = l.split(" | ")
        if len(p) < 5: continue
        try: x, y, w, h = map(int, p[4].split(",")[:4])
        except ValueError: continue
        out.append({"cls": p[0], "id": p[1], "text": p[2], "desc": p[3], "x": x, "y": y, "w": w, "h": h, "flags": " | ".join(p[5:])})
    return out
def one(f, key="id"):
    for e in els(f):
        if e[key] == f or (key == "id" and e["id"] == f): return e
    return None
def tapc(e): D("tap", str(e["x"] + e["w"] // 2), str(e["y"] + e["h"] // 2)); time.sleep(1.5)
def push(src, tag):
    subprocess.run(["bash", os.path.join(HERE, "push_newest.sh"), SERIAL, src, tag], capture_output=True)
def balance():
    e = one("remain_point_textview"); return int(e["text"]) if e and e["text"].isdigit() else None
def to_top():
    for _ in range(2): D("drag", "540", "450", "540", "1900", "300")
    time.sleep(1)
def ensure_page():
    for _ in range(3):
        if one("image_to_video_custom_model_btn") or one("image_to_video_custom_tab_scroll_view"): return True
        cm = one("create_more_btn")
        if cm: tapc(cm); time.sleep(2); continue
        D("back"); time.sleep(2)
    return bool(one("image_to_video_custom_tab_scroll_view"))
def ensure_model(name, switch_on):
    to_top()
    m = one("image_to_video_custom_model_name")
    if not m or m["text"] != name:
        D("id", "image_to_video_custom_model_btn"); time.sleep(1.5)
        D("scrollto", name, "540", "160", "2230"); D("lbl", name); time.sleep(2)
    sw = one("image_to_video_start_end_frame_switch")
    on = sw and " checked" in (" " + sw["flags"])
    if bool(on) != switch_on: D("id", "image_to_video_start_end_frame_switch"); time.sleep(1.5)
    sw = one("image_to_video_start_end_frame_switch")
    return one("image_to_video_custom_model_name")["text"], (" checked" in (" " + sw["flags"]))
def pick(box_id, src, tag, shot):
    to_top(); push(src, tag)
    b = one(box_id)
    if not b: return False
    tapc(b); time.sleep(2)
    if not one("PhotoRecyclerView"): return False
    D("tap", "150", "540"); time.sleep(3)
    D("shot", shot)
    return bool(one("image_to_video_custom_tab_scroll_view"))
def apply_insp(prefix, plen):
    to_top(); D("drag", "540", "1100", "540", "600", "400"); time.sleep(1)   # drag starts on the image area, not the prompt
    rv = one("image_to_video_inspiration_recycler_view")
    if not rv: return "no_row"
    y = rv["y"] + rv["h"] // 2
    for _ in range(4): D("drag", "200", str(y), "1000", str(y), "250")
    time.sleep(1)
    for _ in range(14):
        for e in els("inspiration_thumbnail"):
            if e["desc"].startswith(prefix[:60]) and e["x"] >= 85 and e["x"] + e["w"] <= 995:
                tapc(e); time.sleep(1)
                if one("right_button"): D("id", "right_button"); time.sleep(1.5)
                c = one("txtPromptLengthCounter")
                got = int(c["text"].split("/")[0]) if c else -1
                return "ok" if got == plen else f"counter_{got}_expected_{plen}"
        D("drag", "800", str(y), "450", str(y), "500"); time.sleep(1)
    return "not_found"
def main():
    plan = json.load(open(PLAN, encoding="utf-8"))
    log = open(os.path.join(OUT, "batch_log.jsonl"), "a", encoding="utf-8")
    for i, it in enumerate(plan[START:], START + 1):
        for att in range(1, 4):
            rec = {"idx": i, "name": it["name"], "mode": it["mode"], "attempt": att, "t0": time.strftime("%H:%M:%S")}
            try:
                if not ensure_page(): rec["err"] = "not_on_i2v"; raise StopIteration
                rec["model"], rec["switch"] = ensure_model("Kling 4.5 Preview", it["mode"] == "startend")
                tag = f"{i:02d}a{att}"
                if not pick("image_to_video_custom_first_frame_box", it["start"], tag + "s", f"{i:02d}_{it['slug']}_a{att}_start"):
                    rec["err"] = "pick_start_failed"; raise StopIteration
                if it["mode"] == "startend" and not pick("image_to_video_custom_last_frame_box", it["end"], tag + "e", f"{i:02d}_{it['slug']}_a{att}_end"):
                    rec["err"] = "pick_end_failed"; raise StopIteration
                rec["apply"] = apply_insp(it["prefix"], it["plen"])
                if rec["apply"] != "ok": rec["err"] = "apply_" + rec["apply"]; raise StopIteration
                cost = one("credit_cost"); rec["cost_shown"] = cost["text"] if cost else None
                opts = [e["desc"] for e in els() if "selected" in e["flags"] and e["desc"] in ("5", "10", "15", "Standard", "Pro", "Off", "On")]
                rec["options"] = opts
                rec["bal_before"] = balance()
                D("shot", f"{i:02d}_{it['slug']}_a{att}_ready")
                g = one("generate_btn")
                if not g or "disabled" in (one("content") or {"flags": "disabled"})["flags"]: rec["err"] = "generate_disabled"; raise StopIteration
                D("id", "generate_btn"); rec["t_generate"] = time.strftime("%H:%M:%S")
                card = None
                for _ in range(10):
                    time.sleep(2)
                    if one("create_more_btn"): card = True; break
                    t = D("texts")
                    if re.search(r"error|fail|insufficient|not enough|try again", t, re.I): rec["screen"] = t[:400]; break
                D("shot", f"{i:02d}_{it['slug']}_a{att}_artwork")
                t = D("texts")
                rec["artwork_has_prompt"] = it["prefix"][:40] in t
                rec["artwork_model"] = "Kling 4.5 Preview" in t
                if not card: rec["err"] = "no_artwork_page"; raise StopIteration
                D("id", "create_more_btn"); time.sleep(3)
                rec["bal_after"] = balance()
                rec["charged"] = (rec["bal_before"] - rec["bal_after"]) if rec["bal_before"] and rec["bal_after"] else None
                rec["status"] = "submitted"
            except StopIteration:
                rec["status"] = "attempt_failed"
            except Exception as ex:
                rec["status"] = "attempt_failed"; rec["err"] = f"exception: {ex}"
            rec["t1"] = time.strftime("%H:%M:%S")
            log.write(json.dumps(rec, ensure_ascii=False) + "\n"); log.flush()
            print(f"[{i}/{len(plan)}] {it['name']} a{att}: {rec['status']} {rec.get('err','')} cost={rec.get('cost_shown')} charged={rec.get('charged')}", flush=True)
            if rec["status"] == "submitted": break
            ensure_page()
main()
