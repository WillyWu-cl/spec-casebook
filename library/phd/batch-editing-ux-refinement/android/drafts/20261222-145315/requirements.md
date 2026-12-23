# Batch editing UX Refinement — requirements (android)
Spec: Batch editing UX Refinement - PM and Design Figma.md (spec set 2026-12-21, Figma only). PM Figma page 584:2617,
left half 「UI/UX Optimization」 (heading 703:4438): sections 703:4440 「Spec - Flow」 (board `ux-flow`) and 703:9077
「Spec - UI」 (board `ux-ui`), read through figma-pm (qa1). Design Figma page 296:13405 「20261207」: section 318:5887
「spec」 (board `ux-ds-spec`) and the delete-flow frames of section 302:10597 「Spec - UI」 (board `ux-ds-delete`), read
through figma-design (qa-dm). Rule ids in brackets are the PM's own (D0-, D1-, D2-, D3-); 「刪除 D1-nn」 on the Design
notes are the same ids.

**Phase 2 overlap (REQ-001).** phd/batch-editing-phase2 already holds rows written from an earlier read of the same two
PM sections (2026-12-02). The user chose a new table and to leave phase 2 unchanged, so the two tables overlap on delete
mode; this table follows the current Figma (the 740:* frames: Last Photo Dialog in place of the automatic switch).
Every row needs a 20.20.0 (1/M) build: the feature rooms Filter, Text, Sticker and Background Art exist only there.

## Scope
- R-001 [Req: REQ-001] This table covers the Batch Edit UX Refinement: removing photos from a batch (delete mode, Delete Confirm Dialog, Last Photo Dialog), the feature-room Discard Dialog and the Design's Batch Edit Room and feature-room layout. Input (Photo Picker) and output (Batch Save) are those of 26'11/E Batch Edit. — NOT TESTABLE: scope statement.

## Input and output
- R-002 [PM:ux-flow; D2-01] Input is unchanged from 26'11/E Batch Edit: Photo Picker 「Batch」 tab, up to 20 photos, 「Next」 opens Batch Edit Room.
- R-003 [PM:ux-flow; D2-02, D3-01] Output is unchanged (Batch Save Page): after photos are removed, only the photos still in the batch are saved.
- R-004 [PM:ux-flow; D3-01] Removing photos does not change credits (nothing charged or refunded).

## Batch Edit Room (Design)
- R-010 [DS:ux-ds-spec 296:15291] Batch Edit Room default: top bar Home and photo-library icons at the left, feedback, download and settings icons at the right; Undo and Redo at the canvas bottom left, the compare button at its bottom right; the thumbnail strip under the canvas with the current photo outlined; the tool bar 「Crop & Rotate」 「Adjustment」 「AI Enhance」 「Filter」 「Text」 「Sticker」 (scrolls for more).
- R-011 [DS:ux-ds-spec 302:10176] A photo skipped for no detected subject: the toast 「N photos skipped: no subject detected」 over the canvas (drawn: 「2 photos skipped: no subject detected」) and a ! badge on that photo's darkened thumbnail. [Req: REQ-003] Ruling (Q-1): it shows when Background Art is applied with 「All」 and some photos have no detected subject.
- R-012 [DS:ux-ds-spec 352:2555] In delete mode the top-bar icons, Undo / Redo, the compare button and the tool bar are drawn dimmed (inactive); only the strip (×, 「Done」) is active. [Req: REQ-003] Ruling (Q-2): dimmed means disabled: the control's own action does not run. Ruling (REQ-005): a tap outside the strip, on a dimmed control or a blank area, exits delete mode.

