# Swipe Collage Custom — requirements (android)
Spec: spec set 2026-12-29, Figma only (REQ-009), read 2026-12-29:
- Swipe Collage Custom - PM Figma 2864-2.md: text snapshot of the PM page 2864:2 「27 1M Swipe Collage supports Custom & Cutout」, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2864-2 (figma-pm / qa1), with its additions dated 12/02, 12/04 and 12/09.
- Swipe Collage Custom - Design Figma 644-9460.md: text snapshot of the Design page 644:9460 「261207_support_custom&cutout」, https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=644-9460 (figma-design / qa-dm), light boards and a dark copy of each.
Priority: Design first, except where a PM rule is newer or the Design still draws the older screen; every such case is an open question (Q-15 to Q-18).
Base feature: this page changes the Scrollable / Swipe Collage room (the PM page writes 「Scrollable Collage」, the Design and the app 「Swipe Collage」); the unchanged base rules are in the tables of `phd/swipe-collage`. The page cites the base rules it changes: D2-02 / F10 (defaults), F8 (Adjust / Filter), F6 (frame tap).

## 1. Custom canvas entry (pm-1-custom-entry)
- R-001 [PM:pm-1-custom-entry D1-44] [DS:d-light tap_custom 652:811] The Template page shows a full-width bar at the top of the masonry thumbnail list, above the first row of thumbnails, with no 「NEW」 badge (REQ-003). Its label is 「Create Your Collage」 in the PM mockup; the PM note still writes 「Custom my canvas」 and the Design 「Customize my canvas」 (Q-15).
- R-002 [PM:pm-1-custom-entry D1-44] Every category tab of the Template page has the 「Create Your Collage」 bar.
- R-003 [PM:pm-1-custom-entry D1-44] The bar is fixed above the first row of thumbnails and scrolls together with the list (it is not pinned to the top).
- R-004 [PM:pm-1-custom-entry D1-44] Tapping 「Create Your Collage」 opens the canvas directly, without the Template Preview.
- R-005 [PM:pm-1-custom-entry D1-44, D2-02] The canvas opened from 「Create Your Collage」 has 1 page, ratio 1:1 and a solid white background, with no frame, text or sticker.
- R-006 [PM:pm-1-custom-entry D1-44] On that canvas the Ratio panel opens with 1:1 selected.
- R-007 [PM:pm-1-custom-entry D1-44] On that canvas the Background panel opens with the white swatch selected.
- R-008 [PM:pm-1-custom-entry D1-44] Every later edit on that canvas (add a page, change the ratio, Add Layer …) works exactly as on a canvas opened from a template.
- R-009 [PM:pm-1-custom-entry D1-44] Tracking records template_guid as 「custom」 for a canvas opened from 「Create Your Collage」, to tell it from a template. On Android the Mixpanel events are written to logcat (KC/KP fact KP-140).
- R-010 [PM:pm-1-custom-entry D2-02, F10] Changed base rule D2-02 / F10: only the Custom entry defaults to 1:1 and white; a canvas opened from a template keeps that template's own ratio and background.
- R-011 [PM: flow arrow pm1-tap https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=pm1-tap] Template Page 「Create Your Collage」 → Canvas · custom 1:1 white (the board's 「tap →」). Walked by: TC-004.
- R-069 [DS:d-light custom_canvas_btn_status, tap_custom 652:811] The bar is a rounded light-peach card with its label on the left and a drawing of pages with an orange + on the right; while pressed, the card is a darker peach.
- R-070 [DS:d-dark 674:1294; KB: KP-141] Every screen of this feature is drawn again for dark mode: with the phone in the dark theme the bar is a dark-brown card (lighter while pressed), and the canvas, toolbars and Cutout screens are dark.

## 8. Template thumbnail motion (pm-8-thumbnail-motion)
- R-012 [PM:pm-8-thumbnail-motion D1-56] A thumbnail on the Template page plays that template's pages by itself, moving to the next page every 1.5 s.
- R-013 [PM:pm-8-thumbnail-motion D1-56] After the last page it goes back to page 1 and keeps looping.
- R-014 [PM:pm-8-thumbnail-motion D1-56] The page change is a slide to the left.
- R-015 [PM:pm-8-thumbnail-motion D1-56] A template with only one page does not animate and always shows page 1.
- R-016 [PM:pm-8-thumbnail-motion D1-56] All thumbnails share one clock: they change page at the same moment; none moves while another stands still.
- R-017 [PM:pm-8-thumbnail-motion D1-56] Templates with different page counts change together, each looping over its own page count (2-page: p1 p2 p1…, 5-page: p1 … p5 p1…).
- R-018 [PM:pm-8-thumbnail-motion D1-56] A thumbnail that scrolls into view starts at page 1 and starts no clock of its own: it moves to page 2 at the next shared tick, together with the others.
- R-108 [PM:pm-8-thumbnail-motion D1-56, 12/02] The user can swipe a thumbnail left or right to change its page.
- R-109 [PM:pm-8-thumbnail-motion D1-56, 12/02] The thumbnail being swiped stops its own motion; the others keep playing.
- R-110 [PM:pm-8-thumbnail-motion D1-56, 12/02] A swiped thumbnail that is not tapped within 2 s rejoins the shared clock.
- R-111 [PM:pm-8-thumbnail-motion D1-56, 12/02] When it rejoins, it goes on from the page the user left it on.

## 7. Tapping an empty frame (pm-7-empty-frame)
- R-019 [PM:pm-7-empty-frame D1-50; ruling REQ-002 (Q-12)] Tapping a frame that holds no photo (usually right after opening a template) opens the Photo Picker directly; the chosen photo goes into that frame. Closing the picker without a photo leaves the canvas unchanged and the frame empty (ruling REQ-002, Q-12).
- R-020 [PM:pm-7-empty-frame D1-50, F6] That tap no longer goes through frame select / frame focus first (base rule F6 does not apply to an empty frame).
- R-021 [PM:pm-7-empty-frame D1-50] A long press on an empty frame enters frame select, where the frame can be moved, scaled, deleted or changed.
- R-022 [PM:pm-7-empty-frame D1-50] Tapping a frame that already holds a photo behaves as before (the board writes 「進 image focus」, Q-4).
- R-023 [PM: flow arrow 2880-303 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2880-303] Canvas · empty frame, tap → Photo Picker. Walked by: TC-030.
- R-024 [PM: flow arrow 2880-305 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2880-305] Canvas · empty frame, long press → Canvas · empty frame selected (frame select). Walked by: TC-032.

## 2A. Cutout on an image added with Add Layer (pm-2-cutout)
- R-025 [PM:pm-2-cutout D1-45] Add Layer › Image no longer asks anything: the original photo is added at once as a normal (uncut) image layer.
- R-026 [PM:pm-2-cutout D1-45] [DS:d-light canvas_img_focus 646:10320] With such an image selected (image select, 「Image selected」), the fourth tool of the bottom toolbar is 「Cutout」: 「Replace」 「Flip H」 「Flip V」 「Cutout」 「Adjust」 「Filter」 ….
- R-027 [PM:pm-2-cutout D1-63] The first tap on 「Cutout」 of an image not cut yet removes the background automatically in this room; 「Cutout」 then expands into two sub-icons, 「Stroke」 and 「Mask」.
- R-028 [PM:pm-2-cutout D1-63] In the 「Mask」 panel the mask can be refined with Brush / Eraser.
- R-029 [PM:pm-2-cutout D1-63] In the 「Stroke」 panel an outline can be added to the cut-out.

## 2B. Photo in a frame (pm-2-cutout)
- R-030 [PM:pm-2-cutout D1-45] A photo inside a frame does not support Cutout, even in image select: its toolbar has no 「Cutout」 and stays as before, starting with 「Replace」 (「Replace」 「Flip H」 「Flip V」 「Adjust」 「Filter」 「Removal」 PRO …).
- R-031 [PM:pm-2-cutout D1-51] The question 「is a frame photo flattened after cutout」 (TBD-11) is cancelled — NOT TESTABLE: it removes a question, not a behaviour (covered by R-030).

## 2C. Template cutout slot (pm-2-cutout)
- R-032 [DS:d-light 「Template cutout 格（未放圖)」 648:11974] [PM:pm-2-cutout D1-46] An empty cutout slot of a template is a square. The Design (2026-12-07) draws it as a transparency checkerboard with a black round 「+」; the PM page still writes a dashed stroke and a 「+」 with a person-silhouette icon above it (Q-18).
- R-033 [PM:pm-2-cutout D1-46] Tapping the slot opens the Photo Picker; the chosen photo is cut out automatically and placed in the slot, without taking the user to draw a mask.
- R-034 [PM:pm-2-cutout D1-46] To adjust it the user selects that photo (image select) and taps 「Cutout」, which expands 「Stroke」 / 「Mask」.
- R-035 [PM:pm-2-cutout D1-55] Archer provides the cutout grid component; how it is built is still to be discussed — NOT TESTABLE: implementation note (Q-9).
- R-036 [PM: flow arrow 2888-188 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2888-188] Canvas · template cutout slot → Canvas · template cutout slot · auto cutout done (photo chosen in the Picker). Walked by: TC-067.

