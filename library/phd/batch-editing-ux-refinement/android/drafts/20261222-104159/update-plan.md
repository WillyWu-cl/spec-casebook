# Update plan — phd/batch-editing-ux-refinement / android: approved v1 → draft 20261222-104159
## Spec files
- Unchanged: Batch editing UX Refinement - PM and Design Figma.md (specs/2026-12-21) · New or changed: none · No longer supplied: none
## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-011 | ruling added (Q-1, REQ-003) | trigger not drawn | Background Art 「All」 on photos with no subject shows the toast and ! badge |
| R-012 | ruling added (Q-2, REQ-003) | drawn dimmed, Design-only | dimmed means disabled |
| R-021 | ruling added (Q-7, REQ-003) | Back not stated | system Back in delete mode = 「Done」 |
| R-043 | ruling added (Q-6, REQ-003) | only the Continue branch stated | 「Stay in Batch Edit」 in a room stays in the room with 1 photo |
| R-063 | rulings added (Q-3, Q-8, REQ-003) | spec silent | 1 photo left cannot be removed (no delete mode); Back on the Last Photo Dialog = 「Stay in Batch Edit」 |
| R-070 | ruling added (Q-4, REQ-003) | 「Preset」 vs 「Present」 | 「Preset」; 297:4764 is a typo |
| R-071 | rewritten (Q-5, REQ-003) | what ⓘ opens not drawn | ⓘ opens a dialog explaining the room |
## Case changes
- New (0)
- Modified (8): TC-039 (no delete mode with 1 photo left), TC-042 (stays in the room), TC-048 (ⓘ opens an explanation dialog), TC-052 (Back = Stay) change their Expected Result from "record what happens" to the answer; TC-004, TC-043, TC-044, TC-049 change Notes only (the question is answered)
- Removed (0)
- Unchanged: 46
## Found by the analysis
- No new spec; annotation block ux-ds-spec 「Present / Font …」 now traced to R-070 instead of Q-4.
## Not added (value check)
- Carried over from draft 20261221-145035 (approved v1); nothing new left out.
## Questions for PM
- None open.
