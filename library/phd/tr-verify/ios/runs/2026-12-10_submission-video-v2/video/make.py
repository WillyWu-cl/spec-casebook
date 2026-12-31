# Builds the captioned, tap-marked video from raw.mkv + captions.jsonl + steps.jsonl + gaps.jsonl + taps.jsonl.
# Run: python3 make.py   (from this folder)
#   gaps.jsonl: {"a"} .. {"b"} = idle time between command chunks (cut out); {"wa"} .. {"wb"} = a wait (sped up);
#   {"fade"} = the cut that follows is a section break (fade out, fade in).
import json, datetime, subprocess, os

FF = os.path.expanduser('~/.spec-agent-v2/tools/ffmpeg')
HERE = os.path.dirname(os.path.abspath(__file__))
RUN = os.path.dirname(HERE)
T0 = 1796883058.489          # wallclock of the first recorded frame (raw.mkv start)
INTRO = 6.0                  # title card seconds (before the overall speed-up)
SCALE = 1.5                  # phone points -> output px (320x693 pt -> 480x1040 px)
PX, PY = 240, 20             # phone position in the 1920x1080 frame
WAIT_SPEED = 4               # waits for the server
OVERALL = 1.25               # whole video speed (user request 2026-12-10)
BUILD = '2612101227'
NPART1 = 16

