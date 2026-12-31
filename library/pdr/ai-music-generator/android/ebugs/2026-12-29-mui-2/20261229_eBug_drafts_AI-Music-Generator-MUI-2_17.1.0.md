# AI Music Generator (Android) — eBug drafts, MUI run, second batch, PDR-A 17.1.0 build 2612281

**Source:** Spec Agent v2 run `library/pdr/ai-music-generator/android/runs/2026-12-29-mui/` (phase MUI, REQ-009) on 2026-12-29. Samsung Galaxy A53 SM-A5360, Android 15, font scale 1.1, Stage, Free account. TR261228-0065, 17.1.0.2612281.

**Status:** All 5 filed on 2026-12-29 as DRA262612P0350 to DRA262612P0354 on TR261228-0065 (`filed_bugcodes.md`).

**Filed by:** ETHAN_HSU on 2026-12-29

**Legend:** Class UI for every entry. S3 for wording, S4 for the label spacing the user named. Owner: PC-Doc for wording, RD for layout.

The 35 translation doubts the first batch (`../2026-12-29-mui/`) left to the user, and the layout points O-4, O-12, O-22 and O-28. The user asked to combine them into groups, so for this batch only a ticket may cover several languages. Doubtful wordings are written as questions to PC-Doc. Texts no walk showed are named as read from the string files.

---

## 1. ISS-AMG-61 — 「Favorite」 tab and its empty texts look wrong in 12 languages  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TD-1, TD-2, TD-3, TD-7, TD-21, TD-38, TD-65, TD-71, TD-75, TD-77, TD-81, TD-82, TD-113 (TC-218 to TC-243)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** Tab names were seen on screen. The empty texts cannot show with songs in the list, so they are quoted from the APK. English is singular too, and DEU, FRA, ITA, PTB have a singular tab: the plural is a suggestion.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][CHT][CHS][ESP][FRA][NLD][ESM][TRK][HEB][SVE][DAN][NOR][UKR] AI Music Generator: Favorite tab and text look wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Spanish (es-ES) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Probar ahora」
7. Tap the history icon at the top right (the account has songs)
8. Tap the first tab 「Favorito」
9. Check the tab name
10. Compare it with the empty texts in the string files (keys in the attached list; the empty list was not opened)
11. Repeat for each tagged language

Result:
The tab is singular, or the empty text names another tab, stays in English or reads oddly; each text is listed below.
摘要：收藏分頁名稱與空白頁文字疑似用詞不一致或不自然，請確認。
{17.1.0_amg61_esp_favorite_tab.jpg} {17.1.0_amg61_nld_favorite_tab.jpg} {17.1.0_amg61_esm_favorite_tab.jpg} {17.1.0_amg61_sve_favorite_tab.jpg} {17.1.0_amg61_dan_favorite_tab.jpg} {17.1.0_amg61_nor_favorite_tab.jpg} {17.1.0_amg61_favorite_wording.txt}