## 2D. Not flattened (pm-2-cutout)
- R-037 [PM:pm-2-cutout D1-47] A cut-out image, from a template slot or from Add Layer, keeps its mask (not flattened) until the work is saved (Export); only then is it flattened.
- R-038 [PM:pm-2-cutout D1-47, D1-63] Tapping 「Cutout」 again expands 「Stroke」 / 「Mask」 with the earlier mask and stroke kept, and both can be changed again.

## 2E. Mask and Stroke panels (pm-2-cutout)
- R-039 [PM:pm-2-cutout D1-63] The old single Cutout panel is split in two: 「Mask」 holds Brush / Eraser and 「Remove cutout」, 「Stroke」 is its own tool, and Background is dropped. The Design still draws one panel (Q-16), and one PM mockup draws 「Remove cutout」 on the stroke panel too (Q-17).
- R-040 [PM:pm-2-cutout D1-54] The hint bubble 「Tap to edit cutout area manually」 is kept.
- R-041 [PM:pm-2-cutout, pm-open-items D1-54] The hint bubble's colour differs from other bubbles; RD / Yvonne to check, and day 1 keeps the existing style (Q-8).
- R-071 [DS:d-light 「11」 648:11545] The stroke controls are a slider with its value, a row of colours (a colour wheel and 「no colour」 first) and a row of stroke styles starting with 「none」; some styles carry a premium crown.

