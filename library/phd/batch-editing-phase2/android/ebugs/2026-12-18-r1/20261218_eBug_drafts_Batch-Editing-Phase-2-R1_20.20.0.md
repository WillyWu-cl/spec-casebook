# Batch Editing Phase 2 (Android) — eBug drafts, run R1 (table v2), PhotoDirector 20.20.0 build 90202000

**Source:** spec-agent-v2 run `library/phd/batch-editing-phase2/android/runs/2026-12-18-r1/` — phase R1 of draft `drafts/20261202-162746` (table v2, 100 rows), 2026-12-18 18:05 → 20:07 on Samsung Galaxy S23 (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131), Free for the paid-content rows. Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 86 Pass, 14 Fail, 0 Blocked, 0 Not run.

**Filed by:** WILLY_WU · 13 eBugs PHA262026P0290 … PHA262026P0311 (IF3 API) · TR261216-0065 · 20.20.0 build 202612161943 · 2026-12-21 · none held · `filed_bugcodes.md`

**Status:** all 13 filed 2026-12-21 (see Filed by); no comments on existing tickets. TR for this build: TR261216-0065 (named by the user for the run). Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, the logcat excerpt on the tracking entries, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. The ISS-ID, not the number, identifies an entry.

**What is drafted:** 13 entries (ISS-BEP-01…13) from 14 Fail rows and their observations: 4 to RD, 9 to PM.

Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-BEP-01 — Removing the last-but-one photo asks 「Only 1 photo left」 and shows no switch toast  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-013 (step 5), TC-018  ·  **Reproduce:** 2/2 (main screen and Adjustments room)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** TC-013: batch of 3 (Set01), photo 1 Square, photo 3 removed, then photo 2: the unspecced dialog 「Only 1 photo left」 / 「Continue editing this photo in Single Photo mode to access more tools? Your current edits will be applied to the photo.」 / 「Continue in Single Edit」 / 「Stay in Batch Edit」 shows; 「Continue in Single Edit」 opens the single Edit Room with the Square crop kept, but no 「Switched to single photo editing」 toast (waitfor 8 s; 0 toast lines in the log). TC-018 the same from the Adjustments room (Exposure kept, applied as ✓). 「Stay in Batch Edit」 (a one-photo batch) is not covered by any row and was not pressed (O-1). Whether the dialog is a late spec change is for RD/PM; the missing toast is a defect either way.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch_Editing: Removing down to 1 photo asks 「Only 1 photo left」 and shows no switch toast
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 2 photos
5. Tap 「Next」
6. Long-press a thumbnail
7. Tap × on photo 2
8. Tap 「Remove」
9. Tap 「Continue in Single Edit」
10. Check the result

Result:
「Remove」 opens an 「Only 1 photo left」 dialog, and single editing opens with no switch toast.
摘要：刪到剩 1 張時先跳「Only 1 photo left」對話框，切到單張編輯後沒有提示 toast。
{20.20.0_bep01_only_1_photo_left_dialog.png} {20.20.0_bep01_single_edit_no_toast.png}

Expect Result:
Removing down to 1 photo opens the single-photo Edit Room at once with the toast 「Switched to single photo editing」.
摘要：刪到剩 1 張直接進單張編輯，並顯示「Switched to single photo editing」。
Spec string: 「Switched to single photo editing」

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, delete board (D1-05, D1-16, D1-17: 2 left → single Edit Room with the toast) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9077
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - Flow, delete board (flow arrow Remove (2 left) → single Edit Room) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9056
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/01_ISS-BEP-01/`

---

## 2. ISS-BEP-02 — Background Art 「All」 does not skip photos with no subject  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-086  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Batch of 12 from album SpecAgentP2: 10 people photos and two plain-gradient stand-ins (1537x2049, no subject) at positions 3 and 7. 「Detecting subjects n / 12」 ran on entry with no message about 3 or 7. Fireworks on photo 1, 「All」 → 「Applied to 11 photos」 (not the skip toast); thumbnails 3 and 7 have no red !; photo 3 got dark blurred patches at its corners, photo 7 faint fireworks through a soft whole-frame mask. Log: no skip / no-subject line (only NativeDump SetMaskSource per photo). The board notes RD feasibility of the skip as still to be confirmed (D1-04): the reviewer may hold this until RD answers.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch_Editing: Background Art 「All」 does not skip photos with no subject
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos where photos 3 and 7 have no person or object
5. Tap 「Next」
6. Tap 「Background」
7. Tap a background
8. Tap 「All」
9. Check thumbnails 3 and 7

Result:
「All」 puts the background on the no-subject photos 3 and 7 too; no skip toast and no red ! on their thumbnails.
摘要：無主體的第 3、7 張也被套上背景，沒有略過提示也沒有紅色 !。
{20.20.0_bep02_all_applied_no_skip_toast.png} {20.20.0_bep02_photo3_changed.png}

Expect Result:
Photos with no subject stay unchanged, their thumbnails show a red !, and a skip toast names how many were skipped.
摘要：無主體的照片保持原樣、縮圖顯示紅色 !，並提示略過張數。
Spec string: 「2 photos skipped: no subject detected」

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, Background Art board (D1-04: no subject → unchanged, red !, skip toast) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - Flow board (flow arrow Background Art 「All」 → skipped photos marked !) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=606-1938
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/02_ISS-BEP-02/`