Expect Result:
One natural name for the list in the tab and in its text; suggestions are listed, PC-Doc to confirm.
摘要：分頁與說明應使用一致且自然的名稱，請 PC-Doc 確認。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — CHT, CHS, ESP, FRA, NLD, ESM, TRK, HEB, SVE, DAN, NOR, UKR
Spec Link: Design, Recent Task (My AI Music) board (the page title, the Favorite tab and Manage) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
Related: DRA262612P0320 (CHS), DRA262612P0322 (ESP), DRA262612P0325 (FRA), DRA262612P0329 (NLD), DRA262612P0334 (ESM), DRA262612P0338 (TRK), DRA262612P0340 (HEB), DRA262612P0341 (SVE), DRA262612P0342 (DAN), DRA262612P0343 (NOR), DRA262612P0344 (UKR) (other texts of the same languages)
Comparison: text of the build and suggested wording, PC-Doc to confirm
- CHT audio_picker_no_favorite_music_content (string file): app 「點選愛心將其加入「我的最愛」！」 / suggested 「點選愛心將其加入「收藏」！」
- CHT audio_picker_no_favorite_music_title (string file): app 「你還沒有收藏任何音樂。」 / suggested 「您還沒有收藏任何音樂。」
- CHS audio_picker_no_favorite_music_content (string file): app 「轻点心形图标即可将其添加到“收藏夹”！」 / suggested 「轻点心形图标即可将其添加到“收藏”！」
- ESP btn_favorite: app 「Favorito」 / suggested 「Favoritos」
- ESP audio_picker_no_favorite_music_content (string file): app 「Pulse en el corazón para añadirla a sus Favoritos!」 / suggested 「¡Pulse en el corazón para añadirla a Favoritos!」
- FRA audio_picker_no_favorite_music_title (string file): app 「Encore aucune musique favorite.」 / suggested 「Aucune musique favorite pour le moment.」
- NLD btn_favorite: app 「Favoriet」 / suggested 「Favorieten」
- NLD audio_picker_no_favorite_music_content (string file): app 「Tik op het hart om het aan Favoriet toe te voegen!」 / suggested 「Tik op het hart om het aan Favorieten toe te voegen!」
- ESM btn_favorite: app 「Favorito」 / suggested 「Favoritos」
- TRK audio_picker_no_favorite_music_content (string file): app 「Kalbe dokun, Favori olarak ekle!」 / suggested 「Favorilere eklemek için kalbe dokunun!」
- HEB audio_picker_no_favorite_music_content (string file): app 「הקש על הלב כדי להוסיף אותו לFavorite!」 / suggested 「הקש על הלב כדי להוסיף אותו למועדפים!」
- SVE btn_favorite: app 「Favorit」 / suggested 「Favoriter」
- SVE audio_picker_no_favorite_music_content (string file): app 「Tryck på hjärtat för att lägga till det i favorit!」 / suggested 「Tryck på hjärtat för att lägga till den i Favoriter!」
- DAN btn_favorite: app 「Favorit」 / suggested 「Favoritter」
- DAN audio_picker_no_favorite_music_content (string file): app 「Tryk på hjertet for at føje det til favorit!」 / suggested 「Tryk på hjertet for at føje den til Favoritter!」
- NOR btn_favorite: app 「Favoritt」 / suggested 「Favoritter」
- NOR audio_picker_no_favorite_music_content (string file): app 「Trykk på hjertet for å legge den til favoritt!」 / suggested 「Trykk på hjertet for å legge den til i Favoritter!」
- UKR audio_picker_no_favorite_music_content (string file): app 「Торкніться серця, щоб додати його до Вибране!」 / suggested 「Торкніться серця, щоб додати її до «Обраного»!」
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0_images/01_ISS-AMG-61/`

---

## 2. ISS-AMG-62 — the feature has two names, and the page title reads oddly, in ESP, DEU, FRA, RUS  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TD-8, TD-14, TD-20, TD-31 (TC-221, TC-223, TC-224, TC-226)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** Both names were seen on screen. The title may be a name chosen on purpose (a Korean feature name was NAB for that reason, DRA262611P0382), so the ticket asks PC-Doc to confirm. The card name is CMS text, the title is the app string menu_ai_music.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ESP][DEU][FRA][RUS] AI Music Generator: page title reads oddly and differs from the AI Magic card
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Spanish (es-ES) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Check the name under the card
6. Tap the card
7. Check the title of the demo page
8. Repeat for German, French and Russian

Result:
The page title, e.g. 「KI-Musikmacher」, differs from the AI Magic card 「KI-Musikgenerator」 and reads oddly.
摘要：功能頁標題與 AI Magic 卡片名稱不同，且讀來不自然，請確認。
{17.1.0_amg62_esp_page_title.jpg} {17.1.0_amg62_esp_card_name.jpg} {17.1.0_amg62_deu_page_title.jpg} {17.1.0_amg62_deu_card_name.jpg} {17.1.0_amg62_fra_page_title.jpg} {17.1.0_amg62_fra_card_name.jpg} {17.1.0_amg62_rus_page_title.jpg} {17.1.0_amg62_rus_card_name.jpg} {17.1.0_amg62_feature_name.txt}

Expect Result:
One natural name in both places, for example the one on the card; PC-Doc to confirm if the title is intended.
摘要：兩處應使用同一個自然的名稱，請 PC-Doc 確認是否刻意如此命名。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ESP, DEU, FRA, RUS
Spec Link: Design, Main flow board (the AI Magic card and the demo page title) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2897-14681
Related: DRA262612P0322 (ESP), DRA262612P0324 (DEU), DRA262612P0325 (FRA), DRA262612P0327 (RUS) (other texts of the same languages)
Comparison: text of the build and suggested wording, PC-Doc to confirm
- ESP menu_ai_music: app 「Creador IA Música」 / suggested 「Generador de música con IA」
- DEU menu_ai_music: app 「KI-Musikmacher」 / suggested 「KI-Musikgenerator」
- FRA menu_ai_music: app 「Créateur IA Musique」 / suggested 「Générateur de musique IA」
- RUS menu_ai_music: app 「ИИ-Музыкотворец」 / suggested 「ИИ-генератор музыки」
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0_images/02_ISS-AMG-62/`

