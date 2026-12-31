# eBug drafts — Swipe Collage: Custom Canvas & Cutout — PhotoDirector Android 20.20.0

**Source:** `sessions/test_data_deepdive_android_swipe-collage-custom-cutout_20261229_142229/result.json` and report `reports/20261229_Swipe_Collage_Custom_Cutout_探索性測試報告_原創版.docx` (Mode 3 deep dive, QA).  
**Build:** PhotoDirector Android 20.20.0 (versionCode 90202000) = build **202612221949** (stamp read from the installed APK) · SR PHA261201-01 · TR261223-0009 (R3) · Test server.  
**Device:** Samsung Galaxy S23 SM-S9110 (serial RFCW2198L7B) / Android 16.  
**Status:** all 11 filed 2026-12-29 over the IF3 API on TR261223-0009 (PHA262026P0324 – P0334, `filed_bugcodes.md`). Filed by: WILLY_WU on 2026-12-29.
**Spec:** live PM Figma https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2 (read 2026-12-29; newer than the 2026-12-02 copy in the repo) and Design https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=644-9460.  
**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/<NN>_<ID>/`.  
**Legend:** S2 = departs from an explicit spec line · S3 = confirmed defect no spec states · S4 not filed.

---

## 1. ISS-SWC-07 — No 「Continue editing?」 after the app is killed on the canvas; the whole collage is lost  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 3/3  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Closed ticket PHA262026P0106 had the same symptom (verified OK on 202611232103). The draft is written only when the app goes to the background: Home first, then kill, restores everything (step98). If the app was in the background earlier in the same edit, the dialog appears but every later edit is lost (step88 to 95, step101 to 102).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: No 「Continue editing?」 after the app is killed on the canvas; the whole collage is lost
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Tap Cutout
9. Force stop the APP while the canvas is on screen (do not go to Home first)
10. Launch the APP
11. Tap Swipe Collage on Home
12. Check the result

Result:
No 「Do you want to continue editing?」 dialog appears and the whole collage is gone.
摘要：編輯中 App 直接被關閉，重開後沒有「繼續編輯」詢問，拼貼全部不見；若先前曾退到背景，則只還原到退到背景那一刻。
{20.20.0_swc07_before_kill.png}
{20.20.0_swc07_no_continue_dialog.png}
{20.20.0_swc07_blank_canvas.png}

Expect Result:
「Do you want to continue editing?」 appears and Continue restores the latest edit.
摘要：重開後詢問是否繼續編輯，並還原最後一次編輯。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Related: PHA262026P0106 (closed, verified OK on 202611232103); the same symptom is back on this build
Spec Link: Swipe Collage PhDM Spec, leave notes (D1-10: app killed, next time a Continue editing? dialog) -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2171-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/01_ISS-SWC-07/`

---

## 2. ISS-SWC-08 — Reopening the app from its icon closes the canvas and shows the Home page  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Event log: SplashActivity finishes SwipeCollageActivity with reason 'clear-task-stack'; in the Edit flow it only finishes itself. An AI Enhance running at that time is lost. Returning through Recents keeps the canvas. The draft can still be continued from Swipe Collage.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: Reopening the app from its icon closes the canvas and shows the Home page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Press the system Home button
9. Tap the PhotoDirector icon in the app drawer
10. Check the result

Result:
The canvas is closed and PhotoDirector shows its Home page.
摘要：回到 App 時畫布已被關閉、停在首頁，處理中的 AI Enhance 也會遺失；從最近使用的 App 切回則正常。
{20.20.0_swc08_canvas_before.png}
{20.20.0_swc08_app_icon.png}
{20.20.0_swc08_home_page_shown.png}
{20.20.0_swc08_edit_flow_control.png}
{20.20.0_swc08_event_log.txt}

Expect Result:
The canvas is shown as it was left, as Edit does in the same steps.
摘要：回到離開時的畫布（一般 Edit 流程用同樣操作會停在原畫面）。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: not stated in the spec; compared with the Edit flow of the same app. Feature page -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/02_ISS-SWC-08/`

---

## 3. ISS-SWC-09 — Change Mask has no 「Remove cutout」, so the photo background cannot be brought back  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** The Design (670:1475) also draws Remove cutout, in the bottom bar of the cutout room.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: Change Mask has no 「Remove cutout」, so the photo background cannot be brought back
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Tap Cutout
9. Tap Cutout again
10. Tap Change Mask
11. Check the result

Result:
The panel has only Brush, Eraser, auto edge detection and Invert; there is no 「Remove cutout」.
摘要：面板只有 Brush、Eraser、自動邊緣與反轉，沒有「Remove cutout」。
{20.20.0_swc09_cutout_menu.png}
{20.20.0_swc09_mask_panel.png}

Expect Result:
「Remove cutout」 is in the Mask panel; tapping it returns to the canvas with the full photo background.
摘要：Mask 面板有「Remove cutout」，點擊後回到畫布並恢復完整照片。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: PM Figma, section 2b item I (D1-60, D1-63) -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/03_ISS-SWC-09/`

---

