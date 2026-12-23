# Update plan — phd/batch-editing-ux-refinement / android: new table → draft 20261221-145035

## Spec files
- New: Batch editing UX Refinement - PM and Design Figma.md (PM 703:4440 / 703:9077, Design 318:5887 and the delete frames of 302:10597)

## Case changes
- New (54): TC-001 – TC-054 (REQ-001)

## Not added (value check)
- Phase-2 room content (Text presets, stickers, filters, Background Art cutouts, 「All」, paid content): drop — phd/batch-editing-phase2 covers it; here the rooms are checked only for their delete mode, Discard Dialog and layout.
- Batch Edit Room's own Discard Dialog (Home after an edit): drop — PM Overview: 「Batch Edit Room 外層的 Discard dialog 已支援，不在本頁」 (11/E, phd/batch-editing).
- Photo Picker 20-photo limit and Batch Save page details: merge — 26'11/E behaviour (phd/batch-editing); TC-002 and TC-015 check only what this spec relies on.
- R-064 (why Batch and single Edit Room cannot switch seamlessly): drop — rationale, nothing to observe.

## Overlap with phd/batch-editing-phase2 (REQ-001)
- Phase 2 holds rows from the 2026-12-02 read of the same PM sections (its R-272 – R-277, R-295 – R-319). Its R-296 (2 left → automatic switch with the toast 「Switched to single photo editing」) is replaced in the current Figma by the Last Photo Dialog (TC-035 – TC-042 here). The user chose to leave phase 2 unchanged.

## Questions for PM
- Q-1 – Q-8 (requirements.md › Open questions); each has an observing row.