---

## 3. ISS-BEP-03 — Batch Edit Discard Dialog keep button reads 「Keep」, not 「Keep Editing」  ·  Class: UX  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-094 (step 1)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Batch of 12, photo 1 Square crop, photo 3 removed; Home → 「Discard changes?」 / 「Your edits to these photos will be lost.」 / 「Keep」 / 「Discard」 (red, right). Title, message and Discard match; 「Keep」 returns to the room as it was and 「Discard」 goes to the Launcher with nothing saved (both pass). The feature-room dialog reads 「Keep Editing」 (O-10), so the two Discard dialogs differ in label and button order.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Batch Edit Discard Dialog keep button reads 「Keep」, not 「Keep Editing」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos
5. Tap 「Next」
6. Tap 「Crop & Rotate」
7. Tap 「Square」
8. Tap ✓
9. Tap Home
10. Check the dialog buttons

Result:
The Discard Dialog's keep button reads 「Keep」.
摘要：Batch Edit 的放棄對話框保留按鈕寫「Keep」。
{20.20.0_bep03_keep_label.png}

Expect Result:
The keep button reads 「Keep Editing」, as in the spec and the feature-room Discard Dialog.
摘要：保留按鈕應為「Keep Editing」。
Spec string: 「Keep Editing」

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - Flow, delete board (D1-06: Home (edited) → Discard Dialog, 「Keep Editing」) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-4440
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/03_ISS-BEP-03/`

---

## 4. ISS-BEP-04 — Launcher shortcut reads 「Batch Editing」 and sits before 「AI Removal」  ·  Class: UX  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-002 (step 1)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Features grid page 1: Camera, AI Edit Agent, Image to Video, AI Creative Studio / Batch Editing (own icon, NEW), AI Removal, Swipe Collage, Reel Creator; 「Beautify」 is on page 2. Step 2 passes: the shortcut opens the picker on 「Batch」. The grid order may come from server config (Test Server), so the reviewer may drop the position part. R-242: the feature keeps the name 「Batch Edit」.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Launcher shortcut reads 「Batch Editing」, not 「Batch Edit」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Look at the Launcher 「Features」 grid
3. Check the Batch shortcut

Result:
The shortcut reads 「Batch Editing」, first in the second row before 「AI Removal」.
摘要：捷徑名稱為「Batch Editing」，位置在「AI Removal」之前。
{20.20.0_bep04_launcher_grid.png}

Expect Result:
The shortcut reads 「Batch Edit」, in the second row between 「AI Removal」 and 「Beautify」.
摘要：捷徑應為「Batch Edit」，位於「AI Removal」與「Beautify」之間。
Spec string: 「Batch Edit」

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit Design Figma, Launcher board (the Batch Edit shortcut) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=225-3699
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - Flow, entry board (D0-01: the feature keeps the name 「Batch Edit」) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=594-1047
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/04_ISS-BEP-04/`

---