## 4. ISS-SWC-10 — Cutout icon is not highlighted in orange on a photo that is already cut out  ·  Class: UX  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 3/3  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Design (https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=644-9460, frame cutout_photo_selected) draws the same orange icon.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Swipe_Collage: Cutout icon is not highlighted in orange on a photo that is already cut out
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Tap Cutout
9. Wait until the background is removed
10. Check the Cutout icon on the toolbar

Result:
The Cutout icon stays black, the same as on a photo that was never cut out.
摘要：Cutout 圖示仍是黑色，和沒去背過的照片一樣。
{20.20.0_swc10_cutout_icon_black.png}
{20.20.0_swc10_design.png}

Expect Result:
The Cutout icon is orange while the photo is a cutout.
摘要：已去背的照片，Cutout 圖示呈橘色。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: PM Figma, section 2b item I (D1-60); Design frame cutout_photo_selected -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/04_ISS-SWC-10/`

---

## 5. ISS-SWC-11 — Pages still shows − / + instead of Insert left / Delete / Insert right  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Added to the spec on 12/09. Please confirm at sign-off that it is planned for 20.20.0; if not, drop this entry.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: Pages still shows − / + instead of Insert left / Delete / Insert right
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap Pages
5. Check the buttons at the bottom

Result:
The bottom bar has two buttons, − and +.
摘要：底部只有 − 與 ＋ 兩顆。
{20.20.0_swc11_pages_bar.png}

Expect Result:
The bottom bar has three buttons: Insert left, Delete and Insert right, acting on the selected page.
摘要：底部為向左插入、刪除、向右插入三顆，作用在選取的頁面。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: PM Figma, section 9 Pages (D1-64, added 12/09) -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/05_ISS-SWC-11/`

---

## 6. ISS-SWC-12 — Tapping the disabled + at 10 pages shows no 「up to 10 pages」 message  ·  Class: UX  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Same 12/09 addition as ISS-SWC-11; same sign-off question.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Swipe_Collage: Tapping the disabled + at 10 pages shows no 「up to 10 pages」 message
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap Pages
5. Tap + until the page count reads 「Page 10 / 10」
6. Tap the grey +
7. Check the result

Result:
Nothing happens and no message is shown.
摘要：沒有任何反應，也沒有提示。
{20.20.0_swc12_ten_pages_tap.png}

Expect Result:
A toast says that 10 pages is the maximum.
摘要：出現「最多 10 頁」提示。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: PM Figma, section 9 Pages, 10-page limit (D1-64, added 12/09) -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/06_ISS-SWC-12/`

---

## 7. ISS-SWC-13 — Cutout of a photo with no subject erases its corners and shows no message  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 3/3 online; offline is correct 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Two plain photos. Offline the on-device path shows 「We couldn't detect any people or objects. Try adding the mask manually.」 and opens the editor.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: Cutout of a photo with no subject erases its corners and shows no message
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a photo without any person or object (plain gradient)
7. Tap Next
8. Tap Cutout
9. Check the result

Result:
The photo comes back with faded, blotchy corners; no message is shown and the mask editor stays closed.
摘要：連線狀態下，照片邊角被擦淡成斑駁，沒有任何提示，也沒有開啟遮罩編輯。
{20.20.0_swc13_before.png}
{20.20.0_swc13_after_cutout.png}
{20.20.0_swc13_offline_correct.png}

Expect Result:
A message says no subject was detected and the mask editor opens with Brush, as it does offline.
摘要：提示偵測不到主體，並直接進入遮罩編輯（Brush），和離線時一樣。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: PM Figma, section 2b item G (D1-58) -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/07_ISS-SWC-13/`

---

## 8. ISS-SWC-14 — Stroke of a cutout disappears while Filter, Adjustments or AI Enhance is open  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 6/6  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Same in Adjustments once a slider is moved, and in AI Enhance once the result is ready.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: Stroke of a cutout disappears while Filter, Adjustments or AI Enhance is open
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Tap Cutout
9. Tap Cutout again
10. Tap Stroke
11. Select the first stroke style
12. Tap ✓
13. Tap Filter
14. Check the photo on the canvas

Result:
The stroke is missing in the Filter preview and returns only after ✓.
摘要：濾鏡預覽中描邊消失，按 ✓ 後才回來。
{20.20.0_swc14_stroke_on_canvas.png}
{20.20.0_swc14_filter_no_stroke.png}
{20.20.0_swc14_adjust_no_stroke.png}
{20.20.0_swc14_after_apply.png}

