# Update plan — phd/event-tracking / android: approved v2 → draft 20261229-111933

## Spec files
- Changed: PHDM-Event-2026-NEW.xlsx, now the sheet's final snapshot (specs/2026-12-29; last changed 2026-12-15). The PM
  no longer keeps the sheet: from 2026-12-23 the event definitions live in the PHDM Knowledge Center (KC #446fbc9af5cf;
  REQ-020). Until RD has written the sheet into KC (KC #f2ff8798f716, open), the snapshot is the base and KC wins.
- What the snapshot changed against 2026-12-14: Swipe Collage only. New `SwipeCollage_Content_Appear` / `_Tap`
  (style = $style_id, rows 8–9, RD not ticked); `SwipeCollage_Result_Save` moved from row 8 to row 10, same params.
- The other changes are rulings that came after v2: REQ-013, REQ-015, REQ-017 and REQ-019 (user and KC answers of
  2026-12-23).

## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-908 | new | — | SwipeCollage_Content_Appear / _Tap style = $style_id; tested although RD is not ticked, because KC (Android code) says both events carry the style id |
| R-176 | sheet row | Swipe Collage row 8 | row 10 (same params) |
| R-005 | note added | user properties read where the log shows them | read on Mixpanel only; none on UMA is not a finding (REQ-013, Q-14) |
| R-142 | note added | Tap 「same as」 itself (Q-7) | Appear and Tap both send the feature name (KC #446fbc9af5cf) |
| R-173 | note added | — | Custom style carries the model version (KC #cb1553424801); custom_add_image for ai_creative_studio only (REQ-015) |
| R-174 | note added | — | model for Wan 2.2 and Kling motion control only (REQ-015) |
| R-179 | note added | tab = $feature_name (Q-9) | feature code, also from Recent (KC #5deda74d16c2) |
| R-197, R-198 | note added | cutout_cut | Android sends cutout (KC #762cb24496bc); ai_exposure on Apply is information only (REQ-015) |
| R-204 | note added | user_photo_potrait | the sheet's typo; user_photo_portrait is right (REQ-013) |
| R-128 | moved to Not for Android | SavePage_Xpromo_Tap tested | the Xpromo tap does not matter (REQ-013) |
| R-152 | moved to Not for Android | Launcher_EventPage_Appear tested | the event page is no longer tracked (KC #ece05a864a80, REQ-017) |
| R-161 | moved to Not for Android | Launcher_FloatingButton_Drag tested | the drag does not matter (REQ-013) |

## Case changes
- New (1):
  - TC-164 (after TC-100): Swipe Collage template list and tap → SwipeCollage_Content_Appear / _Tap style.
- Modified (11):
  - TC-003: user properties on the 「MixpanelAgentHelper setUserProperties」 line after a relaunch; none on UMA is fine.
  - TC-004: first launch by reinstalling and copying the PhotoDirector folder onto the phone first (Q-11).
  - TC-011: Appear and Tap both shortcut = object_removal (KC #446fbc9af5cf).
  - TC-041: Custom style must name the model version (values from RD, verify after RD's change).
  - TC-042: no model on AI Try-On's GenAI_Result_Save.
  - TC-047: no custom_add_image on Image Fusion.
  - TC-090: user_photo_portrait.
  - TC-091: cutout, not cutout_cut; ai_exposure not expected on Apply.
  - TC-094: the Xpromo tap step dropped.
  - TC-101: two pages saved; ratio and pages = 2 named; no style.
  - TC-121: tab = feature code, plus a save from Recent.
- Removed (2): TC-020 (event page no longer tracked), TC-022 (floating-button drag does not matter).
- Unchanged: 79

## Questions for PM
- None new. Still open in KC: Q-2 (#b964da6831a3), Q-15 (#c1ca54406085), and RD's write-up of the sheet (#f2ff8798f716).

## Questions for you
- TC-164 tests events the snapshot marks not implemented (RD not ticked), on the strength of KC's code summary. If you
  would rather wait for RD's word, delete the row on the review page.

## Not added
- `SwipeCollage_Result_Save style`: RD not ticked and KC says the save records pages, not the style; kept as not
  implemented (TC-101 expects no style).
