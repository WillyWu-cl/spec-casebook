# AI Enhance — requirements (android)
Spec: AI Enhance GPT Image 2.5 - Kanban item and run record.md

## Advanced scenarios on GPT Image 2.5
- R-001 [PM:kanban 20.19.5] Every Advanced scenario (「General」, 「Portrait」, 「Anime」, 「Product」, 「Scenery」, 「Pets」, 「Concert」) generates with GPT Image 2.5 sunburst: the request's actionId is `genimage_1_img_openai_gptimage2.5sunburst` and the payload's style_id `Style_003_Custom_AIImageEnhancement_gpt-image-2.5-sunburst` (logcat; ids as observed on 2026-12-01, Req: REQ-001).
- R-002 [PM:kanban 20.19.5] Each Advanced scenario sends its own mode in the payload: general, portrait, anime, product, scene, pets, concerts (observed 2026-12-01, Req: REQ-001).
- R-003 [PM:kanban 20.19.5] The generation uses medium quality — NOT TESTABLE: the client payload carries no quality field; it lives in the server's style.
- R-004 [Req: REQ-001] A paid user is charged 6 credits once per Advanced enhance (observed 2026-12-01: 1545 → 1503 over 7; no spec states the price, Q-2).
- R-005 [KB: KP-060] A waiting screen shows while the image is made and the result opens when it is done; the waiting UI is judged, not a duration.
- R-006 [PM:kanban 20.19.5] The enhanced result keeps the subject (faces, hair, clothes, details) and is sharper, in the chosen scenario's style.
- R-007 [KB: KP-019] A burst of taps on the enhance button starts one generation and charges once.
- R-008 [KB: KP-017] The credit detail lists each Advanced enhance as AI Enhance with its credits.

## Standard tab
- R-010 [Req: REQ-001] Standard 「General」 and 「Portrait」 do not use GPT Image 2.5: no request with that actionId, no applyEffect, no credits charged; 「Creating Your AI Image」 shows while it runs (observed 2026-12-01; roadmap 20.19.0 「switch default mode to non GAI version」; Q-1).

## After an enhance
- R-020 [Req: REQ-001] After one Advanced enhance, the scenario buttons show 「Enhanced」 and cannot be tapped until AI Enhance is closed and reopened (observed 2026-12-01, not filed; Q-3).

## Open questions
- Q-1 The Kanban item says 「all scenarios」 move to GPT Image 2.5 sunburst, but on 2026-12-01 the Standard tab (General, Portrait) made its result with no GPT request and no credits. Is Standard meant to stay on the non-GAI engine (roadmap 20.19.0), or should it move too? Assumption: Standard stays non-GAI and free; only Advanced moves. R-010; TC-010, TC-011.
- Q-2 No spec states what an Advanced enhance costs on GPT Image 2.5. Assumption: 6 credits for a paid user, as charged on 2026-12-01. R-004; TC-001, TC-002, TC-003, TC-004, TC-005, TC-006, TC-007, TC-009.
- Q-3 After one Advanced enhance every scenario button stays 「Enhanced」 (disabled) until AI Enhance is reopened, so a second scenario on the same photo needs a re-entry. Is that intended? Assumption: intended; the rows record it and PM confirms. R-020; TC-012, TC-013.

## Added 2026-12-07 — coverage passes and standing inputs
### Job states
Every cell names the rows that check it, or n/a when the item defines nothing for that state.

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| Advanced enhance | TC-001 | TC-001 | n/a (item silent: the model change names no failure path) | n/a (item silent) | n/a (item silent) | n/a (one image) | n/a (item silent: the stop control is not changed by this item) | n/a (item silent) | TC-007 | n/a (the result shows in AI Enhance, TC-001) |
| Standard enhance | TC-010 | TC-010 | n/a (item silent) | n/a (item silent) | n/a (item silent) | n/a (one image) | n/a (item silent) | n/a (item silent) | n/a (item silent) | n/a (the result shows in AI Enhance, TC-010) |

### Error classes
| Job | Error classes |
|---|---|
| Advanced enhance | n/a (the Kanban item names no error classes) |
| Standard enhance | n/a (the Kanban item names no error classes) |

### Exit × stage
| Stage | Close AI Enhance | App to background |
|---|---|---|
| Generating | n/a (item silent: exits during generation are not changed by this item) | n/a (item silent) |
| Result shown | TC-013 | n/a (item silent) |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-001 | Advanced General | TC-001 |
| R-001 | Advanced Portrait | TC-002 |
| R-001 | Advanced Anime | TC-003 |
| R-001 | Advanced Product | TC-004 |
| R-001 | Advanced Scenery | TC-005 |
| R-001 | Advanced Pets | TC-006 |
| R-001 | Advanced Concert | TC-007 |
| R-010 | Standard General | TC-010 |
| R-010 | Standard Portrait | TC-011 |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | Charged once per enhance, not per retry or tap | The balance after a burst of taps and the credit detail | TC-008, TC-009 |
| R-020 | The lock ends when AI Enhance is reopened | Reopening and enhancing again | TC-013 |

### Domain rules
| Entry | Requirements |
|---|---|
| KP-012 Android has one paid mode: VIP = Pro = paid user | R-004 (Advanced rows use a paid user: 「Set to subscriber」 ON) |
| KP-014 AI Exposure is paid-only | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-015 Mine refreshes entitlement after buying Premium | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-016 A one-time free trial is consumed at once (authority spec, unverified) | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-017 Credit Detail lists every AI use with feature name and amounts | R-008 (TC-009) |
| KP-018 Credit Auto Pass keeps its own name in the Detail | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-019 A burst of Generate taps charges once | R-007 (TC-008) |
| KP-020 Blue credit button opens Buy Credit | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-021 Premium chat quota is higher, not unlimited | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-024 Finished AI images save to their feature tab | n/a (where the result is saved and which image AI Enhance opens with are not changed by this item) |
| KP-025 AI Exposure results go to Recent and the AI Exposure tab | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-026 History button opens the feature's Artwork tab | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-027 New features' works reach Recent | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-028 Empty Artwork filter shows Nothing yet | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-029 Long-task tiles and completion notifications | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-030 Saved output matches the last preview | n/a (where the result is saved and which image AI Enhance opens with are not changed by this item) |
| KP-032 Features opened from Edit Room get the edited image | n/a (where the result is saved and which image AI Enhance opens with are not changed by this item) |
| KP-033 Banners and deep links preselect the linked style | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-034 Discover tip bubble lifecycle | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-035 AI Replace: reference image or prompt enables Next | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-036 A custom prompt reaches the generator | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-037 AI Try-On: no face check on clothing or pets | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-038 AI Group Shot photo picking | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-039 Agent job finished in background shows on return | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-040 Crop tabs keep one consistent state | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-041 Undo, Redo and Reset | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-042 Restored state restores highlight and transform together | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-043 Video Editing template titles keep their look | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-044 Video Editing panels: X discards, V commits | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-045 Audio Range Select close target | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-046 Try-On / Hairstyle Back keeps the style | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-047 Masks survive returning from Artwork or Store | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-048 Arabic may keep Western digits | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-049 Localised strings keep their placeholders | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-050 RTL mirrors layout, not only text | n/a (other feature or flow: not part of the AI Enhance model change) |
| KP-134 Android Adjustment Undo switches the tab | n/a (other feature or flow: not part of the AI Enhance model change) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001, R-002, R-004, R-010, R-020 |
| REQ-002 | R-001, R-002, R-003, R-004, R-005, R-006, R-007, R-008, R-010, R-020 |
