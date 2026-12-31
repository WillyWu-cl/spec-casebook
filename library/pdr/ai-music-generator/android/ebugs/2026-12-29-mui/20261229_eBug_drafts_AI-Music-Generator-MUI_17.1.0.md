# AI Music Generator (Android) — eBug drafts, MUI run, PDR-A 17.1.0 build 2612281

**Source:** Spec Agent v2 run `library/pdr/ai-music-generator/android/runs/2026-12-29-mui/` (phase MUI, TC-217 to TC-243, REQ-009) on 2026-12-29. Samsung Galaxy A53 SM-A5360, Android 15, font scale 1.1, Stage, Free account. TR261228-0065, 17.1.0.2612281. Tally: 15 Pass, 12 Fail.

**Status:** All 37 filed on 2026-12-29 as DRA262612P0308 to DRA262612P0344 on TR261228-0065 (`filed_bugcodes.md`). Spec links of 31 corrected on eCL the same day (`link-fixes.md`).

**Filed by:** ETHAN_HSU on 2026-12-29

**Legend:** Class UI for every entry. S2 where a requirement is broken for a whole feature, S3 for one language. Owner: PC-Doc for wording, RD for layout and formats.

Rules: `ebugs.md`, `mui.md` §4 and the spec agent v2 overlay. No entry comes from a failed generation, so no log excerpt is attached. There is no translation sheet for this feature, so the better wordings are the run's own judgement.

---

## 1. ISS-AMG-24 — All 28 texts of the Lyria 3 form stay in English in all 26 languages  ·  Class: UI  ·  Severity: S2  ·  Owner: PC-Doc

**Report step:** TC-217 (APK), seen in TC-218 to TC-243  ·  **Reproduce:** 26/26  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The APK holds no translation of these 28 `ai_music_lyria3_*` strings in any of the 26 languages. The walks showed 22 of them in English; the attached list names all 28, and the six not reached. S2: R-099 says every user-facing string is translated. The German screens stand for all languages; the bubble also shows English in all 26 (files/bubble.md).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][MUI] AI Music Generator: 「Generate Song」, 「Vocal」, 「Sort By」 and dialogs are not translated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to German (de-DE) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Jetzt testen」
7. Turn on 「Vocal」
8. Tap ⓘ beside 「Vocal Gender」
9. Tap the box under 「Import Reference Image」
10. Tap 10 photos
11. Tap 「Weiter」
12. Tap the history icon at the top right (the account has songs)
13. Tap ⋮ on a song
14. Tap 「Löschen」
15. Tap the left button of the dialog
16. Tap 「Favorit」
17. Tap the sort icon
18. Go back to the Launcher
19. Tap New Project (first tile)
20. Tap ‹ on Add Media
21. Tap Add Music on the timeline
22. Tap the search box
23. Check the texts on each page

Result:
28 texts, among them 「Generate Song」, 「Vocal」, 「Language」 and 「Sort By」, stay in English in all 26 languages.
摘要：新版表單 28 個字串在 26 種語系皆未翻譯，顯示英文。
{17.1.0_amg24_deu_form.jpg} {17.1.0_amg24_deu_description_hint.jpg} {17.1.0_amg24_deu_hint.jpg} {17.1.0_amg24_deu_image_hint.jpg} {17.1.0_amg24_deu_failed_header.jpg} {17.1.0_amg24_deu_delete_dialog.jpg} {17.1.0_amg24_deu_sort_by.jpg} {17.1.0_amg24_deu_bubble.jpg} {17.1.0_amg24_deu_search_notice.jpg} {17.1.0_amg24_untranslated_strings.txt}

Expect Result:
Every text shows in the app language, as the other texts on the same pages do.
摘要：所有字串應依介面語系顯示翻譯。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — all
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/01_ISS-AMG-24/`

---

## 2. ISS-AMG-25 — My AI Music dates keep the English month-day pattern in all 26 languages  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** O-13, TD-87 (TC-218 to TC-243)  ·  **Reproduce:** 26/26  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The month name is translated but the pattern 「MMM d」 is fixed, so 日 / 일 is missing and most languages want the day first. A format of the app, not a text, so RD. No spec text or drawing states a format for other languages: your call whether to file. A sister case, the English 「Nov 26」 in Text to Image history, was fixed (DRA262611P0361, closed).

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][MUI] AI Music Generator: My AI Music dates keep the English order (「12月 29」, 「Dez. 29」)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Japanese (ja-JP) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「今すぐトライ」
7. Tap the history icon at the top right (the account has songs)
8. Check the date above the songs

Result:
Dates read 「12月 29」, 「12월 29」, 「Dez. 29」: a translated month in the English month-day pattern.
摘要：My AI Music 日期僅翻譯月份，仍用英文月日格式，缺「日」。
{17.1.0_amg25_jpn_date.jpg} {17.1.0_amg25_kor_date.jpg} {17.1.0_amg25_deu_date.jpg} {17.1.0_amg25_fra_date.jpg} {17.1.0_amg25_dates_by_language.txt}

Expect Result:
Dates follow the app language, for example 「12月29日」 in Japanese.
摘要：日期格式應依介面語系顯示，例如「12月29日」。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — all
Spec Link: Design, Recent Task (My AI Music) board (the generated tasks, the ⋮ sheet and Sort By panel) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/02_ISS-AMG-25/`

---

## 3. ISS-AMG-26 — RUS: the Language menu cuts Traditional Chinese and 「Далее」 covers the photo count  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-226  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** Two texts of one language, so one bug. The menu width is fixed (also cut in IND, MAY, VIT, UKR, one bug each); the panel text runs 70 px under the button, in Russian only. The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][RUS] AI Music Generator: 「Китайский (традиц…」 is cut, and 「Далее」 covers the photo count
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
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Tap the box under 「Import Reference Image」
10. Tap 10 photos
11. Check the panel text beside 「Далее」

Result:
The language name ends in 「…」, and 「Далее」 covers the end of 「(10/10)」.
摘要：俄文語言選單的繁中名稱被截斷，「Далее」蓋住照片數量。
{17.1.0_amg26_rus_language_menu.jpg} {17.1.0_amg26_enu_language_menu.jpg} {17.1.0_amg26_rus_photo_count.jpg} {17.1.0_amg26_enu_photo_count.jpg}

Expect Result:
Both texts show whole.
摘要：語言名稱與照片數量應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — RUS
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/03_ISS-AMG-26/`

---

## 4. ISS-AMG-27 — NLD: the landscape title shows 「AI-muziek」 and drops 「generator」  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-228  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The translation holds a line break (「AI-muziek⏎generator」, `menu_ai_music`) and the landscape title is one line. PC-Doc added the break for the Audio toolbar in DRA262605-0160 (closed), so taking it out of the text would bring that bug back: the title has to drop it, hence RD. Portrait shows it on two lines (TD-37). The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][NLD] AI Music Generator: landscape page title shows only 「AI-muziek」, 「generator」 is missing
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Dutch (nl-NL) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Probeer nu」
7. Turn the phone to landscape
8. Check the title at the top left

Result:
The title reads 「AI-muziek」; 「generator」 is missing.
摘要：荷蘭文橫向標題只顯示「AI-muziek」，缺少「generator」。
{17.1.0_amg27_nld_landscape_title.jpg} {17.1.0_amg27_enu_landscape_title.jpg}

Expect Result:
The whole name 「AI-muziekgenerator」 shows, as 「AI Music Generator」 does in English.
摘要：橫向標題應完整顯示功能名稱。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — NLD
Spec Link: Design, Landscape — AI Music Generator board (the page title in the top bar) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2985-54875
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/04_ISS-AMG-27/`

---

## 5. ISS-AMG-28 — IND: the Language menu cuts the name of Traditional Chinese  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-229  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The menu width is fixed and the tick column stays empty (also cut in RUS, IND, MAY, VIT, UKR, one bug each). A shorter wording (TD-111) would also fit. The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][IND] AI Music Generator: 「Bahasa Tionghoa Tr…」 is truncated in the Language menu
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Indonesian (id-ID) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Cobalah」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Check the third name

Result:
Traditional Chinese reads 「Bahasa Tionghoa Tr…」.
摘要：語言選單的繁體中文名稱被截斷。
{17.1.0_amg28_ind_language_menu.jpg} {17.1.0_amg28_enu_language_menu.jpg}

Expect Result:
The language name shows whole.
摘要：語言名稱應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — IND
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/05_ISS-AMG-28/`

---

## 6. ISS-AMG-29 — THA: the Music page heading 「ไลบรารี่ส่วนตัว」 is cut at the top  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-230  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** About 4 px are missing inside the text box. Not the same as DRA262612P0293 (the heading is larger and bolder than Design). The same page is reached from any project. The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][THA] AI Music Generator: Music page heading 「ไลบรารี่ส่วนตัว」 is cut off at the top
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Thai (th-TH) in Android's per-app language settings
3. Tap New Project (first tile)
4. Tap ‹ on Add Media
5. Tap Add Music on the timeline
6. Check the heading 「ไลบรารี่ส่วนตัว」

Result:
「ไ」 ends in a flat line and the tone mark over 「รี่」 is only half as high as it should be.
摘要：音樂頁「Personal Library」標題上緣被切掉。
{17.1.0_amg29_tha_personal_library.jpg} {17.1.0_amg29_enu_personal_library.jpg}

Expect Result:
The heading shows whole.
摘要：標題文字應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — THA
Spec Link: PM, Entry points and demo page board (arrow from the Music page tab to the demo page) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/06_ISS-AMG-29/`

---

## 7. ISS-AMG-30 — MAY: the Language menu cuts the name of Traditional Chinese  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-231  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The menu width is fixed and the tick column stays empty (also cut in RUS, IND, MAY, VIT, UKR, one bug each). The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][MAY] AI Music Generator: 「Bahasa Cina Tradisi…」 is truncated in the Language menu
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Malay (ms-MY) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Cuba sekarang」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Check the third name

Result:
Traditional Chinese reads 「Bahasa Cina Tradisi…」.
摘要：語言選單的繁體中文名稱被截斷。
{17.1.0_amg30_may_language_menu.jpg} {17.1.0_amg30_enu_language_menu.jpg}

