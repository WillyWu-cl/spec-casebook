#!/usr/bin/env python3
"""collect_results.py - for each plan item, open its My AI Artwork card (matched by prompt prefix), read the result page
(model, chips, prompt), Save the video, pull the new mp4 and cut 4 frames + a contact strip with ffmpeg.
Writes <outdir>/results.jsonl. Usage: python collect_results.py <run dir> <outdir> <plan.json> [only idx,idx]"""
import json, os, subprocess, sys, time
RUN, OUT, PLAN = sys.argv[1:4]; ONLY = set(map(int, sys.argv[4].split(","))) if len(sys.argv) > 4 else None
S = "42201JEKB02229"; FF = "ffmpeg"; env = dict(os.environ, MSYS_NO_PATHCONV="1")
def D(*a): return subprocess.run(["node", "scripts/device-android.ts", RUN, *a], capture_output=True, text=True, encoding="utf-8", errors="replace").stdout
def adb(*a): return subprocess.run(["adb", "-s", S, *a], capture_output=True, text=True, env=env).stdout.strip()
def rows():
    return [l.split(" | ") for l in D("els").splitlines() if l.count(" | ") >= 4]
def find_card(prefix):
    for _ in range(6): D("drag", "540", "700", "540", "1900", "250")
    for _ in range(25):
        for p in rows():
            if p[1] == "template_name_text_view" and p[2].startswith(prefix[:50]):
                x, y, w, h = map(int, p[4].split(",")[:4])
                if 450 < y < 2150: return (x + w // 2, y + 10)
        D("drag", "540", "1900", "540", "1000", "600"); time.sleep(1)
    return None
plan = json.load(open(PLAN, encoding="utf-8")); out = open(os.path.join(OUT, "results.jsonl"), "a", encoding="utf-8")
vdir = os.path.join(OUT, "videos"); os.makedirs(vdir, exist_ok=True)
for i, it in enumerate(plan, 1):
    if ONLY and i not in ONLY: continue
    rec = {"idx": i, "name": it["name"]}
    xy = find_card(it["prefix"])
    if not xy: rec["err"] = "card_not_found"
    else:
        D("tap", str(xy[0]), str(xy[1])); time.sleep(4)
        r = rows(); ids = {p[1]: p[2] for p in r if p[1]}
        rec["page"] = "result" if "save_btn" in ids else ("processing" if any("remaining" in p[2] for p in r) else "other")
        rec["model"] = ids.get("image_to_video_model_name"); rec["chips"] = [ids.get("image_to_video_chip_duration"), ids.get("image_to_video_chip_sound")]
        pt = ids.get("image_to_video_prompt_text_view", ""); rec["prompt_match"] = it["prompt"].startswith(pt[:60]) if pt else None
        rec["texts"] = [p[2] for p in r if p[2]][:12]
        D("shot", f"res_{i:02d}_{it['slug']}")
        if rec["page"] == "result":
            ref = adb("shell", "date", "+%s"); D("id", "save_btn"); time.sleep(8)
            f = adb("shell", f"find /sdcard/DCIM/PhotoDirector -name '*.mp4' -newermt '@{ref}'").splitlines()
            if f:
                loc = os.path.join(vdir, f"{i:02d}_{it['slug']}.mp4"); adb("pull", f[-1].strip(), loc); rec["video"] = f[-1].strip()
                probe = subprocess.run([FF, "-i", loc], capture_output=True, text=True).stderr
                import re
                m = re.search(r"Duration: (\S+),", probe); rec["duration"] = m.group(1) if m else None
                m = re.search(r"Video: .*?, (\d+x\d+)", probe); rec["res"] = m.group(1) if m else None
                rec["audio"] = "Audio:" in probe
                subprocess.run([FF, "-y", "-loglevel", "error", "-i", loc, "-vf", "fps=4/5,scale=-2:360,tile=4x1", "-frames:v", "1",
                                os.path.join(vdir, f"{i:02d}_{it['slug']}_strip.jpg")])
            else: rec["err"] = "save_no_file"
        D("back"); time.sleep(2)
    out.write(json.dumps(rec, ensure_ascii=False) + "\n"); out.flush()
    print(i, it["name"], rec.get("page"), rec.get("prompt_match"), rec.get("duration"), rec.get("res"), rec.get("audio"), rec.get("err", ""), flush=True)
