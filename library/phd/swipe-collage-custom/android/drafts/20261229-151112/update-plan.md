# Update plan — phd/swipe-collage-custom / android: approved v4 → draft 20261229-151112
## Spec files
- New or changed: PM Figma 2864:2, read live 2026-12-29 (changed: sections 1, 2, 4, 8; new: 2b of 12/02 and 9 of 12/09). Design Figma 644:9460 (page name dated 12/07), supplied for the first time.
- Unchanged: PM sections 5, 6 and 7. Section 3 only gains the note that Cutout follows Adjust / Filter.
- No longer supplied: none. The 2026-12-02 set stays as it is.
## Requirement changes
| Requirement | Change | Before | After |
|---|---|---|---|
| R-001 – R-011 | modified | bar 「Custom my canvas」 | bar 「Create Your Collage」 (PM mockup); the PM note and the Design word it differently (Q-15) |
| R-026 | modified | Cutout is the first tool | Cutout is the fourth tool, after Flip V |
| R-027 – R-029, R-034, R-037 – R-039 | modified | one Cutout panel with Brush / Eraser and Stroke | automatic cutout, then two sub-icons 「Stroke」 and 「Mask」, each with its own panel |
| R-032 | modified | dashed square, + with a person icon | the Design's checkerboard with a black + (Q-18) |
| numbers 49 – 61 | removed | transparency check and dialog | cancelled by PM 12/04 (D1-53) |
| R-069 – R-071 | new | — | Design: bar look, dark mode, stroke controls |
| R-072 – R-074, R-098 | new | — | orange Cutout tool, 「Remove cutout」 |
| R-075 – R-079 | new | — | no subject detected, slot always 1:1 |
| R-080 – R-089 | new | — | Removal / Enhance on the full original, then cut again |
| R-090 – R-097, R-102 – R-107 | new | — | long-press swap rules |
| R-099 – R-101 | new | — | one apply is one undo step; floating buttons unchanged |
| R-108 – R-111 | new | — | thumbnails swiped by hand |
| R-112 – R-122 | new | — | Pages: Insert left / Delete / Insert right, 10-page toast |
| R-123 – R-130 | new | — | run findings and the eBugs filed 2026-12-29 |
## Case changes
- New (50):
  - TC-141 (R-069): The Design draws the bar and its pressed state
  - TC-142 (R-070, R-072): The Design draws every screen in dark mode too
  - TC-180 (R-123): Run finding of R1 that was to get a row in this draft
  - TC-182 (R-125): Filed 2026-12-29 (PHA262026P0324); no row killed the app in the foreground
  - TC-183 (R-126): Filed 2026-12-29 (PHA262026P0325); no row covered it
  - TC-137 (R-108): Thumbnails can be swiped by hand (D1-56, 12/02)
  - TC-138 (R-109): Only the swiped thumbnail stops (D1-56, 12/02)
  - TC-139 (R-110, R-111): A swiped thumbnail rejoins the clock after 2 s (D1-56, 12/02)
  - TC-140 (R-108, R-110): A tap within the 2 s still opens the template (D1-56, 12/02)
  - TC-186 (R-129): Filed 2026-12-29 (PHA262026P0333); no row covered it
  - TC-143 (R-072): A cut-out image is marked by an orange Cutout tool (D1-60)
  - TC-149 (R-029, R-071): The Design draws the stroke slider, colours and styles
  - TC-144 (R-039, R-073, R-098): New 「Remove cutout」 (D1-60)
  - TC-145 (R-074, R-072): After 「Remove cutout」 the image is a normal, uncut one (D1-60, D1-63)
  - TC-146 (R-099, R-073): 「Remove cutout」 is one undo step (D1-59)
  - TC-147 (R-079): No subject on an Add Layer image goes straight to Mask (D1-58)
  - TC-148 (R-101): The floating buttons stay as they were (D1-61)
  - TC-153 (R-078): Cutout slots are always 1:1 (D1-58)
  - TC-151 (R-075, R-076): No subject in a slot, one photo added (D1-58)
  - TC-152 (R-075, R-077): No subject when several photos are added at once (D1-58)
  - TC-155 (R-073): 「Remove cutout」 on a slot photo (D1-60)
  - TC-154 (R-099): One apply is one undo step (D1-59)
  - TC-184 (R-127): Filed 2026-12-29 (PHA262026P0331); no row looked at the stroke in a preview
  - TC-185 (R-128): Filed 2026-12-29 (PHA262026P0332); no row covered it
  - TC-156 (R-080, R-081): Cut-out images go through Removal as the full original (D1-57)
  - TC-157 (R-080, R-081): Cut-out images go through Enhance as the full original (D1-57)
  - TC-158 (R-081): A hand-edited mask is not kept (D1-57)
  - TC-159 (R-082): Images never cut out are put back without a cut (D1-57)
  - TC-160 (R-082): Images never cut out are put back without a cut (D1-57)
  - TC-187 (R-130): Filed 2026-12-29 (PHA262026P0334); this table had no Free-account row
  - TC-181 (R-124): Run finding of R1 that no row covered
  - TC-161 (R-102, R-106): Swap: a cut-out image onto a normal grid (D1-62)
  - TC-162 (R-103): Swap: an uncut image onto a cutout grid (D1-62)
  - TC-163 (R-104, R-106): Swap: a cutout grid onto a frame (D1-62)
  - TC-164 (R-105, R-106): Swap: a frame photo onto a cutout grid (D1-62)
  - TC-165 (R-107, R-075): No subject after a drop on a cutout grid (D1-62)
  - TC-166 (R-112): Three buttons replace the − / + stepper (D1-64, 12/09)
  - TC-167 (R-113, R-115): New 「Insert left」 (D1-64)
  - TC-168 (R-113, R-115): New 「Insert right」 (D1-64)
  - TC-169 (R-114): New pages take the canvas background (D1-28)
  - TC-170 (R-116, R-118): New 「Delete」 and what is selected after it (D1-64)
  - TC-171 (R-118): Deleting the last page selects the one on its left (D1-64)
  - TC-172 (R-117): Cross-page elements follow their centre point (D1-64, D1-12)
  - TC-173 (R-119): 「Delete」 is disabled with one page left (D1-12)
  - TC-174 (R-120): Insert is disabled at 10 pages (D1-64)
  - TC-175 (R-121): Disabled add buttons explain the limit (D1-64)
  - TC-176 (R-122): ✓ after a change made with the new buttons
  - TC-177 (R-122): ✕ after a change made with the new buttons
  - TC-178 (R-044): New Stroke panel (D1-63)
  - TC-179 (R-027): New expanded Stroke / Mask icons (D1-63)
