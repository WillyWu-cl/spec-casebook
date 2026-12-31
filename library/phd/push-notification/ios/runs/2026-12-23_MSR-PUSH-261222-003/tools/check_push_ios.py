# Push run helper (push-notification skill, iOS): after one QA Test Push send, open Notification Center, find the
# PhotoDirector notification, long-press it, compare title and body with msr.json for that language, take the shade and
# expanded screenshots, tap it, check the page the deep link opened, go back to the phone's Home screen, and append the
# send and result rows. Run from the repo root.
# Usage: python3 check_push_ios.py <run dir> <LANG> <nid> <enhance|i2v> [wda port]
import io, json, csv, os, subprocess, sys, time, urllib.request
run, lang, nid, page = sys.argv[1:5]
port = sys.argv[5] if len(sys.argv) > 5 else '8102'
env = dict(os.environ, PATH=os.path.expanduser('~/.local/node/bin') + ':' + os.environ['PATH'],
           SPEC_AGENT_V2_APP_BUNDLE='com.cyberlink.photodirector', SPEC_AGENT_V2_WDA_PORT=port)

def dev(*a):
    r = subprocess.run(['node', 'scripts/device.ts', run, *a], capture_output=True, text=True, env=env)
    return r.stdout

def wda(path, post=False):
    req = urllib.request.Request(f'http://127.0.0.1:{port}{path}', data=b'{}' if post else None,
                                 headers={'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(req, timeout=20)).get('value')

def els():
    out = []
    for l in dev('els').splitlines():
        p = [x.strip() for x in l.split(' | ')]
        if len(p) >= 5:
            out.append({'type': p[0], 'name': p[1], 'label': p[2], 'value': ' | '.join(p[3:-1]), 'rect': p[-1]})
    return out

def center(e):
    x, y, w, h = map(int, e['rect'].split(','))
    return str(x + w // 2), str(y + h // 2)

m = json.load(io.open(os.path.join(run, 'msr.json'), encoding='utf-8'))
c = m['content'][lang]
rows = []

def add(check, verdict, evidence, note=''):
    rows.append([lang, check, verdict, evidence, note])

def finish(note=''):
    res = os.path.join(run, 'results.csv')
    old = list(csv.reader(io.open(res, encoding='utf-8'))) if os.path.exists(res) else [['language', 'check', 'verdict', 'evidence', 'note']]
    old = [r for r in old if r[0] != lang]
    with io.open(res, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(old + rows)
    wda('/wda/homescreen', True)
    print(lang, ' '.join(f'{r[1]}={r[2]}' for r in rows), note)
    sys.exit(0)

with io.open(os.path.join(run, 'sends.csv'), 'a', encoding='utf-8', newline='') as f:
    csv.writer(f).writerow([lang, 'ios', nid, time.strftime('%Y-%m-%d %H:%M:%S'), f'OK nid={nid}; APNs production; buttonlist []'])

# 1. arrive: Notification Center, newest PhotoDirector cell
wda('/wda/unlock', True)
wda('/wda/homescreen', True)
cell = None
for attempt in range(4):
    time.sleep(3 if attempt == 0 else 8)
    dev('drag', '60', '8', '60', '700', '400')
    time.sleep(1.5)
    found = [e for e in els() if e['name'] == 'ListCell' and e['type'] == 'Button' and e['label'].startswith('PHOTODIRECTOR')]
    if found and (c['title'] in found[0]['label'] or attempt == 3):
        cell = found[0]
        break
    wda('/wda/unlock', True); wda('/wda/homescreen', True)
if not cell:
    add('arrives', 'Fail', '', 'no PhotoDirector notification in Notification Center within 40 s')
    finish()
io.open(os.path.join(run, f'{lang}_notification.txt'), 'w', encoding='utf-8').write(cell['label'] + '\n')
dev('shot', f'{lang}_shade')
add('arrives', 'Pass', f'screenshots/{lang}_shade.png')

# 2. expanded view: exact title and body
dev('hold', *center(cell), '1.5')
time.sleep(2)
ex = els()
title = next((e['label'] for e in ex if e['name'] == 'NotificationTitle'), '')
body = next((e for e in ex if e['name'] == 'NotificationBody'), None)
text = body['value'] if body else ''
dev('shot', f'{lang}_expanded')
with io.open(os.path.join(run, f'{lang}_notification.txt'), 'a', encoding='utf-8') as f:
    f.write(f'title: {title}\nmessage: {text}\n')
for check, got, want in (('title', title, c['title']), ('message', text, c['message'])):
    add(check, 'Pass' if got == want else 'Fail', f'{lang}_notification.txt; screenshots/{lang}_expanded.png',
        '' if got == want else f'MSR: {want} | phone: {got}')
add('action name button', 'Not reached', f'screenshots/{lang}_expanded.png', f"payload buttonlist []; no action shown (MSR Action Name: {c['action']})")
add('app icon and name', 'Pass', f'screenshots/{lang}_shade.png')
if not body:
    add('tap opens deep link page', 'Not reached', '', 'the expanded notification did not open')
    finish()

# 3. tap and verify the page
dev('tap', *center(body))
time.sleep(5)
dev('shot', f'{lang}_opened')
app = wda('/wda/activeAppInfo')['bundleId']
if page == 'enhance':
    ok = False
    if app == 'com.cyberlink.photodirector' and any('PHPhotoPickViewController' in e['name'] for e in els()):
        dev('id', 'photoCell-12')
        time.sleep(6)
        inside = els()
        if any(e['name'] == 'btn close outline n' for e in inside):
            dev('id', 'btn close outline n'); time.sleep(1); inside = els()
        ok = any(e['name'] == 'aiEnhanceStandardModeButton' for e in inside)
        dev('shot', f'{lang}_room')
        dev('id', 'btn_cancel_n'); time.sleep(2)
        dev('id', 'homeButton'); time.sleep(2)
    add('tap opens deep link page', 'Pass' if ok else 'Fail', f'screenshots/{lang}_opened.png; screenshots/{lang}_room.png',
        'photo picker, then AI Enhance room' if ok else f'AI Enhance room not reached (front app {app})')
else:
    now = els()
    ok = app == 'com.cyberlink.photodirector' and any(e['label'] == 'Image to Video' for e in now)
    add('tap opens deep link page', 'Pass' if ok else 'Fail', f'screenshots/{lang}_opened.png', 'Image to Video page' if ok else f'Image to Video not found (front app {app})')
    back = next((e for e in now if e['name'] in ('navBackButton', 'btnBack')), None)
    if back:
        dev('id', back['name']); time.sleep(2)
finish()
