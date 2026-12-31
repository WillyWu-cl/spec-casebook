#!/usr/bin/env python3
# Writes the second MUI batch: drafts, wording lists, frames and boxes.json. Files nothing. Doubts: run 2026-12-29-mui, mui-doubts.md.
import json, os, re
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); BATCH = os.path.dirname(HERE)
RUN = os.path.normpath(os.path.join(BATCH, '../../runs/2026-12-29-mui')); SHOT = os.path.join(RUN, 'screenshots')
NAME = '20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0'; IMG = os.path.join(BATCH, NAME + '_images'); FIRST = 61
MUI = 'CHT CHS JPN ESP KOR DEU FRA ITA RUS PTB NLD IND THA MAY HIN ESM ARA VIT PLK TRK FAR HEB SVE DAN NOR UKR'.split()
TC = {t: f'TC-{218+i}' for i, t in enumerate(MUI)}
P1 = dict(CHS=320, ESP=322, DEU=324, FRA=325, ITA=326, RUS=327, NLD=329, THA=331, MAY=332, ESM=334, ARA=335, VIT=336, TRK=338, FAR=339, HEB=340, SVE=341, DAN=342, NOR=343, UKR=344)
DS = 'https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id='
L_FORM = 'Design, AI Music Generator (form states) board (the generator page and its Settings) -\n' + DS + '2907-19955'
L_TASK = 'Design, Recent Task (My AI Music) board (the page title, the Favorite tab and Manage) -\n' + DS + '2914-23123'
L_MAIN = 'Design, Main flow board (the AI Magic card and the demo page title) -\n' + DS + '2897-14681'
C, T_, H, GO, TAB, NAMEK, PAGE = ('audio_picker_no_favorite_music_content', 'audio_picker_no_favorite_music_title', 'ai_music_generating_hint', 'ai_music_go_to_my_ai_music', 'btn_favorite', 'menu_ai_music', 'my_ai_music')
EN = {C: 'Tap the heart to add it to "Favorite"!', T_: 'No favorite music yet.', H: 'Visit My AI Music to see the progress of your generation. In the meantime, you may also check other features…', GO: 'Go to My AI Music', TAB: 'Favorite', NAMEK: 'AI Music Generator', PAGE: 'My AI Music',
      'ai_music_generate_now': 'Generate Now', 'ai_music_multi_select_songs': '%d songs selected', 'adjust_description': 'Please adjust description', 'tti_prompt_exceeds_limit_hint': 'Description exceeds %1$d character limit.'}
