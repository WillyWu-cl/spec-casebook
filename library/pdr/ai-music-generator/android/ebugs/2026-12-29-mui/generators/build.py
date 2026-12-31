#!/usr/bin/env python3
# Writes the batch's drafts, per-language wording lists (.txt), staged frames and boxes.json from entries.py and the run's walk logs.
import json, os, re, sys, shutil
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); BATCH = os.path.dirname(HERE); sys.path.insert(0, HERE)
from entries import *
RUN = os.path.normpath(os.path.join(BATCH, '../../runs/2026-12-29-mui')); SHOT = os.path.join(RUN, 'screenshots')
NAME = '20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0'; IMG = os.path.join(BATCH, NAME + '_images'); FIRST = 24
DS = 'https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id='
PM = 'https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id='
L_FORM = 'Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -\n' + DS + '2907-19955'
L_TASK = 'Design, Recent Task (My AI Music) board (the generated tasks, the ⋮ sheet and Sort By panel) -\n' + DS + '2914-23123'
L_MUSIC = 'PM, Entry points and demo page board (arrow from the Music page tab to the demo page) -\n' + PM + '83-7955'
L_MEDIA = 'PM, Generator form, tags, Add Media, languages board (Add Media with the panel Upload up to 10 photos) -\n' + PM + '60-6130'
L_LAND = 'Design, Landscape — AI Music Generator board (the page title in the top bar) -\n' + DS + '2985-54875'

def parse(tc):
    scr, d = None, {}
    for l in open(f'{RUN}/mui/walk-{tc}.log', encoding='utf-8'):
        m = re.search(r'→ screenshots/TC-\d+-(\S+?)\.png', l)
        if m: scr = m.group(1); d[scr] = []; continue
        p = [x.strip() for x in l.rstrip('\n').split('|')]
        if len(p) >= 5 and re.fullmatch(r'\d+,\d+,\d+,\d+', p[4]) and scr:
            x, y, w, h = map(int, p[4].split(',')); d[scr].append((p[1], p[2], (x, y, x + w, y + h)))
    return d
P = {t: parse(TC[t]) for t in MUI}
def find(tag, scr, text=None, id=None):
    r = [(i, x, b) for i, x, b in P[tag].get(scr, []) if (id is None or i == id) and (text is None or x == text or (text[0] == '*' and text[1:] in x))]
    assert r, (tag, scr, text, id); return r
def label(tag, id): return next((x for s in P[tag].values() for i, x, b in s if i == id and x), None)

