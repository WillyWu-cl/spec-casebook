#!/usr/bin/env python3
"""Puts the verdicts of voice-check.py (files/voice-check.txt, REQ-007) on TC-068 to TC-105 through run-log.ts set. Run only between segments
(run-log has no lock). A row passes only when the voice is clear and as asked. Running it twice changes nothing.
Usage, from the repo root: python3 <run dir>/tools/apply-voice-check.py [--dry]"""
import csv, os, re, subprocess, sys
R = os.path.relpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
V = {re.search(r'TC-\d+', l)[0]: l.split(' ', 1)[1].strip() for l in open(R + '/files/voice-check.txt')}
HI = 'Language: Hindi, as asked: it leads most windows and the words read as sensible Hindi, not as English.'
LANG = {'TC-084': HI, 'TC-085': HI, 'TC-093': 'Language: Malay, as asked: jom, hujung and gelak ketawa are Malay words, not Indonesian ones.',
        'TC-092': 'Language: Malay, as asked, by the sense of the words: 「Dalam kereta」 with 「Jalan raya di depan kita」 (in the car, the road ahead) fits Malay, while kereta is a train in Indonesian; the least certain of the four, no word in it is Malay only.'}
for x in list(csv.DictReader(open(R + '/results.csv', encoding='utf-8-sig'))):
    i = x['ID']; n = int(i[3:])
    if not 68 <= n <= 105 or 'REQ-007' in x['Actual']: continue
    want = 'female' if n % 2 == 0 else 'male'; got = V[i].split()[0]
    assert x['Result'] == 'Inconclusive' and re.search(rf'「Vocal」 on, {want.capitalize()},', x['Actual']), i
    if got != want: print(i, 'LEFT OPEN', V[i]); continue
    m = re.match(r'^[^.]*\bopen\b[^.]*\.\s*', x['Actual']); assert m, i
    body = x['Actual'][m.end():].replace('Not settled: the singer.', 'Pitch reading:')
    head = f'As expected: the singer is {want}, as asked, decided by tools/voice-check.py (REQ-007), not by ear: {V[i]}.' + (' ' + LANG[i] if i in LANG else '')
    ev = [e for e in re.split(r'[;\s|]+', x['Evidence']) if e]
    print(i, 'Pass', len(ev), '|', m[0].strip(), '|', head[:150] if n > 69 else head + ' ' + body)
    if '--dry' not in sys.argv: subprocess.run(['node', 'scripts/run-log.ts', R, 'set', i, 'Pass', head + ' ' + body, *(ev + ['files/voice-check.txt'])], check=True, stdout=subprocess.DEVNULL)