Expect Result:
The language name shows whole.
摘要：語言名稱應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — MAY
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/07_ISS-AMG-30/`

---

## 8. ISS-AMG-31 — HIN: the Music page heading 「निजी लाइब्रेरी」 is cut at the top  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-232  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The same loops are round elsewhere on the page. Not the same as DRA262612P0293 (the heading is larger and bolder than Design). The same page is reached from any project. The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][HIN] AI Music Generator: Music page heading 「निजी लाइब्रेरी」 is cut off at the top
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Hindi (hi-IN) in Android's per-app language settings
3. Tap New Project (first tile)
4. Tap ‹ on Add Media
5. Tap Add Music on the timeline
6. Check the heading 「निजी लाइब्रेरी」

Result:
The loops above the letters all end in one flat line.
摘要：音樂頁「Personal Library」標題上緣被切掉。
{17.1.0_amg31_hin_personal_library.jpg} {17.1.0_amg31_enu_personal_library.jpg}

Expect Result:
The heading shows whole.
摘要：標題文字應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — HIN
Spec Link: PM, Entry points and demo page board (arrow from the Music page tab to the demo page) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/08_ISS-AMG-31/`

---

## 9. ISS-AMG-32 — ARA: the Music page titles By Theme and By Mood are cut at the bottom  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-234  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The title box is 56 px high whatever the script; Hebrew is whole in it. The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ARA] AI Music Generator: Music page titles By Theme and By Mood are cut off at the bottom
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Arabic (ar-SA) in Android's per-app language settings
3. Tap New Project (first tile)
4. Tap ‹ on Add Media
5. Tap Add Music on the timeline
6. Check the titles 「حسب الموضوع」 and 「حسب الحالة المزاجية」

Result:
The lower part of the letters in both titles is cut off.
摘要：音樂頁兩個分類標題下緣被切掉。
{17.1.0_amg32_ara_section_titles.jpg} {17.1.0_amg32_enu_section_titles.jpg}

Expect Result:
Both titles show whole.
摘要：標題文字應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — ARA
Spec Link: PM, Entry points and demo page board (arrow from the Music page tab to the demo page) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/09_ISS-AMG-32/`

---

## 10. ISS-AMG-33 — VIT: the Language menu cuts the name of Traditional Chinese  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-235  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The menu width is fixed and the tick column stays empty (also cut in RUS, IND, MAY, VIT, UKR, one bug each). The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][VIT] AI Music Generator: 「Tiếng Trung Phồn T…」 is truncated in the Language menu
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Vietnamese (vi-VN) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Dùng thử Ngay」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Check the third name

Result:
Traditional Chinese reads 「Tiếng Trung Phồn T…」.
摘要：語言選單的繁體中文名稱被截斷。
{17.1.0_amg33_vit_language_menu.jpg} {17.1.0_amg33_enu_language_menu.jpg}

Expect Result:
The language name shows whole.
摘要：語言名稱應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — VIT
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/10_ISS-AMG-33/`

---

## 11. ISS-AMG-34 — FAR: the Music page titles By Theme and By Mood are cut at the bottom  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-238  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The title box is 56 px high whatever the script; Hebrew is whole in it. The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][FAR] AI Music Generator: Music page titles By Theme and By Mood are cut off at the bottom
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Persian (fa-IR) in Android's per-app language settings
3. Tap New Project (first tile)
4. Tap ‹ on Add Media
5. Tap Add Music on the timeline
6. Check the titles 「بر اساس موضوع」 and 「بر اساس حالت روحی」

Result:
The lower part of the letters in both titles is cut off.
摘要：音樂頁兩個分類標題下緣被切掉。
{17.1.0_amg34_far_section_titles.jpg} {17.1.0_amg34_enu_section_titles.jpg}

Expect Result:
Both titles show whole.
摘要：標題文字應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — FAR
Spec Link: PM, Entry points and demo page board (arrow from the Music page tab to the demo page) -
https://www.figma.com/design/wOkaeCz5YYpjBQtUlUZy75/Music-Generator--Lyria-3-?node-id=83-7955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/11_ISS-AMG-34/`

---

## 12. ISS-AMG-35 — UKR: the Language menu cuts the name of Traditional Chinese  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-243  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** The menu width is fixed and the tick column stays empty (also cut in RUS, IND, MAY, VIT, UKR, one bug each). The A53 ran at font scale 1.1. A layout fault: the logs show no error for it.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UKR] AI Music Generator: 「Традиційна китайс…」 is truncated in the Language menu
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Ukrainian (uk-UA) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Спробуйте зараз」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Check the third name

Result:
Traditional Chinese reads 「Традиційна китайс…」.
摘要：語言選單的繁體中文名稱被截斷。
{17.1.0_amg35_ukr_language_menu.jpg} {17.1.0_amg35_enu_language_menu.jpg}

Expect Result:
The language name shows whole.
摘要：語言名稱應完整顯示。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: truncation — UKR
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/12_ISS-AMG-35/`

---

## 13. ISS-AMG-36 — CHS: 「英文」, 「法文」 and 「你」 differ from the wording around them  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-219 (TD-4, TD-89)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 3 texts, each seen on screen: 「描述你的想法」 for Describe your idea → 描述您的想法; 「英文」 for English → 英语; 「法文」 for French → 法语. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][CHS] AI Music Generator: 「英文」, 「法文」 and 「你」 differ from the wording around them
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Simplified Chinese (zh-Hans-CN) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「立即试用」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Scroll the list to its end
10. Check the texts boxed in the screenshots

Result:
「英文」 and 「法文」 sit beside 「日语」 and 「德语」, and the heading says 「你」 where other texts say 「您」.
摘要：簡中語言名稱「文」「语」混用，標題用「你」而其他用「您」。
{17.1.0_amg36_chs_form.jpg} {17.1.0_amg36_chs_menu_language.jpg} {17.1.0_amg36_chs_menu_language_2.jpg} {17.1.0_amg36_chs_wording.txt}

Expect Result:
「英语」, 「法语」 and 「描述您的想法」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — CHS
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/13_ISS-AMG-36/`

---

## 14. ISS-AMG-37 — JPN: 「推定曲の長さ」 reads as length of the estimated song  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-220 (TD-5)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 1 text, each seen on screen: 「推定曲の長さ」 for Estimated song length → 曲の長さ（目安）. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][JPN] AI Music Generator: 「推定曲の長さ」 reads as length of the estimated song
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Japanese (ja-JP) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「今すぐトライ」
7. Check the texts boxed in the screenshots

Result:
The label 「推定曲の長さ」 reads as "length of the estimated song".
摘要：日文「推定曲の長さ」語意變成「推定歌曲的長度」。
{17.1.0_amg37_jpn_form.jpg} {17.1.0_amg37_jpn_wording.txt}

Expect Result:
「曲の長さ（目安）」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — JPN
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/14_ISS-AMG-37/`

---

## 15. ISS-AMG-38 — ESP: Deselect All, 「Sentimientos」 and 「Informe」 have the wrong meaning  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-221 (TD-6, TD-9, TD-10, TD-86, TD-91)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 6 texts, each seen on screen: 「Sentimientos」 for Mood → Estado de ánimo; 「Describe tu idea」 for Describe your idea → Describa su idea; 「Las tareas se almacenan en la nube durante un año. Descarga las que quieras guardar en el almacenamiento local.」 for Tasks are kept on the cloud for 1 year. Please download any you want to keep locally. → Descargue las que quiera…; 「Quitar todo」 for Deselect All → Deseleccionar todo; 「Informe」 for Report → Denunciar; 「Agregar multimedia」 for Add Media → Añadir multimedia. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ESP] AI Music Generator: Deselect All, 「Sentimientos」 and 「Informe」 have the wrong meaning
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
7. Tap the box under 「Import Reference Image」
8. Tap ‹
9. Tap the history icon at the top right (the account has songs)
10. Tap ⋮ on a song
11. Close the sheet
12. Tap 「Administrar」
13. Tap the select-all text at the top
14. Check the texts boxed in the screenshots

Result:
Deselect All reads as "remove all", 「Sentimientos」 means feelings, 「Informe」 a document; tú and usted are mixed.
摘要：西文多處譯意錯誤，且 tú 與 usted 混用。
{17.1.0_amg38_esp_form.jpg} {17.1.0_amg38_esp_addmedia.jpg} {17.1.0_amg38_esp_generated.jpg} {17.1.0_amg38_esp_more.jpg} {17.1.0_amg38_esp_manage_all.jpg} {17.1.0_amg38_esp_wording.txt}

Expect Result:
「Estado de ánimo」, 「Denunciar」, usted in every text, and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ESP
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/15_ISS-AMG-38/`

---

## 16. ISS-AMG-39 — KOR: 「키보드로 검색」, 「국가」 and 「보고서」 have the wrong meaning  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-222 (TD-11, TD-12, TD-86, TD-92, TD-93)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 6 texts, each seen on screen: 「여자」 for Female → 여성; 「남자」 for Male → 남성; 「사진을 한번에 10 장만 업로드할 수 있습니다.」 for Only 10 photos can be uploaded at a time → 사진은 한 번에 10장만 업로드할 수 있습니다.; 「보고서」 for Report → 신고; 「키보드로 검색」 for Search by keywords → 키워드로 검색; 「국가」 for Country → 컨트리. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][KOR] AI Music Generator: 「키보드로 검색」, 「국가」 and 「보고서」 have the wrong meaning
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Korean (ko-KR) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「사용해 보기」
7. Tap 「장르」
8. Turn on 「Vocal」
9. Tap the 「Vocal Gender」 field
10. Tap the box under 「Import Reference Image」
11. Tap 10 photos
12. Tap an 11th photo
13. Tap ‹
14. Tap the history icon at the top right (the account has songs)
15. Tap ⋮ on a song
16. Go back to the Launcher
17. Tap New Project (first tile)
18. Tap ‹ on Add Media
19. Tap Add Music on the timeline
20. Check the texts boxed in the screenshots