ORDER = ['demo','form','genre','genre-on','mood','theme','vocal','menu-gender','menu-language','menu-language-2','menu-language-3','menu-language-4','hint-gender','addmedia','addmedia-10','addmedia-11','images','generated','viewdetails','more','rename','delete','manage','manage-1','manage-all','favorite','sort','land-top','bubble','music','search']
def steps(tag, shots, last):
    lab = lambda i: label(tag, i); s = ['Launch the APP', f"Set PowerDirector's app language to {NAME_[tag]} ({LOC[tag]}) in Android's per-app language settings"]
    S = [x for x in ORDER if x in shots]; music = [x for x in S if x in ('bubble', 'music', 'search')]; gen = [x for x in S if x not in music]
    if gen:
        s += ['Tap the AI Magic tab (second on the bottom bar)', 'Scroll to the AI Music Generator card', 'Tap the card']
        if 'demo' in gen: s.append('Check the title')
        s.append(f"Tap 「{lab('tv_try_it_now')}」")
        for k, i in (('genre', 'tv_genre_pill'), ('mood', 'tv_mood_pill'), ('theme', 'tv_theme_pill')):
            if k in gen or k + '-on' in gen: s.append(f'Tap 「{lab(i)}」')
        if any(k.startswith(('vocal', 'menu', 'hint')) for k in gen): s.append('Turn on 「Vocal」')
        if 'menu-gender' in gen: s.append('Tap the 「Vocal Gender」 field')
        if any(k.startswith('menu-language') for k in gen): s.append('Tap the 「Language」 field')
        if any(k[:13] == 'menu-language' and k[-1] in '234' for k in gen): s.append('Scroll the list to its end')
        if 'hint-gender' in gen: s.append('Tap ⓘ beside 「Vocal Gender」')
        if any(k.startswith(('addmedia', 'images')) for k in gen): s.append('Tap the box under 「Import Reference Image」')
        if any(k in gen for k in ('addmedia-10', 'addmedia-11', 'images')): s.append('Tap 10 photos')
        if 'addmedia-11' in gen: s.append('Tap an 11th photo')
        if 'images' in gen: s.append(f"Tap 「{lab('mediaPickerStoryboardOK')}」")
        task = [k for k in gen if k in ('generated','viewdetails','more','rename','delete','manage','manage-1','manage-all','favorite','sort')]
        if task:
            if any(k.startswith('addmedia') for k in gen) and 'images' not in gen: s.append('Tap ‹')
            s.append('Tap the history icon at the top right (the account has songs)')
            if 'viewdetails' in task: s += [f"Tap 「{lab('tv_my_music_song_view_details')}」 on a song that did not finish", f"Tap 「{lab('btn_message_positive')}」"]
            if any(k in task for k in ('more', 'rename', 'delete')): s.append('Tap ⋮ on a song')
            if 'rename' in task: s += [f"Tap 「{lab('tv_more_rename')}」", 'Tap the left button of the dialog']
            if 'delete' in task: s += (['Tap ⋮ on a song'] if 'rename' in task else []) + [f"Tap 「{lab('tv_more_delete')}」", 'Tap the left button of the dialog']
            elif 'more' in task and len(task) > task.index('more') + 1 and 'rename' not in task: s.append('Close the sheet')
            if any(k.startswith('manage') for k in task): s.append(f"Tap 「{lab('tv_my_music_manage')}」")
            if 'manage-all' in task: s.append('Tap the select-all text at the top')
            if any(k in task for k in ('favorite', 'sort')):
                if any(k.startswith('manage') for k in task): s.append(f"Tap 「{lab('tv_my_music_cancel')}」")
                s.append(f"Tap 「{lab('tv_my_music_tab_favorite')}」")
            if 'sort' in task: s.append('Tap the sort icon')
        if 'land-top' in gen: s.append('Turn the phone to landscape')
    if music:
        if gen: s.append('Go back to the Launcher')
        s += ['Tap New Project (first tile)', 'Tap ‹ on Add Media', 'Tap Add Music on the timeline']
        if 'search' in music: s.append('Tap the search box')
    s.append(last); return '\n'.join(f'{i}. {x}' for i, x in enumerate(s, 1))

HALF = {'ARA': ['「مشغول &amp; محموم」'], 'VIT': ['「Nổi bật」'], 'PLK': ['「Zawieszenie」'], 'HEB': ['「עמוס &amp; תזזיתי」'], 'DAN': ['「Afventning」']}
E, boxes, rows = [], {}, []
def add(kind, tag, title, short, sev, owner, rep, qa, st, res, zh, exp, zh2, mui, link, frames, extra=None):
    n = len(E) + 1; iid = f'ISS-AMG-{FIRST + n - 1}'; folder = f'{n:02d}_{iid}'; d = os.path.join(IMG, folder); os.makedirs(d, exist_ok=True); refs = []
    for src, slug, bx in frames:
        im = Image.open(os.path.join(SHOT, src)).convert('RGB'); W, H = im.size
        j = f'17.1.0_amg{FIRST + n - 1}_{slug}.jpg'; im.save(os.path.join(d, j), quality=88); refs.append(j)
        boxes[j] = [[round(max(0, x0 - 14) / W, 4), round(max(0, y0 - 10) / H, 4), round(min(W, x1 + 14) / W, 4), round(min(H, y1 + 10) / H, 4)] for x0, y0, x1, y1 in bx]
    if extra:
        j = f'17.1.0_amg{FIRST + n - 1}_{extra[0]}.txt'; open(os.path.join(d, j), 'w', encoding='utf-8').write(extra[1]); refs.append(j)
    rate = '26/26' if tag is None else '1/1'
    E.append(f'## {n}. {iid} — {title}  ·  Class: UI  ·  Severity: {sev}  ·  Owner: {owner}\n\n**Report step:** {rep}  ·  **Reproduce:** {rate}  ·  **Verified on:** 17.1.0.2612281\n\n'
      f'> **QA note — not pasted into eBug.** {qa}\n\n**Short Description:**\n\n```\nPDR-A 17.1.0 - [AIAgent][{tag or "MUI"}] AI Music Generator: {short}\n```\n\n**Description:**\n\n```\nRepro Steps:\n{st}\n\n'
      f'Result:\n{res}\n摘要：{zh}\n' + ' '.join('{%s}' % r for r in refs) + f'\n\nExpect Result:\n{exp}\n摘要：{zh2}\n\nNote:\nDevice: Samsung SM-A5360 (Galaxy A53 5G) / Android 15\n{mui}\nSpec Link: {link}\n<Claude Reviewed>\n```\n\n**Images:** `{NAME}_images/{folder}/`\n\n---\n')
    rows.append((iid, kind, tag, owner, rep)); return iid

