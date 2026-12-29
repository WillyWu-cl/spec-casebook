#!/usr/bin/env python3
"""Prints safe fields of the newest AI Music tasks from the app's task cache (it holds credentials: nothing else is printed or saved).
Serves TC-058, TC-059, TC-060, TC-063. Usage: python3 <run dir>/tools/task-fields.py [how many]"""
import json, pathlib, subprocess, sys
serial = (pathlib.Path(__file__).resolve().parents[1] / '.serial').read_text().strip()
p = '/sdcard/Android/data/com.cyberlink.powerdirector.DRA140225_01/files/AIMusicGenerator/Cache/ai_music_generator_task_cache.json'
tasks = json.loads(subprocess.check_output(['adb', '-s', serial, 'shell', 'cat', p], timeout=10))
for t in sorted((t for t in tasks if t.get('lyria3Run')), key=lambda t: -t['taskCreatedTimestamp'])[:int(sys.argv[1]) if len(sys.argv) > 1 else 1]:
    m = t['lyria3Run']
    print(dict(images=m['referenceImageCount'], promptChars=len(m['prompt']), songs=m['requestedSongCount'], seconds=m['durationSeconds'], result=[(s['status'], s['durationMillis']) for s in m['songs']]))
