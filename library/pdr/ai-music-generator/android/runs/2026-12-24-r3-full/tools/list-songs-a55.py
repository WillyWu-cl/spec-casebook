#!/usr/bin/env python3
"""Lists every song of My AI Music > Generated (task heading, title, length) by scrolling from the top to the end, without 「Manage」: it only
looks. Serves TC-155 (is every song of this run?). From count-songs-a55.py. Usage: tools/list-songs-a55.py > <file>  (「Generated」 open, list at
its top). Ends at the end of the list; screenshots J-list-<n>. Reads and scrolls only through scripts/device-android.ts."""
import pathlib, subprocess, time
run = pathlib.Path(__file__).resolve().parent.parent
repo = run.parents[5]
def dev(*a):
    return subprocess.run(['node', 'scripts/device-android.ts', str(run.relative_to(repo)), *a], cwd=repo, capture_output=True, text=True).stdout
def page():
    out, title = [], None
    for line in dev('els').splitlines():
        p = [x.strip() for x in line.split(' | ')]
        if len(p) < 5: continue
        if p[1] == 'tv_my_music_header_date': out.append(('##', p[2]))
        elif p[1] == 'tv_my_music_song_title': title = p[2]
        elif p[1] == 'tv_my_music_song_duration' and title: out.append((title, p[2])); title = None
    return out
rows, last, n = [], None, 0
for n in range(70):
    cur = page()
    dev('shot', f'J-list-{n}')
    if cur == last: break
    k = next((k for k in range(min(len(rows), len(cur)), 0, -1) if rows[-k:] == cur[:k]), 0)
    if rows and not k: print(f'!! no overlap at read {n}')
    rows += cur[k:]; last = cur
    dev('fingerdrag', '500', '1900', '500', '1000', '12'); time.sleep(1)
for r in rows: print(*r, sep=' | ')
print(sum(r[0] != '##' for r in rows), 'songs in', sum(r[0] == '##' for r in rows), 'groups,', n, 'reads')