- Modified (40):
  - TC-001 (R-001): The PM mockup now draws the label 「Create Your Collage」 (R-001)
  - TC-002 (R-002): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-004 (R-004, R-011): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-005 (R-005): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-006 (R-006): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-007 (R-007): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-008 (R-008): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-009 (R-008, R-113, R-114): Pages are added with 「Insert left」 / 「Insert right」 now (D1-64)
  - TC-010 (R-008): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-011 (R-008, R-068): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-012 (R-009): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-014 (R-008): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-040 (R-025): Bar label; the added photo is a normal, uncut image (D1-45)
  - TC-041 (R-026): Cutout moved from the first to the fourth place (D1-45)
  - TC-042 (R-027, R-042): The first tap cuts out and expands Stroke / Mask instead of opening a panel (D1-63)
  - TC-043 (R-039, R-042, R-044): The single Cutout panel is split into Mask and Stroke (D1-63)
  - TC-044 (R-040): The bubble is looked for in the split Mask flow (D1-63)
  - TC-045 (R-041): Precondition follows the split Mask flow (D1-63)
  - TC-046 (R-028): Brush / Eraser are in the Mask panel now (D1-63)
  - TC-047 (R-029): Stroke is its own panel now (D1-63)
  - TC-048 (R-029, R-043): ✓ is checked on the new Stroke panel (D1-63)
  - TC-049 (R-044): ✕ now discards the Mask panel's change only; the automatic cut-out was applied before (D1-63)
  - TC-050 (R-037, R-038): Reopening goes through Stroke / Mask (D1-47, D1-63)
  - TC-051 (R-028, R-038, R-043): Mask and stroke are changed in two panels (D1-63)
  - TC-052 (R-037, R-068): Split Mask panel (D1-63); Q-6 was determined in R1, so step 4 has a fixed expectation
  - TC-053 (R-099): Cutout and Stroke are applied separately and each apply is one step (D1-59)
  - TC-065 (R-032): The Design is now supplied and draws the empty slot differently (R-032)
  - TC-068 (R-034, R-072): Cutout is the fourth tool and expands Stroke / Mask (D1-45, D1-63)
  - TC-069 (R-037, R-038): The mask is edited in the Mask panel (D1-63)
  - TC-081 (R-042, R-043): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-082 (R-045): The transparency check was cancelled 12/04 (D1-53)
  - TC-083 (R-045): The transparency check was cancelled 12/04 (D1-53)
  - TC-098 (R-083): Reversed: PNGs are no longer checked or warned about (D1-53, 12/04)
  - TC-099 (R-080, R-081): Reversed: no dialog; the original goes to the room and the result is cut out again (D1-57)
  - TC-120 (R-067): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-121 (R-068): Wording only: the bar is called 「Create Your Collage」 now (R-001)
  - TC-122 (R-068): Bar label; Q-7 was determined in R1
  - TC-131 (R-044): The Cutout panel is the Mask panel now (D1-63)
  - TC-135 (R-021): Q-14 was determined in R1, so the row has a fixed expectation
  - TC-136 (R-008): Wording only: the bar is called 「Create Your Collage」 now (R-001)