Result:
「키보드로 검색」 says search with the keyboard, the genre 「국가」 means nation, 「보고서」 a document.
摘要：韓文「用鍵盤搜尋」「國家」「報告書」等譯意錯誤。
{17.1.0_amg39_kor_genre.jpg} {17.1.0_amg39_kor_vocal.jpg} {17.1.0_amg39_kor_menu_gender.jpg} {17.1.0_amg39_kor_addmedia_11.jpg} {17.1.0_amg39_kor_more.jpg} {17.1.0_amg39_kor_music.jpg} {17.1.0_amg39_kor_wording.txt}

Expect Result:
「키워드로 검색」, 「컨트리」, 「신고」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — KOR
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/16_ISS-AMG-39/`

---

## 17. ISS-AMG-40 — DEU: 「Freigeben」, 「Neuestes」 and 「Bericht」 are wrong for these actions  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-223 (TD-15, TD-16, TD-86)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 3 texts, each seen on screen: 「Freigeben」 for Share → Teilen; 「Neuestes」 for Newest → Neueste zuerst; 「Bericht」 for Report → Melden. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][DEU] AI Music Generator: 「Freigeben」, 「Neuestes」 and 「Bericht」 are wrong for these actions
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to German (de-DE) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Jetzt testen」
7. Tap the history icon at the top right (the account has songs)
8. Tap ⋮ on a song
9. Close the sheet
10. Tap 「Favorit」
11. Tap the sort icon
12. Check the texts boxed in the screenshots

Result:
「Freigeben」 means release, 「Neuestes」 does not agree with songs, and 「Bericht」 is a document.
摘要：德文「Freigeben」「Neuestes」「Bericht」用字不正確。
{17.1.0_amg40_deu_more.jpg} {17.1.0_amg40_deu_sort.jpg} {17.1.0_amg40_deu_wording.txt}

Expect Result:
「Teilen」, 「Neueste zuerst」 and 「Melden」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — DEU
Spec Link: Design, Recent Task (My AI Music) board (the generated tasks, the ⋮ sheet and Sort By panel) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2914-23123
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/17_ISS-AMG-40/`

---

## 18. ISS-AMG-41 — FRA: 「Rapport」 and the genre 「Batterie et Basse」 are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-224 (TD-86, TD-98)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 2 texts, each seen on screen: 「Rapport」 for Report → Signaler; 「Batterie et Basse」 for Drum n Bass → Drum and bass. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][FRA] AI Music Generator: 「Rapport」 and the genre 「Batterie et Basse」 are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to French (fr-FR) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Essayer」
7. Tap 「Genre」
8. Tap the history icon at the top right (the account has songs)
9. Tap ⋮ on a song
10. Check the texts boxed in the screenshots

Result:
「Rapport」 is a document, and the genre Drum n Bass is translated word for word as instruments.
摘要：法文「Rapport」為報告書，曲風 Drum n Bass 被逐字翻譯。
{17.1.0_amg41_fra_genre.jpg} {17.1.0_amg41_fra_more.jpg} {17.1.0_amg41_fra_wording.txt}

Expect Result:
「Signaler」 and 「Drum and bass」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — FRA
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/18_ISS-AMG-41/`

---

## 19. ISS-AMG-42 — ITA: genre 「Trapano」 is the power tool, and five more wrong texts  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-225 (TD-27, TD-86, TD-96, TD-97, TD-98, TD-100)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 6 texts, each seen on screen: 「Al momento possono essere caricate solo 10 foto」 for Only 10 photos can be uploaded at a time → Si possono caricare solo 10 foto alla volta; 「Rapporto」 for Report → Segnala; 「Creatore musica」 for Creator Music → Musica per creator; 「Trapano」 for Drill → Drill; 「Tamburo e Bassi」 for Drum n Bass → Drum and bass; 「Vacanze」 for Holiday Season → Festività. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ITA] AI Music Generator: genre 「Trapano」 is the power tool, and five more wrong texts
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
7. Tap 「Genere」
8. Tap 「Tema」
9. Tap the box under 「Import Reference Image」
10. Tap 10 photos
11. Tap an 11th photo
12. Tap ‹
13. Tap the history icon at the top right (the account has songs)
14. Tap ⋮ on a song
15. Go back to the Launcher
16. Tap New Project (first tile)
17. Tap ‹ on Add Media
18. Tap Add Music on the timeline
19. Check the texts boxed in the screenshots

Result:
The genre Drill reads 「Trapano」 (power tool); five more texts have the wrong meaning (attached list).
摘要：義大利文曲風 Drill 譯成電鑽，另有五處譯意錯誤。
{17.1.0_amg42_ita_genre.jpg} {17.1.0_amg42_ita_theme.jpg} {17.1.0_amg42_ita_addmedia_11.jpg} {17.1.0_amg42_ita_more.jpg} {17.1.0_amg42_ita_music.jpg} {17.1.0_amg42_ita_wording.txt}

Expect Result:
「Drill」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ITA
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/19_ISS-AMG-42/`

---

## 20. ISS-AMG-43 — RUS: 「Отменить все」, 「Управляйте」 and three more texts are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-226 (TD-30, TD-32, TD-86, TD-95, TD-96)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 5 texts, each seen on screen: 「Управляйте」 for Manage → Управлять; 「Отменить все」 for Deselect All → Снять выделение; 「Отчет」 for Report → Пожаловаться; 「французский」 for French → Французский; 「Создатель музыки」 for Creator Music → Музыка для авторов. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][RUS] AI Music Generator: 「Отменить все」, 「Управляйте」 and three more texts are wrong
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
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Scroll the list to its end
10. Tap the history icon at the top right (the account has songs)
11. Tap ⋮ on a song
12. Close the sheet
13. Tap 「Управляйте」
14. Tap the select-all text at the top
15. Go back to the Launcher
16. Tap New Project (first tile)
17. Tap ‹ on Add Media
18. Tap Add Music on the timeline
19. Check the texts boxed in the screenshots

Result:
「Отменить все」 reads as cancel all, 「Управляйте」 is an order, and three more texts are wrong.
摘要：俄文「Отменить все」等五處譯意、語氣或大小寫錯誤。
{17.1.0_amg43_rus_menu_language_2.jpg} {17.1.0_amg43_rus_generated.jpg} {17.1.0_amg43_rus_more.jpg} {17.1.0_amg43_rus_manage_all.jpg} {17.1.0_amg43_rus_music.jpg} {17.1.0_amg43_rus_wording.txt}

Expect Result:
「Снять выделение」, 「Управлять」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — RUS
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/20_ISS-AMG-43/`

---

## 21. ISS-AMG-44 — PTB: 「Relatório」, 「Bateria e baixo」 and 「Temporada de férias」 are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-227 (TD-86, TD-98, TD-100)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 3 texts, each seen on screen: 「Relatório」 for Report → Denunciar; 「Bateria e baixo」 for Drum n Bass → Drum and bass; 「Temporada de férias」 for Holiday Season → Festas de fim de ano. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][PTB] AI Music Generator: 「Relatório」, 「Bateria e baixo」 and 「Temporada de férias」 are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Brazilian Portuguese (pt-BR) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Experimentar」
7. Tap 「Gênero」
8. Tap 「Tema」
9. Tap the history icon at the top right (the account has songs)
10. Tap ⋮ on a song
11. Check the texts boxed in the screenshots

Result:
「Relatório」 is a document, 「Bateria e baixo」 names instruments, 「Temporada de férias」 is vacation time.
摘要：巴葡「Relatório」「Bateria e baixo」等三處譯意錯誤。
{17.1.0_amg44_ptb_genre.jpg} {17.1.0_amg44_ptb_theme.jpg} {17.1.0_amg44_ptb_more.jpg} {17.1.0_amg44_ptb_wording.txt}

Expect Result:
「Denunciar」, 「Drum and bass」 and 「Festas de fim de ano」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — PTB
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/21_ISS-AMG-44/`

---

## 22. ISS-AMG-45 — NLD: genre tag Drill reads 「Inzoomen」 (zoom in)  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-228 (TD-101)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 1 text, each seen on screen: 「Inzoomen」 for Drill → Drill. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][NLD] AI Music Generator: genre tag Drill reads 「Inzoomen」 (zoom in)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Dutch (nl-NL) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Probeer nu」
7. Tap 「Genre」
8. Check the texts boxed in the screenshots

Result:
The genre tag Drill reads 「Inzoomen」, which means zoom in.
摘要：荷蘭文曲風 Drill 譯成「放大」。
{17.1.0_amg45_nld_genre.jpg} {17.1.0_amg45_nld_wording.txt}

Expect Result:
「Drill」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — NLD
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/22_ISS-AMG-45/`

---

## 23. ISS-AMG-46 — IND: 「Bagi」 (divide) for Share and 「Laporan」 for Report  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-229 (TD-40, TD-86, TD-111)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 3 texts, each seen on screen: 「Bagi」 for Share → Bagikan; 「Laporan」 for Report → Laporkan; 「Bahasa Tionghoa Tradisional」 for Traditional Chinese → Tionghoa Tradisional. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][IND] AI Music Generator: 「Bagi」 (divide) for Share and 「Laporan」 for Report
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Indonesian (id-ID) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Cobalah」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Tap the history icon at the top right (the account has songs)
10. Tap ⋮ on a song
11. Check the texts boxed in the screenshots

Result:
「Bagi」 means divide, 「Laporan」 is a document, and one language name alone starts with 「Bahasa」.
摘要：印尼文「Bagi」為分割、「Laporan」為報告書，語言名稱不一致。
{17.1.0_amg46_ind_menu_language.jpg} {17.1.0_amg46_ind_more.jpg} {17.1.0_amg46_ind_wording.txt}

Expect Result:
「Bagikan」, 「Laporkan」 and 「Tionghoa Tradisional」.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — IND
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/23_ISS-AMG-46/`

---

