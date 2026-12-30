#!/usr/bin/env python3
# Reads every filed ticket back and compares it with upload_filing/bodies.json, files downloaded and hashed.
import json, os, sys, hashlib, re
H = os.path.dirname(os.path.abspath(__file__)); U = os.path.join(H, '../upload_filing')
sys.path.insert(0, os.path.join(H, '../../../../../../../.claude/skills/ebug-tr-filer/scripts')); import ecl_if3 as e
b = json.load(open(U + '/bodies.json')); L = json.load(open(U + '/filed_formcodes.json'))
n = lambda t: re.sub(r'\s+', ' ', t).strip()
for k, v in L.items():
    c = v['FormCode']; w = b[k]
    r = e.query('TSR.EbugLogAndData', [{'field': 'FormCode', 'term': {'querys': [c]}}], page_size=10)[0]; d = r['DataJSON']; d = json.loads(d) if isinstance(d, str) else d
    chk = {'title': d.get('ShortDescription') == w['short'], 'creator': d.get('Creator'), 'tr': d.get('ParentTRCode'), 'build': f"{d.get('Version')}.{d.get('BuildNo')}", 'sev': (d.get('Severity'), w['sev']), 'owner': (d.get('BugBelong'), w['belong']), 'template': d.get('TemplateName'), 'repro': (d.get('ReproduceOut'), d.get('ReproduceTimes'))}
    x = d.get('DescribeIssue') or ''; chk['desc_exact'] = x == w['desc']; chk['desc_ws'] = n(x) == n(w['desc']); chk['desc_plain'] = n(e.strip_html(x)) == n(w['desc']) if hasattr(e, 'strip_html') else None
    fs = e._upload_files(d); chk['files'] = sorted(e._file_name(f) for f in fs) == sorted(w['files']); chk['n'] = len(fs)
    print(c, w['iss'], json.dumps(chk, ensure_ascii=False)); 
    if '-v' in sys.argv: print(x[:6000]); print(fs[0] if fs else None)
import urllib.request, urllib.parse
ok, bad = 0, 0
for v in L.values():
    for f in e._page_files([v['FormCode']])[v['FormCode']]:
        u = 'https://ecl.cyberlink.com' + e.DOWNLOAD_PATH.format(key=urllib.parse.quote(f['objectKey']))
        d = urllib.request.urlopen(urllib.request.Request(u, headers={'Authorization': 'Bearer ' + os.environ['ECL_TOKEN']}), timeout=60).read()
        same = d == open(os.path.join(U, f['displayName']), 'rb').read(); ok += same; bad += not same
        if not same: print('DIFF', v['FormCode'], f['displayName'], len(d))
print('files identical', ok, 'different', bad)