def tx(tag, scr, *texts): return [b for t in texts for _, _, b in find(tag, scr, t)]
SC = {'demo':'Demo page','form':'Generator page','genre':'Genre tags','genre-on':'Genre tags','mood':'Mood tags','theme':'Theme tags','vocal':'Vocal Gender field','menu-gender':'Vocal Gender menu','menu-language':'Language menu','addmedia':'Add Media','addmedia-10':'Add Media, photo panel','addmedia-11':'Add Media, message at an 11th photo','generated':'My AI Music','viewdetails':'My AI Music, error dialog','more':'My AI Music, ⋮ menu','rename':'My AI Music, Rename dialog','delete':'My AI Music, Delete dialog','manage':'My AI Music, Manage','manage-all':'My AI Music, Manage','favorite':'My AI Music, Favorite tab','sort':'My AI Music, Sort By','music':'Music page'}
D = 'DEU'
add('all', None, 'All 28 texts of the Lyria 3 form stay in English in all 26 languages', '「Generate Song」, 「Vocal」, 「Sort By」 and dialogs are not translated', 'S2', 'PC-Doc',
  'TC-217 (APK), seen in TC-218 to TC-243', 'The APK holds no translation of these 28 `ai_music_lyria3_*` strings in any of the 26 languages. The walks showed 22 of them in English; the attached list names all 28, and the six not reached. S2: R-099 says every user-facing string is translated. The German screens stand for all languages; the bubble also shows English in all 26 (files/bubble.md).',
  steps(D, ['vocal','hint-gender','images','generated','delete','sort','bubble','search'], 'Check the texts on each page'),
  '28 texts, among them 「Generate Song」, 「Vocal」, 「Language」 and 「Sort By」, stay in English in all 26 languages.', '新版表單 28 個字串在 26 種語系皆未翻譯，顯示英文。',
  'Every text shows in the app language, as the other texts on the same pages do.', '所有字串應依介面語系顯示翻譯。', 'MUI: translation — all', L_FORM, [
   ('TC-223-vocal.png', 'deu_form', tx(D, 'vocal', 'Vocal', 'Import Reference Image(0/10)', '(Optional)', 'Add images to shape your music’s style and mood.', 'Vocal Gender', 'Language', 'Number of song', 'Generate Song', 'Charge 5 credits per song')),
   ('TC-223-form.png', 'deu_description_hint', [b for i, _, b in P[D]['form'] if i == 'et_prompt']),
   ('TC-223-hint-gender.png', 'deu_hint', [(44, 1306, 942, 1452)]),
   ('TC-223-images.png', 'deu_image_hint', tx(D, 'images', 'Import Reference Image(10/10)', 'Shapes your music’s style and mood.')),
   ('TC-223-generated.png', 'deu_failed_header', tx(D, 'generated', '*- Failed')),
   ('TC-223-delete.png', 'deu_delete_dialog', tx(D, 'delete', '*You will not be able')),
   ('TC-223-sort.png', 'deu_sort_by', tx(D, 'sort', 'Sort By', 'Oldest', 'Name (A → Z)', 'Name (Z → A)')),
   ('bubble-DEU.png', 'deu_bubble', [(490, 511, 976, 618)]),
   ('TC-223-search.png', 'deu_search_notice', tx(D, 'search', "Can't find the right music?", 'Generate one with Google Lyria 3.', 'Try it'))],
  ('untranslated_strings', 'AI Music Generator Android 17.1.0.2612281: texts with no translation in all 26 languages\n(string name after ai_music_lyria3_ | English | where)\n\n' + '\n'.join(' | '.join(c.strip().replace('**', '').replace('`', '') for c in l.split('|')[2:5]) for l in open(f'{RUN}/mui/untranslated.md', encoding='utf-8') if re.match(r'\| \d+ \|', l)) + '\n'))
