# Filter UI/UX Optimization — requirements (android)
Spec: Filter UI UX Optimization - PM Figma 14763-2198.md (spec set 2026-12-22, Figma only: PM file UX-Issues, page 「27 1M UIUX Revamp」, block 「Filter: favorite hint & apply users’ image (optional)」, requirement 14763:2197, mockups 14765:3128)
Read from the Figma text layer (get_metadata) and the mockup screenshot (boards/pm-filter-hint.md). The control inventory is owed (figma-pending.json: use_figma not available to qa1). The Design link (RYFgjrN1EiiJJzC8gcjoTi, node 48:2242) could not be opened by the Design account on 2026-12-22, so every row is PM-only until it is read; the mockups are iPhone frames and their strings are used as the expected UI text.

## Thumbnail preview toggle
- R-001 [PM:pm-filter-hint] The Filter panel shows a row 「Preview: use your image in thumbnails」 with a toggle, above the categories, and ⌄ at its right (mockups 1–4; changelog 「Use your image in thumbnails」 switch). [Req: REQ-001]
- R-002 [PM:pm-filter-hint] The toggle is off by default (「default off」).
- R-003 [PM:pm-filter-hint] Every entry to the Filter room starts with the toggle off (「12/15 補充 每次進到房間都是 toggle off」).
- R-004 [PM:pm-filter-hint] With the toggle off the style thumbnails show the stock preview images, as before (mockups 1–2).
- R-005 [PM:pm-filter-hint] With the toggle off no style is downloaded on its own; a style downloads when tapped, as in the room before this change (「toggle off 時不自動下載 filter (行為同舊的/尚未改 load 用戶圖的 filter room)」).
- R-006 [PM:pm-filter-hint] With the toggle on every style thumbnail shows the user's photo with that style applied (「新增 toggle 讓用戶決定要不要套用自己的圖片 as thumbnails」, mockup 3), in every category.
- R-007 [PM:pm-filter-hint] Turning the toggle on loads the styles automatically (「toggle on 時自動 load」); the photo itself is not changed and no style is selected by it.
- R-008 [PM:pm-filter-hint] Turning the toggle off again brings back the stock thumbnails and keeps the selected style.
- R-009 [PM:pm-filter-hint] The toggle label stays within the character limit the designer sets (「designer 定義字元數上限」): it shows in full.

## Collapsible panel
- R-010 [PM:pm-filter-hint] The panel can be collapsed (「可收合」): ⌄ hides the toggle row and shows ^ at the right; the slider, categories, strip and ✕ / ✓ stay (mockup 5).
- R-011 [PM:pm-filter-hint] ^ expands the panel again, with the toggle in the state it had.
- R-012 [PM:pm-filter-hint] Every entry to the Filter room starts with the panel expanded (「panel 喚起狀態」).
- R-013 [PM:pm-filter-hint] Tapping a style applies it to the photo, frames its thumbnail and shows the intensity slider with its value between the toggle row and the categories (mockup 4).
- R-014 [PM:pm-filter-hint] ✓ keeps the selected style at the chosen intensity and ✕ discards it, whatever the toggle state (mockups: ✕ / ✓; the toggle changes thumbnails only).

## Favorite hint
- R-020 [PM:pm-filter-hint] The colour-match hint bubble is removed (「color match 的 hint bubble 拿掉」).
- R-021 [PM:pm-filter-hint] A favourite hint bubble 「Long-press any style to add it to Favorites」 replaces it, pointing at the first style, with a close button (「改為 favorite 的提示」, mockup 1). [Req: REQ-001]
- R-022 [PM:pm-filter-hint] Applying a filter dismisses the bubble (「apply filter 會觸發 bubble 消失」).
- R-023 [PM:pm-filter-hint] Once the user has added a filter to Favorites the bubble no longer shows on any later entry (「用戶有加 filter 到 favorite → 此後進 room 不再 show」).
- R-024 [PM:pm-filter-hint] While the user has added no favourite the bubble shows on every entry (「用戶沒加 favorite → 每次進 room 都還是會出現」).
- R-025 [PM:pm-filter-hint] Long-pressing a style adds it to Favorites (what the bubble says).
- R-026 [PM:pm-filter-hint] The bubble's close button hides it (mockup 1 draws the button).

