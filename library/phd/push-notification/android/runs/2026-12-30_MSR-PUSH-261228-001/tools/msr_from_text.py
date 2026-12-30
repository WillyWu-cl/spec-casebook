# Push run helper: writes msr.json from the MSR page's text (get_page_text of 「Localized Content」) as this session's
# transcript holds it, so no language is retyped. Usage: python msr_from_text.py <transcript.jsonl> <runs dir>
import io, json, re, sys
tr, R = sys.argv[1:3]; found = {}
def walk(o):
    if isinstance(o, str): yield o
    elif isinstance(o, list):
        for v in o: yield from walk(v)
    elif isinstance(o, dict):
        for v in o.values(): yield from walk(v)
for line in io.open(tr, encoding='utf-8'):
    if 'Localized Content (shared' not in line: continue
    for s in walk(json.loads(line)):
        for m in re.finditer(r'Form No: \n(MSR-PUSH-\d+-\d+)\n(.*?)\nQA Test Push', s, re.S): found.setdefault(m.group(1), m.group(2))
info = {'MSR-PUSH-261228-002': 'TR261229-0038', 'MSR-PUSH-261228-001': 'TR261229-0043'}
for n, t in info.items():
    b = found[n]; g = lambda p: re.search(p, b).group(1).strip()
    c = {m.group(1): dict(name=m.group(2), title=m.group(3), message=m.group(4), action=m.group(5)) for m in
         re.finditer(r'^([A-Z]{3})\n(.+)\n(?:required|optional)\n(.+)\n(.+)\nAction Name\n(.+)$', b, re.M)}
    d = dict(msr=n, url='https://ecl.cyberlink.com/IF3/msr/BPM/FormView/' + n, reason=g(r'Reason\n(.+)'), status='QA Testing',
      publish_twn=g(r'Publish Date \(TWN\)\n(.+)'), platform='android', sub_msr=n + '_0001', tr=t, deeplink=g(r'Android: (\S+)'), image=None,
      phone=dict(model='Samsung S23 (SM-S9110, Android 16)', serial='RFCW2198L7B', app='20.20.0 (90202000)'), content=c)
    io.open(f'{R}/2026-12-30_{n}/msr.json', 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
    print(n, d['reason'], d['deeplink'], len(c), ' '.join(c))