## 5. ISS-BEP-05 — Filter room Reset clears only the current photo after 「All」  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-041 (step 2)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-27 (open since REQ-028: Reset is one history step, its reach 「清除範圍還要再詢問」). Vintage › 「Spotlight Colors 01」 on photo 1, 「All」 (「Applied to 11 photos」); Reset clears photo 1 only (Reset disabled, 「All」 normal again); photos 2–12 keep the filter. Undo brings it back in one step (pass). Proposed: keep the current-photo reach, since each photo keeps its own Undo / Redo on the main screen; the alternative is one Reset for the whole room.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Filter room Reset clears only the current photo after 「All」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos
5. Tap 「Next」
6. Tap 「Filter」
7. Tap 「Vintage」
8. Tap 「Spotlight Colors 01」
9. Tap 「All」
10. Tap Reset
11. Check photos 1 and 5

Result:
After 「All」, Reset clears the filter from photo 1 only; photos 2–12 keep it.
摘要：套用全部後按 Reset，只清除目前這張，其他照片保留濾鏡。
{20.20.0_bep05_reset_photo1_only.png}

Expect Result:
Proposal: Reset clears only the current photo, as 20.20.0 does; the spec states the reach (PM to confirm).
摘要：建議：Reset 只清除目前照片，並寫入規格（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Related: Q-27
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, room board (DR-03: one Undo / Redo / Reset history per room; 清除範圍還要再詢問) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/05_ISS-BEP-05/`

---

## 6. ISS-BEP-06 — System Back with the Text menu open leaves Batch Edit Room  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-051  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-11 (system Back not specified). Main screen, 「Text」 opens the Text / Text Bubble menu; system Back went straight back to the photo picker (12 photos still ticked), no dialog (no edit yet). The app-wide rule (R-170) is that Back does what the screen's own close does; the menu's own close is tapping outside it.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: System Back with the Text menu open leaves Batch Edit Room
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos
5. Tap 「Next」
6. Tap 「Text」
7. Press system Back
8. Check the result

Result:
System Back with the Text / Text Bubble menu open leaves Batch Edit Room for the photo picker.
摘要：開著 Text 選單按系統返回，直接離開 Batch Edit 回到選圖頁。
{20.20.0_bep06_text_menu_open.png} {20.20.0_bep06_after_back_picker.png}

Expect Result:
Proposal: system Back closes the Text menu and stays in Batch Edit Room (PM to confirm).
摘要：建議：系統返回先關閉 Text 選單，停留在 Batch Edit（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Related: Q-11
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - Flow, text board (DR-01c: 「Text」 opens the Text / Text bubble menu; Back not drawn) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=594-1047
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/06_ISS-BEP-06/`

---

## 7. ISS-BEP-07 — ✕ in an untouched Text Room opens the Discard Dialog  ·  Class: UX  ·  Severity: S4  ·  Owner: PM

**Report step:** TC-065  ·  **Reproduce:** 3/3 (4-photo batch, 12-photo batch, Text Bubble room)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Opening 「Text」 › 「Text」 adds a default 「Text here」 object by itself (selected, Undo enabled), so ✕ right away shows 「Discard changes?」 / 「Changes made in this tool will be lost.」 / 「Discard」 / 「Keep Editing」 (O-8). The spec rule (D1-07) is that ✕ with no edit returns at once; whether the placeholder counts as an edit is not stated. The Sticker Room adds nothing and returns at once.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: ✕ in an untouched Text Room opens the Discard Dialog
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 4 photos
5. Tap 「Next」
6. Tap 「Text」
7. Tap 「Text」 in the menu
8. Tap ✕
9. Check the result

Result:
✕ in a Text Room with only its auto-added 「Text here」 opens the Discard Dialog.
摘要：未編輯的 Text Room 按 ✕ 仍跳出放棄對話框（因自動加入 Text here）。
{20.20.0_bep07_discard_on_untouched_room.png}