## Favorites category
- R-030 [PM:pm-filter-hint] 「Favorites」 is always the first category, also when it holds no style (changelog 「an always-visible Favorites category」, every mockup). [Req: REQ-001]
- R-031 [PM:pm-filter-hint] An empty 「Favorites」 can be opened (Q-2: what it shows is not drawn).

## Open questions
- Q-1 The Design link (RYFgjrN1EiiJJzC8gcjoTi, node 48:2242) could not be opened by the Design Figma account (qa-dm), so the strings, the empty Favorites and the collapsed layout come from the PM mockups only. Assumption: the PM mockups; rows are rewritten when the Design is read. R-001 – R-031; TC-001.
- Q-2 The spec does not draw an empty 「Favorites」. Assumption: the chip shows and can be selected; what the strip shows is recorded. R-030, R-031; TC-023.
- Q-3 「apply filter 會觸發 bubble 消失」 does not say whether apply is tapping a style or ✓. Assumption: tapping a style (it applies to the photo). R-022; TC-017.
- Q-4 The spec does not say what the bubble's close button does on the next entry. Assumption: it hides the bubble for this entry only; it shows again while no favourite exists. R-024, R-026; TC-019.
- Q-5 The spec does not say whether the bubble returns when every favourite is removed again. Assumption: no (「此後進 room 不再 show」). R-023; TC-022.
- Q-6 Mockup 4 draws the intensity 「70」; the note gives no default. Assumption: the slider shows the style's usual default; 70 is mock data. R-013; TC-007.
- Q-7 The designer's character limit for the toggle label is not given. Assumption: the English label shows in full on one line. R-009; TC-003.
- Q-8 The spec does not say what the toggle does offline or when a style fails to load. Assumption: no freeze, no silent endless spinner, thumbnails fill once online; anything else is recorded as a Fail (question). R-006, R-007; TC-010.
- Q-9 The note speaks of 「the filter room」; the Batch Edit Room has its own Filter room (thumbnails from CMS by an earlier ruling). Assumption: record whether the toggle, hint and 「Favorites」 appear there; any difference is a Fail (question). R-001, R-021, R-030; TC-027.
- Q-10 Long-press in the Batch Edit Filter strip opens delete mode today. Assumption: in the Edit Room a long-press on a style adds it to Favorites, and 「Custom Filter」 keeps its own long-press. R-025; TC-020.
- Q-11 The spec does not say whether sending the app to the background starts a new entry. Assumption: no; only leaving the room does. R-003; TC-012.
- Q-12 The spec draws no system Back for the Filter room. Assumption: same as ✕, and the next entry starts with the toggle off and the panel expanded. R-003, R-012, R-014; TC-026.

## Added 2026-12-22 — coverage passes and standing inputs
### One-way state (pass 9 of the verdict rules)
Adding a first favourite (TC-020) stops the hint for good (R-023): TC-001 and TC-017 – TC-019 run before it, TC-021 – TC-022 after it, and TC-023 needs a reset (app data cleared) after TC-020.

### System back
- Filter room: system Back closes it as ✕ (TC-026, Q-12).
- Batch Edit Filter room: n/a (Q-9: only recorded in TC-027).

### Job states
| Job | Loading | Loaded | Failed / offline | Leave and return |
|---|---|---|---|---|
| Thumbnail preview (toggle on) | TC-004 | TC-004, TC-005 | TC-010 | TC-009, TC-012 |
| Style download (toggle off) | TC-002 | TC-002 | n/a (unchanged by this spec: as before) | TC-009 |

### Error classes
| Job | Any failure |
|---|---|
| Thumbnail preview | TC-010 (the spec names no error codes) |

### Exit × stage
| Stage | ✕ | ✓ | System Back | App closed |
|---|---|---|---|---|
| Toggle on, panel expanded | TC-009 | TC-008 | n/a (checked collapsed in TC-026) | n/a (a new entry is checked by TC-009) |
| Panel collapsed | TC-016 | n/a (✓ does not depend on the panel) | TC-026 | n/a (a new entry is checked by TC-016) |
| Hint shown, no favourite | TC-018, TC-019 | n/a (✓ needs a style, which dismisses the hint) | n/a (same as ✕) | TC-021 |

