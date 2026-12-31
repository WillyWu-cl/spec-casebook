# eBug drafts — Filter UI/UX Optimization — PhotoDirector Android 20.20.0

**Source:** `sessions/test_data_deepdive_android_filter-ui-ux_20261229_153300/result.json` and report `reports/20261229_Filter_UI_UX_Optimization_探索性測試報告_原創版.docx` (Mode 3 deep dive, QA).  
**Build:** PhotoDirector Android 20.20.0 (versionCode 90202000) = build **202612221949** (read from the installed APK) · Test server. Target TR **TR261223-0009** (R3).  
**Device:** Google Pixel 8a (serial 42201JEKB02229) / Android 16.  
**Status:** FILED 2026-12-29 on TR261223-0009 by WILLY_WU (API): ISS-FILT-01 = PHA262026P0338, ISS-FILT-02 = PHA262026P0339, ISS-FILT-03 = PHA262026P0340, ISS-FILT-04 = PHA262026P0341. ECL searched 2026-12-29 (Filter pool, thumbnail, Favorite, HDR; PhotoDirector Android): no duplicate.  
**Spec:** PM Figma https://www.figma.com/design/NacadNfWFAGglU880DupER/?node-id=14763-2198. The Design (https://www.figma.com/design/RYFgjrN1EiiJJzC8gcjoTi/?node-id=48-2242) could not be opened and was not compared.  
**Images:** `20261229_eBug_drafts_Filter_UI_UX_Optimization_20.20.0_images/<NN>_<ID>/`.  
**Legend:** S2 = departs from an explicit spec line · S3 = confirmed defect no spec states · S4 not filed. Severities signed off by the reviewer on 2026-12-29.

---

## 1. ISS-FILT-01 — “Favorites” with no favorite opens “Trending”  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 3/3  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Precondition: no style is a favorite (long-press each favorite to remove it). Captures 09, 47 to 48 and 61. The spec and changelog make the category always visible but do not say what an empty one shows, so the expectation is inferred.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound] Filter: 「Favorites」 opens 「Trending」 when no style is a favorite
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit
3. Select a photo
4. Tap Enhance
5. Tap Filter
6. Tap 「Favorites」
7. Check the result

Result:
The strip moves to the first Trending style and 「Trending」 is highlighted.
摘要：沒有收藏時點「Favorites」，會跳到並反白「Trending」。
{20.20.0_filt01_empty_favorites.jpg}

Expect Result:
「Favorites」 is highlighted, even when it holds no style.
摘要：即使沒有收藏，也應反白「Favorites」。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX Issues, Filter: favorite hint & apply users’ image board (the mockups draw 「Favorites」 as a selectable first category; the empty state is not defined) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/?node-id=14763-2198
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Filter_UI_UX_Optimization_20.20.0_images/01_ISS-FILT-01/`

---

## 2. ISS-FILT-02 — HDR 05 thumbnail does not match the applied result  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 2/2 photos  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Mean colour of the top: thumbnail (217,57,96), result (188,0,32) at 100; not matched at 40, 70 or 100. Control Vlogger 02: (92,0,11) against (91,0,10). HDR 07 is only slightly duller and is not claimed. The log names CLHdrGlowFilter for the HDR style; an effect that depends on image size is a possible cause, not confirmed. S2 by the reviewer (2026-12-29): the mockup shows thumbnails with the filter applied to the photo.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound] Filter: HDR 05 thumbnail of the user photo does not match the applied result
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit
3. Select a photo
4. Tap Enhance
5. Tap Filter
6. Turn on 「Use your image in thumbnails」
7. Tap 「HDR 05」
8. Check the result

Result:
The thumbnail is washed out with a pink top; the photo turns deep red with strong contrast.
摘要：HDR 05 縮圖泛白、上衣粉紅，套用後卻是深紅、強對比。
{20.20.0_filt02_hdr05_portrait.jpg}
{20.20.0_filt02_hdr05_second_photo.jpg}

Expect Result:
The thumbnail looks like the photo with the filter applied, as Vlogger 02 does.
摘要：縮圖應與套用後的結果相近，如 Vlogger 02。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX Issues, Filter: favorite hint & apply users’ image board (with the switch on, thumbnails show the user photo with each filter) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/?node-id=14763-2198
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Filter_UI_UX_Optimization_20.20.0_images/02_ISS-FILT-02/`

