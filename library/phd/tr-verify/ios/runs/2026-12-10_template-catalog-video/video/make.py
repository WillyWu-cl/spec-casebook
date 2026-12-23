# Builds the Template Catalog demo video (Video 2) from raw.mkv + captions/steps/gaps.jsonl + taps.jsonl + activity.log.
# Run: python3 make.py   (from this folder)
import json, datetime, subprocess, os, sys

FF = os.path.expanduser('~/.spec-agent-v2/tools/ffmpeg')
HERE = os.path.dirname(os.path.abspath(__file__))
RUN = os.path.dirname(HERE)
T0 = 1796879008.724          # wallclock of the first recorded frame (raw.mkv start)
FPS = 30
CARD1, CARD2 = 5.5, 8.0      # title card, then the "In this video ..." card
INTRO = CARD1 + CARD2
SCALE = 0.5                  # 960x2078 px frames -> 480x1039
PT = 1.5                     # phone points -> output px (320x693 pt)
PX, PY = 240, 20             # phone position in the 1920x1080 frame
OUT = 'PhD_iOS_20.16.6_2612091907_Template-Catalog_review.mp4'
NFEAT = 9
FEATURES = ['AI Creative Studio', 'AI Try-On', 'AI Hairstyle', 'AI Art', 'People Background',
            'Launcher: Autumn Vibes', 'Launcher: AI Makes Reels', 'Image to Video', 'Reel Creator']

def rd(name):
    return [json.loads(l) for l in open(os.path.join(HERE, name)) if l.strip()]

def iso(t):
    return datetime.datetime.fromisoformat(t.replace('Z', '+00:00')).timestamp()

# ---- what is kept (recording seconds) ----
cuts = [(0.0, 5.5)]                                   # still Home before the first caption
g = rd('gaps.jsonl'); a = None
for d in g:
    if 'a' in d: a = d['a'] - T0
    else: cuts.append((a, d['b'] - T0)); a = None
END = [c for c in rd('captions.jsonl') if c['text'] == 'END'][0]['t'] - T0
if a is not None and a < END: END = a + 0.0
cuts.append((1157.0, 1167.0))                         # the home button tap that missed, and its retry
cuts.sort()
keep, pos = [], 0.0
for a, b in cuts:
    if a > pos: keep.append((pos, a))
    pos = max(pos, b)
if pos < END: keep.append((pos, END))

def out(t):
    """recording second -> output second (None inside a cut)"""
    o = 0.0
    for a, b in keep:
        if t < a: return None
        if t <= b: return o + (t - a) + INTRO
        o += b - a
    return None
TOTAL = sum(b - a for a, b in keep) + INTRO