### Combinations
- Setting Toggle: on, off
- Setting Panel: expanded, collapsed

| Combination | Rows |
|---|---|
| Toggle=on · Panel=expanded | TC-004 |
| Toggle=off · Panel=expanded | TC-001 |
| Toggle=on · Panel=collapsed | TC-014 |
| Toggle=off · Panel=collapsed | TC-013 |

### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-005 | Nothing downloads while the toggle is off | Not-downloaded thumbnails stay as they are for 10 s | TC-002 |
| R-007 | Turning the toggle on does not change the photo or select a style | Photo and selection after the toggle | TC-004 |
| R-014 | The thumbnail preview leaves nothing in the saved result | ✓ with the toggle on | TC-008 |
| R-023 | The app remembers that a favourite was ever added | Re-entry and relaunch after a first favourite | TC-021, TC-022 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-006 | Every category and the end of the strip | TC-005 |
| R-006 | Free user, premium styles | TC-011 |
| R-006 | 「Favorites」 | TC-024 |
| R-003 | Leave by ✕ | TC-009 |
| R-003 | Background and return | TC-012 |
| R-003 | System Back | TC-026 |
| R-024 | Dismissed by a style | TC-018 |
| R-024 | Dismissed by the close button | TC-019 |
| R-001 | Batch Edit Filter room | TC-027 |

### Entry points
- Edit Room 「Filter」: the primary entry, every row.
- Batch Edit Room 「Filter」: one UI pass (TC-027, Q-9).

### Domain rules
| Entry | Requirements |
|---|---|
| KP-021 Premium chat quota is higher, not unlimited | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-041 Undo, Redo and Reset | n/a (other feature or flow: the Filter room's ✕ / ✓ are checked, Edit Room undo is unchanged by this spec) |
| KP-044 Video Editing panels: X discards, V commits | R-014 (TC-008, TC-025: the same ✕ discards / ✓ commits rule in the Filter room) |
| KP-050 RTL mirrors layout, not only text | n/a (no language variants in this table: MUI not set up for the product) |









| KP-012 Android has one paid mode: VIP = Pro = paid user | R-006 (TC-011: the toggle for a Free user; one paid mode) |
| KP-014 AI Exposure is paid-only | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-015 Mine refreshes entitlement after buying Premium | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-016 A one-time free trial is consumed at once | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-017 Credit Detail lists every AI use with feature name and amounts | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-018 Credit Auto Pass keeps its own name in the Detail | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-019 A burst of Generate taps charges once | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-020 Blue credit button opens Buy Credit | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-024 Finished AI images save to their feature tab | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-025 AI Exposure results go to Recent and the AI Exposure tab | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-026 History button opens the feature's Artwork tab | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-027 New features' works reach Recent | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-028 Empty Artwork filter shows Nothing yet | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-029 Long-task tiles and completion notifications | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-030 Saved output matches the last preview | R-014 (TC-008: the saved photo matches the last preview, no thumbnail preview left on it) |
| KP-032 Features opened from Edit Room get the edited image | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-033 Banners and deep links preselect the linked style | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-034 Discover tip bubble lifecycle | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-035 AI Replace: reference image or prompt enables Next | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-036 A custom prompt reaches the generator | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-037 AI Try-On: no face check on clothing or pets | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-038 AI Group Shot photo picking | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-039 Agent job finished in background shows on return | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-040 Crop tabs keep one consistent state | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-042 Restored state restores highlight and transform together | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-043 Video Editing template titles keep their look | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-045 Audio Range Select close target | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-046 Try-On / Hairstyle Back keeps the style | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-047 Masks survive returning from Artwork or Store | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-048 Arabic may keep Western digits | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-049 Localised strings keep their placeholders | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |
| KP-134 Android Adjustment Undo switches the tab | n/a (other feature or flow: not part of the Filter room toggle, hint or Favorites) |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-031 (the whole table) |