SEEN, FILE = 'seen on screen', 'read from the string files, not seen on screen'
# (TD, language, [(string key, shown, suggested, where it was read)], why it looks wrong)
G1 = [
 (1, 'CHT', [(C, '點選愛心將其加入「我的最愛」！', '點選愛心將其加入「收藏」！', FILE)], 'Names a tab 「我的最愛」; the tab on screen reads 「收藏」'),
 (2, 'CHT', [(T_, '你還沒有收藏任何音樂。', '您還沒有收藏任何音樂。', FILE)], '「你」 here, 「您」 in the other texts of the form'),
 (3, 'CHS', [(C, '轻点心形图标即可将其添加到“收藏夹”！', '轻点心形图标即可将其添加到“收藏”！', FILE)], 'Names a tab 「收藏夹」; the tab on screen reads 「收藏」'),
 (7, 'ESP', [(TAB, 'Favorito', 'Favoritos', SEEN), (C, 'Pulse en el corazón para añadirla a sus Favoritos!', '¡Pulse en el corazón para añadirla a Favoritos!', FILE)], 'The opening 「¡」 is missing; the text says Favoritos, the tab is singular'),
 (21, 'FRA', [(T_, 'Encore aucune musique favorite.', 'Aucune musique favorite pour le moment.', FILE)], 'Looks like a word-for-word translation'),
 (38, 'NLD', [(TAB, 'Favoriet', 'Favorieten', SEEN), (C, 'Tik op het hart om het aan Favoriet toe te voegen!', 'Tik op het hart om het aan Favorieten toe te voegen!', FILE)], 'Singular; a list is usually 「Favorieten」'),
 (113, 'ESM', [(TAB, 'Favorito', 'Favoritos', SEEN)], 'Singular; a list is usually 「Favoritos」'),
 (65, 'TRK', [(C, 'Kalbe dokun, Favori olarak ekle!', 'Favorilere eklemek için kalbe dokunun!', FILE)], 'Informal, while the rest of the form is formal'),
 (71, 'HEB', [(C, 'הקש על הלב כדי להוסיף אותו לFavorite!', 'הקש על הלב כדי להוסיף אותו למועדפים!', FILE)], 'The list name is left in English; the tab on screen reads 「מועדף」'),
 (75, 'SVE', [(TAB, 'Favorit', 'Favoriter', SEEN), (C, 'Tryck på hjärtat för att lägga till det i favorit!', 'Tryck på hjärtat för att lägga till den i Favoriter!', FILE)], 'Singular with no article; a list is usually 「Favoriter」'),
 (77, 'DAN', [(TAB, 'Favorit', 'Favoritter', SEEN), (C, 'Tryk på hjertet for at føje det til favorit!', 'Tryk på hjertet for at føje den til Favoritter!', FILE)], 'Singular with no article; a list is usually 「Favoritter」'),
 (81, 'NOR', [(TAB, 'Favoritt', 'Favoritter', SEEN), (C, 'Trykk på hjertet for å legge den til favoritt!', 'Trykk på hjertet for å legge den til i Favoritter!', FILE)], 'Singular with no article; a list is usually 「Favoritter」'),
 (82, 'UKR', [(C, 'Торкніться серця, щоб додати його до Вибране!', 'Торкніться серця, щоб додати її до «Обраного»!', FILE)], 'Another name than the tab on screen (「Обране」), and the case after 「до」 looks wrong')]
G2 = [
 (8, 'ESP', [(NAMEK, 'Creador IA Música', 'Generador de música con IA', SEEN)], 'Three nouns with no preposition; the AI Magic card reads 「Generador de música con IA」'),
 (14, 'DEU', [(NAMEK, 'KI-Musikmacher', 'KI-Musikgenerator', SEEN)], '「Macher」 sounds colloquial; the AI Magic card reads 「KI-Musikgenerator」'),
 (20, 'FRA', [(NAMEK, 'Créateur IA Musique', 'Générateur de musique IA', SEEN)], 'Nouns with no preposition; the AI Magic card reads 「Générateur de musique IA」'),
 (31, 'RUS', [(NAMEK, 'ИИ-Музыкотворец', 'ИИ-генератор музыки', SEEN)], 'Looks like an invented, joking word; the AI Magic card reads 「ИИ-Генератор музыки」')]