---

## 3. ISS-FILT-03 — Thumbnails do not update after the network returns  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Use a category that has not been downloaded. Seen in Nature (about 25 s) and Travel (18 s). Opening another category and returning refreshes them. No log attached: the buffer had rolled over by the time it was pulled.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound] Filter: Thumbnails stay on stock images after the network returns, switch still on
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Edit
3. Select a photo
4. Tap Enhance
5. Tap Filter
6. Turn off the network
7. Scroll to 「Travel」
8. Turn on 「Use your image in thumbnails」
9. Turn on the network
10. Wait 20 seconds
11. Check the result

Result:
The switch is on, but the visible thumbnails stay on stock images with download arrows.
摘要：恢復網路後 toggle 仍為 ON，縮圖卻停在 stock 圖與下載箭頭。
{20.20.0_filt03_reconnect.jpg}

Expect Result:
The visible styles download and their thumbnails show the user photo.
摘要：可見的 style 應自動下載，縮圖換成使用者照片。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX Issues, Filter: favorite hint & apply users’ image board (with the switch on, the filters load automatically; recovery from offline is not defined) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/?node-id=14763-2198
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Filter_UI_UX_Optimization_20.20.0_images/03_ISS-FILT-03/`

---

## 4. ISS-FILT-04 — Switch label not translated in four languages  ·  Class: UI  ·  Severity: S3  ·  Owner: PC-Doc

**Reproduce:** 4/4 languages  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Cht, Chs, Esp, Ita, Rus and Ptb are translated. The hint 「Long-press any style to add it to Favorites」 lacks the same four languages in the APK string table; not seen on screen, so it is not in the ticket. Language tags confirmed by the reviewer on 2026-12-29.

**Short Description:**

```
PHD-A 20.20.0 - [AIFound][JPN][KOR][DEU][FRA] Filter: 「Use your image in thumbnails」 is not translated
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Change the app language to Japanese in Android Settings
3. Return to the APP
4. Tap Edit
5. Select a photo
6. Tap Enhance
7. Tap Filter
8. Check the result

Result:
The label is in English in Japanese, Korean, German and French.
摘要：日、韓、德、法四語的 toggle 文字仍為英文。
{20.20.0_filt04_not_translated.jpg}

Expect Result:
The label is shown in the app language, as in the other six languages.
摘要：應顯示各語系的翻譯，如其他六語。

Note:
Device: Google Pixel 8a / Android 16
MUI: translation — JPN, KOR, DEU, FRA
Spec Link: UX Issues, Filter: favorite hint & apply users’ image board (the switch label 「use your image in thumbnails」) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/?node-id=14763-2198
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Filter_UI_UX_Optimization_20.20.0_images/04_ISS-FILT-04/`

---

## Not raised

- The slider value shows only while dragging; the PM mockup draws it permanently beside the slider. Needs the Design.
- No category is highlighted on entry; the mockup highlights 「Favorites」.
- The label reads 「Use your image in thumbnails」 as in the changelog; the mockup has 「Preview: use your image in thumbnails」.
- Offline, thumbnails not yet downloaded are black with an arrow and there is no message. The spec is silent.
- Batch Edit's Filter room has no switch, hint or 「Favorites」. The spec does not mention Batch.
- Simplified Chinese names the category 收藏夹 and the hint says 我的收藏 (APK string table only).

## Batch tables

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3 |
| PC-Doc | 4 |

### Row-by-row map

| # | Finding |
|---|---|
| 1 | ISS-FILT-01 |
| 2 | ISS-FILT-02 |
| 3 | ISS-FILT-03 |
| 4 | ISS-FILT-04 |

### Filing order

**1**, **2**, **3**, **4**
