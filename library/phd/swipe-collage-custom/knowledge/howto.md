# How-tos (Swipe Collage Custom)

## KF-001 Cutout on a free image layer is a two-tap flow
- kind: howto · platform: android · use: analysis, run, ebug · tags: cutout, mask, stroke, layer, canvas
- source: run 2026-12-18-r1-pixel8a O-6 (Pixel 8a, TC-042 / TC-043; inbox I-071) · verified: 20.20.0 (90202000) (2026-12-18)

The 1st tap on 「Cutout」 applies the auto cut-out at once (one undo step); the 2nd tap opens a pop-up 「Change Mask」 /
「Stroke」. 「Change Mask」 opens a full-screen mask editor (brushButton, eraserButton, smartBrushButton, invertButton);
its ✓ goes to a checkerboard preview (editMaskButton) and a second ✓ back to the canvas. `els` hides the editor
(covered subtree, full_page_container): read it with `source`.

## KF-002 Reaching Swipe Collage and its canvas
- kind: howto · platform: android · use: run, ebug · tags: entry, template, canvas, save
- source: run 2026-12-18-r1-pixel8a run-state R1-a (Pixel 8a) · verified: 20.20.0 (90202000) (2026-12-18)

Entry: the Collage room banner 「Try Swipe Collage!」 (swipeCollageEntryButton) or the Home page-1 tile 「Swipe
Collage」. The Template page tabs were Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending
Styles (Test server). On the canvas ✓ (applyBtn) opens 「Save & Share」 (save_btn).

## KF-003 Selecting and dragging a photo in a template frame
- kind: howto · platform: android · use: run · tags: frame, photo, drag, select, swap
- source: run 2026-12-18-r1-pixel8a run-state R1-c (Pixel 8a) · verified: 20.20.0 (90202000) (2026-12-18)

After a deselect, the 1st tap on a framed photo selects the whole template element (e.g. the film strip), the 2nd
tap selects the photo. A quick drag (8 px or more per step) moves the photo in its frame; a slower drag turns into
the long-press swap mode.