## Delete mode — Batch Edit Room
- R-020 [PM:ux-ui, ux-flow; DS:ux-ds-delete; D1-01, D1-20, D0-02] A long press on any thumbnail of the strip opens delete mode: a delete button (×) at the top right of every thumbnail. This replaces the old rule that photos cannot be removed (D0-02).
- R-021 [PM:ux-ui; DS:ux-ds-delete; D1-11] In delete mode a small oval 「Done」 sits at the front of the strip; tapping it leaves delete mode (normal state, no ×). [Req: REQ-003] Ruling (Q-7): Android system Back in delete mode does the same as 「Done」.
- R-022 [PM:ux-ui, ux-flow; D1-19] After 「Remove」 (and after 「Cancel」, the red return arrow) the strip stays in delete mode until 「Done」.
- R-023 [PM:ux-ui; D1-13] Removing the current photo makes the photo to its right current; when it was the last photo of the strip, the photo to its left.
- R-024 [PM:ux-ui, ux-flow; D1-03] Removal is permanent (no trash): Undo / Redo never bring a removed photo back.
- R-025 [PM:ux-ui, ux-flow; D1-04] Removal is no Undo / Redo step: the Undo / Redo of other edits work as before.

## Delete Confirm Dialog
- R-030 [PM:ux-ui; DS:ux-ds-delete; D1-09, D1-18] × opens the Delete Confirm Dialog: 「Remove this photo?」 / 「This photo will be removed from this batch, and its edits can't be recovered.」 / 「Remove」 / 「Cancel」, with a checkbox 「Don't show again today」.
- R-031 [PM:ux-flow; D1-09] 「Remove」 takes the photo out of the batch (its thumbnail leaves the strip); 「Cancel」 keeps it and returns to delete mode.
- R-032 [PM:ux-ui, ux-flow; DS:ux-ds-delete; D1-10] 「Don't show again today」 counts by day: ticked, the dialog does not appear again that day (× removes at once); at 00:00 it is cleared and the dialog appears again. It is shared by Batch Edit Room and the feature rooms: ticked in either, neither shows it that day.
- R-033 [PM:ux-ui; D1-09] A removed photo's edits are dropped with it (「its edits can't be recovered」): it is not saved.

## Delete mode — feature rooms
- R-040 [PM:ux-ui, ux-flow; DS:ux-ds-delete; D1-02] Every feature room's thumbnail strip has the same delete mode (× on every thumbnail, 「Done」 at the front) and the same Delete Confirm Dialog: Crop & Rotate, Adjustment, AI Enhance (PM), Filter, Text, Sticker, Background Art (Design 302:12475 draws the Text Room).
- R-041 [PM:ux-ui; D1-03, D1-04] In a feature room a removal is permanent too: the room's Undo / Redo never bring the photo back.
- R-042 [PM:ux-ui, ux-flow; D1-12] After a removal in a feature room, ✕ → 「Discard」 drops the room's edits but never brings removed photos back.
- R-043 [PM:ux-ui; D1-16] In a feature room, removing down to 1 photo and choosing 「Continue in Single Edit」 confirms the room first (automatic ✓), then switches to the single-photo Edit Room. [Req: REQ-003] Ruling (Q-6): choosing 「Stay in Batch Edit」 there keeps the app in that room with the 1 photo.

## Feature-room Discard Dialog
- R-050 [PM:ux-ui, ux-flow; DS:ux-ds-delete; D1-07, D1-15, D0-02] In every feature room (Crop & Rotate, Adjustment, AI Enhance, Filter, Text, Sticker, Background Art), ✕ at the bottom left after any edit in this visit opens a Discard Dialog styled like Batch Edit Room's: 「Discard changes?」 / 「Changes made in this tool will be lost.」 / 「Discard」 / 「Keep Editing」. With no edit, ✕ returns straight to Batch Edit Room. This replaces the old 「× discards at once」 (D0-02).
- R-051 [PM:ux-ui, ux-flow; D1-08] 「Discard」 drops this visit's edits of the room and returns to Batch Edit Room; 「Keep Editing」 stays in the room with the edits.
- R-052 [PM:ux-ui; D1-14] Removing photos alone is no edit: with no other edit, ✕ returns straight to Batch Edit Room with no Discard Dialog.