G3 = [
 (22, 'ITA', [(PAGE, 'Musica AI', 'La mia musica AI', SEEN)], 'Drops "My"; the same name is in both dialog texts (string files)'),
 (24, 'ITA', [(H, "Andare in Musica AI per vedere l'avanzamento della generazione. Nel mentre, è possibile…", "Vai a La mia musica AI per vedere l'avanzamento della generazione…", FILE), ('adjust_description', 'Correggere la descrizione', 'Modifica la descrizione', FILE)], 'Infinitives, while the rest of the form addresses the user with 「tu」'),
 (28, 'RUS', [(GO, 'Перейдите в раздел Моя ИИ-Музыка', 'Перейти в «Моя ИИ-музыка»', FILE)], 'An instruction ("go to the section") on a button'),
 (29, 'RUS', [(H, '…При этом вы можете проверить другие функции или сгенерировать больше музыкальных дорожек.', '…Тем временем вы можете посмотреть другие функции или сгенерировать ещё музыку.', FILE)], '「При этом」 is not "in the meantime"; 「проверить」 means to verify'),
 (36, 'NLD', [(H, 'Bezoek My AI Music om de voortgang…', 'Ga naar Mijn AI-muziek om de voortgang…', FILE), (GO, 'Ga naar My AI Music', 'Ga naar Mijn AI-muziek', FILE)], 'The page name is in English; the page on screen is titled 「Mijn AI-muziek」'),
 (42, 'THA', [(H, 'และไปยังเพลง AI ของฉันเพื่อดูความก้าวหน้าของการสร้างของคุณ…', 'ไปที่เพลง AI ของฉันเพื่อดูความคืบหน้าของการสร้างของคุณ…', FILE)], 'Starts with 「และ」 (and)'),
 (49, 'ESM', [(H, 'Visita My IA Music para ver el progreso…', 'Visita Mi música con IA para ver el progreso…', FILE), (GO, 'Ir a mi música con IA', 'Ir a Mi música con IA', FILE)], 'Half English in one, lower case in the other; the page on screen is titled 「Mi música con IA」'),
 (52, 'ARA', [(PAGE, 'موسيقاي الذكية', 'موسيقى AI الخاصة بي', SEEN)], 'Reads "my smart music"; the feature name keeps AI. The same name is in both dialog texts (string files)'),
 (56, 'VIT', [(PAGE, 'Nhạc AI tôi', 'Nhạc AI của tôi', SEEN), (GO, 'Đến Âm Nhạc AI Của Bạn', 'Đến Nhạc AI của tôi', FILE)], '「của」 looks missing in the title; the button calls the page "Your AI Music"'),
 (63, 'TRK', [(H, '…görmek için AI müziklerime gidin.', '…görmek için AI Müziklerim sayfasına gidin.', FILE), (GO, 'AI müziğime git', 'AI Müziklerim sayfasına git', FILE)], 'Two forms of the page name; the page on screen is titled 「AI Müziklerim」'),
 (68, 'FAR', [(H, '…به My AI Music مراجعه کنید.', '…به «موسیقی AI من» مراجعه کنید.', FILE)], 'The page name is in English; the page on screen is titled 「موسیقی AI من」'),
 (72, 'HEB', [(PAGE, 'המוזיקה שלי (AI)', 'מוזיקת ה-AI שלי', SEEN), (H, 'בקרו ב‑My AI Music כדי לראות…', 'בקרו במוזיקת ה-AI שלי כדי לראות…', FILE), (GO, 'עבור למוזיקת AI שלי', 'עבור למוזיקת ה-AI שלי', FILE)], 'Three names for one page, one of them English')]
G4 = [
 (18, 'FRA', [('ai_music_generate_now', 'Générez maintenant', 'Générer maintenant', FILE)], 'Imperative on a button; the other buttons use the infinitive'),
 (26, 'ITA', [('tti_prompt_exceeds_limit_hint', 'La descrizione supera il limite di caratteri di %1$d.', 'La descrizione supera il limite di %1$d caratteri.', FILE)], 'Reads as "the character limit of 5000"'),
 (33, 'RUS', [('ai_music_multi_select_songs', 'Выбрано %d песни', '2 to 4: Выбрано %d песни; 5 or more: Выбрано %d песен', 'the string files hold two forms only (one, other); 4 songs seen on screen and right, 5 or more not seen')], 'With 5 or more it would read 「5 песни」'),
 (45, 'MAY', [('tti_prompt_exceeds_limit_hint', 'Huraian melebihi %1$d had aksara.', 'Huraian melebihi had %1$d aksara.', FILE)], 'Word order: reads "exceeds 5000 character limits"'),
 (46, 'MAY', [('adjust_description', 'Sila laraskan perincian', 'Sila laraskan huraian', FILE)], '"Description" is 「huraian」 in the limit message'),
 (53, 'ARA', [('tti_prompt_exceeds_limit_hint', 'الوصف يتجاوز حد الأحرف %1$d.', 'يتجاوز الوصف الحد الأقصى وهو %1$d حرف.', FILE)], 'The number does not look joined to the sentence')]