Expect Result:
Proposal: ✕ returns to Batch Edit Room at once when the only change is the auto-added placeholder (PM to confirm).
摘要：建議：只有預設文字時按 ✕ 直接返回（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, delete board (D1-07: ✕ with no edit returns at once; after an edit the Discard Dialog) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/07_ISS-BEP-07/`

---

## 8. ISS-BEP-08 — Sticker 「All」 keeps the other photos' committed objects  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-074 (step 3)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** ① Sky text committed in the Text Room (✓ › 「Save changes?」 「All the items will merge into one image and cannot be modified again.」 › 「Yes」), ② pink star committed in the Sticker Room; Sticker Room on ①: gold star, deselect, 「All」 (「Applied to 3 photos」): ② shows its own pink star plus the gold star and no Sky text. The ✓ dialog merges objects into the photo, so 「All」 copies only the current visit's objects. The spec (DR-04c, DR-04e) says the whole layer replaces the other photo's whole set.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Sticker 「All」 keeps the other photos' committed objects
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 4 photos
5. Tap 「Next」
6. Tap 「Sticker」
7. Tap thumbnail 2
8. Tap a sticker
9. Tap ✓
10. Tap 「Yes」
11. Tap 「Sticker」
12. Tap a different sticker on photo 1
13. Tap an empty area
14. Tap 「All」
15. Tap thumbnail 2

Result:
Photo 2 keeps its own committed sticker and gets photo 1's new one; the set is not replaced.
摘要：第 2 張保留已確認的貼圖並多了第 1 張的新貼圖，未整組取代。
{20.20.0_bep08_photo2_after_all.png}

Expect Result:
Proposal: the spec says 「All」 copies only this visit's objects; objects merged by ✓ stay (PM to confirm).
摘要：建議：規格註明「All」只複製本次加入的物件，已合併的保留（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, text board (DR-04c, DR-04e: the whole layer replaces the other photos' set) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/08_ISS-BEP-08/`

---

## 9. ISS-BEP-09 — Background Art Room has no 「Favorites」 / 「Teens」 and no ⊕  ·  Class: UX  ·  Severity: S4  ·  Owner: PM

**Report step:** TC-081  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Room opens on photo 1 after 「Detecting subjects n / 12」 (O-12). Tabs Background / Template; categories Trending, Christmas, Holidays, Winter, … (server content, no Favorites or Teens); bottom bar ✕ / Undo / Redo / ✓, no ⊕; the first tile is a photo-add (custom background) icon. The category list is server content, so only the ⊕ part may be a defect: PM decides whether the board or the app is right.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Background Art Room has no ⊕ and no 「Favorites」 category
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos of people
5. Tap 「Next」
6. Tap 「Background」
7. Check the categories and the bottom bar

Result:
No 「Favorites」 or 「Teens」 category, and the bottom bar is ✕ / Undo / Redo / ✓ with no ⊕.
摘要：沒有 Favorites／Teens 分類，底部列沒有 ⊕。
{20.20.0_bep09_room_layout.png}

Expect Result:
Proposal: the board follows the app (server categories, Undo / Redo, the photo-add tile instead of ⊕) (PM to confirm).
摘要：建議：規格依 App 現況更新（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, Background Art board (the room layout: Favorites, Teens, ✕ ⊕ ✓) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/09_ISS-BEP-09/`

---

## 10. ISS-BEP-10 — Background Art blocks the screen about 14 s detecting subjects on entry  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-083  ·  **Reproduce:** 3/3 (every entry, also after Discard)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-25 (「⭐ waiting time?」). 「Background」 on a 12-photo batch: blocking overlay 「Detecting subjects n / 12」 + progress bar + 「Please do not leave this page or quit the app.」 from about 1 s to 15 s (recording TC-083-wait.mp4, the counter moves every 1–2 s), then the room; 「All」 is instant. ✓ shows another overlay 「Applying n / 12」 (~15 s). Over the 10 s QA limit for a wait with animation. Neither overlay is drawn (O-12).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Background Art blocks the screen about 14 s detecting subjects on entry
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos of people
5. Tap 「Next」
6. Tap 「Background」
7. Wait until the room opens

Result:
A blocking 「Detecting subjects n / 12」 overlay lasts about 14 s before the room opens.
摘要：進入 Background Art 前先有約 14 秒的偵測主體遮罩。
{20.20.0_bep10_detecting_overlay.png}

Expect Result:
Proposal: the room opens at once and detection runs in the background, or the wait is under 10 s (PM to confirm).
摘要：建議：直接進入，背景逐張偵測；或等待少於 10 秒（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Related: Q-25
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, Background Art board (PM note 「⭐ waiting time?」) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/10_ISS-BEP-10/`

---

## 11. ISS-BEP-11 — A stock background applied to 12 photos is logged as one use  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-087 (step 3)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-30 (「套 N 張算 N 次」: counted against what?). Premium, batch of 12; a Getty background picked at 19:38:28 logs Photo_Feature_Apply {feature: getty} and one Stock_Usage (source GettyImagesFree); 「All」 (「Applied to 11 photos」), ✓ and Batch Save (「Saved 12 photos」, BatchEdit_Result_Save photo_count 12) add none: 1 use for 12 photos. Steps 1–2 pass.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: A stock background applied to 12 photos is logged as one Stock_Usage
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos of people
5. Tap 「Next」
6. Tap 「Background」
7. Tap the photo-add tile
8. Tap a Getty / iStock photo
9. Tap 「All」
10. Tap ✓
11. Tap Save
12. Check the app log