## Last photo
- R-060 [PM:ux-ui, ux-flow; D1-05] With 2 photos left, removing one (× → 「Remove」) opens the Last Photo Dialog.
- R-061 [PM:ux-ui, ux-flow; D1-21] Last Photo Dialog copy: 「Only 1 photo left」 / 「Continue editing this photo in Single Photo mode to access more tools? Your current edits will be applied to the photo.」 / 「Continue in Single Edit」 / 「Stay in Batch Edit」 (Continue above Stay).
- R-062 [PM:ux-ui, ux-flow; D1-16] 「Continue in Single Edit」 applies (flattens) the photo's edits and opens the single-photo Edit Room (today's Edit Room: 「Quick Action」 「Edit」 「Enhance」 「Portrait」 「Effects」) on it; the batch edits can no longer be undone there.
- R-063 [PM:ux-ui, ux-flow; D1-05] 「Stay in Batch Edit」 does not flatten and stays in Batch Edit Room; the strip shows the 1 photo left. [Req: REQ-003] Rulings: with 1 photo left the photo cannot be removed, a long press opens no delete mode and shows no × (Q-3); Android system Back on the Last Photo Dialog does the same as 「Stay in Batch Edit」 (Q-8).
- R-064 [PM:ux-ui; D1-22] Reason given: Batch and single Edit Room are built apart and cannot switch seamlessly. — NOT TESTABLE: rationale.

## Feature rooms (Design)
- R-070 [DS:ux-ds-spec 302:9605, 297:9224, 297:8787, 297:3734, 297:4764; Req: REQ-003] Feature rooms Text, Sticker, Filter and Background Art: ⓘ at the top left, 「All」 (check icon) at the top right, the compare button at the canvas bottom right, the thumbnail strip under the canvas, the room's panel, then the bottom bar ✕ / Undo / Redo / ⊕ / ✓. Text: tabs 「Preset」 「Font」 「Style」 (ruling Q-4: 「Preset」; 297:4764's 「Present」 is a typo) over the categories; Sticker: category chips over the sticker grid; Filter: intensity slider with its value over the categories and 「Custom」 「Lomo」 「Artistic」 「B&W」; Background Art: tabs 「Background」 「Template」, a pencil at the canvas bottom left and an add-image tile at the front of the row. Category chips: 「Favorites」 「Trending」 「Back to school」 「Teens」 「Photos」.
- R-071 [DS:ux-ds-spec 302:9605; Req: REQ-003] ⓘ at the top left of a feature room opens a dialog explaining the room (ruling Q-5; its text is not given).

## Flow arrows
- R-080 [DS: flow arrow 703-9000 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9000] thumb 3 (long press) → Batch Edit Room · delete_mode. Walked by: TC-003.
- R-081 [DS: flow arrow 703-9004 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9004] delete × → Delete Confirm Dialog. Walked by: TC-005.
- R-082 [DS: flow arrow 703-9008 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9008] Remove → Batch Edit Room · deleted_delete_mode. Walked by: TC-007.
- R-083 [DS: flow arrow 703-9012 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9012] Done → Batch Edit Room · deleted. Walked by: TC-007.
- R-084 [DS: flow arrow 703-9016 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9016] Cancel → Batch Edit Room · delete_mode. Walked by: TC-006.
- R-085 [DS: flow arrow 703-9020 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9020] Adjustment thumb (long press) → Adjustment · delete_mode. Walked by: TC-017.
- R-086 [DS: flow arrow 703-9024 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9024] delete × (Adjustment) → Delete Confirm Dialog. Walked by: TC-017.
- R-087 [DS: flow arrow 703-9028 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9028] Remove → Adjustment · deleted_delete_mode. Walked by: TC-017.
- R-088 [DS: flow arrow 703-9032 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9032] Done → Adjustment · deleted. Walked by: TC-017.
- R-089 [DS: flow arrow 703-9036 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9036] ✕ (Adjustment, edited) → Feature room Discard Dialog. Walked by: TC-025.
- R-090 [DS: flow arrow 703-9040 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9040] Cancel → Adjustment · delete_mode. Walked by: TC-017.
- R-091 [DS: flow arrow 703-9044 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9044] Discard → Batch Edit Room · default. Walked by: TC-025.
- R-092 [DS: flow arrow 703-9048 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-9048] Keep Editing → Adjustment · deleted. Walked by: TC-026.
- R-093 [DS: flow arrow 740-7421 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=740-7421] delete × (two left) → Delete Confirm Dialog. Walked by: TC-035.
- R-094 [DS: flow arrow 740-7511 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=740-7511] Remove (two left) → Last Photo Dialog. Walked by: TC-035.
- R-095 [DS: flow arrow 740-7600 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=740-7600] Continue in Single Edit → Edit Room. Walked by: TC-037.
- R-096 [DS: flow arrow 740-7604 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=740-7604] Stay in Batch Edit → Batch Edit Room · one_left. Walked by: TC-038.
- R-097 [DS: flow arrow 740-7608 https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=740-7608] Cancel (two left) → two_left_delete_mode. Walked by: TC-036.

