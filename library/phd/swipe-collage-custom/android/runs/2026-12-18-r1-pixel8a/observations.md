# Observations — 2026-12-18-r1-pixel8a

## O-1 · spec · TC-010 · R1-a
Custom my canvas: a new text layer's placeholder 「Add text」 is white, so on the Custom canvas's default white page the text box shows no text at all (only the empty selection frame); Layers shows 「Add text」 white on the checkerboard. The spec does not say the default text colour on a white Custom page.
Evidence: screenshots/TC-010-t1.png screenshots/TC-010-t2.png screenshots/TC-010-i3.png
Outcome: ebug — ISS-SCC-15

## O-2 · finding · TC-011 · R1-a
Layers sheet on the Swipe Collage canvas: after deleting two layers from it, its ⌄ close button (bottom_sheet_close_btn, 953,1145) did nothing on two presses (id click, then a tap at 1000,1186), nor did a tap on the canvas above it; dragging the handle down closed it. The Background and Text sheets' ⌄ closed normally.
Evidence: screenshots/TC-011-0.png screenshots/TC-011-1.png
Outcome: table — seen once and the evidence frame does not show the open sheet: add a row at the next draft (Layers sheet ⌄ after deleting layers)

## O-3 · finding · TC-034 · R1-a
Year-end Recap 「3 photos · 1 page」 template: the selected frame's outline is drawn as two long lines across the whole page (from above the clip to below the strip, past both page edges) rather than around the slot, and taps outside the page (left margin at 40,1000) or below it (540,1945, selects the 「I will greet this day…」 text) select layers, so there is no empty spot to deselect except the canvas area's top corner (1060,260).
Evidence: screenshots/TC-034-0.png screenshots/TC-034-2.png screenshots/TC-034-4.png
Outcome: ebug — ISS-SCC-17

## O-4 · finding · TC-033 · R1-a
Photo Picker opened from an empty template frame: its ‹ (collageToolBarBackBtn) stopped responding - eight presses (id clicks, each logged 「clicked」) left the picker open, while one system Back closed it at once. Earlier the same ‹ closed the picker (TC-035). Seen after the long-press attempts of TC-032; not reproduced yet.
Evidence: screenshots/TC-033-0.png screenshots/TC-033-x.png
Outcome: fixed — Tooling, not the app: a mistyped device.ts hold (1200 s instead of 1.2 s; hold takes seconds) kept a finger down at 537,1058 from ~18:27 until the UiAutomator2 restart at 18:35, so every later touch was a second pointer (picker ‹, canvas ‹/✕ and Discard ignored, drags panned the page). After the restart the buttons work; the affected rows were redone.

## O-5 · environment · TC-065 · R1-c
No Swipe Collage template on 20.20.0 (Test server) shows a cutout slot: five tabs browsed, HOLIDAYS and Trending 9-photo opened; TC-065 - TC-069 Blocked. Q-9 should name the template.
Evidence: screenshots/b-holidays.png
Outcome: ebug — ISS-SCC-14

## O-6 · knowledge · TC-042 · R1-c
Cutout on a Swipe Collage free image layer is a two-tap flow on 20.20.0: 1st tap applies the auto cut-out at once (an undo step), 2nd tap opens a pop-up 「Change Mask」 / 「Stroke」; 「Change Mask」 opens a full-screen mask editor (brushButton / eraserButton / smartBrushButton / invertButton) whose ✓ goes to a checkerboard preview (editMaskButton) and a second ✓ to the canvas. els hides the editor (covered subtree): use source.
Evidence: screenshots/TC-042-second.png screenshots/TC-043-panel.png
Outcome: knowledge — I-071

## O-7 · finding · TC-114 · R1-c
Dragging the template's tilted film-strip element (Year-end Recap 「3 photos · 1 page」, selected by the 1st tap on its photo) straightens it: during the drag and after release the strip is drawn upright instead of at its template tilt (TC-114-4 tilted, TC-114-5 upright after four drags); four Undo taps restored the tilt. Page guides (x 534, y 1082) showed during the drag. Not covered by a row.
Evidence: screenshots/TC-114-4.png screenshots/TC-114-5.png screenshots/TC-114-u.png recordings/TC-114-photo.mp4
Outcome: ebug — ISS-SCC-16

## O-8 · spec · TC-090 · wrap-up
「Removal」 on a cut-out free image layer (Custom my canvas, Cutout + Stroke ✓) opens the Removal room with the ORIGINAL uncut photo, its street background back; 「AI Enhance」 on the same layer shows the cut-out with its stroke. The spec does not say which image Removal receives from a cut-out layer, nor whether the cutout is kept after Removal.
Evidence: screenshots/TC-090-c3.png screenshots/TC-090-4.png screenshots/TC-093-1.png
Outcome: ebug — ISS-SCC-12

## O-9 · knowledge · TC-083 · wrap-up
On 20.20.0 the collage image toolbar labels the Enhance tool 「AI Enhance」 and the photo editor labels Removal 「AI Removal」 (the collage toolbar says 「Removal」); the table says 「Enhance」 / 「Removal」. Each opens the Removal room only after its own Gen AI intro 「Edit As a Pro with Generative AI!」 (Try First / Don't show again) until that intro's tick is set.
Evidence: screenshots/TC-083-1.png screenshots/TC-082-2.png
Outcome: knowledge — I-072
