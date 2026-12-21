#!/usr/bin/env python3
"""artwork_cards.py - scroll My AI Artwork > Image to Video and list every card (prompt start, model, status/time left).
Usage: python artwork_cards.py <run dir> [max cards]   -> prints JSON lines in list order (newest first)."""
import json, subprocess, sys, time
RUN = sys.argv[1]; MAX = int(sys.argv[2]) if len(sys.argv) > 2 else 25
def els():
    r = subprocess.run(["node", "scripts/device-android.ts", RUN, "els"], capture_output=True, text=True, encoding="utf-8", errors="replace").stdout
    return [l.split(" | ") for l in r.splitlines() if l.count(" | ") >= 4]
def D(*a): subprocess.run(["node", "scripts/device-android.ts", RUN, *a], capture_output=True)
for _ in range(6): D("drag", "540", "700", "540", "1900", "250")
cards, seen = [], set()
for _ in range(30):
    cur = {}
    rows = els()
    for p in rows:
        rid, txt = p[1], p[2]
        if rid == "pack_content":
            if cur.get("prompt"): cards.append(cur)
            cur = {}
        elif rid in ("template_ai_model_text_view", "template_name_text_view", "time_left_text_view", "processing_text_view", "duration_time_text_view", "create_date_text_view"):
            cur[{"template_ai_model_text_view": "model", "template_name_text_view": "prompt", "time_left_text_view": "left",
                 "processing_text_view": "processing", "duration_time_text_view": "dur", "create_date_text_view": "date"}[rid]] = txt
        elif rid and "fail" in rid.lower() or "retry" in txt.lower() or "error" in txt.lower():
            cur.setdefault("flags", []).append(f"{rid}:{txt}")
    if cur.get("prompt"): cards.append(cur)
    new = 0
    for c in cards:
        k = c["prompt"][:70]
        if k not in seen: seen.add(k); new += 1; print(json.dumps(c, ensure_ascii=False), flush=True)
    cards = []
    if len(seen) >= MAX: break
    D("drag", "540", "1900", "540", "900", "600"); time.sleep(1.2)