## 24. ISS-AMG-47 — THA: photo limit, error title and 「ผู้สร้างเพลง」 are mistranslated  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-230 (TD-43, TD-44, TD-109, TD-110, TD-111)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 5 texts, each seen on screen: 「เกิดข้อผิดพลาดหนึ่งขึ้น」 for An Error Has Occurred → เกิดข้อผิดพลาด; 「มีแค่ 10 ภาพถ่ายที่สามารถอัปโหลดได้พร้อมกัน」 for Only 10 photos can be uploaded at a time → อัปโหลดภาพได้ครั้งละไม่เกิน 10 ภาพ; 「อัพโหลดภาพถ่ายสูงสุด 10 ภาพ (10/10)」 for Upload up to 10 photos → อัปโหลดภาพถ่ายสูงสุด 10 ภาพ; 「ผู้สร้างเพลง」 for Creator Music → เพลงสำหรับครีเอเตอร์; 「ภาษาจีนดั้งเดิม」 for Traditional Chinese → จีนดั้งเดิม. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][THA] AI Music Generator: photo limit, error title and 「ผู้สร้างเพลง」 are mistranslated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Thai (th-TH) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「ลองใช้เลย」
7. Turn on 「Vocal」
8. Tap the 「Language」 field
9. Tap the box under 「Import Reference Image」
10. Tap 10 photos
11. Tap an 11th photo
12. Tap ‹
13. Tap the history icon at the top right (the account has songs)
14. Tap 「ดูรายละเอียด」 on a song that did not finish
15. Tap 「ตกลง」
16. Go back to the Launcher
17. Tap New Project (first tile)
18. Tap ‹ on Add Media
19. Tap Add Music on the timeline
20. Check the texts boxed in the screenshots

Result:
The photo limit, a dialog title, a music tab and a language name are literal or wrong; upload has two spellings.
摘要：泰文照片上限、錯誤標題、音樂分頁等譯文生硬或拼字不一。
{17.1.0_amg47_tha_menu_language.jpg} {17.1.0_amg47_tha_addmedia_10.jpg} {17.1.0_amg47_tha_addmedia_11.jpg} {17.1.0_amg47_tha_viewdetails.jpg} {17.1.0_amg47_tha_music.jpg} {17.1.0_amg47_tha_wording.txt}

Expect Result:
The natural wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — THA
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/24_ISS-AMG-47/`

---

## 25. ISS-AMG-48 — MAY: 「Desa」, 「Seram sejuk」 and three more tags or names are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-231 (TD-103, TD-104, TD-107, TD-108, TD-111)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 5 texts, each seen on screen: 「Desa」 for Country → Country; 「Seram sejuk」 for Chill → Santai; 「Gembira」 for Euphoric → Euforia; 「Musim Cuti」 for Holiday Season → Musim Perayaan; 「Inggeris」 for English → Bahasa Inggeris. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][MAY] AI Music Generator: 「Desa」, 「Seram sejuk」 and three more tags or names are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Malay (ms-MY) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Cuba sekarang」
7. Tap 「Genre」
8. Tap 「Suasana」
9. Tap 「Tema」
10. Turn on 「Vocal」
11. Tap the 「Language」 field
12. Go back to the Launcher
13. Tap New Project (first tile)
14. Tap ‹ on Add Media
15. Tap Add Music on the timeline
16. Check the texts boxed in the screenshots

Result:
Country reads 「Desa」 (village), Chill 「Seram sejuk」 (shivers), and Euphoric and Happy are both 「Gembira」.
摘要：馬來文曲風、情緒標籤譯意錯誤，且兩個標籤同名。
{17.1.0_amg48_may_genre.jpg} {17.1.0_amg48_may_mood.jpg} {17.1.0_amg48_may_theme.jpg} {17.1.0_amg48_may_menu_language.jpg} {17.1.0_amg48_may_music.jpg} {17.1.0_amg48_may_wording.txt}

Expect Result:
「Country」, 「Santai」, 「Euforia」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — MAY
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/25_ISS-AMG-48/`

---

## 26. ISS-AMG-49 — HIN: 「सभी का चयन रद्द क」 stops mid-word, and five more texts are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-232 (TD-47, TD-48, TD-103, TD-104, TD-105, TD-106)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 6 texts, each seen on screen: 「सभी का चयन रद्द क」 for Deselect All → सभी का चयन रद्द करें; 「अनुमानित गीत की लंबाई」 for Estimated song length → गीत की अनुमानित लंबाई; 「देश」 for Country → कंट्री; 「मस्ती भरा」 for Chill → सुकून भरा; 「किसी की याद में उदास」 for Nostalgic → पुरानी यादें; 「शिशु」 for Kids → बच्चे. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][HIN] AI Music Generator: 「सभी का चयन रद्द क」 stops mid-word, and five more texts are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Hindi (hi-IN) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「अभी इसे आज़माएँ」
7. Tap 「शैली」
8. Tap 「थीम」
9. Tap the history icon at the top right (the account has songs)
10. Tap 「मैनेज करें」
11. Tap the select-all text at the top
12. Go back to the Launcher
13. Tap New Project (first tile)
14. Tap ‹ on Add Media
15. Tap Add Music on the timeline
16. Check the texts boxed in the screenshots

Result:
Deselect All reads 「सभी का चयन रद्द क」 and stops mid-word; five more texts have the wrong meaning.
摘要：印地文「取消全選」譯文缺字，另有五處譯意錯誤。
{17.1.0_amg49_hin_form.jpg} {17.1.0_amg49_hin_genre.jpg} {17.1.0_amg49_hin_theme.jpg} {17.1.0_amg49_hin_manage_all.jpg} {17.1.0_amg49_hin_music.jpg} {17.1.0_amg49_hin_wording.txt}

Expect Result:
「सभी का चयन रद्द करें」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — HIN
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/26_ISS-AMG-49/`

---

## 27. ISS-AMG-50 — ESM: 「Comparte」, 「Copia y genera」, 「País」 and 「Informe」 are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-233 (TD-50, TD-86, TD-103, TD-112)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 7 texts, each seen on screen: 「Comparte」 for Share → Compartir; 「Copia y genera」 for Copy & Generate → Copiar y generar; 「Informe」 for Report → Reportar; 「País」 for Country → Country; 「Persa」 for Persian → persa; 「Hebreo」 for Hebrew → hebreo; 「Vietnamita」 for Vietnamese → vietnamita. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ESM] AI Music Generator: 「Comparte」, 「Copia y genera」, 「País」 and 「Informe」 are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Mexican Spanish (es-MX) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Pruébalo Ahora」
7. Tap 「Género」
8. Turn on 「Vocal」
9. Tap the 「Language」 field
10. Scroll the list to its end
11. Tap the history icon at the top right (the account has songs)
12. Tap ⋮ on a song
13. Check the texts boxed in the screenshots

Result:
Two buttons are orders, 「País」 means nation, 「Informe」 is a document, and language names mix capitals.
摘要：墨西哥西文按鈕語氣不一、曲風譯成國家、大小寫混用。
{17.1.0_amg50_esm_genre.jpg} {17.1.0_amg50_esm_menu_language_2.jpg} {17.1.0_amg50_esm_menu_language_4.jpg} {17.1.0_amg50_esm_generated.jpg} {17.1.0_amg50_esm_more.jpg} {17.1.0_amg50_esm_wording.txt}

Expect Result:
「Compartir」, 「Copiar y generar」, 「Country」, 「Reportar」 and one letter case.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ESM
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/27_ISS-AMG-50/`

---

## 28. ISS-AMG-51 — ARA: language Polish, theme and genre names have the wrong meaning  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-234 (TD-51, TD-54, TD-114, TD-117, TD-119, TD-120, TD-121, TD-122)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 9 texts, each seen on screen: 「قالب」 for Theme → الموضوع; 「نسخ & توليد」 for Copy & Generate → نسخ وتوليد; 「حسّن」 for Polish → البولندية; 「Deutsch」 for German → الألمانية; 「Bahasa Melayu」 for Malay → الملايوية; 「مشغول &amp; محموم」 for Busy & Frantic → مشغول ومحموم; 「البلد」 for Country → كانتري; 「عرض التفاصيل المتداخلة」 for Drill → دريل; 「إبراز」 for Pop → بوب. The tag and keyword names are CMS data, the rest are app strings. Seen half in view at the bottom of its box, whole in the page source: 「مشغول &amp; محموم」. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][ARA] AI Music Generator: language Polish, theme and genre names have the wrong meaning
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
7. Tap 「النوع」
8. Tap 「المزاج」
9. Turn on 「Vocal」
10. Tap the 「Language」 field
11. Scroll the list to its end
12. Tap the history icon at the top right (the account has songs)
13. Check the texts boxed in the screenshots

Result:
Polish reads 「حسّن」 (improve), Theme 「قالب」 (template), and Country, Drill and Pop are not genre names.
摘要：阿文波蘭語譯成「改善」，主題與曲風名稱譯意錯誤。
{17.1.0_amg51_ara_form.jpg} {17.1.0_amg51_ara_genre.jpg} {17.1.0_amg51_ara_mood.jpg} {17.1.0_amg51_ara_menu_language.jpg} {17.1.0_amg51_ara_menu_language_3.jpg} {17.1.0_amg51_ara_generated.jpg} {17.1.0_amg51_ara_wording.txt}

