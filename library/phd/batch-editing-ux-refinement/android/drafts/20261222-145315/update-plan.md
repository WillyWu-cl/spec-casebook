# Update plan — phd/batch-editing-ux-refinement / android: approved v2 → draft 20261222-145315
## Spec files
- Unchanged: Batch editing UX Refinement - PM and Design Figma.md (specs/2026-12-21) · New or changed: none · No longer supplied: none
## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-012 | ruling added (REQ-005) | dimmed means disabled, a tap does nothing | dimmed controls do not run their action; a tap outside the strip (dimmed control or blank area) exits delete mode, by design |
## Case changes
- New (0)
- Modified (1): TC-004 — Steps 2–5 expected "nothing changes, the strip stays in delete mode"; now each tap ends delete mode without running the control, with a long press between taps to re-open it, and a tap on an empty canvas area added (REQ-005, from the R1 run's ISS-BUX-01, held by the reviewer as by design)
- Removed (0)
- Unchanged: 53
## Found by the analysis
- No new spec. The R1 run (2026-12-22, Pixel 8a) showed the behaviour; the reviewer ruled it by design on the eBug review page (F-1).
## Not added (value check)
- Carried over from draft 20261222-104159 (approved v2); nothing new left out.
## Questions for PM
- None open.