Expect Result:
The preview keeps the stroke, the same as after ✓.
摘要：預覽保留描邊，與套用後的結果一致。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: not stated in the spec; the stroke is kept until export (D1-47). PM Figma -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/08_ISS-SWC-14/`

---

## 9. ISS-SWC-15 — Duplicate in Adjustments with an unsaved change closes the panel and copies nothing  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 3/3 (Duplicate), 1/1 (Delete)  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Delete on the same menu behaves the same: nothing is deleted. Without a pending change Duplicate works (step74). Filter hides the floating menu, which would also solve it.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe_Collage: Duplicate in Adjustments with an unsaved change closes the panel and copies nothing
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Tap Adjustments
9. Drag the Exposure slider
10. Tap Duplicate on the floating menu
11. Check the result

Result:
The panel closes, the exposure change is lost and no copy is made.
摘要：面板關閉、曝光變更遺失，也沒有產生副本。
{20.20.0_swc15_unsaved_change.png}
{20.20.0_swc15_after_duplicate.png}
{20.20.0_swc15_exposure_back_to_0.png}

Expect Result:
The photo is duplicated and the exposure change is not lost without a warning.
摘要：正確複製，且變更不會默默遺失。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: not stated in the spec; only ✓ / ✕ end a panel (D1-52). PM Figma -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/09_ISS-SWC-15/`

---

## 10. ISS-SWC-16 — Added portrait photo sits below the page centre and hangs outside the page  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Reproduce:** 5/5  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Also low on a 4:5 page (step14). The start position is not in the spec.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Swipe_Collage: Added portrait photo sits below the page centre and hangs outside the page
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Check the position of the photo

Result:
The photo sits about 19% of the page height below the centre and its bottom is outside the page.
摘要：1:1 頁面上，照片中心比頁面中心低約 19% 頁高，底部超出頁面；不移動的話匯出會被裁掉。
{20.20.0_swc16_photo_position.png}

Expect Result:
The new photo is placed at the centre of the page and fits inside it.
摘要：新加入的照片置中並完整落在頁面內。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: not stated in the spec; expectation from normal use. PM Figma -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/10_ISS-SWC-16/`

---

## 11. ISS-SWC-17 — AI Enhance has no crown for a Free user, but applying it opens the Premium page  ·  Class: UX  ·  Severity: S2  ·  Owner: RD

**Reproduce:** 2/2  ·  **Verified on:** 20.20.0.202612221949

> **QA note — not pasted into eBug.** Table rule R-054: a crown on both for Free (determined in R2 on 20.19). PHA262026P0299 is the opposite case (Premium).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Swipe_Collage: AI Enhance has no crown for a Free user, but applying it opens the Premium page
```

**Description:**

```
Repro Steps:
1. Launch the APP as a Free user
2. Tap Swipe Collage on Home
3. Tap Create Your Collage
4. Tap 「+」
5. Tap Image
6. Select a portrait photo
7. Tap Next
8. Scroll the toolbar to AI Enhance
9. Check the AI Enhance icon
10. Tap AI Enhance
11. Tap Enhance
12. Tap ✓

Result:
AI Enhance has no crown; the Premium page opens only after ✓ is tapped on the result.
摘要：Removal 有皇冠、AI Enhance 沒有；處理完按 ✓ 才出現付費頁。
{20.20.0_swc17_no_crown.png}
{20.20.0_swc17_premium_page.png}

Expect Result:
AI Enhance shows a crown for a Free user, like Removal.
摘要：Free 用戶看到的 AI Enhance 和 Removal 一樣帶皇冠。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16
Spec Link: Swipe Collage PhDM Spec, canvas states and enhance flow (D3-01: Removal and Enhance carry a premium tag) -
https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2171-2
<Claude Reviewed>
```

**Images:** `20261229_eBug_drafts_Swipe_Collage_Custom_Cutout_20.20.0_images/11_ISS-SWC-17/`

---

## Not raised

| Cand. | Finding | Reason | Screenshot |
|---|---|---|---|
| L | First tap on a filled slot selects the frame, the second the photo | By design: R-041 (frame focus, then image focus) | 235_tap1.png |
| H | AI Enhance ✕ drops a finished result without asking | By design: D1-52 (✕ discards) | 214_enhx.png |
| C | Adjustments preview drops the filter | Not reproduced in Phase 3 (two orders) | 188_redrag.png |
| E | ⌄ of the Layers sheet reacts only in its top half | S4, not filed | 193_low.png |
| I | Two upsell dialogs before Removal for Free (ISS-SWC-05) | S4, not filed | step77_removal_room.png |
| K | No-subject message is cut off at font scale 1.08; complete at 1.0 | S4, not filed | step138_offline_cut2.png |
| P0297 | No alpha dialog before Removal / AI Enhance (PHA262026P0297) | Spec cancelled the dialog on 12/04 (D1-53) | step84_ai_enhance.png |

## Batch tables

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 |

### Row-by-row map

| # | Finding |
|---|---|
| 1 | ISS-SWC-07 |
| 2 | ISS-SWC-08 |
| 3 | ISS-SWC-09 |
| 4 | ISS-SWC-10 |
| 5 | ISS-SWC-11 |
| 6 | ISS-SWC-12 |
| 7 | ISS-SWC-13 |
| 8 | ISS-SWC-14 |
| 9 | ISS-SWC-15 |
| 10 | ISS-SWC-16 |
| 11 | ISS-SWC-17 |

### Filing order

**1**, **2**, **3**, **4**, **5**, **6**, **7**, **8**, **9**, **10**, **11**

Nothing is filed until severity is signed off.