DATE = [('JPN', '12月 29'), ('KOR', '12월 29'), ('DEU', 'Dez. 29'), ('FRA', 'déc. 29')]
def dbox(t): return [b for i, _, b in P[t]['generated'] if i == 'tv_my_music_header_date']
doubt87 = next(l for l in open(f'{RUN}/mui-doubts.md', encoding='utf-8') if l.startswith('| TD-87 '))
c87 = [c.strip() for c in doubt87.split('|')]
add('date', None, 'My AI Music dates keep the English month-day pattern in all 26 languages', 'My AI Music dates keep the English order (「12月 29」, 「Dez. 29」)', 'S3', 'RD',
  'O-13, TD-87 (TC-218 to TC-243)', 'The month name is translated but the pattern 「MMM d」 is fixed, so 日 / 일 is missing and most languages want the day first. A format of the app, not a text, so RD. No spec text or drawing states a format for other languages: your call whether to file. A sister case, the English 「Nov 26」 in Text to Image history, was fixed (DRA262611P0361, closed).',
  steps('JPN', ['generated'], 'Check the date above the songs'), 'Dates read 「12月 29」, 「12월 29」, 「Dez. 29」: a translated month in the English month-day pattern.', 'My AI Music 日期僅翻譯月份，仍用英文月日格式，缺「日」。',
  'Dates follow the app language, for example 「12月29日」 in Japanese.', '日期格式應依介面語系顯示，例如「12月29日」。', 'MUI: translation — all', L_TASK,
  [(f'{TC[t]}-generated.png', f'{t.lower()}_date', dbox(t)) for t, _ in DATE],
  ('dates_by_language', f'My AI Music date for 29 December, 17.1.0.2612281\n\nApp shows:\n{c87[5]}\n\nExpected (same order as above, equal ones once):\n{c87[7]}\n'))
FS = 'The A53 ran at font scale 1.1.'
def trunc(tag, title, short, qa, shots, last, res, zh, exp, zh2, link, frames):
    add('cut', tag, f'{tag}: {title}', short, 'S3', 'RD', TC[tag], qa + ' ' + FS + ' A layout fault: the logs show no error for it.', steps(tag, shots, last), res, zh, exp, zh2, f'MUI: truncation — {tag}', link, frames)
CUT = {'RUS': 'Китайский (традиц…', 'IND': 'Bahasa Tionghoa Tr…', 'MAY': 'Bahasa Cina Tradisi…', 'VIT': 'Tiếng Trung Phồn T…', 'UKR': 'Традиційна китайс…'}
LM = lambda tag: [(f'{TC[tag]}-menu-language.png', f'{tag.lower()}_language_menu', [M(1113)]), ('ENU-menu-language.png', 'enu_language_menu', [M(1113)])]
def menu(tag):
    if tag == 'RUS':
        b = tx(tag, 'addmedia-10', '*10 фотографий'); ok = [x for i, _, x in P[tag]['addmedia-10'] if i == 'mediaPickerStoryboardOK']
        return trunc(tag, 'the Language menu cuts Traditional Chinese and 「Далее」 covers the photo count', '「Китайский (традиц…」 is cut, and 「Далее」 covers the photo count', 'Two texts of one language, so one bug. The menu width is fixed (also cut in IND, MAY, VIT, UKR, one bug each); the panel text runs 70 px under the button, in Russian only.',
          ['menu-language', 'addmedia-10'], 'Check the panel text beside 「Далее」', 'The language name ends in 「…」, and 「Далее」 covers the end of 「(10/10)」.', '俄文語言選單的繁中名稱被截斷，「Далее」蓋住照片數量。', 'Both texts show whole.', '語言名稱與照片數量應完整顯示。', L_FORM,
          LM(tag) + [(f'{TC[tag]}-addmedia-10.png', 'rus_photo_count', [(b[0][0], b[0][1], ok[0][2], b[0][3])]), ('ENU-addmedia-10.png', 'enu_photo_count', [(b[0][0], b[0][1], ok[0][2], b[0][3])])])
    trunc(tag, 'the Language menu cuts the name of Traditional Chinese', f'「{CUT[tag]}」 is truncated in the Language menu', 'The menu width is fixed and the tick column stays empty (also cut in RUS, IND, MAY, VIT, UKR, one bug each).' + (' A shorter wording (TD-111) would also fit.' if tag == 'IND' else ''),
      ['menu-language'], 'Check the third name', f'Traditional Chinese reads 「{CUT[tag]}」.', '語言選單的繁體中文名稱被截斷。', 'The language name shows whole.', '語言名稱應完整顯示。', L_FORM, LM(tag))