def ts(s):
    s = max(0, s); h = int(s // 3600); m = int(s % 3600 // 60)
    return f'{h}:{m:02d}:{s % 60:05.2f}'

ev = []
def dlg(a, b, style, text, layer=0):
    if b > a: ev.append(f'Dialogue: {layer},{ts(a)},{ts(b)},{style},,0,0,0,,{text}')

# ---- title cards ----
for y, size, txt, c in [
        (250, 44, 'TEMPLATE CATALOG DEMO VIDEO', '&H6FB4FF&'),
        (330, 84, 'PhotoDirector for iOS', '&HFFFFFF&'),
        (450, 56, 'Version 20.16.6  ·  Build 2612091907', '&H6FB4FF&'),
        (530, 48, 'The build submitted for App Store review', '&HFFFFFF&'),
        (650, 40, 'Recorded 2026-12-10 13:03 (UTC+8)  ·  iPhone 15, iOS 17.6.1', '&HC8C8C8&')]:
    dlg(0, CARD1, 'Title', f'{{\\an8\\pos(960,{y})\\fs{size}\\1c{c}\\fad(300,300)}}{txt}', 5)
dlg(CARD1, INTRO, 'Title', '{\\an8\\pos(960,170)\\fs56\\1c&HFFFFFF&\\fad(300,300)}In this video, we demonstrate the AI features that offer templates.', 5)
dlg(CARD1, INTRO, 'Title', '{\\an8\\pos(960,250)\\fs56\\1c&HFFFFFF&\\fad(300,300)}We will go through each feature room listed in Appendix B.', 5)
for i, f in enumerate(FEATURES):
    col, row = i // 5, i % 5
    dlg(CARD1, INTRO, 'Title', f'{{\\an7\\pos({520 + col * 520},{400 + row * 72})\\fs44\\b0\\1c&HC8C8C8&\\fad(300,300)}}'
        f'{{\\1c&H6FB4FF&\\b1}}{i + 1}.{{\\1c&HC8C8C8&\\b0}}  {f}', 5)

# ---- right panel: header, feature, caption ----
caps = [(c['t'] - T0, c['text']) for c in rd('captions.jsonl') if c['text'] != 'END']
steps = [(d['t'] - T0, d['n'], d['name']) for d in rd('steps.jsonl')]
seg = []   # (out_start, out_end, text, step)
for i, (t, text) in enumerate(caps):
    nxt = caps[i + 1][0] if i + 1 < len(caps) else END
    st = [s for s in steps if s[0] <= t + 0.5][-1]
    # a caption may span a cut: show it on every kept piece
    for a, b in keep:
        lo, hi = max(a, t), min(b, nxt)
        if hi > lo: seg.append((out(lo), out(hi), text, st))
dlg(INTRO, TOTAL, 'Head', '{\\an7\\pos(860,90)}PhotoDirector iOS 20.16.6 (build 2612091907)  ·  App Store review build')
for a, b, text, st in seg:
    if st[1] == 0:
        dlg(a, b, 'Step', '{\\an7\\pos(860,300)}INTRODUCTION')
    else:
        dlg(a, b, 'Step', f'{{\\an7\\pos(860,300)}}FEATURE {st[1]} / {NFEAT}')
        dlg(a, b, 'Sub', f'{{\\an7\\pos(860,352)\\b1\\1c&HFFFFFF&}}{st[2]}')
    if text.startswith('Feature:') or text.startswith('Launcher: '):
        dlg(a, b, 'Cap', f'{{\\1c&H6FB4FF&\\fad(150,0)}}{text}')
    else:
        dlg(a, b, 'Cap', f'{{\\1c&HFFFFFF&\\fad(150,0)}}{text}')

# ---- tap and swipe marks ----
R = 34
def circ(r):
    # drawn in 0..2r so that \\an5 centres it on \\pos (libass anchors a drawing's box from its origin)
    k = r * .552
    P = lambda x, y: f'{x + r:.0f} {y + r:.0f}'
    return (f'm {P(r, 0)} b {P(r, k)} {P(k, r)} {P(0, r)} b {P(-k, r)} {P(-r, k)} {P(-r, 0)} '
            f'b {P(-r, -k)} {P(-k, -r)} {P(0, -r)} b {P(k, -r)} {P(r, -k)} {P(r, 0)}')
ntap = 0
for d in rd(os.path.join(RUN, 'taps.jsonl')):
    if d.get('x') is None or d['cmd'] in ('setval', 'type', 'hidekb', 'clear'): continue
    t = iso(d['t']) - T0 - 0.5   # the log line is written just after the tap's screenshot
    o = out(t); o2 = out(t + 1.2)
    if o is None or o2 is None: continue
    x, y = PX + d['x'] * PT, PY + d['y'] * PT
    ev.append(f'Dialogue: 3,{ts(o)},{ts(o + 1.2)},Mark,,0,0,0,,{{\\an5\\pos({x:.0f},{y:.0f})\\1c&H00A5FF&\\1a&H80&'
              f'\\3c&H00A5FF&\\bord8\\fad(60,400)\\t(0,350,\\fscx130\\fscy130)\\p1}}{circ(R)}{{\\p0}}')
    ev.append(f'Dialogue: 3,{ts(o)},{ts(o + 1.2)},Mark,,0,0,0,,{{\\an5\\pos({x:.0f},{y:.0f})\\1c&H00A5FF&\\1a&H00&'
              f'\\bord0\\fad(60,400)\\p1}}{circ(9)}{{\\p0}}')
    lx = x + 52 if x < PX + 380 else x - 52
    ev.append(f'Dialogue: 4,{ts(o)},{ts(o + 1.2)},TapLbl,,0,0,0,,{{\\an5\\pos({lx:.0f},{y - 44:.0f})\\fad(60,400)}}TAP')
    ntap += 1
for l in open(os.path.join(RUN, 'activity.log')):
    p = l.split()
    if len(p) < 6 or p[1] != 'drag': continue
    t = iso(p[0]) - T0
    x1, y1, x2, y2 = (float(v) for v in p[2:6]); ms = int(p[6]) if len(p) > 6 else 300
    a = t + 0.3
    o, o2 = out(a), out(a + ms / 1000 + 0.5)
    if o is None or o2 is None: continue
    X1, Y1, X2, Y2 = PX + x1 * PT, PY + y1 * PT, PX + x2 * PT, PY + y2 * PT
    ev.append(f'Dialogue: 3,{ts(o)},{ts(o + ms / 1000 + 0.5)},Mark,,0,0,0,,'
              f'{{\\an5\\move({X1:.0f},{Y1:.0f},{X2:.0f},{Y2:.0f},0,{ms})\\1c&H00A5FF&\\1a&H70&\\3c&H00A5FF&'
              f'\\bord6\\fad(60,300)\\p1}}{circ(26)}{{\\p0}}')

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
Style: Sub,Helvetica Neue,44,&H00C8C8C8,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1
Style: Cap,Helvetica Neue,62,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,1,0,0,0,100,100,0,0,1,0,0,7,860,90,480,1
Style: Mark,Helvetica Neue,20,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
Style: TapLbl,Helvetica Neue,26,&H00FFFFFF,&H00FFFFFF,&H0000A5FF,&H00000000,1,0,0,0,100,100,1,0,3,4,0,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
'''
open(os.path.join(HERE, 'overlay.ass'), 'w').write(head + '\n'.join(ev) + '\n')
print('keep', [(round(a, 1), round(b, 1)) for a, b in keep])
print('events', len(ev), 'taps', ntap, 'total', round(TOTAL, 1))
if '--ass-only' in sys.argv: sys.exit()

sel = '+'.join(f'between(t,{a:.3f},{b:.3f})' for a, b in keep)
fc = (f"color=c=0x16181d:s=1920x1080:r={FPS}:d={INTRO},format=yuv420p,setsar=1[intro];"
      f"[0:v]setpts=PTS-STARTPTS,fps={FPS},select='{sel}',setpts=N/{FPS}/TB,"
      f'scale=480:1040:out_range=tv,setsar=1,pad=1920:1080:{PX}:{PY}:color=0x16181d,format=yuv420p[ph];'
      f'[intro][ph]concat=n=2:v=1:a=0,ass=overlay.ass:fontsdir=/System/Library/Fonts,format=yuv420p[out]')
args = [FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', 'raw.mkv', '-filter_complex', fc, '-map', '[out]', '-an',
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-movflags', '+faststart']
if '--preview' in sys.argv:   # a short test render
    args += ['-t', sys.argv[sys.argv.index('--preview') + 1]]
subprocess.run(args + [OUT], cwd=HERE, check=True)
print(os.path.join(HERE, OUT))