---

## 3. ISS-AMG-63 — the name of My AI Music and the texts of the Generating dialog look wrong in 10 languages  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TD-22, TD-24, TD-28, TD-29, TD-36, TD-42, TD-49, TD-52, TD-56, TD-63, TD-68, TD-72 (TC-225 to TC-239)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** Page titles were seen on screen. The Generating dialog needs a generation and no walk made one, so its two texts are quoted from the APK. TD-24 also holds 「Correggere la descrizione」 of the form. The names may be intended.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ITA][RUS][NLD][THA][ESM][ARA][VIT][TRK][FAR][HEB] AI Music Generator: My AI Music name and dialog texts look wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Italian (it-IT) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Prova ora」
7. Tap the history icon at the top right
8. Check the page title
9. Compare it with the dialog texts in the string files (keys in the attached list; the dialog was not opened)
10. Repeat for each tagged language

Result:
The page name drops 「My」 or AI, differs between texts or stays in English, or the dialog text reads oddly; see the list.
摘要：「My AI Music」名稱與生成中對話框文字疑似不一致或不自然，請確認。
{17.1.0_amg63_ita_page_title.jpg} {17.1.0_amg63_ara_page_title.jpg} {17.1.0_amg63_vit_page_title.jpg} {17.1.0_amg63_heb_page_title.jpg} {17.1.0_amg63_my_ai_music_wording.txt}