## Open questions
- None open (Q-1 – Q-8 answered 2026-12-22, REQ-003; see Answered questions).

## Answered questions
- Q-1 What makes Batch Edit Room show 「N photos skipped: no subject detected」 and the ! badge? Answered 2026-12-22 (REQ-003): as assumed. TC-043.
- Q-2 In delete mode, are the top bar, Undo / Redo, compare and the tool bar disabled, or only drawn dimmed? Answered (REQ-003): dimmed means disabled. Refined (REQ-005, user ruling on ISS-BUX-01): such a tap exits delete mode, by design. TC-004.
- Q-3 With 1 photo left after 「Stay in Batch Edit」, can that photo still be removed (long press → ×)? Answered (REQ-003): with 1 photo left it cannot be removed; a long press opens no delete mode. TC-039.
- Q-4 Design 297:4764 names the Text Room tabs 「Present」 「Font」 「Style」 while 302:9605 and 302:12475 draw 「Preset」. Answered (REQ-003): 「Preset」. TC-044.
- Q-5 What does ⓘ at the top left of the feature rooms open? Answered (REQ-003): a dialog explaining the room opens. TC-048.
- Q-6 In a feature room, removing down to 1 photo and choosing 「Stay in Batch Edit」: does the app stay in that room or return to Batch Edit Room? Answered (REQ-003): it stays in the room with 1 photo. TC-042.
- Q-7 What does Android system Back do in delete mode? Answered (REQ-003): the same as 「Done」. TC-049.
- Q-8 What does Android system Back do on the Last Photo Dialog (it has no Cancel)? Answered (REQ-003): the same as 「Stay in Batch Edit」. TC-052.

## Coverage passes and standing inputs
### Job states

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Remove photo | n/a (instant, no loading drawn) | TC-007 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (one photo per removal) | n/a (no Stop) | n/a (spec silent) | n/a (instant) | n/a (no notice drawn) |
| Switch to single Edit Room | n/a (no loading drawn) | TC-037 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (one photo) | n/a (no Stop) | n/a (spec silent) | n/a (spec silent) | n/a (no notice drawn) |

### Error classes

| Job | Error classes |
|---|---|
| All jobs | n/a (the spec names no error classes) |

### Exit × stage

| Stage | Done / Cancel / ✕ / Keep Editing | System Back | App killed |
|---|---|---|---|
| Delete mode (Batch Edit Room) | TC-007 | TC-049 | n/a (spec silent) |
| Delete Confirm Dialog | TC-006 | TC-050 | n/a (spec silent) |
| Last Photo Dialog | TC-038 | TC-052 | n/a (spec silent) |
| Feature room, edited | TC-025, TC-026 | TC-053 | n/a (spec silent) |
| Feature room, photos removed only | TC-027 | TC-054 | n/a (spec silent) |
| Feature room Discard Dialog | TC-026 | TC-051 | n/a (spec silent) |

### System back