def ts(s):
    s = max(0, s); h = int(s // 3600); m = int(s % 3600 // 60)
    return f'{h}:{m:02d}:{s % 60:05.2f}'

def iso(t):
    return datetime.datetime.fromisoformat(t.replace('Z', '+00:00')).timestamp()

def load(name):
    return [json.loads(l) for l in open(os.path.join(HERE, name)) if l.strip()]

RENAME = {'Select the first Portrait template': 'Select template',   # user requests 2026-12-10
          'Leave the template and go to Custom': '', 'Back to the studio': ''}   # '' = no caption (navigation)
caps = [(c['t'] - T0, RENAME.get(c['text'], c['text'])) for c in load('captions.jsonl')]
END = caps[-1][0]
caps = caps[:-1]
merged = []
for t, x in caps:
    if merged and merged[-1][1] == x: continue
    merged.append((t, x))
caps = merged
steps = [(s['t'] - T0, s['n'], s['name']) for s in load('steps.jsonl')]

cuts, waits, fades, a, wa = [], [], [], None, None
for g in load('gaps.jsonl'):
    if 'a' in g: a = g['a'] - T0
    elif 'b' in g and a is not None: cuts.append((a, g['b'] - T0)); a = None
    elif 'wa' in g: wa = g['wa'] - T0
    elif 'wb' in g and wa is not None:
        if g['wb'] - T0 - wa > 3: waits.append((wa, g['wb'] - T0))
        wa = None
    elif 'fade' in g: fades.append(g['fade'] - T0)
# idle waits while picking the celebrity photo (user request 2026-12-10): the photo-tips sheet, the album loading
cuts += [(37.8, 43.6), (44.9, 47.2), (48.6, 53.8), (56.4, 59.4)]
cuts.sort()

def col(text):
    if text.startswith('Blocked'): return '&H5F5AFF&'
    if text.startswith(('Accepted', 'The artwork is ready', 'The feedback is sent', 'Credits are refunded')):
        return '&H84DC3D&'
    return '&HFFFFFF&'

ev = []
def dlg(a, b, style, text, layer=0):
    ev.append(f'Dialogue: {layer},{ts(a + INTRO)},{ts(b + INTRO)},{style},,0,0,0,,{text}')

# title card
for y, size, txt, c in [
        (300, 84, 'Content Filtering & Reporting Demo Video', '&HFFFFFF&'),
        (430, 56, f'PhotoDirector for iOS  ·  Version 20.16.6  ·  Build {BUILD}', '&H6FB4FF&'),
        (520, 48, 'The build submitted for App Store review', '&HFFFFFF&'),
        (640, 40, 'Recorded 2026-12-10 14:10 (UTC+8)  ·  iPhone 15, iOS 17.6.1', '&HC8C8C8&')]:
    ev.append(f'Dialogue: 5,{ts(0)},{ts(INTRO)},Title,,0,0,0,,{{\\an8\\pos(960,{y})\\fs{size}\\1c{c}\\fad(300,300)}}{txt}')

dlg(0, END, 'Head', f'{{\\an7\\pos(860,90)}}PhotoDirector iOS 20.16.6 (build {BUILD})  ·  App Store review build')
for i, (t, text) in enumerate(caps):
    nxt = caps[i + 1][0] if i + 1 < len(caps) else END
    if not text: continue
    st = [s for s in steps if s[0] <= t + 0.5]
    if st:
        n, name = st[-1][1], st[-1][2]
        if n <= NPART1:
            dlg(t, nxt, 'Step', f'{{\\an7\\pos(860,300)}}PART 1  ·  STEP {n} / {NPART1}')
            dlg(t, nxt, 'Sub', f'{{\\an7\\pos(860,360)}}Content filtering and reporting')
        else:
            dlg(t, nxt, 'Step', f'{{\\an7\\pos(860,300)}}PART 2')
            dlg(t, nxt, 'Sub', f'{{\\an7\\pos(860,360)}}No user-to-user features')
    note = ''
    if any(w[0] < nxt and w[1] > t for w in waits):
        note = f'\\N{{\\fs36\\1c&HAAAAAA&}}(waiting shown at {int(WAIT_SPEED * OVERALL)}× speed)'
    dlg(t, nxt, 'Cap', f'{{\\1c{col(text)}\\fad(150,0)}}{text}{note}')

# tap rings
R = 34
circle = (f'm {R} 0 b {R} {R*.552:.0f} {R*.552:.0f} {R} 0 {R} b {-R*.552:.0f} {R} {-R} {R*.552:.0f} {-R} 0 '
          f'b {-R} {-R*.552:.0f} {-R*.552:.0f} {-R} 0 {-R} b {R*.552:.0f} {-R} {R} {-R*.552:.0f} {R} 0')
def in_cut(t): return any(a <= t <= b for a, b in cuts)
for d in load(os.path.join(RUN, 'taps.jsonl')):
    t = iso(d['t']) - T0
    if t < 0 or t > END or in_cut(t) or d.get('x') is None or d['cmd'] in ('setval', 'type', 'hidekb', 'clear'): continue
    x, y = PX + d['x'] * SCALE, PY + d['y'] * SCALE
    a = t - 0.25
    ev.append(f'Dialogue: 3,{ts(a + INTRO)},{ts(a + 1.0 + INTRO)},Mark,,0,0,0,,'
              f'{{\\an5\\pos({x:.0f},{y:.0f})\\1c&H00A5FF&\\1a&H90&\\3c&H00A5FF&\\bord7\\fad(60,350)'
              f'\\t(0,350,\\fscx125\\fscy125)\\p1}}{circle}{{\\p0}}')
for l in open(os.path.join(RUN, 'activity.log')):
    p = l.split()
    if len(p) < 6 or p[1] != 'drag': continue
    t = iso(p[0]) - T0
    if t < 0 or t > END or in_cut(t): continue
    x1, y1, x2, y2 = (float(v) for v in p[2:6]); ms = int(p[6]) if len(p) > 6 else 300
    X1, Y1, X2, Y2 = PX + x1 * SCALE, PY + y1 * SCALE, PX + x2 * SCALE, PY + y2 * SCALE
    a = t + 0.3
    ev.append(f'Dialogue: 3,{ts(a + INTRO)},{ts(a + ms / 1000 + 0.5 + INTRO)},Mark,,0,0,0,,'
              f'{{\\an5\\move({X1:.0f},{Y1:.0f},{X2:.0f},{Y2:.0f},0,{ms})\\1c&H00A5FF&\\1a&H70&\\3c&H00A5FF&'
              f'\\bord5\\fad(60,300)\\p1}}{circle}{{\\p0}}')

head = '''[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Title,Helvetica Neue,60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,0,0,1,0,0,8,0,0,0,1
Style: Head,Helvetica Neue,30,&H00AAAAAA,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Step,Helvetica Neue,36,&H006FB4FF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,1,0,1,0,0,7,0,0,0,1
Style: Sub,Helvetica Neue,40,&H00C8C8C8,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Cap,Helvetica Neue,62,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,0,0,1,0,0,7,860,90,460,1
Style: Mark,Helvetica Neue,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
open(os.path.join(HERE, 'overlay.ass'), 'w').write(head + '\n'.join(ev) + '\n')
print('events', len(ev), 'end', round(END, 1), 'cuts', len(cuts), 'waits', waits, 'fades', fades)

# pass 1: full-length video with the overlay burnt in (real time)
full = os.path.join(HERE, 'full.mp4')
vf = (f'setpts=PTS-STARTPTS,fps=30,scale=480:1040:out_range=tv,setsar=1,pad=1920:1080:{PX}:{PY}:color=0x16181d,'
      f'tpad=start_duration={INTRO}:color=0x16181d,trim=duration={END + INTRO},'
      f'ass=overlay.ass:fontsdir=/System/Library/Fonts,format=yuv420p')
if not os.environ.get('SKIP1'):
    subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', 'raw.mkv', '-vf', vf, '-an',
                    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-movflags', '+faststart', full],
                   cwd=HERE, check=True)

# pass 2: cut the idle gaps, speed up the waits, fade at section breaks, then the whole video x OVERALL
marks = sorted([(a, b, 0) for a, b in cuts] + [(a, b, WAIT_SPEED) for a, b in waits])
segs, pos = [], 0.0
for a, b, f in marks:
    a, b = a + INTRO, b + INTRO
    if a > pos: segs.append([pos, a, 1, False, False])
    if f: segs.append([a, b, f, False, False])
    pos = max(pos, b)
    if f == 0 and any(abs(a - INTRO - x) < 0.5 for x in fades):
        segs[-1][4] = True            # fade out at the end of this segment
        segs.append(None)             # marker: fade in on the next one
segs.append([pos, END + INTRO, 1, False, False])
out_segs, fin = [], False
for s in segs:
    if s is None: fin = True; continue
    s[3] = fin; fin = False; out_segs.append(s)
parts = ''
for i, (a, b, f, fi, fo) in enumerate(out_segs):
    d = (b - a) / f
    fx = (',fade=t=in:st=0:d=0.8' if fi else '') + (f',fade=t=out:st={d - 0.8:.3f}:d=0.8' if fo else '')
    parts += f'[0:v]trim={a:.3f}:{b:.3f},setpts=(PTS-STARTPTS)/{f}{fx}[v{i}];'
fc = (parts + ''.join(f'[v{i}]' for i in range(len(out_segs))) +
      f'concat=n={len(out_segs)}:v=1:a=0,setpts=PTS/{OVERALL},fps=30[out]')
out = os.path.join(HERE, f'PhD_iOS_20.16.6_{BUILD}_Content-Filtering-Reporting_demo.mp4')
subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', full, '-filter_complex', fc, '-map', '[out]',
                '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out],
               cwd=HERE, check=True)
print(out)