## 2b. Advanced cutout rules (pm-2b-cutout-rules, added 12/02)
### Normal image ↔ cut-out image (I)
- R-072 [PM:pm-2b-cutout-rules D1-60] [DS:d-light cutout_photo_selected 669:1041] Doing Cutout turns a normal image into a cut-out image; while a cut-out image is selected, the 「Cutout」 tool is highlighted in orange. A normal image has no highlight.
- R-073 [PM:pm-2b-cutout-rules D1-60, D1-63] 「Remove cutout」 in the 「Mask」 panel closes the panel and returns to the canvas: the background is back, the image stays in image focus, it is a normal image again and 「Cutout」 is no longer highlighted.
- R-074 [PM:pm-2-cutout D1-63; pm-2b-cutout-rules D1-60] After 「Remove cutout」 the image counts as uncut, so the next tap on 「Cutout」 cuts it out automatically again.
- R-098 [PM: flow arrow 2979-185 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2979-185] Mask panel, 「Remove cutout」 → canvas, still in image focus, background back, 「Cutout」 not highlighted. Walked by: TC-144.
### No subject detected (G)
- R-075 [PM:pm-2b-cutout-rules D1-58] A cutout slot whose photo has no subject shows the whole photo filling the slot, with the toast 「No subject detected. Please select the area manually.」.
- R-076 [PM:pm-2b-cutout-rules D1-58] When the user added that one photo to one slot, the toast shows at the moment of detection and the photo is put in image select, so 「Cutout」 is visible in the toolbar.
- R-077 [PM:pm-2b-cutout-rules D1-58] When several photos were chosen at once and filled in order, no toast shows at detection; it shows when the user taps such a photo into image select.
- R-078 [PM:pm-2b-cutout-rules D1-58] A cutout slot is always 1:1.
- R-079 [PM:pm-2b-cutout-rules D1-58; pm-2-cutout D1-63] For an image added with Add Layer, a tap on 「Cutout」 that finds no subject goes straight to the 「Mask」 panel (Brush), as the existing Cutout room does (Q-22).
### Undo and the slot component (H)
- R-099 [PM:pm-2b-cutout-rules D1-59; KB: KP-041] Undo / redo: one apply is one step.
- R-100 [PM:pm-2b-cutout-rules D1-59] The cutout slot is a new component of its own — NOT TESTABLE: implementation note; its behaviour is in R-032 to R-038 and R-075 to R-078.
### Floating buttons (J)
- R-101 [PM:pm-2b-cutout-rules D1-61] The floating buttons of a selected image stay lock / duplicate / delete; there is no Cutout among them.
### Long-press drag to swap (K)
- R-102 [PM:pm-2b-cutout-rules D1-62] Between two image grids the image decides: a cut-out image dropped on a normal grid makes it a cutout grid.
- R-103 [PM:pm-2b-cutout-rules D1-62] An uncut image dropped on a cutout grid makes it a normal grid (it is not cut out).
- R-104 [PM:pm-2b-cutout-rules D1-62] A cutout-grid image dropped on a frame always gets its background back (frames do not support cutout).
- R-105 [PM:pm-2b-cutout-rules D1-62] A frame photo dropped on a cutout grid is cut out by the app at once.
- R-106 [PM:pm-2b-cutout-rules D1-62] In a swap each of the two images follows the rule of the place it lands in (marked as an inference on the PM board).
- R-107 [PM:pm-2b-cutout-rules D1-62, D1-58] A frame photo with no subject dropped on a cutout grid shows the toast at once, as for one added photo.
- R-090 [PM: flow arrow 2921-127 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-127] A cut-out image → dragged onto a normal grid. Walked by: TC-161.
- R-091 [PM: flow arrow 2921-128 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-128] Dragged onto a normal grid → that grid becomes a cutout grid. Walked by: TC-161.
- R-092 [PM: flow arrow 2921-129 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-129] An uncut image → dragged onto a cutout grid. Walked by: TC-162.
- R-093 [PM: flow arrow 2921-130 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-130] Dragged onto a cutout grid → that grid becomes a normal grid. Walked by: TC-162.
- R-094 [PM: flow arrow 2921-131 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-131] A cutout-grid image → dragged onto a frame. Walked by: TC-163.
- R-095 [PM: flow arrow 2921-132 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-132] Dragged onto a frame → the background is back. Walked by: TC-163.
- R-096 [PM: flow arrow 2921-133 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-133] A frame photo → dragged onto a cutout grid. Walked by: TC-164.
- R-097 [PM: flow arrow 2921-134 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2921-134] Dragged onto a cutout grid → the app cuts it out at once. Walked by: TC-164.