- Removed (10):
  - TC-090 (R-049, R-051, R-057, R-059): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-091 (R-053, R-061): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-092 (R-054, R-060): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-093 (R-049, R-053, R-054): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-094 (R-052, R-058): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-095 (R-052, R-058): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-096 (R-052): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-097 (R-052, R-053): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-100 (R-056): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
  - TC-134 (R-053): PM cancelled the transparency check and its dialog on 12/04 (D1-53)
- Unchanged: 29
## Found by the analysis
- Annotation trace: 147 blocks traced; the new ones gave R-069 – R-122.
- Flow arrows: 14 new arrows on PM section 2b (R-085 – R-098); the 5 arrows of the cancelled dialog are marked not a flow.
- Hidden clauses: R-080, R-081, R-083, R-099, R-110. Variants: Removal / Enhance, slot / Add Layer image, left / right, middle / last page.
- Questions determined in R1 now have fixed expectations: Q-6 (TC-052), Q-7 (TC-122), Q-13 (TC-009), Q-14 (TC-131, TC-135).
## Not added (value check)
- Free user tapping a stroke style with a crown: park — the Design draws the crown, no spec says what happens.
- Subject lost when the Enhance result is cut again: park — a product decision (Q-21).
- 「Delete」 tapped on the only page, any message: merge — TC-173 checks that the page stays.
- eBugs PHA262026P0326 – P0330: merge — already checked by TC-144, TC-143, TC-166, TC-175 and TC-147 / TC-151.
- Removal room controls drawn on the Design page: drop — another feature.
- Not done: `board-lint.ts` read no text from the board images on this computer (it needs macOS Vision), so its image check says nothing here. `phases.json` is left for the planning of the next round.
## PM-only rows
- Pages rows TC-166 – TC-177 (PM section 9, 12/09): no Design frame yet (Q-23).
- Mask panel, expanded Stroke / Mask icons and the no-subject toast (PM sections 2 and 2b): the Design still draws one Cutout panel (Q-16).
## Questions for PM
- Q-15 bar label · Q-16 one Cutout panel or Stroke / Mask · Q-17 place of 「Remove cutout」 · Q-18 look of the empty slot · Q-19 English text of the 10-page toast · Q-20 stroke after Enhance / Removal · Q-21 no subject on the second cut · Q-22 message when an Add Layer image has no subject · Q-23 whether the new Pages buttons are in 20.20.0. None has been sent.
## Questions for you
- None. REQ-007's answers no longer apply because PM cancelled the dialog.
## Follow-up outside this table
- The base table phd/swipe-collage (Android) still checks the old − / + stepper of Pages (such as TC-084, TC-118, TC-125, TC-126) and a proposed cross-page delete rule (TC-135) that PM section 9 replaces.