Expect Result:
One natural name for the page in every text; suggestions are listed, PC-Doc to confirm.
摘要：頁面名稱應一致且自然，建議譯文請 PC-Doc 確認。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ITA, RUS, NLD, THA, ESM, ARA, VIT, TRK, FAR, HEB
Spec Link: Design, Recent Task (My AI Music) board (the page title, the Favorite tab and Manage) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
Related: DRA262612P0326 (ITA), DRA262612P0327 (RUS), DRA262612P0329 (NLD), DRA262612P0331 (THA), DRA262612P0334 (ESM), DRA262612P0335 (ARA), DRA262612P0336 (VIT), DRA262612P0338 (TRK), DRA262612P0339 (FAR), DRA262612P0340 (HEB) (other texts of the same languages)
Comparison: text of the build and suggested wording, PC-Doc to confirm
- ITA my_ai_music: app 「Musica AI」 / suggested 「La mia musica AI」
- ITA ai_music_generating_hint (string file): app 「Andare in Musica AI per vedere l'avanzamento della generazione. Nel mentre, è possibile…」 / suggested 「Vai a La mia musica AI per vedere l'avanzamento della generazione…」
- ITA adjust_description (string file): app 「Correggere la descrizione」 / suggested 「Modifica la descrizione」
- RUS ai_music_go_to_my_ai_music (string file): app 「Перейдите в раздел Моя ИИ-Музыка」 / suggested 「Перейти в «Моя ИИ-музыка»」
- RUS ai_music_generating_hint (string file): app 「…При этом вы можете проверить другие функции или сгенерировать больше музыкальных дорожек.」 / suggested 「…Тем временем вы можете посмотреть другие функции или сгенерировать ещё музыку.」
- NLD ai_music_generating_hint (string file): app 「Bezoek My AI Music om de voortgang…」 / suggested 「Ga naar Mijn AI-muziek om de voortgang…」
- NLD ai_music_go_to_my_ai_music (string file): app 「Ga naar My AI Music」 / suggested 「Ga naar Mijn AI-muziek」
- THA ai_music_generating_hint (string file): app 「และไปยังเพลง AI ของฉันเพื่อดูความก้าวหน้าของการสร้างของคุณ…」 / suggested 「ไปที่เพลง AI ของฉันเพื่อดูความคืบหน้าของการสร้างของคุณ…」
- ESM ai_music_generating_hint (string file): app 「Visita My IA Music para ver el progreso…」 / suggested 「Visita Mi música con IA para ver el progreso…」
- ESM ai_music_go_to_my_ai_music (string file): app 「Ir a mi música con IA」 / suggested 「Ir a Mi música con IA」
- ARA my_ai_music: app 「موسيقاي الذكية」 / suggested 「موسيقى AI الخاصة بي」
- VIT my_ai_music: app 「Nhạc AI tôi」 / suggested 「Nhạc AI của tôi」
- VIT ai_music_go_to_my_ai_music (string file): app 「Đến Âm Nhạc AI Của Bạn」 / suggested 「Đến Nhạc AI của tôi」
- TRK ai_music_generating_hint (string file): app 「…görmek için AI müziklerime gidin.」 / suggested 「…görmek için AI Müziklerim sayfasına gidin.」
- TRK ai_music_go_to_my_ai_music (string file): app 「AI müziğime git」 / suggested 「AI Müziklerim sayfasına git」
- FAR ai_music_generating_hint (string file): app 「…به My AI Music مراجعه کنید.」 / suggested 「…به «موسیقی AI من» مراجعه کنید.」
- HEB my_ai_music: app 「המוזיקה שלי (AI)」 / suggested 「מוזיקת ה-AI שלי」
- HEB ai_music_generating_hint (string file): app 「בקרו ב‑My AI Music כדי לראות…」 / suggested 「בקרו במוזיקת ה-AI שלי כדי לראות…」
- HEB ai_music_go_to_my_ai_music (string file): app 「עבור למוזיקת AI שלי」 / suggested 「עבור למוזיקת ה-AI שלי」
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0_images/03_ISS-AMG-63/`

---

## 4. ISS-AMG-64 — five less common messages look wrong in FRA, ITA, RUS, MAY, ARA  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TD-18, TD-26, TD-33, TD-45, TD-46, TD-53 (TC-224, TC-225, TC-226, TC-231, TC-234)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** All six doubts rest on the string files; no walk showed the wrong form. The screenshot only shows where the Russian count stands (4 songs, right). The plural forms were read with aapt2: one and other only.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][FRA][ITA][RUS][MAY][ARA] AI Music Generator: description limit, song count and Generate Now texts look wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Russian (ru-RU) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Попробовать」
7. Tap the history icon at the top right (the account has 4 songs)
8. Tap 「Управляйте」
9. Tap the select-all text at the top
10. Check the count at the bottom (right for 4 songs)
11. Read the strings of the attached list in the string files of the build

Result:
Read from the string files, not seen on screen: word order, verb form or plural of these messages looks wrong.
摘要：以下訊息取自字串檔（未於畫面上看到），語序、動詞或複數疑似有誤，請確認。
{17.1.0_amg64_rus_song_count_place.jpg} {17.1.0_amg64_messages_wording.txt}

Expect Result:
Correct and natural wording; suggestions are listed, PC-Doc to confirm.
摘要：譯文應正確自然，建議譯文請 PC-Doc 確認。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — FRA, ITA, RUS, MAY, ARA
Spec Link: Design, Recent Task (My AI Music) board (the page title, the Favorite tab and Manage) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
Related: DRA262612P0325 (FRA), DRA262612P0326 (ITA), DRA262612P0327 (RUS), DRA262612P0332 (MAY), DRA262612P0335 (ARA) (other texts of the same languages)
Comparison: text of the build and suggested wording, PC-Doc to confirm
- FRA ai_music_generate_now (string file): app 「Générez maintenant」 / suggested 「Générer maintenant」
- ITA tti_prompt_exceeds_limit_hint (string file): app 「La descrizione supera il limite di caratteri di %1$d.」 / suggested 「La descrizione supera il limite di %1$d caratteri.」
- RUS ai_music_multi_select_songs (string file): app 「Выбрано %d песни」 / suggested 「2 to 4: Выбрано %d песни; 5 or more: Выбрано %d песен」
- MAY tti_prompt_exceeds_limit_hint (string file): app 「Huraian melebihi %1$d had aksara.」 / suggested 「Huraian melebihi had %1$d aksara.」
- MAY adjust_description (string file): app 「Sila laraskan perincian」 / suggested 「Sila laraskan huraian」
- ARA tti_prompt_exceeds_limit_hint (string file): app 「الوصف يتجاوز حد الأحرف %1$d.」 / suggested 「يتجاوز الوصف الحد الأقصى وهو %1$d حرف.」
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0_images/04_ISS-AMG-64/`