E, boxes, rows = [], {}, []
def langs(g): return [t for t in MUI if any(i[1] == t for i in g)]
def steps(*s): return '\n'.join(f'{i}. {x}' for i, x in enumerate(s, 1))
def start(name, loc): return ['Launch the APP', f"Set PowerDirector's app language to {name} ({loc}) in Android's per-app language settings", 'Tap the AI Magic tab (second on the bottom bar)', 'Scroll to the AI Music Generator card']
def rel(tags): r = [f'DRA262612P0{P1[t]} ({t})' for t in tags if t in P1]; return 'Related: ' + ', '.join(r) + ' (other texts of the same languages)'
def add(g, title, short, sev, owner, rep, out, qa, st, res, zh, exp, zh2, tags, link, frames, related, slug=None, head=None):
    n = len(E) + 1; num = FIRST + n - 1; iid = f'ISS-AMG-{num}'; folder = f'{n:02d}_{iid}'; d = os.path.join(IMG, folder); os.makedirs(d, exist_ok=True); refs = []
    for src, sl, bx in frames:
        im = Image.open(os.path.join(SHOT, src + '.png')).convert('RGB'); W, H_ = im.size; j = f'17.1.0_amg{num}_{sl}.jpg'; im.save(os.path.join(d, j), quality=88); refs.append(j)
        boxes[j] = [[round(max(0, x0) / W, 4), round(max(0, y0) / H_, 4), round(min(W, x1) / W, 4), round(min(H_, y1) / H_, 4)] for x0, y0, x1, y1 in bx]
    cmp_ = ''
    if g:
        j = f'17.1.0_amg{num}_{slug}.txt'; refs.append(j); k = 0; L = [f'AI Music Generator Android 17.1.0.2612281: {head}', 'Suggested wordings are proposals by QA. No translation sheet or native speaker confirmed them: PC-Doc to confirm.', '']; R = []
        for t in langs(g):
            for td, tg, its, why in g:
                if tg != t: continue
                for key, now, better, how in its:
                    k += 1; L += [f'{k}. {t}, {key}', f'   English: {EN[key]}', f'   Build text: {now}', f'   Suggested: {better}', f'   Why it looks wrong: {why}', f'   Evidence: {how}', '']
                    R.append(f'- {t} {key}{"" if how == SEEN else " (string file)"}: app 「{now}」 / suggested 「{better}」')
        open(os.path.join(d, j), 'w', encoding='utf-8').write('\n'.join(L)); cmp_ = 'Comparison: text of the build and suggested wording, PC-Doc to confirm\n' + '\n'.join(R) + '\n'
    tagtxt = ''.join(f'[{t}]' for t in tags)
    E.append(f'## {n}. {iid} — {title}  ·  Class: UI  ·  Severity: {sev}  ·  Owner: {owner}\n\n**Report step:** {rep}  ·  **Reproduce:** {out}  ·  **Verified on:** 17.1.0.2612281\n\n> **QA note — not pasted into eBug.** {qa}\n\n'
      f'**Short Description:**\n\n```\nPDR-A 17.1.0 - [AIAgent]{tagtxt} AI Music Generator: {short}\n```\n\n**Description:**\n\n```\nRepro Steps:\n{st}\n\nResult:\n{res}\n摘要：{zh}\n' + ' '.join('{%s}' % r for r in refs) +
      f'\n\nExpect Result:\n{exp}\n摘要：{zh2}\n\nNote:\nDevice: Samsung SM-A5360 (Galaxy A53 5G) / Android 15\nMUI: translation — {", ".join(tags)}\nSpec Link: {link}\n{related}\n{cmp_}<Claude Reviewed>\n```\n\n**Images:** `{NAME}_images/{folder}/`\n\n---\n')
    rows.append(dict(iss=iid, tds=[i[0] for i in g or []], tags=tags, owner=owner, sev=sev))