def nld():
    trunc('NLD', 'the landscape title shows 「AI-muziek」 and drops 「generator」', 'landscape page title shows only 「AI-muziek」, 「generator」 is missing', 'The translation holds a line break (「AI-muziek⏎generator」, `menu_ai_music`) and the landscape title is one line. PC-Doc added the break for the Audio toolbar in DRA262605-0160 (closed), so taking it out of the text would bring that bug back: the title has to drop it, hence RD. Portrait shows it on two lines (TD-37).',
      ['form', 'land-top'], 'Check the title at the top left', 'The title reads 「AI-muziek」; 「generator」 is missing.', '荷蘭文橫向標題只顯示「AI-muziek」，缺少「generator」。', 'The whole name 「AI-muziekgenerator」 shows, as 「AI Music Generator」 does in English.', '橫向標題應完整顯示功能名稱。', L_LAND,
      [('TC-228-land-top.png', 'nld_landscape_title', [b for i, _, b in P['NLD']['land-top'] if i == 'tv_title']), ('ENU-land-top.png', 'enu_landscape_title', [(250, 20, 560, 110)])])
def lib(tag, txt, how, extra):
    b = [x for i, _, x in P[tag]['music'] if i == 'tv_personal_library']
    trunc(tag, f'the Music page heading 「{txt}」 is cut at the top', f'Music page heading 「{txt}」 is cut off at the top', extra + ' Not the same as DRA262612P0293 (the heading is larger and bolder than Design). The same page is reached from any project.', ['music'], f'Check the heading 「{txt}」', how, '音樂頁「Personal Library」標題上緣被切掉。', 'The heading shows whole.', '標題文字應完整顯示。', L_MUSIC,
      [(f'{TC[tag]}-music.png', f'{tag.lower()}_personal_library', b), ('ENU-music.png', 'enu_personal_library', [(125, 1815, 640, 1885)])])
def sect(tag):
    b = [x for i, _, x in P[tag]['music'] if i in ('first_title', 'second_title')]; t = [x for i, x, _ in P[tag]['music'] if i in ('first_title', 'second_title')]
    trunc(tag, 'the Music page titles By Theme and By Mood are cut at the bottom', 'Music page titles By Theme and By Mood are cut off at the bottom', 'The title box is 56 px high whatever the script; Hebrew is whole in it.', ['music'], f'Check the titles 「{t[0]}」 and 「{t[1]}」', 'The lower part of the letters in both titles is cut off.', '音樂頁兩個分類標題下緣被切掉。', 'Both titles show whole.', '標題文字應完整顯示。', L_MUSIC,
      [(f'{TC[tag]}-music.png', f'{tag.lower()}_section_titles', b), ('ENU-music.png', 'enu_section_titles', [(110, 555, 420, 620), (110, 1095, 420, 1160)])])
for t in MUI:
    if t in CUT: menu(t)
    elif t == 'NLD': nld()
    elif t == 'THA': lib(t, 'ไลบรารี่ส่วนตัว', '「ไ」 ends in a flat line and the tone mark over 「รี่」 is only half as high as it should be.', 'About 4 px are missing inside the text box.')
    elif t == 'HIN': lib(t, 'निजी लाइब्रेरी', 'The loops above the letters all end in one flat line.', 'The same loops are round elsewhere on the page.')
    elif t in ('ARA', 'FAR'): sect(t)