Expect Result:
「البولندية」, 「الموضوع」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — ARA
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/28_ISS-AMG-51/`

---

## 29. ISS-AMG-52 — VIT: language names 「Chỉnh」 and 「ởdonesia」, 「Chia」 and more texts are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-235 (TD-55, TD-57, TD-58, TD-114, TD-115, TD-116, TD-120, TD-121, TD-122, TD-126, TD-127)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 17 texts, each seen on screen: 「Chia」 for Share → Chia sẻ; 「Loại」 for Genre → Thể loại; 「Mới」 for Newest → Mới nhất; 「Chỉnh」 for Polish → Tiếng Ba Lan; 「ởdonesia」 for Indonesian → Tiếng Indonesia; 「Hàn」 for Korean → Tiếng Hàn; 「Mã Lai」 for Malay → Tiếng Mã Lai; 「Hà Lan」 for Dutch → Tiếng Hà Lan; 「Thái」 for Thai → Tiếng Thái; 「Ucraina」 for Ukrainian → Tiếng Ukraina; 「Bồ Đào Nha」 for Portuguese → Tiếng Bồ Đào Nha; 「Quốc gia」 for Country → Nhạc đồng quê; 「Vào」 for Drill → Drill; 「Nổi bật」 for Pop → Pop; 「Theo Mẫu」 for By Theme → Theo chủ đề; 「Tâm Trạng」 for By Mood → Theo tâm trạng; 「Nhạc Sáng Tạo」 for Creator Music → Nhạc cho nhà sáng tạo. The tag and keyword names are CMS data, the rest are app strings. Seen half in view at the bottom of its box, whole in the page source: 「Nổi bật」. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][VIT] AI Music Generator: language names 「Chỉnh」 and 「ởdonesia」, 「Chia」 and more texts are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Vietnamese (vi-VN) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Dùng thử Ngay」
7. Tap 「Loại」
8. Turn on 「Vocal」
9. Tap the 「Language」 field
10. Scroll the list to its end
11. Tap the history icon at the top right (the account has songs)
12. Tap ⋮ on a song
13. Close the sheet
14. Tap 「Yêu thích」
15. Tap the sort icon
16. Go back to the Launcher
17. Tap New Project (first tile)
18. Tap ‹ on Add Media
19. Tap Add Music on the timeline
20. Check the texts boxed in the screenshots

Result:
Polish reads 「Chỉnh」 (adjust), Indonesian 「ởdonesia」, Share 「Chia」 (divide); see the attached list.
摘要：越南文語言名稱譯錯或亂碼，分享、曲風等譯意錯誤。
{17.1.0_amg52_vit_form.jpg} {17.1.0_amg52_vit_genre.jpg} {17.1.0_amg52_vit_menu_language_2.jpg} {17.1.0_amg52_vit_menu_language_3.jpg} {17.1.0_amg52_vit_menu_language_4.jpg} {17.1.0_amg52_vit_more.jpg} {17.1.0_amg52_vit_sort.jpg} {17.1.0_amg52_vit_music.jpg} {17.1.0_amg52_vit_wording.txt}

Expect Result:
「Tiếng Ba Lan」, 「Tiếng Indonesia」, 「Chia sẻ」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — VIT
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/29_ISS-AMG-52/`

---

## 30. ISS-AMG-53 — PLK: Pop reads 「Usuń」 (delete), wrong plurals and title case  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-236 (TD-59, TD-60, TD-61, TD-86, TD-119, TD-120, TD-122, TD-123, TD-130)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 13 texts, each seen on screen: 「Ulubiony」 for Favorite → Ulubione; 「Szacowany Czas Trwania Utworu」 for Estimated song length → Szacowany czas trwania utworu; 「Wybierz Utwory」 for Select Songs → Wybierz utwory; 「Moja Muzyka AI」 for My AI Music → Moja muzyka AI; 「4 wybranych utworów」 for 4 songs selected → Wybrano 4 utwory; 「Raport」 for Report → Zgłoś; 「Reklamy &amp; Zwiastuny」 for Ads & Trailers → Reklamy i zwiastuny; 「Kraj」 for Country → Country; 「Usuń」 for Pop → Pop; 「Zawieszenie」 for Suspense → Napięcie; 「Odznacz Wszystko」 for Deselect All → Odznacz wszystko; 「Wyświetl Szczegóły」 for View Details → Wyświetl szczegóły; 「Usuń Na Stałe」 for Permanently Delete → Usuń na stałe. The tag and keyword names are CMS data, the rest are app strings. Seen half in view at the bottom of its box, whole in the page source: 「Zawieszenie」. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][PLK] AI Music Generator: Pop reads 「Usuń」 (delete), wrong plurals and title case
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Polish (pl-PL) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Wypróbuj teraz」
7. Tap 「Gatunek」
8. Tap 「Nastrój」
9. Tap 「Motyw」
10. Tap the history icon at the top right (the account has songs)
11. Tap ⋮ on a song
12. Tap 「Usuń」
13. Tap the left button of the dialog
14. Tap 「Zarządzaj」
15. Tap the select-all text at the top
16. Tap 「Anuluj」
17. Tap 「Ulubiony」
18. Check the texts boxed in the screenshots

Result:
The genre Pop reads 「Usuń」 (delete); other tags, a plural and the letter case are also wrong.
摘要：波蘭文曲風 Pop 譯成「刪除」，複數與大小寫亦有誤。
{17.1.0_amg53_plk_form.jpg} {17.1.0_amg53_plk_genre_on.jpg} {17.1.0_amg53_plk_mood.jpg} {17.1.0_amg53_plk_theme.jpg} {17.1.0_amg53_plk_generated.jpg} {17.1.0_amg53_plk_more.jpg} {17.1.0_amg53_plk_delete.jpg} {17.1.0_amg53_plk_manage.jpg} {17.1.0_amg53_plk_manage_all.jpg} {17.1.0_amg53_plk_favorite.jpg} {17.1.0_amg53_plk_wording.txt}

Expect Result:
「Pop」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — PLK
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/30_ISS-AMG-53/`

---

## 31. ISS-AMG-54 — TRK: Polish reads 「Son dokunuşu uygula」, tab 「Favorilere ekle」, wrong tags  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-237 (TD-62, TD-64, TD-114, TD-117, TD-118, TD-120, TD-121, TD-122, TD-124, TD-125, TD-127)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 17 texts, each seen on screen: 「Favorilere ekle」 for Favorite → Favoriler; 「kadın」 for Female → Kadın; 「Son dokunuşu uygula」 for Polish → Lehçe; 「Deutsch」 for German → Almanca; 「Bahasa Melayu」 for Malay → Malayca; 「Nederlands」 for Dutch → Felemenkçe; 「ingilizce」 for English → İngilizce; 「ispanyolca」 for Spanish → İspanyolca; 「fransızca」 for French → Fransızca; 「tayca」 for Thai → Tayca; 「portekizce」 for Portuguese → Portekizce; 「Ülke」 for Country → Country; 「Detayları göster」 for Drill → Drill; 「Sıçrama」 for Pop → Pop; 「Tatil Sezonu」 for Holiday Season → Yılbaşı dönemi; 「Öfkelİ」 for Angry → Öfkeli; 「Yaratıcı Müzik」 for Creator Music → İçerik üretici müziği. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][TRK] AI Music Generator: Polish reads 「Son dokunuşu uygula」, tab 「Favorilere ekle」, wrong tags
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Turkish (tr-TR) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Şimdi deneyin」
7. Tap 「Tür」
8. Tap 「Ruh hali」
9. Tap 「Tema」
10. Turn on 「Vocal」
11. Tap the 「Language」 field
12. Scroll the list to its end
13. Tap the history icon at the top right (the account has songs)
14. Tap 「Favorilere ekle」
15. Go back to the Launcher
16. Tap New Project (first tile)
17. Tap ‹ on Add Media
18. Tap Add Music on the timeline
19. Check the texts boxed in the screenshots

Result:
Polish reads 「Son dokunuşu uygula」 (finishing touch), the Favorite tab 「Favorilere ekle」 (add to favorites).
摘要：土文波蘭語譯成「最後修飾」，收藏分頁譯成「加入收藏」。
{17.1.0_amg54_trk_genre.jpg} {17.1.0_amg54_trk_mood.jpg} {17.1.0_amg54_trk_theme.jpg} {17.1.0_amg54_trk_vocal.jpg} {17.1.0_amg54_trk_menu_language.jpg} {17.1.0_amg54_trk_menu_language_2.jpg} {17.1.0_amg54_trk_menu_language_3.jpg} {17.1.0_amg54_trk_menu_language_4.jpg} {17.1.0_amg54_trk_favorite.jpg} {17.1.0_amg54_trk_music.jpg} {17.1.0_amg54_trk_wording.txt}

Expect Result:
「Lehçe」, 「Favoriler」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — TRK
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/31_ISS-AMG-54/`

---

## 32. ISS-AMG-55 — FAR: Theme reads 「پوسته」 (app skin); mood and genre names are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-238 (TD-66, TD-67, TD-69, TD-120, TD-121, TD-122, TD-123, TD-124)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 8 texts, each seen on screen: 「پوسته」 for Theme → موضوع; 「حالت」 for Mood → حال‌وهوا; 「کپی & تولید」 for Copy & Generate → کپی و تولید; 「کشور」 for Country → کانتری; 「کاوش」 for Drill → دریل; 「نمایش」 for Pop → پاپ; 「معلق」 for Suspense → تعلیق; 「فصل تعطیلات」 for Holiday Season → فصل جشن‌ها. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][FAR] AI Music Generator: Theme reads 「پوسته」 (app skin); mood and genre names are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Persian (fa-IR) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「همین حالا امتحان کنید」
7. Tap 「ژانر」
8. Tap 「حالت」
9. Tap 「پوسته」
10. Tap the history icon at the top right (the account has songs)
11. Check the texts boxed in the screenshots

Result:
Theme reads 「پوسته」 (app skin), Mood 「حالت」 (mode), and Country, Drill and Pop are not genre names.
摘要：波斯文主題譯成「外觀皮膚」，情緒與曲風名稱譯意錯誤。
{17.1.0_amg55_far_form.jpg} {17.1.0_amg55_far_genre.jpg} {17.1.0_amg55_far_mood.jpg} {17.1.0_amg55_far_theme.jpg} {17.1.0_amg55_far_generated.jpg} {17.1.0_amg55_far_wording.txt}