def tab(t):
    for l in open(f'{RUN}/mui/walk-{TC[t]}.log', encoding='utf-8'):
        p = [x.strip() for x in l.split('|')]
        if l.startswith('→') or '→ screenshots/' in l: scr = l
        if len(p) >= 5 and p[1] == 'tv_my_music_tab_favorite' and '-favorite.png' in scr:
            x, y, w, h = map(int, p[4].split(',')); return (x - 8, y + 18, x + w + 8, y + h - 18)
tds = lambda g: ', '.join(f'TD-{i[0]}' for i in sorted(g))
A = langs(G1); seen1 = [t for t in A if any(i[1] == t and i[2][0][0] == TAB for i in G1)]
add(G1, '「Favorite」 tab and its empty texts look wrong in 12 languages', 'Favorite tab and text look wrong', 'S3', 'PC-Doc', tds(G1) + ' (TC-218 to TC-243)', '1/1',
  'Tab names were seen on screen. The empty texts cannot show with songs in the list, so they are quoted from the APK. English is singular too, and DEU, FRA, ITA, PTB have a singular tab: the plural is a suggestion.',
  steps(*start('Spanish', 'es-ES'), 'Tap the card', 'Tap 「Probar ahora」', 'Tap the history icon at the top right (the account has songs)', 'Tap the first tab 「Favorito」', 'Check the tab name', 'Compare it with the empty texts in the string files (keys in the attached list; the empty list was not opened)', 'Repeat for each tagged language'),
  'The tab is singular, or the empty text names another tab, stays in English or reads oddly; each text is listed below.', '收藏分頁名稱與空白頁文字疑似用詞不一致或不自然，請確認。',
  'One natural name for the list in the tab and in its text; suggestions are listed, PC-Doc to confirm.', '分頁與說明應使用一致且自然的名稱，請 PC-Doc 確認。', A, L_TASK,
  [(f'{TC[t]}-favorite', f'{t.lower()}_favorite_tab', [tab(t)]) for t in seen1], rel(A), 'favorite_wording', 'the Favorite tab and its empty texts')
CARD = {'ESP': (50, 1846, 535, 1942), 'DEU': (50, 1846, 405, 1906), 'FRA': (50, 1846, 510, 1906), 'RUS': (50, 1846, 450, 1906)}; TIT = {'ESP': (249, 368, 830, 461), 'DEU': (279, 368, 801, 461), 'FRA': (217, 368, 863, 461), 'RUS': (225, 368, 854, 461)}
A = langs(G2)
add(G2, 'the feature has two names, and the page title reads oddly, in ESP, DEU, FRA, RUS', 'page title reads oddly and differs from the AI Magic card', 'S3', 'PC-Doc', tds(G2) + ' (TC-221, TC-223, TC-224, TC-226)', '1/1',
  'Both names were seen on screen. The title may be a name chosen on purpose (a Korean feature name was NAB for that reason, DRA262611P0382), so the ticket asks PC-Doc to confirm. The card name is CMS text, the title is the app string menu_ai_music.',
  steps(*start('Spanish', 'es-ES'), 'Check the name under the card', 'Tap the card', 'Check the title of the demo page', 'Repeat for German, French and Russian'),
  'The page title, e.g. 「KI-Musikmacher」, differs from the AI Magic card 「KI-Musikgenerator」 and reads oddly.', '功能頁標題與 AI Magic 卡片名稱不同，且讀來不自然，請確認。',
  'One natural name in both places, for example the one on the card; PC-Doc to confirm if the title is intended.', '兩處應使用同一個自然的名稱，請 PC-Doc 確認是否刻意如此命名。', A, L_MAIN,
  [x for t in A for x in ((f'{TC[t]}-demo', f'{t.lower()}_page_title', [TIT[t]]), (f'{TC[t]}-card', f'{t.lower()}_card_name', [CARD[t]]))], rel(A), 'feature_name', 'the feature name')