- Delete mode → as 「Done」 (REQ-003, Q-7): TC-049
- Delete Confirm Dialog → as 「Cancel」: TC-050
- Feature room Discard Dialog → as 「Keep Editing」: TC-051
- Last Photo Dialog → as 「Stay in Batch Edit」 (REQ-003, Q-8): TC-052
- Feature room, edited → as ✕ (Discard Dialog): TC-053; photos removed only → straight back: TC-054
- Single-photo Edit Room after 「Continue in Single Edit」 → n/a (today's Edit Room, not part of this spec)

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-033 | a removed photo and its edits are not saved | Batch Save count and the gallery files | TC-015 |
| R-025 | a removal is no Undo / Redo step | Undo of an earlier edit after the removal | TC-010 |
| R-004 | nothing is charged or refunded for a removal | credit balance before and after | TC-016 |
| R-043 | the room's edits are confirmed before the switch | the single Edit Room photo shows the room's edit | TC-041 |
| R-012 | a dimmed control's own action does not run when the tap ends delete mode | no room opens, nothing undone, no compare view, still in the Batch Edit Room | TC-004 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-040 | Crop & Rotate | TC-018 |
| R-040 | Adjustment | TC-017 |
| R-040 | AI Enhance | TC-019 |
| R-040 | Filter | TC-020 |
| R-040 | Text | TC-021 |
| R-040 | Sticker | TC-022 |
| R-040 | Background Art | TC-023 |
| R-050 | Crop & Rotate | TC-029 |
| R-050 | Adjustment | TC-025 |
| R-050 | AI Enhance | TC-030 |
| R-050 | Filter | TC-031 |
| R-050 | Text | TC-032 |
| R-050 | Sticker | TC-033 |
| R-050 | Background Art | TC-034 |
| R-032 | ticked in Batch Edit Room | TC-011, TC-012 |
| R-032 | ticked in a feature room | TC-013 |
| R-032 | after 00:00 | TC-014 |
| R-023 | current photo in the middle | TC-008 |
| R-023 | current photo last | TC-009 |
| R-070 | Text | TC-044 |
| R-070 | Sticker | TC-045 |
| R-070 | Filter | TC-046 |
| R-070 | Background Art | TC-047 |
| R-060 | dialog not ticked | TC-035 |
| R-060 | 「Don't show again today」 ticked | TC-040 |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-041 | n/a (Undo / Redo of edits is 11/E behaviour; this spec adds only that a removal is no step: R-024, R-025) |
| KP-134 | n/a (Adjustment Undo tab switching is 11/E behaviour, not changed here) |
| KP-012 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-014 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-015 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-016 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-017 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-018 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-019 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-020 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-021 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-024 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-025 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-026 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-027 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-028 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-029 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-030 | n/a (output is unchanged 26'11/E Batch Save; the save row TC-015 checks only which photos are saved) |
| KP-032 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-033 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-034 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-035 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-036 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-037 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-038 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-039 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-040 | n/a (Crop & Rotate behaviour is 11/E, not changed here; only its delete mode and Discard Dialog are) |
| KP-042 | n/a (no restore of highlight or transform in this spec) |
| KP-043 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-044 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-045 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-046 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-047 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-048 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-049 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |
| KP-050 | n/a (no AI generation, credits, Artwork, video, language or entitlement in this spec: photo removal and dialogs only) |

### Repeated screens

Screens drawn more than once on one board (pass 10).

| Board | Screen | What differs | Rows |
|---|---|---|---|
| ux-flow | * | flow repeats | same: the same state drawn again where another flow starts or returns (Batch Edit Room default, Delete Confirm Dialog) |
| ux-ds-spec | canvas_img_focus | 302:10176 skipped-photo toast and ! badge · 352:2555 delete mode with the rest dimmed · 296:15291 default with Undo and Redo | TC-043, TC-004, TC-003, TC-001 |
| ux-ds-spec | adjust | 302:9605 Text (「Preset」) · 297:9224 Sticker · 297:8787 Filter · 297:3734 Background Art · 297:4764 Text with 「Present」 tabs and an image row | TC-044, TC-045, TC-046, TC-047, TC-044 (「Present」 is a typo, REQ-003) |

### Request ledger coverage

| Request | Requirements |
|---|---|
| REQ-001 | R-001 – R-097 (this table: PM 703:4440 / 703:9077 and Design 318:5887 / 302:10597 delete frames) |
| REQ-003 | R-011, R-012, R-021, R-043, R-063, R-070, R-071 (answers to Q-1 – Q-8) |
| REQ-005 | R-012 (a tap outside the strip exits delete mode) |
