#!/usr/bin/env python3
"""ui.py - quick screen reader for this run: prints visible nodes (text/desc/id/bounds/selected).
Usage: python ui.py <serial> [filter]   (uses the new_ai_content_testing skill's uiauto.Device)"""
import os, sys
sys.path.insert(0, os.path.expanduser("~/.claude/skills/new_ai_content_testing/scripts"))
from uiauto import Device
d = Device(sys.argv[1]); flt = sys.argv[2].lower() if len(sys.argv) > 2 else ""
print("FOCUS", d.focus())
for n in d.dump():
    t, c, r = n["text"], n["desc"], n["id"]
    if not (t or c or (r and n["clickable"])): continue
    line = f"{r:30} | {t[:60]!r} | {c[:40]!r} | [{n['x1']},{n['y1']}][{n['x2']},{n['y2']}] {'SEL' if n['sel'] else ''}{'' if n['enabled'] else ' DIS'}"
    if flt in line.lower(): print(line)