A = langs(G3); TI = {'ITA': (139, 112, 480, 200), 'ARA': (600, 104, 941, 207), 'VIT': (139, 112, 530, 200), 'HEB': (470, 112, 941, 200)}
add(G3, 'the name of My AI Music and the texts of the Generating dialog look wrong in 10 languages', 'My AI Music name and dialog texts look wrong', 'S3', 'PC-Doc', tds(G3) + ' (TC-225 to TC-239)', '1/1',
  'Page titles were seen on screen. The Generating dialog needs a generation and no walk made one, so its two texts are quoted from the APK. TD-24 also holds 「Correggere la descrizione」 of the form. The names may be intended.',
  steps(*start('Italian', 'it-IT'), 'Tap the card', 'Tap 「Prova ora」', 'Tap the history icon at the top right', 'Check the page title', 'Compare it with the dialog texts in the string files (keys in the attached list; the dialog was not opened)', 'Repeat for each tagged language'),
  'The page name drops 「My」 or AI, differs between texts or stays in English, or the dialog text reads oddly; see the list.', '「My AI Music」名稱與生成中對話框文字疑似不一致或不自然，請確認。',
  'One natural name for the page in every text; suggestions are listed, PC-Doc to confirm.', '頁面名稱應一致且自然，建議譯文請 PC-Doc 確認。', A, L_TASK,
  [(f'{TC[t]}-generated', f'{t.lower()}_page_title', [TI[t]]) for t in ('ITA', 'ARA', 'VIT', 'HEB')], rel(A), 'my_ai_music_wording', 'My AI Music and the Generating dialog')
A = langs(G4)
add(G4, 'five less common messages look wrong in FRA, ITA, RUS, MAY, ARA', 'description limit, song count and Generate Now texts look wrong', 'S3', 'PC-Doc', tds(G4) + ' (TC-224, TC-225, TC-226, TC-231, TC-234)', '1/1',
  'All six doubts rest on the string files; no walk showed the wrong form. The screenshot only shows where the Russian count stands (4 songs, right). The plural forms were read with aapt2: one and other only.',
  steps(*start('Russian', 'ru-RU'), 'Tap the card', 'Tap 「Попробовать」', 'Tap the history icon at the top right (the account has 4 songs)', 'Tap 「Управляйте」', 'Tap the select-all text at the top', 'Check the count at the bottom (right for 4 songs)', 'Read the strings of the attached list in the string files of the build'),
  'Read from the string files, not seen on screen: word order, verb form or plural of these messages looks wrong.', '以下訊息取自字串檔（未於畫面上看到），語序、動詞或複數疑似有誤，請確認。',
  'Correct and natural wording; suggestions are listed, PC-Doc to confirm.', '譯文應正確自然，建議譯文請 PC-Doc 確認。', A, L_TASK,
  [('TC-226-manage-all', 'rus_song_count_place', [])], rel(A), 'messages_wording', 'less common messages')
LB = lambda y, h: [(560, y - 12, 1010, y + h + 10)]
add(None, 'ARA, FAR, HEB: the song length label touches its value', 'song length label touches its value 「01:30」', 'S4', 'RD', 'O-22, O-28 (TC-234, TC-238, TC-239)', '3/3',
  'S4 by the rules (nothing is cut or overlaps); filed because the user named it in chat (\"file all\"). The label is right-aligned in a box that ends where the value begins (x = 908 px). Not a request to mirror the page (KP-151). One cause, so one ticket for three languages; the MUI line has no kind for layout, hence translation, as in ISS-AMG-25.',
  steps(*start('Arabic', 'ar-SA'), 'Tap the card', 'Tap 「جرّبه الآن」', 'Check the first row of the settings card', 'Repeat for Persian and Hebrew'),
  'The label ends right at the value with almost no space, so 「01:30」 and the label read as one text.', '歌曲長度標籤緊貼數值「01:30」，看起來像同一段文字。',
  'A clear space separates the label from its value, as in English.', '標籤與數值之間應有明顯間距，如英文介面。', ['ARA', 'FAR', 'HEB'], L_FORM,
  [('TC-234-form', 'ara_length_label', LB(1515, 63)), ('TC-238-form', 'far_length_label', LB(1515, 63)), ('TC-239-form', 'heb_length_label', LB(1456, 51)), ('ENU-form', 'enu_length_label', [])],
  'Related: DRA262612P0316 (ARA) and DRA262612P0318 (FAR), other layout problems')