Expect Result:
「موضوع」, 「حال‌وهوا」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — FAR
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/32_ISS-AMG-55/`

---

## 33. ISS-AMG-56 — HEB: Theme reads 「מראה」 (look), and genre and mood tags are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-239 (TD-70, TD-131, TD-132, TD-133, TD-134, TD-135, TD-136, TD-144)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 8 texts, each seen on screen: 「מראה」 for Theme → נושא; 「מדינה」 for Country → קאנטרי; 「העמקה」 for Drill → דריל; 「הצג」 for Pop → פופ; 「סביבתי」 for Ambient → אמביינט; 「בהמתנה」 for Suspense → מתח; 「עמוס &amp; תזזיתי」 for Busy & Frantic → עמוס ותזזיתי; 「רגוע」 for Laid Back / Peaceful → נינוח / שליו. The tag and keyword names are CMS data, the rest are app strings. Seen half in view at the bottom of its box, whole in the page source: 「עמוס &amp; תזזיתי」. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][HEB] AI Music Generator: Theme reads 「מראה」 (look), and genre and mood tags are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Hebrew (he-IL) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「נסה עכשיו」
7. Tap 「ז'אנר」
8. Tap 「מצב רוח」
9. Check the texts boxed in the screenshots

Result:
Theme reads 「מראה」 (look), Pop 「הצג」 (show), and two mood tags are both 「רגוע」.
摘要：希伯來文主題譯成「外觀」，曲風、情緒標籤譯意錯誤或同名。
{17.1.0_amg56_heb_form.jpg} {17.1.0_amg56_heb_genre.jpg} {17.1.0_amg56_heb_mood.jpg} {17.1.0_amg56_heb_wording.txt}

Expect Result:
「נושא」, 「פופ」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — HEB
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/33_ISS-AMG-56/`

---

## 34. ISS-AMG-57 — SVE: 「Humör」, 「Rapport」 and genre and mood tags are wrong; 「Ai-」 for 「AI-」  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-240 (TD-73, TD-74, TD-86, TD-131, TD-132, TD-134, TD-135)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 7 texts, each seen on screen: 「Humör」 for Mood → Stämning; 「Ai-musikgenerator」 for AI Music Generator → AI-musikgenerator; 「Rapport」 for Report → Rapportera; 「Land」 for Country → Country; 「Visa detaljer」 for Drill → Drill; 「Omgivande」 for Ambient → Ambient; 「Vänteläge」 for Suspense → Spänning. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][SVE] AI Music Generator: 「Humör」, 「Rapport」 and genre and mood tags are wrong; 「Ai-」 for 「AI-」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Swedish (sv-SE) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Check the title
7. Tap 「Prova nu」
8. Tap 「Genre」
9. Tap 「Humör」
10. Tap the history icon at the top right (the account has songs)
11. Tap ⋮ on a song
12. Check the texts boxed in the screenshots

Result:
Mood reads 「Humör」 (temper), 「Rapport」 is a document, and four tags have the wrong meaning.
摘要：瑞典文 Mood 譯成「脾氣」，標籤譯意錯誤，「Ai-」大小寫不符。
{17.1.0_amg57_sve_demo.jpg} {17.1.0_amg57_sve_form.jpg} {17.1.0_amg57_sve_genre.jpg} {17.1.0_amg57_sve_mood.jpg} {17.1.0_amg57_sve_more.jpg} {17.1.0_amg57_sve_wording.txt}

Expect Result:
「Stämning」, 「Rapportera」, 「AI-musikgenerator」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — SVE
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/34_ISS-AMG-57/`

---

## 35. ISS-AMG-58 — DAN: Pop reads 「Fjern」 (remove), 「Humør」, 「Godkend」 and more are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-241 (TD-76, TD-78, TD-131, TD-132, TD-133, TD-134, TD-135, TD-137, TD-139, TD-140, TD-141)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 12 texts, each seen on screen: 「Humør」 for Mood → Stemning; 「Godkend」 for OK → OK; 「Land」 for Country → Country; 「Bor」 for Drill → Drill; 「Fjern」 for Pop → Pop; 「Omgivende」 for Ambient → Ambient; 「Afventning」 for Suspense → Spænding; 「Ferieperiode」 for Holiday Season → Højtid; 「Malaysisk」 for Malay → Malajisk; 「Overfør op til 10 billeder (10/10)」 for Upload up to 10 photos → Upload op til 10 billeder; 「Tilføj Medier」 for Add Media → Tilføj medier; 「Musik Til Skabere」 for Creator Music → Musik til skabere. The tag and keyword names are CMS data, the rest are app strings. Seen half in view at the bottom of its box, whole in the page source: 「Afventning」. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][DAN] AI Music Generator: Pop reads 「Fjern」 (remove), 「Humør」, 「Godkend」 and more are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Danish (da-DK) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Prøv nu」
7. Tap 「Genre」
8. Tap 「Humør」
9. Tap 「Tema」
10. Turn on 「Vocal」
11. Tap the 「Language」 field
12. Scroll the list to its end
13. Tap the box under 「Import Reference Image」
14. Tap 10 photos
15. Tap ‹
16. Tap the history icon at the top right (the account has songs)
17. Tap ⋮ on a song
18. Tap 「Omdøb」
19. Tap the left button of the dialog
20. Go back to the Launcher
21. Tap New Project (first tile)
22. Tap ‹ on Add Media
23. Tap Add Music on the timeline
24. Check the texts boxed in the screenshots

Result:
The genre Pop reads 「Fjern」 (remove), Mood 「Humør」 (temper), OK 「Godkend」 (approve); see the attached list.
摘要：丹麥文 Pop 譯成「移除」，Mood、OK 與標籤譯意錯誤。
{17.1.0_amg58_dan_form.jpg} {17.1.0_amg58_dan_genre.jpg} {17.1.0_amg58_dan_mood.jpg} {17.1.0_amg58_dan_theme.jpg} {17.1.0_amg58_dan_menu_language_3.jpg} {17.1.0_amg58_dan_addmedia.jpg} {17.1.0_amg58_dan_addmedia_10.jpg} {17.1.0_amg58_dan_rename.jpg} {17.1.0_amg58_dan_music.jpg} {17.1.0_amg58_dan_wording.txt}

Expect Result:
「Pop」, 「Stemning」, 「OK」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — DAN
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/35_ISS-AMG-58/`

---

## 36. ISS-AMG-59 — NOR: 「Humør」, 「Rapport」, 「AI musikkgenerator」 and four tags are wrong  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-242 (TD-79, TD-80, TD-86, TD-131, TD-132, TD-134, TD-135, TD-142)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 8 texts, each seen on screen: 「Humør」 for Mood → Stemning; 「AI musikkgenerator」 for AI Music Generator → AI-musikkgenerator; 「Rapport」 for Report → Rapporter; 「Land」 for Country → Country; 「Bore」 for Drill → Drill; 「Omgivende」 for Ambient → Ambient; 「Avventer」 for Suspense → Spenning; 「Beskriv idéen din」 for Describe your idea → Beskriv ideen din. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][NOR] AI Music Generator: 「Humør」, 「Rapport」, 「AI musikkgenerator」 and four tags are wrong
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Norwegian Bokmål (nb-NO) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Check the title
7. Tap 「Prøv nå」
8. Tap 「Sjanger」
9. Tap 「Humør」
10. Tap the history icon at the top right (the account has songs)
11. Tap ⋮ on a song
12. Check the texts boxed in the screenshots

Result:
Mood reads 「Humør」 (temper), 「Rapport」 is a document, the name lacks its hyphen, and four tags are wrong.
摘要：挪威文 Mood 譯成「脾氣」，名稱缺連字號，四個標籤譯錯。
{17.1.0_amg59_nor_demo.jpg} {17.1.0_amg59_nor_form.jpg} {17.1.0_amg59_nor_genre.jpg} {17.1.0_amg59_nor_mood.jpg} {17.1.0_amg59_nor_more.jpg} {17.1.0_amg59_nor_wording.txt}

Expect Result:
「Stemning」, 「Rapporter」, 「AI-musikkgenerator」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — NOR
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/36_ISS-AMG-59/`

---

## 37. ISS-AMG-60 — UKR: Pop reads 「Видалити」 (delete), Report 「Звіт」, wrong plural and case  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Report step:** TC-243 (TD-84, TD-85, TD-86, TD-131, TD-133, TD-143)  ·  **Reproduce:** 1/1  ·  **Verified on:** 17.1.0.2612281

> **QA note — not pasted into eBug.** 6 texts, each seen on screen: 「Копіювати & Згенерувати」 for Copy & Generate → Копіювати й згенерувати; 「вибрано 4 пісень」 for 4 songs selected → Вибрано 4 пісні; 「Звіт」 for Report → Поскаржитися; 「Країна」 for Country → Кантрі; 「Видалити」 for Pop → Поп; 「За Настроєм」 for By Mood → За настроєм. The tag and keyword names are CMS data, the rest are app strings. No translation sheet was given, so the better wordings are the run's proposal.

**Short Description:**

```
PDR-A 17.1.0 - [AIAgent][UKR] AI Music Generator: Pop reads 「Видалити」 (delete), Report 「Звіт」, wrong plural and case
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Set PowerDirector's app language to Ukrainian (uk-UA) in Android's per-app language settings
3. Tap the AI Magic tab (second on the bottom bar)
4. Scroll to the AI Music Generator card
5. Tap the card
6. Tap 「Спробуйте зараз」
7. Tap 「Жанр」
8. Tap the history icon at the top right (the account has songs)
9. Tap ⋮ on a song
10. Close the sheet
11. Tap 「Керувати」
12. Tap the select-all text at the top
13. Go back to the Launcher
14. Tap New Project (first tile)
15. Tap ‹ on Add Media
16. Tap Add Music on the timeline
17. Check the texts boxed in the screenshots

Result:
The genre Pop reads 「Видалити」 (delete), 「Звіт」 is a document, and a plural and capitals are wrong.
摘要：烏克蘭文 Pop 譯成「刪除」，檢舉、複數與大小寫有誤。
{17.1.0_amg60_ukr_genre.jpg} {17.1.0_amg60_ukr_generated.jpg} {17.1.0_amg60_ukr_more.jpg} {17.1.0_amg60_ukr_manage_all.jpg} {17.1.0_amg60_ukr_music.jpg} {17.1.0_amg60_ukr_wording.txt}

Expect Result:
「Поп」, 「Поскаржитися」 and the wordings in the attached list.
摘要：應改為正確且一致的譯文（詳見附檔）。

