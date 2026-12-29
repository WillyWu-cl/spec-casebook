#!/usr/bin/env python3
"""Lists every task of the app's AI Music task cache with the run's own Generate press it belongs to (waits.jsonl), so R3-k knows whether a
task was not made on this phone in this run. The cache holds credentials: only safe fields are printed, nothing is saved.
Serves TC-155. Usage: python3 <run dir>/tools/tasks-vs-run.py"""
import datetime as dt, json, pathlib, subprocess
run = pathlib.Path(__file__).resolve().parents[1]
p = '/sdcard/Android/data/com.cyberlink.powerdirector.DRA140225_01/files/AIMusicGenerator/Cache/ai_music_generator_task_cache.json'
tasks = json.loads(subprocess.check_output(['adb', '-s', (run / '.serial').read_text().strip(), 'shell', 'cat', p], timeout=10))
waits = [json.loads(l) for l in open(run / 'waits.jsonl')]
starts = [(dt.datetime.fromisoformat(w['at'].replace('Z', '+00:00')).timestamp(), w['case']) for w in waits if w['what'] == 'start']
used, total = set(), 0
for t in sorted(tasks, key=lambda t: t['taskCreatedTimestamp']):
    ts = t['taskCreatedTimestamp']; ts = ts / 1000 if ts > 1e11 else ts
    m = t.get('lyria3Run'); n = len(t.get('downloadedResult') or {}); total += n
    near = min(range(len(starts)), key=lambda i: abs(starts[i][0] - ts)); gap = ts - starts[near][0]
    ok = abs(gap) < 40 and near not in used
    if ok: used.add(near)
    res = [s['status'] for s in m['songs']] if m else [t['applyResult']['status']]
    name = (m['prompt'] if m else ', '.join(x['name'] for x in t['tags']))[:44].replace('\n', ' ')
    print(dt.datetime.fromtimestamp(ts).strftime('%m-%d %H:%M:%S'), starts[near][1] if ok else '??', f'{gap:+.0f}s', 'legacy' if not m else '', n, 'songs', set(res), '|', name)
print(len(tasks), 'tasks,', total, 'songs kept; presses with no task:', [starts[i][1] for i in range(len(starts)) if i not in used])