Result:
One Stock_Usage is logged at the pick; 「All」, ✓ and the 12-photo save log none.
摘要：套用 12 張 stock 背景，log 只記 1 次 Stock_Usage。
{20.20.0_bep11_stock_on_all.png} {20.20.0_bep11_log.txt}

Expect Result:
Proposal: one Stock_Usage per photo saved with the stock background (12 here), 「套 N 張算 N 次」 (PM to confirm).
摘要：建議：依「套 N 張算 N 次」每張記一次（請 PM 確認）。
Spec string: 「套 N 張算 N 次」

Note:
Device: Samsung Galaxy S23 / Android 16
Related: Q-30
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, Background Art board (DR-02d: 套 N 張算 N 次) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/11_ISS-BEP-11/`

---

## 12. ISS-BEP-12 — Free user is not stopped at 「All」 with a stock background  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-088 (step 2)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-32 / DR-02c. Free tier (debug 「Set to subscriber」 off). The photo-add tile opens Stock › Getty / iStock (all crowned): the pick itself opens 「PhotoDirector Premium」 (Monetize_Subscription_Appear room media_picker), nothing applied. Pexels (no crowns): the photo applies, 「All」 → 「Applied to 11 photos」, ✓ saves to the main screen, no upgrade at any point. The board says stock images (Getty / iStock, Pexels) are Premium-only in batch and a Free user is blocked at 「All」. Photo 1 afterwards (Q-32): Getty — nothing kept; Pexels — kept on every photo.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Free user is not stopped at 「All」 with a Pexels stock background
```

**Description:**

```
Repro Steps:
1. Launch the APP as a Free user
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos of people
5. Tap 「Next」
6. Tap 「Background」
7. Tap the photo-add tile
8. Tap 「Pexels」
9. Tap a photo
10. Tap 「All」
11. Check the result

Result:
Free user: a Pexels background applies to all 12 with no upgrade; Getty opens the paywall at the pick, not at 「All」.
摘要：免費用戶：Pexels 背景可套用全部不需升級；Getty 在選圖時即擋，不是在「All」。
{20.20.0_bep12_getty_paywall_at_pick.png} {20.20.0_bep12_pexels_applied_to_all.png} {20.20.0_bep12_log.txt}

Expect Result:
Proposal: every stock source (Getty / iStock and Pexels) opens the upgrade at 「All」 for a Free user (PM to confirm).
摘要：建議：免費用戶對所有 stock 來源在按「All」時跳升級（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Related: Q-32
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Notice board (DR-02c: stock images are Premium-only in batch; Free is blocked at 「All」) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=594-1044
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - UI, IAP board (DR-02c: Background Art stock is the exception) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=596-2356
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/12_ISS-BEP-12/`

---

## 13. ISS-BEP-13 — Home after a removal alone goes to the Launcher with no Discard Dialog  ·  Class: UX  ·  Severity: S4  ·  Owner: PM

**Report step:** TC-095  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Q-33. Fresh batch of 12, no edit; long-press, × on photo 3, 「Remove」, 「Done」 (Undo / Redo disabled); Home → Launcher at once, no dialog. D1-14 says a removal is not an edit in the feature rooms; the flow 703:4440 starts Home from a batch with a photo removed and other edits. Proposed: keep it (a removal alone is not an edit), the same as the rooms.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Home after a removal alone goes to the Launcher with no Discard Dialog
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 12 photos
5. Tap 「Next」
6. Long-press a thumbnail
7. Tap × on photo 3
8. Tap 「Remove」
9. Tap 「Done」
10. Tap Home
11. Check the result

Result:
After removing a photo with no other edit, Home leaves for the Launcher with no Discard Dialog.
摘要：只刪除照片未編輯時按 Home，直接回首頁沒有放棄對話框。
{20.20.0_bep13_launcher_after_home.png}