Note:
Device: Samsung SM-A5360 (Galaxy A53 5G) / Android 15
MUI: translation — UKR
Spec Link: Design, AI Music Generator (form states) board (the generator page, its tag boxes and the Language menu) -
https://www.figma.com/design/800JBuZzygF16uBSMQB9wQ/AI-Music-Generator?node-id=2907-19955
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0_images/37_ISS-AMG-60/`

---

## Not raised (cited or ruled)

| Item | What | Why |
|---|---|---|
| TC-219 | Simplified Chinese: 「Language」 starts with Traditional Chinese, the table expects English | A question for PM (Q-27), not a defect. Prepared locally, not sent. |
| O-4 | The bubble 「Start creating with Lyria 3」 covers the 「See All」 link of By Theme, in English too | Your call. It shows once and a tap elsewhere is meant to close it (DRA262612P0274, BuildResolved in this build). The Design draws the bubble at the tab. |
| O-12 | In English too: song titles end in 「…」, the Search Music notice covers the Mood keywords, the landscape tag row and Manage bar cut or cover the list | Your call. Not a language finding. |
| O-16 | Tabs that slide sideways are cut at the screen edge; two Russian tiles put one letter on a second line | Whole after a drag. The tiles are S4. |
| O-22, O-28 | ARA, FAR, HEB: the length label touches its value (「01:30المدة المقدرة للأغنية」) | S4, nothing is cut or overlaps. Your call. |
| TD-39 | IND: Close reads 「Pilih」 (select) on the Search Music notice | Same text as DRA262611P0375 (`dedupe.txt`). |
| TC-234, TC-238, TC-239 | The layout keeps the English order in ARA, FAR, HEB | Expected (KP-151). |
| 17 doubts | TD-13 (plural title for a box of several tags), TD-17 (both words are correct), TD-19 (as TD-13), TD-23 (「mood」 is used in Italian), TD-25 (normal value of a gender field), TD-34 (as TD-13), TD-35 (in the dictionaries), TD-41 (both verbs are correct), TD-83 (accepted for OK in Ukrainian), TD-88 (three correct words), TD-90 (as TD-25), TD-94 (as TD-25), TD-99 (both words can carry the meaning), TD-102 (both words are correct), TD-128 (as TD-25), TD-129 (accepted for OK in Vietnamese), TD-138 (as TD-25) | Dropped: the better wording is not certain. |

## Translation doubts

**Decided 2026-12-29:** the user said "file all". All 35 are filed in the second batch, DRA262612P0350 to P0353 (`../2026-12-29-mui-2/filed_bugcodes.md`); nothing here waits any more.

35 doubts wait for your call (File or Fine as is): 7 may be intended names, 6 are the singular 「Favorite」 tab, 22 were not shown on any walk. 89 others are filed above, one entry per language. TD-37 is in ISS-AMG-27 and TD-87 is ISS-AMG-25. The unseen halves of TD-50 (「Genera ahora」) and TD-59 (the empty text of Favorite) are left out of their entries. Why each is left: TD-1 not shown on any walk; TD-2 not shown on any walk; TD-3 not shown on any walk; TD-7 the tab is singular in English too, and DEU, FRA, ITA, PTB do the same; TD-8 may be the intended name; TD-14 may be the intended name; TD-18 not shown on any walk; TD-20 may be the intended name; TD-21 not shown on any walk; TD-22 may be the intended name; TD-24 not shown on any walk; TD-26 not shown on any walk; TD-28 not shown on any walk; TD-29 not shown on any walk; TD-31 may be the intended name; TD-33 not shown on any walk; TD-36 not shown on any walk; TD-38 the tab is singular in English too, and DEU, FRA, ITA, PTB do the same; TD-42 not shown on any walk; TD-45 not shown on any walk; TD-46 not shown on any walk; TD-49 not shown on any walk; TD-52 may be the intended name; TD-53 not shown on any walk; TD-56 may be the intended name; TD-63 not shown on any walk; TD-65 not shown on any walk; TD-68 not shown on any walk; TD-71 not shown on any walk; TD-72 not shown on any walk; TD-75 the tab is singular in English too, and DEU, FRA, ITA, PTB do the same; TD-77 the tab is singular in English too, and DEU, FRA, ITA, PTB do the same; TD-81 the tab is singular in English too, and DEU, FRA, ITA, PTB do the same; TD-82 not shown on any walk; TD-113 the tab is singular in English too, and DEU, FRA, ITA, PTB do the same.

| ID | Language | Screen | English | App shows | Why it seems off | Better wording |
|---|---|---|---|---|---|---|
| TD-1 | CHT | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …加入「我的最愛」！ / 收藏 | The text names a tab 「我的最愛」 that is called 「收藏」. (seen: tab only, TC-218-favorite (the empty state cannot show with the fixture)) | 點選愛心將其加入「收藏」！ |
| TD-2 | CHT | My AI Music › Favorite, empty title (`audio_picker_no_favorite_music_title`) | No favorite music yet. | 你還沒有收藏任何音樂。 | 「你」 here, 「您」 in every other string of the form. (seen: not seen (empty state)) | 您還沒有收藏任何音樂。 |
| TD-3 | CHS | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …添加到“收藏夹”！ / 收藏 | The text names a tab 「收藏夹」 that is called 「收藏」. (seen: tab only, TC-219-favorite (the empty state cannot show with the fixture)) | 轻点心形图标即可将其添加到“收藏”！ |
| TD-7 | ESP | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | Pulse en el corazón para añadirla a sus Favoritos! / Favorito | The opening 「¡」 is missing, and the tab is singular 「Favorito」. (seen: tab only, TC-221-favorite (the empty state cannot show with the fixture)) | ¡Pulse en el corazón para añadirla a Favoritos! / Favoritos |
| TD-8 | ESP | Generator page title, AI Music Generator name (`menu_ai_music`) | AI Music Generator | Creador IA Música | Three nouns with no preposition; My AI Music is 「Mi música con IA」. (seen: TC-221-demo, TC-221-land-top; My AI Music TC-221-generated) | Generador de música con IA |
| TD-14 | DEU | Generator page title, AI Music Generator name (`menu_ai_music`) | AI Music Generator | KI-Musikmacher | 「Macher」 is colloquial; the rest of the form says generieren. (seen: TC-223-demo, TC-223-land-top; the AI Magic card says 「KI-Musikgenerator」, TC-223-card) | KI-Musikgenerator |
| TD-18 | FRA | My AI Music › Generated, empty (`ai_music_generate_now`) | Generate Now | Générez maintenant | Imperative on a button; the other buttons are infinitives (Copier et générer). (seen: not seen (empty state)) | Générer maintenant |
| TD-20 | FRA | Generator page title, AI Music Generator name (`menu_ai_music`) | AI Music Generator | Créateur IA Musique | Nouns with no preposition, English word order. (seen: TC-224-demo, TC-224-land-top; the AI Magic card says 「Générateur de musique IA」, TC-224-card) | Générateur de musique IA |
| TD-21 | FRA | My AI Music › Favorite, empty title (`audio_picker_no_favorite_music_title`) | No favorite music yet. | Encore aucune musique favorite. | Literal word order. (seen: not seen (empty state)) | Aucune musique favorite pour le moment. |
| TD-22 | ITA | My AI Music, page title (`my_ai_music`); Generating dialog, text (`ai_music_generating_hint`); Generating dialog, button (`ai_music_go_to_my_ai_music`) | My AI Music | Musica AI | Drops "My": the user's own list reads as a general "AI Music". (seen: page title, TC-225-generated; the Generating dialog is not reached) | La mia musica AI |
| TD-24 | ITA | Generating dialog, text (`ai_music_generating_hint`); Generator page (`adjust_description`) | Visit My AI Music… / Please adjust description | Andare in Musica AI… / Correggere la descrizione | Impersonal infinitives, while the rest of the form uses 「tu」 (Descrivi, Tocca). (seen: not seen (nothing generated); the same infinitive shows in 「Creare un nuovo brano…」 TC-225-demo and 「Scaricare quelle…」 TC-225-generated) | Vai a La mia musica AI… / Modifica la descrizione |
| TD-26 | ITA | Generator page, over-long description (`tti_prompt_exceeds_limit_hint`) | Description exceeds %1$d character limit. | La descrizione supera il limite di caratteri di %1$d. | Reads as "the character limit of 5000". (seen: not seen (no over-long description in a walk)) | La descrizione supera il limite di %1$d caratteri. |
| TD-28 | RUS | Generating dialog, button (`ai_music_go_to_my_ai_music`) | Go to My AI Music | Перейдите в раздел Моя ИИ-Музыка | An instruction ("go to the section…") on a button. (seen: not seen (nothing generated)) | Перейти в «Моя ИИ-музыка» |
| TD-29 | RUS | Generating dialog, text (`ai_music_generating_hint`) | …In the meantime, you may also check other features… | При этом вы можете проверить другие функции… | 「При этом」 is not "in the meantime"; 「проверить」 means to verify the features. (seen: not seen (nothing generated)) | Тем временем вы можете посмотреть другие функции или сгенерировать ещё музыку. |
| TD-31 | RUS | Generator page title, AI Music Generator name (`menu_ai_music`) | AI Music Generator | ИИ-Музыкотворец | An invented, joking word. (seen: TC-226-demo, TC-226-land-top; the AI Magic card says 「ИИ-Генератор музыки」, TC-226-card) | ИИ-генератор музыки |
| TD-33 | RUS | My AI Music › Manage, title (`ai_music_multi_select_songs`) | %d songs selected | Выбрано %d песни | One plural form only: right for 2 to 4, wrong from 5 (「5 песни」). (seen: 「Выбрано 4 песни」 TC-226-manage-all; 5 or more not reached) | few: Выбрано %d песни; many: Выбрано %d песен |
| TD-36 | NLD | Generating dialog, text (`ai_music_generating_hint`); Generating dialog, button (`ai_music_go_to_my_ai_music`) | Visit My AI Music to see the progress… / Go to My AI Music | Bezoek My AI Music… / Ga naar My AI Music | The page name is left in English; the page itself is titled 「Mijn AI-muziek」. (seen: not seen (nothing generated); the page title 「Mijn AI-muziek」 TC-228-generated) | Ga naar Mijn AI-muziek (both strings) |
| TD-38 | NLD | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …om het aan Favoriet toe te voegen! / Favoriet | Singular; a list is 「Favorieten」. (seen: tab only, TC-228-favorite (the empty state cannot show with the fixture)) | Tik op het hart om het aan Favorieten toe te voegen! / Favorieten |
| TD-42 | THA | Generating dialog, text (`ai_music_generating_hint`) | Visit My AI Music to see the progress… | และไปยังเพลง AI ของฉันเพื่อดูความก้าวหน้า… | Starts with a stray "and" (และ). (seen: not seen (nothing generated)) | ไปที่เพลง AI ของฉันเพื่อดูความคืบหน้าของการสร้างของคุณ… |
| TD-45 | MAY | Generator page, over-long description (`tti_prompt_exceeds_limit_hint`) | Description exceeds %1$d character limit. | Huraian melebihi %1$d had aksara. | Word order: reads "exceeds 5000 character limits". (seen: not seen (no over-long description in a walk)) | Huraian melebihi had %1$d aksara. |
| TD-46 | MAY | Generator page (`adjust_description`) | Please adjust description | Sila laraskan perincian | "Description" is 「huraian」 in the limit message beside it. (seen: not seen) | Sila laraskan huraian |
| TD-49 | ESM | Generating dialog, text (`ai_music_generating_hint`); Generating dialog, button (`ai_music_go_to_my_ai_music`) | Visit My AI Music to see the progress… / Go to My AI Music | Visita My IA Music… / Ir a mi música con IA | The page name is half English in one and lower case in the other; the page is 「Mi música con IA」. (seen: not seen (nothing generated); the page title 「Mi música con IA」 TC-233-generated) | Visita Mi música con IA… / Ir a Mi música con IA |
| TD-52 | ARA | My AI Music, page title (`my_ai_music`); Generating dialog, text (`ai_music_generating_hint`); Generating dialog, button (`ai_music_go_to_my_ai_music`) | My AI Music | موسيقاي الذكية | Says "my smart music"; the feature name keeps AI (مولد موسيقى AI). (seen: page title, TC-234-generated) | موسيقى AI الخاصة بي |
| TD-53 | ARA | Generator page, over-long description (`tti_prompt_exceeds_limit_hint`) | Description exceeds %1$d character limit. | الوصف يتجاوز حد الأحرف %1$d. | The number is not joined to the sentence. (seen: not seen (no over-long description in a walk)) | يتجاوز الوصف الحد الأقصى وهو %1$d حرف. |
| TD-56 | VIT | My AI Music, page title (`my_ai_music`); Generating dialog, button (`ai_music_go_to_my_ai_music`) | My AI Music / Go to My AI Music | Nhạc AI tôi / Đến Âm Nhạc AI Của Bạn | 「của」 is missing in the title, and the button gives the page another name ("Your AI Music"). (seen: page title, TC-235-generated) | Nhạc AI của tôi / Đến Nhạc AI của tôi |
| TD-63 | TRK | Generating dialog, text (`ai_music_generating_hint`); Generating dialog, button (`ai_music_go_to_my_ai_music`) | Visit My AI Music to see the progress… / Go to My AI Music | AI müziklerime gidin / AI müziğime git | Two forms of the page name; the page is 「AI Müziklerim」. (seen: not seen (nothing generated); page title TC-237-generated) | AI Müziklerim sayfasına gidin / AI Müziklerim sayfasına git |
| TD-65 | TRK | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) | Tap the heart to add it to "Favorite"! | Kalbe dokun, Favori olarak ekle! | Informal and choppy; the rest of the form is formal. (seen: not seen (empty state)) | Favorilere eklemek için kalbe dokunun! |
| TD-68 | FAR | Generating dialog, text (`ai_music_generating_hint`) | Visit My AI Music… | …به My AI Music مراجعه کنید | The page name is left in English; the page is 「موسیقی AI من」. (seen: not seen (nothing generated); page title TC-238-generated) | …به «موسیقی AI من» مراجعه کنید |
| TD-71 | HEB | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) | Tap the heart to add it to "Favorite"! | הקש על הלב כדי להוסיף אותו לFavorite! | The list name is left in English; the tab is 「מועדף」. (seen: tab only, TC-239-favorite (the empty state cannot show with the fixture)) | הקש על הלב כדי להוסיף אותו למועדפים! |
| TD-72 | HEB | Generating dialog, text (`ai_music_generating_hint`); Generating dialog, button (`ai_music_go_to_my_ai_music`); My AI Music, page title (`my_ai_music`) | Visit My AI Music to see the progress… / Go to My AI Music | בקרו ב‑My AI Music / עבור למוזיקת AI שלי / המוזיקה שלי (AI) | Three names for one page, one of them English. (seen: page title only, TC-239-generated; the dialog needs a generation) | מוזיקת ה-AI שלי (all three) |
| TD-75 | SVE | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …lägga till det i favorit! / Favorit | Singular with no article; a list is 「Favoriter」. (seen: tab only, TC-240-favorite (the empty state cannot show with the fixture)) | Tryck på hjärtat för att lägga till den i Favoriter! / Favoriter |
| TD-77 | DAN | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …føje det til favorit! / Favorit | Singular with no article; a list is 「Favoritter」. (seen: tab only, TC-241-favorite (the empty state cannot show with the fixture)) | Tryk på hjertet for at føje den til Favoritter! / Favoritter |
| TD-81 | NOR | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …legge den til favoritt! / Favoritt | Singular with no article; a list is 「Favoritter」. (seen: tab only, TC-242-favorite (the empty state cannot show with the fixture)) | Trykk på hjertet for å legge den til i Favoritter! / Favoritter |
| TD-82 | UKR | My AI Music › Favorite, empty state (`audio_picker_no_favorite_music_content`) and tab (`btn_favorite`) | Tap the heart to add it to "Favorite"! / Favorite | …додати його до Вибране! / Обране | Another name than the tab, and the wrong case after 「до」. (seen: tab only, TC-243-favorite (the empty state cannot show with the fixture)) | Торкніться серця, щоб додати її до «Обраного»! / Обране |
| TD-113 | ESM | My AI Music and Music page (`btn_favorite`) | Favorite | Favorito | Singular; a list is 「Favoritos」, as TD-7. (seen: TC-233-favorite, TC-233-music) | Favoritos |

## Reconciliation against the run

Every row of the MUI phase (27) and every translation doubt (TD-1 to TD-144).

### Row-by-row map

| Row | Lang | Result | Where it went |
|---|---|---|---|
| TC-217 | all | Fail (defect) | ISS-AMG-24 |
| TC-218 | CHT | Pass | ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-219 | CHS | Fail (question) | Q-27 (PM), ISS-AMG-36, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-220 | JPN | Pass | ISS-AMG-37, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-221 | ESP | Pass | ISS-AMG-38, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-222 | KOR | Pass | ISS-AMG-39, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-223 | DEU | Pass | ISS-AMG-40, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-224 | FRA | Pass | ISS-AMG-41, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-225 | ITA | Pass | ISS-AMG-42, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-226 | RUS | Fail (defect) | ISS-AMG-26, ISS-AMG-43, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-227 | PTB | Pass | ISS-AMG-44, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-228 | NLD | Fail (defect) | ISS-AMG-27, ISS-AMG-45, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-229 | IND | Fail (defect) | ISS-AMG-28, ISS-AMG-46, ISS-AMG-24 and ISS-AMG-25 (all languages), DRA262611P0375 (dedupe.txt) |
| TC-230 | THA | Fail (defect) | ISS-AMG-29, ISS-AMG-47, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-231 | MAY | Fail (defect) | ISS-AMG-30, ISS-AMG-48, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-232 | HIN | Fail (defect) | ISS-AMG-31, ISS-AMG-49, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-233 | ESM | Pass | ISS-AMG-50, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-234 | ARA | Fail (defect) | ISS-AMG-32, ISS-AMG-51, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-235 | VIT | Fail (defect) | ISS-AMG-33, ISS-AMG-52, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-236 | PLK | Pass | ISS-AMG-53, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-237 | TRK | Pass | ISS-AMG-54, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-238 | FAR | Fail (defect) | ISS-AMG-34, ISS-AMG-55, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-239 | HEB | Pass | ISS-AMG-56, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-240 | SVE | Pass | ISS-AMG-57, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-241 | DAN | Pass | ISS-AMG-58, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-242 | NOR | Pass | ISS-AMG-59, ISS-AMG-24 and ISS-AMG-25 (all languages) |
| TC-243 | UKR | Fail (defect) | ISS-AMG-35, ISS-AMG-60, ISS-AMG-24 and ISS-AMG-25 (all languages) |

### Owner split

| Owner | Drafts | What |
|---|---|---|
| PC-Doc | 1, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37 | ISS-AMG-24 (untranslated, all languages) and ISS-AMG-36 to ISS-AMG-60 (wording, one per language) |
| RD | 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 | ISS-AMG-25 (date format) and ISS-AMG-26 to ISS-AMG-35 (cut texts, one per language) |

PM: none. Q-27 is a question, not an eBug.

### Open questions

Q-1 gained evidence (19 song languages, no Simplified Chinese). Q-27 is new and for PM: the default song language when the app is in Simplified Chinese. Q-15 is still open: 「Report」 is back in the menu but was not pressed.

### Filing order

On TR261228-0065, after your decisions, in this order:

| Step | Owner | Entries |
|---|---|---|
| 1 | PC-Doc | ISS-AMG-24 |
| 2 | RD | ISS-AMG-25, ISS-AMG-26, ISS-AMG-27, ISS-AMG-28, ISS-AMG-29, ISS-AMG-30, ISS-AMG-31, ISS-AMG-32, ISS-AMG-33, ISS-AMG-34, ISS-AMG-35 |
| 3 | PC-Doc | ISS-AMG-36, ISS-AMG-37, ISS-AMG-38, ISS-AMG-39, ISS-AMG-40, ISS-AMG-41, ISS-AMG-42, ISS-AMG-43, ISS-AMG-44, ISS-AMG-45, ISS-AMG-46, ISS-AMG-47, ISS-AMG-48, ISS-AMG-49, ISS-AMG-50, ISS-AMG-51, ISS-AMG-52, ISS-AMG-53, ISS-AMG-54, ISS-AMG-55, ISS-AMG-56, ISS-AMG-57, ISS-AMG-58, ISS-AMG-59, ISS-AMG-60 |
