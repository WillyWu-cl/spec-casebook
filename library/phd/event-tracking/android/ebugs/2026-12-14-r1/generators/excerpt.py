"""Log excerpt helper for the event-tracking R1 eBug batch.

Usage (from anywhere): python excerpt.py "<YYYY-MM-DD HH:MM:SS>" "<YYYY-MM-DD HH:MM:SS>" "<regex>" [--sinks uma|both]
Reads every logcat-*.txt pulled for run 2026-12-14-r1 (../../../runs/2026-12-14-r1/logs/*/), keeps the
[PHD-A][UMA] (and, with --sinks both, [PHD-A][Mixpanel]) lines and the [setCurFrom] lines inside the window whose
text matches <regex>, drops duplicates (a line appears in both the buffer and the live capture), and prints them in
time order. Lines are scrubbed for tokens / signed URLs. Used by build.py; logs themselves stay out of git.
"""
import glob, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
RUN = os.path.normpath(os.path.join(HERE, '..', '..', '..', 'runs', '2026-12-14-r1', 'logs'))
SCRUB = [(re.compile(r'(?i)(bearer\s+)[A-Za-z0-9._\-]+'), r'\1<scrubbed>'),
         (re.compile(r'(?i)((?:token|authorization|signature|sig|x-amz-[a-z-]+)=)[^&\s"]+'), r'\1<scrubbed>')]

_cache = None
def lines():
    global _cache
    if _cache is None:
        seen, out = set(), []
        for f in sorted(glob.glob(os.path.join(RUN, '*', 'logcat-*.txt'))):
            with open(f, encoding='utf-8', errors='replace') as fh:
                for l in fh:
                    if '[PHD-A][' not in l:
                        continue
                    if not ('[UMA]' in l or '[Mixpanel]' in l or 'setCurFrom' in l):
                        continue
                    key = re.sub(r'\s+', ' ', l.strip())
                    if key in seen:
                        continue
                    seen.add(key)
                    out.append(l.rstrip('\n'))
        out.sort(key=lambda s: s[:23])
        _cache = out
    return _cache

def excerpt(start, end, regex, sinks='uma'):
    rx = re.compile(regex)
    res = []
    for l in lines():
        t = l[:19]
        if t < start or t > end:
            continue
        if sinks == 'uma' and '[Mixpanel]' in l:
            continue
        if not rx.search(l):
            continue
        for p, r in SCRUB:
            l = p.sub(r, l)
        res.append(l)
    return res

if __name__ == '__main__':
    a = sys.argv[1:]
    sinks = 'both' if '--sinks' in a and a[a.index('--sinks') + 1] == 'both' else 'uma'
    for l in excerpt(a[0], a[1], a[2], sinks):
        print(l)
