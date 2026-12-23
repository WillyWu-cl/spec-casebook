# Update plan — phd/event-tracking / android: approved v1 → draft 20261223-112730

## Spec files
- Unchanged: PHDM-Event-2026-NEW.xlsx (specs/2026-12-14) · New or changed: none · No longer supplied: none
- What changed is the app, not the sheet: the user's ruling of 2026-12-23 (REQ-010) during the TR261223-0003 run
  (20.19.7) — on Android the Launcher New Content dialog, AI Face Swap and the 「Wait, don't leave」 dialog were
  removed, and AI Sketch / AI Cartoon / AI Anime are merged into AI Art.

## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-108 – R-111 | moved to Not for Android | Monetize_IAPDialog_* (wait_dont_leave) and Monetize_DontLeave_* tested on Android | Not testable: the dialog was removed (REQ-010) |
| R-149 – R-151 | moved to Not for Android | Launcher_ContentDialog_Appear / _Try / _CTAtap tested | Not testable: the dialog was removed (REQ-010) |
| R-210, R-211 | moved to Not for Android | FaceSwap_Result_Generate / _Save tested | Not testable: Face Swap was removed (REQ-010) |
| R-152 | note added | from = sale_promo_popup / Launcher_ContentDialog | only sale_promo_popup is reached on Android |
| R-173 | note added | AI Sketch / Cartoon / Anime and Face Swap reached as separate features | Sketch / Cartoon / Anime reached through AI Art (Q-15); ai_face_swap and from = Launcher_ContentDialog not reached |

## Case changes
- New (0)
- Modified (3):
  - TC-048: generates through AI Art with the styles that replaced AI Sketch / Cartoon / Anime, plus AI Scene; the feature value is Q-15.
  - TC-046: AI Face Swap step and ai_face_swap value dropped (Glow Up and Group Shot stay).
  - TC-100: the entry from the content dialog (from = Launcher_ContentDialog) dropped.
- Removed (4): TC-019 (New Content dialog), TC-055 (Face Swap), TC-137 and TC-138 (「Wait, don't leave」 dialog).
- Unchanged: 89

## Questions for PM
- Q-15 Which GenAI_Feature_Generate feature value does AI Art send for the styles that replaced AI Sketch / Cartoon /
  Anime? The sheet has no AI Art value.

## Questions for you
- None: the removals and the merge are your ruling of 2026-12-23.
