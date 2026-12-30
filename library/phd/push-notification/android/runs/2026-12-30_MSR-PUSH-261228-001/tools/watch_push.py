# Push run helper (push-notification skill, Android). From check_push.py of 2026-12-23, changed: it waits for each
# language's push in the order given, counts only a notification posted after the previous one was finished, taps it
# where uiautomator finds its title (no fixed coordinates), and records the screen before and after. Icon, name and
# opened page are judged from the screenshots afterwards. One line per language in observed.csv.
# Usage: python watch_push.py <run dir> <serial> <package> <seconds to wait per push> <LANG> [<LANG> ...]
import csv, html, io, json, os, re, subprocess, sys, time
run, serial, pkg, limit = sys.argv[1:5]; langs = sys.argv[5:]
def adb(*a, binary=False):
    r = subprocess.run(['adb', '-s', serial, *a], capture_output=True)
    return r.stdout if binary else r.stdout.decode('utf-8', 'replace').replace('\r\n', '\n')
def top():
    m = re.search(r'topResumedActivity=\S+ u0 (\S+)', adb('shell', 'dumpsys', 'activity', 'activities')); return m.group(1) if m else ''
def records():
    t = adb('shell', 'dumpsys', 'notification', '--noredact'); out = []
    for m in re.finditer(r'NotificationRecord\([^\n]*pkg=' + re.escape(pkg) + ' ', t):
        b = t[m.start():]; e = b.find('mPackageVisibility'); b = b[:e] if e > 0 else b[:6000]
        w = re.search(r'\bwhen=(\d+)', b); ti = re.search(r'android\.title=String \((.*)\)\n', b)
        if ti: out.append((int(w.group(1)) if w else 0, ti.group(1), b))
    return out
def shot(name): open(os.path.join(run, 'screenshots', name + '.png'), 'wb').write(adb('exec-out', 'screencap', '-p', binary=True))
def find(title):
    adb('shell', 'uiautomator', 'dump', '/sdcard/ui.xml')
    for m in re.finditer(r'<node [^>]*?text="([^"]*)"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', adb('exec-out', 'cat', '/sdcard/ui.xml')):
        if html.unescape(m.group(1)).strip() == title.strip(): v = [int(x) for x in m.groups()[1:]]; return (v[0] + v[2]) // 2, (v[1] + v[3]) // 2
content = json.load(io.open(os.path.join(run, 'msr.json'), encoding='utf-8'))['content']
def row(*r):
    p = os.path.join(run, 'observed.csv'); new = not os.path.exists(p)
    with io.open(p, 'a', encoding='utf-8', newline='') as f:
        w = csv.writer(f)
        if new: w.writerow(['language', 'arrived', 'title_ok', 'message_ok', 'has_action', 'has_picture', 'screen_before', 'screen_after', 'phone_title', 'phone_message'])
        w.writerow(r)
    print(*r[:8], sep=' | ', flush=True)
for lang in langs:
    c = content[lang]
    adb('shell', 'cmd', 'statusbar', 'collapse'); adb('shell', 'input', 'keyevent', 'KEYCODE_HOME'); time.sleep(1)
    since = int(adb('shell', 'date', '+%s%3N').strip()); before = top(); print(lang, 'ready', time.strftime('%H:%M:%S'), flush=True)
    rec = None; end = time.time() + float(limit)
    while time.time() < end and not rec:
        n = [r for r in records() if r[0] >= since - 1000]; rec = max(n) if n else None
        if not rec: time.sleep(1.5)
    if not rec: row(lang, 'NO', '', '', '', '', before, '', '', ''); print('STOP: no push for', lang, flush=True); sys.exit(2)
    when, title, b = rec
    io.open(os.path.join(run, f'{lang}_notification.txt'), 'w', encoding='utf-8', newline='\n').write(b)
    bt = re.search(r'android\.bigText=String \((.*)\)\n', b) or re.search(r'android\.text=String \((.*)\)\n', b); text = bt.group(1) if bt else ''
    adb('shell', 'cmd', 'statusbar', 'expand-notifications'); time.sleep(2); shot(lang + '_shade')
    p = find(title); after = 'title not found in the shade'
    if p:
        adb('shell', 'input', 'swipe', str(p[0]), str(p[1]), str(p[0]), str(p[1] + 400), '400'); time.sleep(1.5); shot(lang + '_expanded')
        p = find(title) or p; adb('shell', 'input', 'tap', str(p[0]), str(p[1])); time.sleep(7); shot(lang + '_opened'); after = top()
    io.open(os.path.join(run, f'{lang}_opened_activity.txt'), 'w', encoding='utf-8', newline='\n').write(f'before send: {before}\nafter tap: {after}\n')
    row(lang, time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(when / 1000)), title == c['title'], text == c['message'], 'actions=' in b, 'android.picture' in b, before, after, title, text)
    if title != c['title'] or text != c['message']: print('MISMATCH, order may be off:', lang, flush=True)
adb('shell', 'input', 'keyevent', 'KEYCODE_HOME'); print('DONE', flush=True)
