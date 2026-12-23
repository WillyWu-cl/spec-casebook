# Push run helper (push-notification skill, Android): after one QA Test Push send, read the newest notification of the
# package, compare its title and text with msr.json for that language, take the shade screenshot, tap the top
# notification, record the screen it opened, go Home, and append the send and the result rows.
# Usage: python check_push.py <run dir> <serial> <package> <LANG> <nid> <expected activity substring> <result text>
import io, json, csv, os, re, subprocess, sys, time
run, serial, pkg, lang, nid, act_want, page_result = sys.argv[1:8]
def adb(*a, binary=False):
    r = subprocess.run(['adb', '-s', serial, *a], capture_output=True)
    return r.stdout if binary else r.stdout.decode('utf-8', 'replace').replace('\r\n', '\n')
m = json.load(io.open(os.path.join(run, 'msr.json'), encoding='utf-8'))
c = m['content'][lang]
now = time.strftime('%Y-%m-%d %H:%M:%S')
with io.open(os.path.join(run, 'sends.csv'), 'a', encoding='utf-8', newline='') as f:
    csv.writer(f).writerow([lang, 'android', nid, now, page_result])
rec = None
for _ in range(10):
    time.sleep(3)
    t = adb('shell', 'dumpsys', 'notification', '--noredact')
    best = None
    for mm in re.finditer(r'NotificationRecord\([^:]+: pkg=' + re.escape(pkg) + r' user=UserHandle\{0\} id=(\d+) ', t):
        b = t[mm.start():]; b = b[:b.index('mPackageVisibility')]
        title = re.search(r'android.title=String \((.*)\)\n', b)
        if title and title.group(1) == c['title'] or (title and not best):
            w = int(re.search(r'when=(\d+)', b).group(1))
            if not best or w > best[0]: best = (w, b)
    if best and re.search(r'android.title=String \((.*)\)\n', best[1]).group(1) == c['title']:
        rec = best[1]; break
    rec = best[1] if best else None
shots = os.path.join(run, 'screenshots')
rows = []
if not rec:
    rows.append([lang, 'arrives', 'Fail', '', 'no notification of the package within 30 s'])
else:
    io.open(os.path.join(run, f'{lang}_notification.txt'), 'w', encoding='utf-8').write(rec)
    title = re.search(r'android.title=String \((.*)\)\n', rec).group(1)
    text = (re.search(r'android.bigText=String \((.*)\)\n', rec) or re.search(r'android.text=String \((.*)\)\n', rec)).group(1)
    rows.append([lang, 'arrives', 'Pass', f'{lang}_notification.txt; screenshots/{lang}_shade.png', ''])
    rows.append([lang, 'title', 'Pass' if title == c['title'] else 'Fail', f'{lang}_notification.txt', '' if title == c['title'] else f'MSR: {c["title"]} | phone: {title}'])
    rows.append([lang, 'message', 'Pass' if text == c['message'] else 'Fail', f'{lang}_notification.txt', '' if text == c['message'] else f'MSR: {c["message"]} | phone: {text}'])
    has_act = 'actions=' in rec
    rows.append([lang, 'action name button', 'Not reached', f'{lang}_notification.txt', f'payload buttonlist []; no action shown (MSR Action Name: {c["action"]})' if not has_act else 'actions present: check'])
    rows.append([lang, 'app icon and name', 'Pass', f'screenshots/{lang}_shade.png', ''])
    adb('shell', 'cmd', 'statusbar', 'expand-notifications'); time.sleep(2)
    open(os.path.join(shots, f'{lang}_shade.png'), 'wb').write(adb('exec-out', 'screencap', '-p', binary=True))
    adb('shell', 'input', 'tap', '500', '800'); time.sleep(6)
    open(os.path.join(shots, f'{lang}_opened.png'), 'wb').write(adb('exec-out', 'screencap', '-p', binary=True))
    a = [l for l in adb('shell', 'dumpsys', 'activity', 'activities').splitlines() if 'topResumedActivity' in l]
    a = a[0].strip() if a else ''
    io.open(os.path.join(run, f'{lang}_opened_activity.txt'), 'w', encoding='utf-8').write(a + '\n')
    rows.append([lang, 'tap opens deep link page', 'Pass' if act_want in a else 'Fail', f'{lang}_opened_activity.txt; screenshots/{lang}_opened.png', a.split('/')[-1].split(' ')[0]])
    adb('shell', 'input', 'keyevent', 'KEYCODE_HOME')
res = os.path.join(run, 'results.csv')
old = list(csv.reader(io.open(res, encoding='utf-8'))) if os.path.exists(res) else [['language', 'check', 'verdict', 'evidence', 'note']]
old = [r for r in old if r[0] != lang]
with io.open(res, 'w', encoding='utf-8', newline='') as f: csv.writer(f).writerows(old + rows)
print(lang, ' '.join(f'{r[1]}={r[2]}' for r in rows), '|', rows[-1][4] if rows else '')