ncut = len(E) - 2
for t in MUI:
    if t not in T: continue
    sh, res, zh, exp, items = T[t]; fr = {}
    for i in items:
        b = [i[6]] if len(i) == 7 else [b for _, _, b in find(t, i[1], i[3])]
        fr.setdefault(i[1], []).extend(b)
    shots = [s for s in ORDER if s in fr]; tds = sorted({i[0] for i in items}, key=lambda x: int(x[3:]))
    def now(i): return find(t, i[1], i[3])[0][1] if i[3][0] == '*' else i[3]
    txt = f'AI Music Generator Android 17.1.0.2612281, {NAME_[t]} ({t}): texts to correct\n\n' + '\n'.join(f'{k}. {SC[i[1][:-2] if i[1][:-1]=="menu-language-" else i[1]]}\n   English: {i[2]}\n   App shows: {now(i)}\n   Suggested: {i[4]}\n   Why: {i[5]}' for k, i in enumerate(items, 1)) + '\n'
    n_ = len(items); cms = any(i[1] in ('genre', 'genre-on', 'mood', 'theme') for i in items) or any(i[2] in ('Chill', 'Nostalgic') for i in items)
    link = L_FORM if any(s.startswith(('form', 'genre', 'menu', 'vocal')) for s in shots) else L_TASK if 'more' in shots else L_MEDIA
    add('text', t, f'{t}: {sh}', sh, 'S3', 'PC-Doc', f"{TC[t]} ({', '.join(tds)})", f'{n_} text{"s" if n_ > 1 else ""}, each seen on screen: {"; ".join("「%s」 for %s → %s" % (now(i), i[2], i[4]) for i in items)}.' + (' The tag and keyword names are CMS data, the rest are app strings.' if cms else '') + (' Seen half in view at the bottom of its box, whole in the page source: ' + ', '.join(HALF[t]) + '.' if t in HALF else '') + ' No translation sheet was given, so the better wordings are the run\'s proposal.',
      steps(t, shots, 'Check the texts boxed in the screenshots'), res, zh, exp, '應改為正確且一致的譯文（詳見附檔）。', f'MUI: translation — {t}', link, [(f'{TC[t]}-{s}.png', f'{t.lower()}_{s.replace("-", "_")}', fr[s]) for s in shots], (f'{t.lower()}_wording', txt))

by = lambda k: [r for r in rows if r[1] == k]; rid = lambda k, t: next((r[0] for r in rows if r[1] == k and r[2] == t), None)
A, B_ = rows[0][0], rows[1][0]; dl = {}
for l in open(f'{RUN}/mui-doubts.md', encoding='utf-8'):
    m = re.match(r'\| TD-(\d+) \|', l)
    if m: dl[int(m[1])] = l.strip()