## 3. Adjust / Filter / Cutout inside the room (pm-3-in-room-tools)
- R-042 [PM:pm-3-in-room-tools D1-52, F8] In image focus, 「Adjust」, 「Filter」 and 「Cutout」 open their panel at the bottom of the Scrollable Collage room; the app does not jump to another room and back.
- R-043 [PM:pm-3-in-room-tools D1-52] The panel's ✓ applies the change and returns to image focus.
- R-044 [PM:pm-3-in-room-tools D1-52] The panel's ✕ discards this change and returns to image focus.
- R-045 [PM:pm-3-in-room-tools D1-52] 「Removal」 and 「Enhance」 still jump to their GAI room (out of this change's scope).
- R-046 [PM: flow arrow 2879-22 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-22] Changed base rule F8: the old path image focus → Adjust / Filter / Cutout room → back to Collage (drawn crossed out, 「✕ 不再這樣做」) no longer happens. Walked by: TC-075, TC-078.
- R-047 [PM: flow arrow 2879-16 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-16] Canvas · image focus, tap a tool → Adjust / Filter / Cutout panel in this room. Walked by: TC-075.
- R-048 [PM: flow arrow 2879-18 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2879-18] Panel ✓ / ✕ → Canvas · image focus (result applied). Walked by: TC-076, TC-077.

## 4. Removal / Enhance on cut-out and transparent images (pm-4-gai-alpha, pm-2b-cutout-rules F)
The transparency check and its dialog (requirement numbers 49 to 61, D1-53) were cancelled by PM on 12/04; those requirements are withdrawn and their IDs are not reused. The board keeps the old flow faded, as a record.
- R-080 [PM:pm-2b-cutout-rules D1-57; pm-4-gai-alpha D1-57] 「Removal」 and 「Enhance」 on a cut-out image (template slot or Add Layer) work on the full original photo, never on the cut-out with transparent areas.
- R-081 [PM:pm-2b-cutout-rules D1-57] When they are done, the app cuts the result out again and puts it back as a cut-out image. The new cut may differ slightly at its edges (accepted), and a mask the user had edited by hand is not kept.
- R-082 [PM:pm-2b-cutout-rules D1-57] An image that was never cut out is put back as it is, without a cut.
- R-083 [PM:pm-4-gai-alpha D1-53, 12/04] An image with transparency of its own (such as a PNG) is not checked and brings no warning: the Removal / Enhance room opens as usual.
- R-085 [PM: flow arrow 2950-11 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2950-11] Cut-out image: full original → Enhance / Removal. Walked by: TC-156, TC-157.
- R-086 [PM: flow arrow 2950-12 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2950-12] Cut-out image: Enhance / Removal → cut out again. Walked by: TC-156, TC-157.
- R-087 [PM: flow arrow 2950-13 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2950-13] Cut-out image: cut out again → back in the cutout grid. Walked by: TC-156, TC-157, TC-099.
- R-088 [PM: flow arrow 2950-14 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2950-14] Image never cut: full original → Enhance / Removal. Walked by: TC-159, TC-160.
- R-089 [PM: flow arrow 2950-15 https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2950-15] Image never cut: Enhance / Removal → put back directly, no cut. Walked by: TC-159, TC-160.

## 5. Aligning a photo inside its frame (pm-5-frame-align)
- R-062 [PM:pm-5-frame-align D1-48] Alignment guides between elements still work as before.
- R-063 [PM:pm-5-frame-align D1-48] New: dragging a photo inside its frame aligns it to the frame's centre lines and edges: a guide line appears and the photo snaps to it.
- R-064 [PM:pm-5-frame-align D1-48] Scaling a photo inside its frame aligns and snaps the same way.
- R-065 [PM:pm-5-frame-align D1-48] These guides look like the element alignment guides (same colour and thickness).
- R-066 [PM:pm-5-frame-align] Snap distance and whether edges are included follow the existing element alignment rules; the board's drawing is only illustrative (Q-5).

## 6. Mask outside the page (pm-6-offcanvas-mask)
- R-067 [PM:pm-6-offcanvas-mask D1-49] When an element is dragged partly outside the canvas (page), the part outside is covered by a semi-transparent mask, showing it will not be exported.
- R-068 [PM:pm-6-offcanvas-mask D1-49; KB: KP-030] Export writes only what lies inside each page.

## 9. Pages: insert left / delete / insert right (pm-9-pages, added 12/09)
- R-112 [PM:pm-9-pages D1-64] The bottom of 「Pages」 has three buttons, 「Insert left」, 「Delete」 and 「Insert right」, in the place of the old − / + stepper, which is gone (Q-23).
- R-113 [PM:pm-9-pages D1-64] 「Insert left」 / 「Insert right」 add one new page directly left / right of the selected page (peach outline).
- R-114 [PM:pm-9-pages D1-28] The new page takes the canvas background, as the strip's 「+」 does.
- R-115 [PM:pm-9-pages D1-64] The new page becomes the selected page.
- R-116 [PM:pm-9-pages D1-64] 「Delete」 removes the selected page with no confirmation, as ••• › 「Delete page」 does.
- R-117 [PM:pm-9-pages D1-64, D1-12] An element across two pages follows its centre point: it belongs to the page its centre is on, so it goes when that page is deleted and stays when the other one is.
- R-118 [PM:pm-9-pages D1-64] After a delete the page to the right becomes selected; when the last page was deleted, the page to its left.
- R-119 [PM:pm-9-pages D1-12] With one page left, 「Delete」 is disabled, as is ••• › 「Delete page」.
- R-120 [PM:pm-9-pages D1-64] At 10 pages 「Insert left」 and 「Insert right」 are disabled, as are the strip's 「+」 and 「Duplicate page」.
- R-121 [PM:pm-9-pages D1-64] Tapping a disabled add button shows the toast 「最多 10 頁」 (at most 10 pages); the three entries (insert, strip 「+」, 「Duplicate page」) share it (Q-19).
- R-122 [Base: phd/swipe-collage R-115, R-116] ✓ applies the page changes and returns to the canvas on the selected page; ✕ drops them after 「Discard changes?」. The new buttons' changes follow this unchanged rule.

## Run findings (standing input 5)
- R-123 [Run: 2026-12-18-r1-pixel8a O-2] The Layers sheet closes with its ⌄ after layers were deleted from it.
- R-124 [Run: 2026-12-18-r1-pixel8a O-7] Dragging a template element that is tilted keeps its tilt.
- R-125 [Run: 2026-12-29 exploration, PHA262026P0324; Base: phd/swipe-collage D1-10] When the app is killed while the canvas is on screen, the next visit to Swipe Collage offers to continue editing and restores the latest edit.
- R-126 [Run: 2026-12-29 exploration, PHA262026P0325] Coming back through the app icon shows the canvas as it was left, as in the Edit room.
- R-127 [Run: 2026-12-29 exploration, PHA262026P0331; PM D1-47] The stroke of a cut-out stays visible in the Filter, Adjust and Enhance previews.
- R-128 [Run: 2026-12-29 exploration, PHA262026P0332; PM D1-52] Duplicate among the floating buttons works while Adjust has an unapplied change, and that change is not lost silently.
- R-129 [Run: 2026-12-29 exploration, PHA262026P0333] A photo added with Add Layer is placed at the page centre and fits inside the page.
- R-130 [Run: 2026-12-29 exploration, PHA262026P0334; Base: phd/swipe-collage D3-01] For a Free user both 「Removal」 and 「Enhance」 carry a crown.

## Open questions
- Q-4 Tapping a frame that holds a photo 「behaves as before」, but the board writes 「(進 image focus)」 while base rule F6 selects the frame first. Which is it? Assumption: unchanged base F6 behaviour. (R-022; TC-034)
- Q-5 Snap distance and whether the frame's edges (not only its centre lines) snap are 「示意」 on the board and follow the existing element rules. Assumption: centre lines and all four edges snap. (R-063, R-066; TC-112)
- Q-6 「保留 mask 直到儲存（Export）才壓平」: after an Export, can the cut-out's mask still be edited in the project, or is the layer flattened? Assumption: only the saved file is flattened. (R-037; TC-052)
- Q-7 How is an element that crosses the edge between two pages exported: each page only its own part, or does the part outside a page disappear? Assumption: each page holds its own part. (R-068; TC-122)
- Q-8 D1-54: the Cutout hint bubble's colour differs from other bubbles; RD / Yvonne to check, day 1 keeps the existing style. Assumption: the existing Cutout room style. (R-041; TC-045)
- Q-9 D1-55: which templates hold a cutout slot is not stated (fixture), and Archer's cutout grid component is still to be discussed. Assumption: any template that shows a slot. (R-035; TC-065)
- Q-13 A page added on a Custom canvas: is it 1:1 white like the first page? Assumption: it copies the first page's ratio and background. (R-008; TC-009)
- Q-14 The spec draws no system Back for the Mask, Adjust and Filter panels or an empty frame in frame select. Assumption: Back acts as ✕ on a panel and deselects the frame. (R-044, R-021; TC-131, TC-132, TC-133, TC-135)
- Q-15 [PM] On the Swipe Collage Template page, which label should the full-width bar that opens an empty custom canvas have? The PM mockup (https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2876-4) draws 「Create Your Collage」, the note beside it writes 「Custom my canvas」, and the Design (https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=652-811) draws 「Customize my canvas」.
- Q-16 [PM] In Swipe Collage, is the split of Cutout into two sub-icons, 「Stroke」 and 「Mask」, each with its own panel (PM D1-63, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2877-2), final? The Design page of 12/07 (https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=648-11545) still draws one Cutout panel with a pencil button for the mask and the stroke slider, colours and styles below it.
- Q-17 [PM] In Swipe Collage, where should 「Remove cutout」 be? The PM text (D1-60, D1-63) puts it in the Mask panel only, a PM mockup (https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2986-203) also draws it on the stroke panel, and the Design (https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=670-1475) draws it in the bottom bar between ✕ and ✓ of its single Cutout panel.
- Q-18 [PM] How should an empty cutout slot of a Swipe Collage template look? The PM page (D1-46, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2877-196) has a dashed square with a + and a person-silhouette icon; the Design of 12/07 (https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=648-11974) draws a transparency checkerboard with a plain black +, like the other empty frames.
- Q-19 [PM] What is the English text of the toast 「最多 10 頁」 shown in Swipe Collage › Pages when a disabled add button is tapped at 10 pages (D1-64, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2989-81)? The page gives it in Chinese only.
- Q-20 [PM] In Swipe Collage, when a cut-out image goes through Enhance or Removal and is cut out again (D1-57, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2917-2), is its stroke kept on the new cut-out? The page only says that a mask edited by hand is not kept.
- Q-21 [PM] In Swipe Collage, when the image that comes back from Enhance or Removal is cut out again and no subject is found, what should the user see: the whole photo with the toast 「No subject detected. Please select the area manually.」, or something else (D1-57, D1-58, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2917-2)?
- Q-22 [PM] In Swipe Collage, when the user taps Cutout on an image added with Add Layer and no subject is found, should a message show as well as the Mask panel opening (D1-58, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2917-2)? The toast 「No subject detected. Please select the area manually.」 is described for template cutout slots only.
- Q-23 [PM] Are the Pages buttons Insert left / Delete / Insert right, added to the PM page on 12/09 (D1-64, https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2989-81) after the Design page of 12/07, part of PhotoDirector Android 20.20.0? The Design page has no Pages screen yet.
- Q-24 The spec draws no system Back for the expanded 「Stroke」 / 「Mask」 icons or the new Stroke panel. Assumption: Back acts as ✕ on the Stroke panel; for the icons the row records what happens. (R-044, R-027; TC-178, TC-179)

## Answered questions
- Q-3 — answered by the user, 2026-12-02 (REQ-002): Removal and Enhance keep separate 「Don't show again today」 ticks (「分開」) (its requirement is withdrawn).
- Q-12 — answered by the user, 2026-12-02 (REQ-002): closing the picker leaves the canvas unchanged and the frame empty (「畫布不變，相框維持空的。」): R-019; TC-035.
- Q-1 — answered by the user, 2026-12-22 (REQ-007): as assumed, grey left 「Cancel」, peach right 「Continue」 (「同假設」) (its requirement is withdrawn).
- Q-2 — answered by the user, 2026-12-22 (REQ-007): a tick closed with 「Cancel」 still counts for the rest of the day (「算已勾選」) (its requirement is withdrawn).

- Q-10 — withdrawn 2026-12-29 (REQ-009): PM cancelled the transparency check in every room on 12/04 (D1-53).
- Q-11 — closed 2026-12-29 (REQ-009): the Design page is now supplied; the bar label it leaves open is Q-15.
- Q-1, Q-2 and Q-3 no longer apply: the dialog they are about was cancelled on 12/04 (D1-53).

## Coverage passes and standing inputs (updated 2026-12-29)
### Job states

| Job | start/loading | success | failure | retry | leave and return | longest wait |
|---|---|---|---|---|---|---|
| Auto cutout (Add Layer image) | n/a (spec silent) | TC-042 | TC-147 (no subject) | TC-145 (cut again after Remove cutout) | n/a (spec silent) | n/a (spec silent) |
| Auto cutout (template slot) | n/a (spec silent) | TC-067 | TC-151, TC-152 (no subject) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Auto cutout (frame photo dropped on a slot) | n/a (spec silent) | TC-164 | TC-165 (no subject) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Removal / Enhance, then cut again | n/a (the GAI room, out of scope) | TC-156, TC-157, TC-099 | n/a (Q-21, for PM) | n/a (the GAI room, out of scope) | n/a (the GAI room, out of scope) | n/a (the GAI room, out of scope) |

### Error classes

| Job | no subject detected | any other failure |
|---|---|---|
| Auto cutout, one photo in a slot | TC-151 | n/a (spec names no other class) |
| Auto cutout, several photos at once | TC-152 | n/a (spec names no other class) |
| Auto cutout, Add Layer image | TC-147 | n/a (spec names no other class) |
| Auto cutout, frame photo dropped on a slot | TC-165 | n/a (spec names no other class) |

### Exit × stage

| Stage | ✓ | ✕ | Remove cutout | System back |
|---|---|---|---|---|
| Stroke / Mask expanded | n/a (no such button) | n/a (no such button) | n/a (no such button) | TC-179 |
| Mask panel | TC-051 | TC-049 | TC-144 | TC-131 |
| Stroke panel | TC-048 | TC-043 | n/a (Q-17, for PM) | TC-178 |
| Adjust panel | TC-076 | TC-077 | n/a (no such button) | TC-132 |
| Filter panel | TC-079 | TC-080 | n/a (no such button) | TC-133 |
| Pages | TC-176 | TC-177 | n/a (no such button) | n/a (unchanged, base table phd/swipe-collage) |

### System back
- Template page with the 「Create Your Collage」 bar: base table (phd/swipe-collage), n/a (unchanged)
- Canvas opened from the bar: TC-136
- Photo Picker opened from an empty frame: TC-130
- Empty frame in frame select: TC-135
- 「Stroke」 / 「Mask」 expanded: TC-179
- Mask panel: TC-131
- Stroke panel: TC-178
- Adjust panel: TC-132
- Filter panel: TC-133
- Pages: base table (phd/swipe-collage), n/a (unchanged)

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-009 | template_guid 「custom」 is sent with the tracking events | logcat Mixpanel lines (KP-140) | TC-012 |
| R-037 | the mask is kept (not flattened) until Export | reopening 「Mask」 after ✓ and after Export | TC-050, TC-052, TC-069 |
| R-068 | only what lies inside each page is exported | opening the saved images | TC-011, TC-121, TC-122 |
| R-080 | Removal / Enhance receive the full original, not the cut-out | the photo shown in the room has its background | TC-156, TC-157, TC-099 |
| R-081 | the result is cut out again and the hand-edited mask is dropped | a part erased by hand is back after the round trip | TC-156, TC-157, TC-158 |
| R-083 | no transparency check runs | a PNG and a cut-out open the room with no dialog | TC-098, TC-156 |
| R-099 | one apply is one undo step | counting the Undo taps | TC-053, TC-146, TC-154 |
| R-110 | the 2 s wait before the thumbnail rejoins the clock | screen recording, frame times | TC-139 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-002 | every category tab | TC-002 |
| R-042 | Adjust | TC-075 |
| R-042 | Filter | TC-078 |
| R-042 | Cutout | TC-042 |
| R-042 | image added with Add Layer (Adjust, Filter) | TC-081 |
| R-043 | Adjust ✓ | TC-076 |
| R-043 | Filter ✓ | TC-079 |
| R-043 | Stroke ✓ | TC-048 |
| R-043 | Mask ✓ | TC-051 |
| R-044 | Adjust ✕ | TC-077 |
| R-044 | Filter ✕ | TC-080 |
| R-044 | Mask ✕ | TC-049 |
| R-044 | Stroke ✕ | TC-043 |
| R-063 | vertical centre line | TC-110 |
| R-063 | horizontal centre line | TC-111 |
| R-063 | four edges | TC-112 |
| R-064 | scaling | TC-113 |
| R-017 | 2, 3 and 5 pages | TC-022 |
| R-015 | 1 page | TC-021 |
| R-070 | light | TC-141 |
| R-070 | dark | TC-142 |
| R-073 | Add Layer image | TC-144 |
| R-073 | template slot photo | TC-155 |
| R-080 | Add Layer image, Removal | TC-156 |
| R-080 | Add Layer image, Enhance | TC-157 |
| R-080 | template slot photo, Removal | TC-099 |
| R-082 | Removal | TC-159 |
| R-082 | Enhance | TC-160 |
| R-113 | left | TC-167 |
| R-113 | right | TC-168 |
| R-118 | a page in the middle | TC-170 |
| R-118 | the last page | TC-171 |
| R-117 | centre on the deleted page | TC-172 |
| R-117 | centre on the page that stays | TC-172 |
| R-121 | Insert left, Insert right, strip 「+」, Duplicate page | TC-175 |

### Repeated screens

| Board | Screen | What differs | Rows |
|---|---|---|---|
| d-light | Template cutout 格（未放圖) | 648:11974 is the empty slot (checkerboard and +), 668:10277 the same slot with the photo cut out | TC-065, TC-067 |
| d-dark | Template cutout 格（未放圖) | dark copies of the same two states | TC-142 |
| pm-2b-cutout-rules | Canvas · Mask panel · Remove cutout (NEW | 2917:189 is the Mask panel, 2986:203 the stroke panel, which also draws 「Remove cutout」 (Q-17) | TC-144, TC-149 |
| pm-2b-cutout-rules | * | | same: the other repeats are flow-chart boxes, each traced by its arrow (R-085 to R-097) |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-012 Android has one paid mode | R-045, R-080 (Removal / Enhance rows use a Premium account) |
| KP-030 Saved output matches the last preview | R-068 |
| KP-041 Undo, Redo and Reset | R-099 (TC-053, TC-146, TC-154) |
| KP-141 The app follows the phone's theme | R-070 (TC-142) |
| KP-014 | n/a (no job, screen or input of this feature) |
| KP-015 | n/a (no job, screen or input of this feature) |
| KP-016 | n/a (no job, screen or input of this feature) |
| KP-017 | n/a (no job, screen or input of this feature) |
| KP-018 | n/a (no job, screen or input of this feature) |
| KP-019 | n/a (no job, screen or input of this feature) |
| KP-020 | n/a (no job, screen or input of this feature) |
| KP-021 | n/a (no job, screen or input of this feature) |
| KP-024 | n/a (no job, screen or input of this feature) |
| KP-025 | n/a (no job, screen or input of this feature) |
| KP-026 | n/a (no job, screen or input of this feature) |
| KP-027 | n/a (no job, screen or input of this feature) |
| KP-028 | n/a (no job, screen or input of this feature) |
| KP-029 | n/a (no job, screen or input of this feature) |
| KP-032 | n/a (no job, screen or input of this feature) |
| KP-033 | n/a (no job, screen or input of this feature) |
| KP-034 | n/a (no job, screen or input of this feature) |
| KP-035 | n/a (no job, screen or input of this feature) |
| KP-036 | n/a (no job, screen or input of this feature) |
| KP-037 | n/a (no job, screen or input of this feature) |
| KP-038 | n/a (no job, screen or input of this feature) |
| KP-039 | n/a (no job, screen or input of this feature) |
| KP-040 | n/a (no job, screen or input of this feature) |
| KP-042 | n/a (no job, screen or input of this feature) |
| KP-043 | n/a (no job, screen or input of this feature) |
| KP-044 | n/a (no job, screen or input of this feature) |
| KP-045 | n/a (no job, screen or input of this feature) |
| KP-046 | n/a (no job, screen or input of this feature) |
| KP-047 | n/a (no job, screen or input of this feature) |
| KP-048 | n/a (no job, screen or input of this feature) |
| KP-049 | n/a (no job, screen or input of this feature) |
| KP-050 | n/a (no job, screen or input of this feature) |
| KP-134 | n/a (no job, screen or input of this feature) |

### Request ledger coverage

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-068 (the first table) |
| REQ-002 | R-019 (Q-12 answered); TC-035. Its Q-3 part is moot: the dialog was cancelled 12/04 |
| REQ-003 | R-001 (「NEW」 badge removed from the PM board); TC-001 |
| REQ-007 | none left: the dialog it answered was cancelled 12/04 (D1-53); superseded by REQ-009 |
| REQ-009 | R-001, R-026 – R-041, R-069 – R-122 (live PM page and the Design page, 2026-12-29), R-123 – R-130 (run findings); numbers 49 – 61 withdrawn |