Expect Result:
Proposal: a removal alone is not an edit, so Home leaves at once, as in the feature rooms (D1-14) (PM to confirm).
摘要：建議：只刪除不算編輯，Home 直接離開（請 PM 確認）。

Note:
Device: Samsung Galaxy S23 / Android 16
Related: Q-33
Spec Link: Batch Edit 27 1M PM Figma (page 584:2617), Spec - Flow, delete board (D1-06: Home (edited) → Discard Dialog) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-4440
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0_images/13_ISS-BEP-13/`

---

## Not raised

| Item | Result | Why |
|---|---|---|
| O-2 | observation (finding) | Which photo a feature room opens on: no row states it; a row is added at the next draft |
| O-3, O-9, O-13, O-18 | observation (environment) | Gallery albums and stand-ins on the S23 (fixtures.md updated at the next draft) |
| O-4, O-6, O-10, O-11 | observation (tooling) | Recipes and dialog-button handling; not the app |
| O-5, O-8, O-14 – O-17 | observation (knowledge) | How the app behaves; parked in the knowledge inbox |
| O-7 | observation (spec) | Text Room ✓ 「Save changes?」 merge dialog: folded into ISS-BEP-08's note; a row is added at the next draft |

## Reconciliation against the report

Run counts: 14 Fail (5 defect, 9 question), 0 Blocked, 18 observations. The run counts failed cases and this file counts defects: 13 entries.

### Delta

| Step | Change | Running total |
|---|---|---|
| 5 Fail (defect) rows | +5 | 5 |
| TC-018 merged into TC-013 | −1 | 4 |
| 9 Fail (question) rows filed to PM, one per question | +9 | 13 |
| 18 observations folded in or not raised | +0 | 13 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-002 | Fail | defect | 4. ISS-BEP-04 |
| TC-013 | Fail | defect | 1. ISS-BEP-01 |
| TC-018 | Fail | defect | merged into 1. ISS-BEP-01 |
| TC-041 | Fail | question | 5. ISS-BEP-05 (Q-27) |
| TC-051 | Fail | question | 6. ISS-BEP-06 (Q-11) |
| TC-065 | Fail | question | 7. ISS-BEP-07 |
| TC-074 | Fail | question | 8. ISS-BEP-08 |
| TC-081 | Fail | question | 9. ISS-BEP-09 |
| TC-083 | Fail | question | 10. ISS-BEP-10 (Q-25) |
| TC-086 | Fail | defect | 2. ISS-BEP-02 |
| TC-087 | Fail | question | 11. ISS-BEP-11 (Q-30) |
| TC-088 | Fail | question | 12. ISS-BEP-12 (Q-32) |
| TC-094 | Fail | defect | 3. ISS-BEP-03 |
| TC-095 | Fail | question | 13. ISS-BEP-13 (Q-33) |
| O-1 | observation | spec | folded into 1. ISS-BEP-01 |
| O-2 | observation | finding | not raised (row added next draft) |
| O-3 | observation | environment | not raised (fixtures) |
| O-4 | observation | tooling | not raised (recipes) |
| O-5 | observation | knowledge | not raised (knowledge inbox) |
| O-6 | observation | tooling | not raised (dialog buttons pressed by id) |
| O-7 | observation | spec | folded into 8. ISS-BEP-08 |
| O-8 | observation | knowledge | folded into 7. ISS-BEP-07; knowledge inbox |
| O-9 | observation | environment | not raised (fixtures) |
| O-10 | observation | tooling | folded into 3. ISS-BEP-03 |
| O-11 | observation | tooling | not raised (scrollto over the canvas) |
| O-12 | observation | spec | folded into 10. ISS-BEP-10 |
| O-13 | observation | environment | not raised (fixtures) |
| O-14 | observation | knowledge | folded into 11. ISS-BEP-11; knowledge inbox |
| O-15 | observation | knowledge | folded into 12. ISS-BEP-12; knowledge inbox |
| O-16 | observation | knowledge | not raised (knowledge inbox) |
| O-17 | observation | knowledge | not raised (knowledge inbox) |
| O-18 | observation | environment | not raised (fixtures) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4 |
| PM | 5, 6, 7, 8, 9, 10, 11, 12, 13 |

### Filing order

**1**, **2**, **3**, **4**, **5**, **6**, **7**, **8**, **9**, **10**, **11**, **12**, **13** (RD first, then PM). Nothing is filed until the review page's decisions come back.
