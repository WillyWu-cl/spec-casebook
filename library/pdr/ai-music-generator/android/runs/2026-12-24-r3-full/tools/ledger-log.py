#!/usr/bin/env python3
"""Lists today's Credit Details records from the run's logcat captures (getCreditHistory), newest first, with the session id (sid) each was
charged under, so a charge of another device on the shared account can be told apart. Serves TC-059, TC-216.
Lines of the same second and amount print once, and logcat cuts each record after about 15 lines: count from the Credit Details page.
Usage: python3 <run dir>/tools/ledger-log.py [YYYY-MM-DDTHH:MM in UTC, oldest to show]"""
import glob, pathlib, re, sys
run = pathlib.Path(__file__).resolve().parents[1]; since = sys.argv[1] if len(sys.argv) > 1 else '2026-12-24T00'
seen = {}
for f in glob.glob(str(run / 'logs/*/logcat-*.txt')) + glob.glob(str(run / 'logs/.live/logcat-*.txt')):
    for line in open(f, errors='replace'):
        if 'getCreditHistory' not in line: continue
        for r in re.findall(r'RecordItem\(([^)]*)\)', line):
            g = lambda k: (re.search(k + r'=([^,]*)', r) or [None, '?'])[1]
            t = g('createTime')
            if t >= since: seen[(t, g('sid'), g('creditUsage'), g('actionId'), g('category'))] = seen.get((t, g('sid')), 0) + 1
for k in sorted(seen, reverse=True): print(*k)
