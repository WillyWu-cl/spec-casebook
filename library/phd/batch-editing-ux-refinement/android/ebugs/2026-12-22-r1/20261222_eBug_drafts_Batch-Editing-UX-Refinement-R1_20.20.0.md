# Batch editing UX Refinement (Android) — eBug drafts, run R1 (table v2), PhotoDirector 20.20.0 build 90202000

**Source:** spec-agent-v2 run `library/phd/batch-editing-ux-refinement/android/runs/2026-12-22-r1-pixel8a/` — phase R1 of draft `drafts/20261222-104159` (table v2, 54 rows), 2026-12-22 11:05 → 12:06 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131), set back to Free at the end. Build 20.20.0.v202612161943 (versionCode 90202000) from TR261216-0065. Tally: 47 Pass, 7 Fail, 0 Blocked, 0 Not run.

**Status:** filed 2026-12-22 on TR261216-0065 — ISS-BUX-02 → PHA262026P0314, ISS-BUX-03 → PHA262026P0315, ISS-BUX-04 → PHA262026P0316 (Filed by: WILLY_WU, API); ISS-BUX-01 held (reviewer: by design, a tap on a blank area exits delete mode). Decisions: `decisions.md`. TR for this build: TR261216-0065. Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. The ISS-ID, not the number, identifies an entry.

**What is drafted:** 4 entries (ISS-BUX-01…04) from 7 Fail rows and their observations: 3 to RD, 1 to PM.

Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-BUX-01 — A tap on a dimmed control in delete mode closes delete mode  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-004 (steps 2–5)  ·  **Reproduce:** 2/2 (R1-a and the wrap-up recheck)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Batch of 5. Long press a thumbnail: the top-bar icons, Undo / Redo, compare and the tool bar are dimmed (step 1 pass). A tap on 「Adjustments」 does not open the room but the × marks and 「Done」 disappear and the controls turn bright (delete mode left as with 「Done」). Undo, compare and Home, each tapped from a fresh delete mode, do the same: nothing runs, delete mode closes. Q-2 ruling (REQ-003): dimmed means disabled, a tap does nothing. Replayed at the wrap-up 12:05 with the same result (TC-004-r-mode / TC-004-r-after). Log: no error or crash in the window.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch_Editing: A tap on a dimmed control in delete mode closes delete mode
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 5 photos
5. Tap 「Next」
6. Long-press a thumbnail
7. Tap 「Adjustments」
8. Check the result

Result:
The room does not open, but delete mode closes: × and 「Done」 disappear. Undo, compare and Home do the same.
摘要：刪除模式下點變暗的工具，雖然不會開啟，但會直接離開刪除模式（× 與 Done 消失、工具恢復可用）。
{20.20.0_bux01_delete_mode_dimmed.png} {20.20.0_bux01_after_adjustments_tap.png}

Expect Result:
Dimmed controls are disabled in delete mode: a tap does nothing and delete mode stays until 「Done」.
摘要：刪除模式下變暗的按鈕為停用，點了沒有反應，維持刪除模式直到按 Done。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (352:2555 delete mode: everything but the strip dimmed; Q-2 answer: dimmed means disabled) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=352-2555
Spec Link: Batch Edit PM Figma (page 584:2617, UI/UX Optimization), Spec - UI board (D1-11, D1-19: the strip stays in delete mode until 「Done」) -
https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9077
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Batch-Editing-UX-Refinement-R1_20.20.0_images/01_ISS-BUX-01/`

---

**Held:** reviewer 2026-12-22 — 「這是設計 點擊空白處應該解除刪除模式」 (by design: a tap outside the photos exits delete mode). Not filed.

## 2. ISS-BUX-02 — Filter, Text, Sticker and Background Art rooms have no ⓘ  ·  Class: UX  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-044, TC-045, TC-046, TC-047, TC-048  ·  **Reproduce:** 4/4 rooms  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Batch of 5. Filter, Text (「Text」 entry), Sticker and Background Art: the top bar holds only 「All」 at the top right; the top left is empty and the page source has no info / help element. The Adjustments room has it (batchInfoBtn, 「Help」), so the app has the control. Design 302:9605, 297:9224, 297:8787 and 297:3734 draw ⓘ at the top left of each room; Q-5 ruling (REQ-003): ⓘ opens a dialog explaining the room (text not given), so TC-048 could not be run past the missing button. Crop & Rotate (‹ there) and AI Enhance (nothing) are not drawn with ⓘ and are not part of this entry (O-7).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Filter, Text, Sticker and Background Art rooms have no ⓘ
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 5 photos
5. Tap 「Next」
6. Tap 「Filter」
7. Check the top left of the room

Result:
The Filter room has no ⓘ at the top left. Text, Sticker and Background Art are the same; only Adjustments has ⓘ.
摘要：Filter、Text、Sticker、Background Art 左上角沒有 ⓘ，只有 Adjustments 有。
{20.20.0_bux02_filter_no_info.png} {20.20.0_bux02_text_no_info.png} {20.20.0_bux02_sticker_no_info.png} {20.20.0_bux02_background_no_info.png}

Expect Result:
Filter, Text, Sticker and Background Art show ⓘ at the top left; a tap opens a dialog explaining the room.
摘要：各功能房間左上角都有 ⓘ，點擊開啟說明該功能的對話框。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (297:8787 Filter room: ⓘ at the top left) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=297-8787
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (302:9605 Text room: ⓘ at the top left; Q-5 answer: it opens a dialog explaining the room) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=302-9605
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (297:9224 Sticker room) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=297-9224
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (297:3734 Background Art room) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=297-3734
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Batch-Editing-UX-Refinement-R1_20.20.0_images/02_ISS-BUX-02/`