all_ = sorted(i[0] for g in (G1, G2, G3, G4) for i in g)
D1 = open(os.path.join(BATCH, '../2026-12-29-mui/20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0.md'), encoding='utf-8').read()
want = sorted(int(x) for x in re.findall(r'^\| TD-(\d+) \|', D1.split('## Translation doubts')[1], re.M)); assert all_ == want and len(all_) == 35, (all_, want)
W = {i: r['iss'] for r in rows for i in r['tds']}
head = f'''# AI Music Generator (Android) — eBug drafts, MUI run, second batch, PDR-A 17.1.0 build 2612281

**Source:** Spec Agent v2 run `library/pdr/ai-music-generator/android/runs/2026-12-29-mui/` (phase MUI, REQ-009) on 2026-12-29. Samsung Galaxy A53 SM-A5360, Android 15, font scale 1.1, Stage, Free account. TR261228-0065, 17.1.0.2612281.

**Status:** @@STATUS@@

**Legend:** Class UI for every entry. S3 for wording, S4 for the label spacing the user named. Owner: PC-Doc for wording, RD for layout.

The 35 translation doubts the first batch (`../2026-12-29-mui/`) left to the user, and the layout points O-4, O-12, O-22 and O-28. The user asked to combine them into groups, so for this batch only a ticket may cover several languages. Doubtful wordings are written as questions to PC-Doc. Texts no walk showed are named as read from the string files.

---

'''
tail = f'''## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| O-4 | The bubble 「Start creating with Lyria 3」 covers 「See All」 of By Theme | Held: the Design (board Other new entry, 2914:61700) draws the bubble over the same 「See All」 (bubble y 539 to 581, link y 574 to 590). The app covers more of it. |
| O-12, song titles | Titles end in 「…」 in portrait | Held: the Design draws them cut the same way (Recent Task, 2914:23123). |
| O-12, landscape tag row | The last tag is cut at the edge | Held: the row scrolls sideways by the Design (R-092). |
| O-12, landscape Manage bar | The bar covers the end of the list | Held: the Design draws the bar over the third song (Landscape Recent Task). |
| O-12, Search Music notice | The notice covers Mood keywords | Held: the Design draws the notice over the second Mood row. In the app it stands higher and covers the heading and the first row; the position was not measured against the Design. |

## Reconciliation against the run

### Row-by-row map

| Item | Entry |
|---|---|
''' + '\n'.join(f'| TD-{i} | {W[i]} |' for i in all_) + f'\n| O-22, O-28 | {rows[-1]["iss"]} |\n' + f'''
### Owner split

| Owner | Drafts | What |
|---|---|---|
| PC-Doc | 1, 2, 3, 4 | {rows[0]["iss"]} to {rows[3]["iss"]} (wording, several languages each) |
| RD | 5 | {rows[4]["iss"]} (label spacing) |
'''
S = os.path.join(BATCH, 'filed_bugcodes.md'); status = 'Drafts, nothing filed.'
if os.path.exists(os.path.join(BATCH, 'filed_bugcodes.json')):
    b = [x['bugcode'] for x in json.load(open(os.path.join(BATCH, 'filed_bugcodes.json')))['bugs']]; status = f'All {len(b)} filed on 2026-12-29 as {b[0]} to {b[-1]} on TR261228-0065 (`filed_bugcodes.md`).\n\n**Filed by:** ETHAN_HSU on 2026-12-29'
open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8').write(head.replace('@@STATUS@@', status) + '\n'.join(E) + '\n' + tail)
json.dump(boxes, open(os.path.join(BATCH, 'boxes.json'), 'w'), indent=1); json.dump(rows, open(os.path.join(HERE, 'rows.json'), 'w'), indent=1)
for r in rows: print(r)