---

## 5. ISS-AMG-65 — ARA, FAR, HEB: the song length label touches its value  ·  Class: UI  ·  Severity: S4  ·  Owner: RD

**Report step:** O-22, O-28 (TC-234, TC-238, TC-239)  ·  **Reproduce:** 3/3  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** S4 by the rules (nothing is cut or overlaps); filed because the user named it in chat ("file all"). The label is right-aligned in a box that ends where the value begins (x = 908 px). Not a request to mirror the page (KP-151). One cause, so one ticket for three languages; the MUI line has no kind for layout, hence translation, as in ISS-AMG-25.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ARA][FAR][HEB] AI Music Generator: song length label touches its value 「01:30」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Arabic (ar-SA) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「جرّبه الآن」
7. Check the first row of the settings card
8. Repeat for Persian and Hebrew

Result:
The label ends right at the value with almost no space, so 「01:30」 and the label read as one text.
摘要：歌曲長度標籤緊貼數值「01:30」，看起來像同一段文字。
{17.1.0_amg65_ara_length_label.jpg} {17.1.0_amg65_far_length_label.jpg} {17.1.0_amg65_heb_length_label.jpg} {17.1.0_amg65_enu_length_label.jpg}

Expect Result:
A clear space separates the label from its value, as in English.
摘要：標籤與數值之間應有明顯間距，如英文介面。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ARA, FAR, HEB
Spec Link: Design, AI Music Generator (form states) board (the generator page and its Settings) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
Related: DRA262612P0316 (ARA) and DRA262612P0318 (FAR), other layout problems
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI-2_17.1.0_images/05_ISS-AMG-65/`

---

## Not raised (cited or ruled)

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
| TD-1 | ISS-AMG-61 |
| TD-2 | ISS-AMG-61 |
| TD-3 | ISS-AMG-61 |
| TD-7 | ISS-AMG-61 |
| TD-8 | ISS-AMG-62 |
| TD-14 | ISS-AMG-62 |
| TD-18 | ISS-AMG-64 |
| TD-20 | ISS-AMG-62 |
| TD-21 | ISS-AMG-61 |
| TD-22 | ISS-AMG-63 |
| TD-24 | ISS-AMG-63 |
| TD-26 | ISS-AMG-64 |
| TD-28 | ISS-AMG-63 |
| TD-29 | ISS-AMG-63 |
| TD-31 | ISS-AMG-62 |
| TD-33 | ISS-AMG-64 |
| TD-36 | ISS-AMG-63 |
| TD-38 | ISS-AMG-61 |
| TD-42 | ISS-AMG-63 |
| TD-45 | ISS-AMG-64 |
| TD-46 | ISS-AMG-64 |
| TD-49 | ISS-AMG-63 |
| TD-52 | ISS-AMG-63 |
| TD-53 | ISS-AMG-64 |
| TD-56 | ISS-AMG-63 |
| TD-63 | ISS-AMG-63 |
| TD-65 | ISS-AMG-61 |
| TD-68 | ISS-AMG-63 |
| TD-71 | ISS-AMG-61 |
| TD-72 | ISS-AMG-63 |
| TD-75 | ISS-AMG-61 |
| TD-77 | ISS-AMG-61 |
| TD-81 | ISS-AMG-61 |
| TD-82 | ISS-AMG-61 |
| TD-113 | ISS-AMG-61 |
| O-22, O-28 | ISS-AMG-65 |

### Owner split

| Owner | Drafts | What |
|---|---|---|
| PC-Doc | 1, 2, 3, 4 | ISS-AMG-61 to ISS-AMG-64 (wording, several languages each) |
| RD | 5 | ISS-AMG-65 (label spacing) |