---

**Filed by:** WILLY_WU · [PHA262026P0314](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/PHA262026P0314) · TR261216-0065 · 2026-12-22

## 3. ISS-BUX-03 — Filter room has no ⊕ and no 「Lomo」 「Artistic」 「B&W」 filters  ·  Class: UX  ·  Severity: S4  ·  Owner: PM

**Report step:** TC-046  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Batch of 5 › Filter. Bottom bar ✕ / Reset ⟳ / Undo / Redo / ✓ (no ⊕). The list starts with a 「Custom Filter」 tile, then the categories Trending, Pure, Basic, Warm, Life, Vintage, Urban, Retro, Season, Lights, Nature, Scenery, Food, Festival, Geometric, Travel; no 「Lomo」, 「Artistic」 or 「B&W」. Design 297:8787 draws 「Custom」 「Lomo」 「Artistic」 「B&W」 and ⊕ in the bottom bar. The filter list may be server content and the board drawing a sample, so this goes to PM with a proposal (as PHA262026P0307 did for the Background Art room's ⊕). The missing ⓘ is ISS-BUX-02.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Filter room has no ⊕ and no 「Lomo」 「Artistic」 「B&W」 filters
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 5 photos
5. Tap 「Next」
6. Tap 「Filter」
7. Check the bottom bar and the filter categories

Result:
The Filter room has no ⊕ in its bottom bar, and its categories have no 「Lomo」 「Artistic」 「B&W」.
摘要：Filter 房間底列沒有 ⊕，分類也沒有 Lomo、Artistic、B&W。
{20.20.0_bux03_filter_bar_no_plus.png} {20.20.0_bux03_filter_categories.png}

Expect Result:
Proposal: ⊕ in the bottom bar and 「Lomo」 「Artistic」 「B&W」 as in Design 297:8787 (PM to confirm).
摘要：建議：依 Design 297:8787 提供 ⊕ 與 Lomo / Artistic / B&W（請 PM 確認）。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (297:8787 Filter room: intensity slider, 「Custom」 「Lomo」 「Artistic」 「B&W」, bottom bar ✕ / Undo / Redo / ⊕ / ✓) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=297-8787
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Batch-Editing-UX-Refinement-R1_20.20.0_images/03_ISS-BUX-03/`

---

**Filed by:** WILLY_WU · [PHA262026P0315](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/PHA262026P0315) · TR261216-0065 · 2026-12-22

## 4. ISS-BUX-04 — Text room has no compare button  ·  Class: UX  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-044  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Batch of 5 › Text › 「Text」 (the Text tool first opens a 「Text」 / 「Text Bubble」 menu); the room adds a 「Text here」 box. The canvas has a pencil at its bottom left and a layers button at its bottom right; there is no compare button (the Filter, Sticker and Background Art rooms show one at the canvas bottom right). Tabs 「Preset」 「Font」 「Style」 and the bottom bar ✕ / Undo / Redo / ⊕ / ✓ match. The category chips (「Favorites」 「Trending」 「Background」 「Colorful」 …, not the board's 「Back to school」 「Teens」 「Photos」) are server content and not raised. The missing ⓘ is ISS-BUX-02.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] Batch_Editing: Text room has no compare button
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「Edit」 on the Launcher
3. Tap 「Batch」
4. Select 5 photos
5. Tap 「Next」
6. Tap 「Text」
7. Tap 「Text」 in the menu
8. Check the canvas bottom right

Result:
The Text room shows a layers button at the canvas bottom right and no compare button.
摘要：Text 房間畫面右下角只有圖層按鈕，沒有比較（compare）按鈕。
{20.20.0_bux04_text_no_compare.png}

Expect Result:
The Text room has the compare button at the canvas bottom right, as in the other feature rooms.
摘要：Text 房間畫面右下角應有比較按鈕，與其他功能房間一致。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: Batch Edit Design Figma (page 296:13405 「20261207」, section 318:5887 spec), ux-ds-spec board (302:9605 Text room: compare button at the canvas bottom right) -
https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=302-9605
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Batch-Editing-UX-Refinement-R1_20.20.0_images/04_ISS-BUX-04/`

---

**Filed by:** WILLY_WU · [PHA262026P0316](https://ecl.cyberlink.com/IF3/ebug/BPM/FormView/PHA262026P0316) · TR261216-0065 · 2026-12-22

## Not raised

| Item | Result | Why |
|---|---|---|
| TC-043 | Fail (defect) | Same OS ticket PHA262026P0292 (Background Art 「All」 does not skip photos with no subject): RD/PM ruled it expected 2026-12-22 (the mask comes from the server; the ! shows only when the mask is transparent). In dedupe.txt |
| TC-047 (⊕ part) | Fail (defect) | Same OS ticket PHA262026P0307 (Background Art Room has no ⊕). In dedupe.txt; the ⓘ part is ISS-BUX-02 |
| TC-044 (category chips) | Fail (defect) | Design sample categories against server content; not raised |
| O-1, O-9 | observation (spec) | Table wording (「Adjustments」); ✓ disabled after a removal alone agrees with R-052 (a removal is no edit) |
| O-2 | observation (finding) | Background Art covers no-subject photos on a second apply: same mask behaviour as PHA262026P0292 (ruled expected) |
| O-3 | observation (environment) | No subject-free landscape on the Pixel 8a; generated stand-ins |
| O-4, O-6, O-8 | observation (knowledge) | Parked in the knowledge inbox (I-088, I-089, I-090) |
| O-5, O-10, O-11 | observation (tooling) | Dialog buttons pressed by id; TC-050 re-run at the wrap-up and recorded Pass; coverage-page.ts reads no Android presses |

## Reconciliation against the report

Run counts: 7 Fail (all defect; TC-050 re-run Pass at the wrap-up), 0 Blocked, 11 observations. The run counts failed cases and this file counts defects: 4 entries.

### Delta

| Step | Change | Running total |
|---|---|---|
| 7 Fail (defect) rows | +7 | 7 |
| TC-043 a same-OS ticket ruled expected (dedupe.txt) | −1 | 6 |
| TC-045, TC-047, TC-048 merged into TC-044's ⓘ entry | −3 | 3 |
| TC-044 split: ⓘ and the compare button | +1 | 4 |
| TC-046 split: ⓘ (merged) and ⊕ / filters | +0 | 4 |
| 11 observations folded in or not raised | +0 | 4 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-004 | Fail | defect | 1. ISS-BUX-01 |
| TC-043 | Fail | defect | dedupe: PHA262026P0292 (ruled expected) |
| TC-044 | Fail | defect | 2. ISS-BUX-02 (ⓘ) and 4. ISS-BUX-04 (compare) |
| TC-045 | Fail | defect | 2. ISS-BUX-02 |
| TC-046 | Fail | defect | 2. ISS-BUX-02 (ⓘ) and 3. ISS-BUX-03 (⊕, filters) |
| TC-047 | Fail | defect | 2. ISS-BUX-02 (ⓘ); ⊕ in dedupe: PHA262026P0307 |
| TC-048 | Fail | defect | merged into 2. ISS-BUX-02 |
| TC-050 | Pass (re-run) | - | R1-a Fail re-run at the wrap-up: Pass (O-10) |
| O-1 | observation | spec | not raised |
| O-2 | observation | finding | ticket PHA262026P0292 |
| O-3 | observation | environment | not raised |
| O-4 | observation | knowledge | inbox I-088 |
| O-5 | observation | tooling | not raised |
| O-6 | observation | knowledge | inbox I-089 |
| O-7 | observation | spec | folded into 2. ISS-BUX-02 |
| O-8 | observation | knowledge | inbox I-090 |
| O-9 | observation | spec | not raised (agrees with R-052) |
| O-10 | observation | tooling | TC-050 re-recorded Pass |
| O-11 | observation | tooling | not raised (script gap) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 4 |
| PM | 3 |

### Filing order

**1**, **2**, **3**, **4**. Nothing is filed until the review page's decisions come back.