filed = {int(i[0][3:]) for v in T.values() for i in v[4]}; keep = sorted(NAMES + UNSEEN + TABS)
assert len(filed | set(keep) | set(DROPPED) | set(OTHER)) == 144
why = lambda n: 'may be the intended name' if n in NAMES else 'the tab is singular in English too, and DEU, FRA, ITA, PTB do the same' if n in TABS else 'not shown on any walk'
rng = lambda k: f'{by(k)[0][0]} to {by(k)[-1][0]}'
head = f'''# AI Music Generator (Android) — eBug drafts, MUI run, PDR-A 17.1.0 build 2612281

**Source:** Spec Agent v2 run `library/pdr/ai-music-generator/android/runs/2026-12-29-mui/` (phase MUI, TC-217 to TC-243, REQ-009) on 2026-12-29. Samsung Galaxy A53 SM-A5360, Android 15, font scale 1.1, Stage, Free account. TR261228-0065, 17.1.0.2612281. Tally: 15 Pass, 12 Fail.

**Status:** Drafts, nothing filed. {len(E)} entries wait for review.

**Legend:** Class UI for every entry. S2 where a requirement is broken for a whole feature, S3 for one language. Owner: PC-Doc for wording, RD for layout and formats.

Rules: `ebugs.md`, `mui.md` §4 and the spec agent v2 overlay. No entry comes from a failed generation, so no log excerpt is attached. There is no translation sheet for this feature, so the better wordings are the run's own judgement.

---

'''
tail = f'''## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| TC-219 | Simplified Chinese: 「Language」 starts with Traditional Chinese, the table expects English | A question for PM (Q-27), not a defect. Prepared locally, not sent. |
| O-4 | The bubble 「Start creating with Lyria 3」 covers the 「See All」 link of By Theme, in English too | Your call. It shows once and a tap elsewhere is meant to close it (DRA262612P0274, BuildResolved in this build). The Design draws the bubble at the tab. |
| O-12 | In English too: song titles end in 「…」, the Search Music notice covers the Mood keywords, the landscape tag row and Manage bar cut or cover the list | Your call. Not a language finding. |
| O-16 | Tabs that slide sideways are cut at the screen edge; two Russian tiles put one letter on a second line | Whole after a drag. The tiles are S4. |
| O-22, O-28 | ARA, FAR, HEB: the length label touches its value (「01:30المدة المقدرة للأغنية」) | S4, nothing is cut or overlaps. Your call. |
| TD-39 | IND: Close reads 「Pilih」 (select) on the Search Music notice | Same text as DRA262611P0375 (`dedupe.txt`). |
| TC-234, TC-238, TC-239 | The layout keeps the English order in ARA, FAR, HEB | Expected (KP-151). |
| {len(DROPPED)} doubts | {', '.join(f'TD-{n} ({w})' for n, w in DROPPED.items())} | Dropped: the better wording is not certain. |

## Translation doubts

{len(keep)} doubts wait for your call (File or Fine as is): {len(NAMES)} may be intended names, {len(TABS)} are the singular 「Favorite」 tab, {len(UNSEEN)} were not shown on any walk. {len(filed)} others are filed above, one entry per language. TD-37 is in {rid('cut', 'NLD')} and TD-87 is {B_}. The unseen halves of TD-50 (「Genera ahora」) and TD-59 (the empty text of Favorite) are left out of their entries. Why each is left: {'; '.join(f'TD-{n} {why(n)}' for n in keep)}.

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
{chr(10).join(dl[n] for n in keep)}

## Reconciliation against the run

Every row of the MUI phase (27) and every translation doubt (TD-1 to TD-144).

### Row-by-row map

| Row | Lang | Result | Where it went |
|---|---|---|---|
| TC-217 | all | Fail (defect) | {A} |
''' + '\n'.join(f"| {TC[t]} | {t} | {'Fail (question)' if t == 'CHS' else 'Fail (defect)' if rid('cut', t) else 'Pass'} | {', '.join(x for x in ('Q-27 (PM)' if t == 'CHS' else None, rid('cut', t), rid('text', t), A + ' and ' + B_ + ' (all languages)') if x)}{', DRA262611P0375 (dedupe.txt)' if t == 'IND' else ''} |" for t in MUI) + f'''

### Owner split

| Owner | Drafts | What |
|---|---|---|
| PC-Doc | {', '.join(str(n) for n, r in enumerate(rows, 1) if r[3] == 'PC-Doc')} | {A} (untranslated, all languages) and {rng('text')} (wording, one per language) |
| RD | {', '.join(str(n) for n, r in enumerate(rows, 1) if r[3] == 'RD')} | {B_} (date format) and {rng('cut')} (cut texts, one per language) |

PM: none. Q-27 is a question, not an eBug.

### Open questions

Q-1 gained evidence (19 song languages, no Simplified Chinese). Q-27 is new and for PM: the default song language when the app is in Simplified Chinese. Q-15 is still open: 「Report」 is back in the menu but was not pressed.

### Filing order

On TR261228-0065, after your decisions, in this order:

| Step | Owner | Entries |
|---|---|---|
| 1 | PC-Doc | {A} |
| 2 | RD | {B_}, {', '.join(r[0] for r in by('cut'))} |
| 3 | PC-Doc | {', '.join(r[0] for r in by('text'))} |
'''
open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8').write(head + '\n'.join(E) + '\n' + tail)
json.dump(boxes, open(os.path.join(BATCH, 'boxes.json'), 'w'), indent=1, ensure_ascii=False); json.dump(rows, open(os.path.join(HERE, 'rows.json'), 'w'), indent=1, ensure_ascii=False)
print(len(E), 'entries', len(boxes), 'frames;', 'filed', len(filed), 'keep', len(keep), 'dropped', len(DROPPED)); print(rng('cut'), rng('text'))
