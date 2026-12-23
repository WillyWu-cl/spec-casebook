# Update plan — phd/filter-ui-ux-optimization / android: new table → draft 20261222-171755
## Spec files
- New: Filter UI UX Optimization - PM Figma 14763-2198.md (Figma-only text snapshot of the block 「Filter: favorite hint & apply users’ image (optional)」, PM page 「27 1M UIUX Revamp」, with the five mockups)
- Not read: the Design link (RYFgjrN1EiiJJzC8gcjoTi, node 48:2242), not open to the Design Figma account (Q-1)
## Found by the analysis
- Annotation trace: 1 block traced → R-001 – R-024
- Changelog line → R-030, R-031 (always-visible 「Favorites」), drawn on every mockup but not in the note
- Mockups → R-008, R-011, R-013, R-014, R-025, R-026 (toggle off again, expand, slider, ✕ / ✓, long-press, bubble close)
- TC-026 system Back (Android only, Q-12)
## Not added (value check)
- Hint bubble while toggling or collapsing the panel: drop — the spec names only applying a filter as what dismisses it; TC-017 – TC-019 cover the stated rules.
- One row per category for the toggle: merge — TC-005 walks every category and the end of the strip once.
- Landscape photo, light theme: drop — the spec draws one portrait photo on the dark editor only.
- MUI: not added — PhotoDirector has no MUI language list (product.json); ask before adding one.
- The other blocks on the page (Artwork Refinement, AI Removal / AI Enhance artwork, AI Edit Agent I2V dialog): not this feature (REQ-001 names only this block).
## PM-only rows
- Every row (TC-001 – TC-027): no Design frame read yet (Design file not readable, Q-1)
## Parked
- None: app data is cleared by the run itself for the hint rows (QA app resets are preapproved).
## Questions for PM
- Q-1 Design not readable · Q-2 empty Favorites · Q-3 what 「apply filter」 means · Q-4 bubble close button · Q-5 bubble after removing every favourite · Q-6 intensity 70 · Q-7 label limit · Q-8 offline · Q-9 Batch Edit Filter room · Q-10 long-press vs delete mode · Q-11 background and return · Q-12 system Back
