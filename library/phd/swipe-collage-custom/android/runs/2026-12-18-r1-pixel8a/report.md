# Swipe Collage Custom (Android) — round R1 (first full run of table v3) — report

## Summary

- **Build:** PhotoDirector for Android 20.20.0.v202612161943 (versionCode 90202000), TR261216-0065 (R2, SR PHA261201-01),
  installed 2026-12-18 18:02 with `adb install -r` over 20.19.7 (app data kept).
- **Phone:** Google Pixel 8a, Android 16, 1080 × 2400, adb 42201JEKB02229, on USB. Volume 0 throughout.
- **Server and account:** debug 「Test server」 ON (Launcher NetworkManager 「Test Server」). Premium for every segment by
  the Settings › About debug dialog 「Set to subscriber」 ON (Mine 「Hello VIP!」), set back OFF at the end (Mine
  「Upgrade to Premium!」), as it was found. No AI generation ran; credits 786 at 18:08 and 786 at 19:25, nothing charged.
- **Tally:** 79 rows, 41 Pass, 21 Fail, 17 Blocked, 0 Not run, 0 Inconclusive (requested as REQ-006 by the user).
- **First run of this table**, so there is no earlier run to compare against.

## Findings and eBug drafts

17 drafts in `ebugs/2026-12-18-r1/` (`20261218_eBug_drafts_Swipe-Collage-Custom_20.20.0.md`, review page
`20261218_eBug_review_Swipe-Collage-Custom_20.20.0.html`, TRCode TR261216-0065): 14 to RD, 3 to PM. Nothing filed,
uploaded or commented. Dedupe (Android pool only) found no same-OS duplicate (`dedupe.txt`).

- **The transparency dialog is missing (ISS-SCC-12, S2).** 「Removal」 or 「AI Enhance」 on a cut-out layer, a PNG with
  alpha in a frame, or that PNG in the photo editor opens the room directly. The strings 「Transparent area detected」 /
  「This image contains transparent areas…」 are not in the APK's resources, so the check looks not shipped. Seven rows
  are Blocked behind it (TC-091, 092, 094, 095, 096, 097, 134). JPGs open directly as expected (TC-082, TC-083 pass).
  Removal also receives the uncut photo of a cut-out layer (O-8, in the entry's note).
- **Cutout is not an in-room panel (ISS-SCC-08, S2; ISS-SCC-09, ISS-SCC-10).** The first tap cuts out at once, mask
  editing is a full-screen editor behind a second tap, ✕ cannot return to the uncut photo, and the hint bubble never
  shows. The image-layer toolbar does not start with Cutout and has no Replace (ISS-SCC-07).
- **Template thumbnails (ISS-SCC-01 – 03):** page changes every 3.0 s (spec 1.5 s), a card scrolled in shows a later page,
  one 5-page card never moves.
- **Empty frame (ISS-SCC-05, 06):** long press opens Pages instead of frame select; closing the picker leaves the frame
  selected (against ruling REQ-002, Q-12).
- **In-frame alignment (ISS-SCC-11):** no guide and no snap while dragging or pinching a photo in its frame (tools/guide-scan.py, 0 guide frames).
- **Tracking (ISS-SCC-04):** no Swipe Collage event carries template_guid, so a Custom canvas is never tagged 「custom」.
- **PM decisions:** Removal's PRO badge for subscribers (ISS-SCC-13), no template with a cutout slot on the Test server
  (ISS-SCC-14, Q-9; six rows Blocked test-data), white 「Add text」 on the white Custom page (ISS-SCC-15).
- **Off-row findings filed to RD:** dragging the tilted film strip straightens it (ISS-SCC-16), its selection outline
  is two long lines across the page (ISS-SCC-17).

## Observations

O-1, O-3, O-5, O-7 and O-8 became eBug drafts; O-2 (Layers ⌄ ignored once) gets a row at the next draft; O-4 was a
stuck test pointer (fixed, rows redone); O-6 and O-9 went to the knowledge inbox (I-071, I-072).

## Coverage

Coverage page `library/phd/swipe-collage-custom/android/coverage.html` (local): controls 10 run / 1 blocked, flow
arrows 8 run / 3 blocked, Figma images 4/9 shown. The run has no `taps.jsonl` (the device script logged actions to
`actions.jsonl` only), so the page counts no pressed taps; tap proof is in the actions log and screenshots.

## AI usage and time

Wall and test time 1 h 33 min (R1-a 33 min, R1-b 16, R1-c 22, R1-d 9), no idle gap. Claude Opus 5.5 only: 590 AI steps,
8.67 M weighted input-token equivalents (tables below).

## Phone at the end

App on Mine as a Free user (「Set to subscriber」 OFF), Test server ON, canvases discarded, no debug toggle changed,
phone date untouched, volume 0. Logcat capture stopped (last pull `logs/R1-d-20261218-192545` with `--end`,
`logcat status`: not running). Exports of this run (white canvases with a star, two-page split) head the gallery in
DCIM/PhotoDirector.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (79 rows of phase R1)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R1-a | 27 | 19 | 6 | 2 | 0 | 0 | 0 |
| R1-b | 21 | 8 | 7 | 6 | 0 | 0 | 0 |
| R1-c | 17 | 12 | 4 | 1 | 0 | 0 | 0 |
| R1-d | 14 | 2 | 4 | 8 | 0 | 0 | 0 |
| **Total** | 79 | 41 | 21 | 17 | 0 | 0 | 0 |

By disposition: Fail: 17 defect, 4 question · Blocked: 10 defect, 7 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-020 |  | Multi-page template thumbnails change page every 3.0 s instead of every 1.5 s. |
| Fail | defect | TC-023 |  | A multi-page thumbnail scrolled back into view does not start at page 1, and one 5-page thumbnail never moves at all. |
| Fail | defect | TC-012 |  | No Swipe Collage event carries template_guid, so the Custom canvas is never tagged 「custom」. |
| Fail | defect | TC-032 |  | Long-pressing an empty frame opens the Pages view instead of putting the frame in frame select. |
| Fail | defect | TC-035 |  | Closing the Photo Picker without a photo leaves the tapped frame selected instead of returning the canvas as it was. |
| Fail | defect | TC-041 |  | The image-layer toolbar does not start with 「Cutout」 and has no 「Replace」: the spec's order Cutout, Replace, Flip H, Flip V, Adjust, Filter is not followed. |
| Fail | defect | TC-042 |  | Tapping 「Cutout」 opens no Cutout panel: it removes the background at once and returns straight to the image toolbar. |
| Fail | defect | TC-044 |  | The hint bubble 「Tap to edit cutout area manually」 never shows. |
| Fail | defect | TC-046 |  | The canvas does not follow each stroke: mask editing happens in a full-screen editor that hides the canvas, which updates only after ✓ ✓ (root cause TC-042). |
| Fail | defect | TC-049 |  | ✕ after an erase leaves the layer cut out instead of back to the original photo as before 「Cutout」 was tapped. |
| Fail | defect | TC-110 |  | No guide line appears and the photo does not snap when its centre crosses the frame's vertical centre line inside a template frame. |
| Fail | defect | TC-111 |  | No guide line appears and the photo does not snap when its centre crosses the frame's horizontal centre line inside a template frame. |
| Fail | defect | TC-113 |  | No guide line appears and the photo does not snap while it is pinched inside its frame. |
| Fail | defect | TC-090 |  | No transparency dialog appears: tapping 「Removal」 on a cut-out layer opens the Removal room directly (expected the dialog 「Transparent area detected」 with 「Don't show again today」, 「Cancel」 and 「Continue」). |
| Fail | defect | TC-093 |  | Step 1 (Tap 「Enhance」): no transparency dialog appears, the Enhance panel opens directly (expected the transparency dialog), as for Removal in TC-090. |
| Fail | defect | TC-098 |  | Tapping 「Removal」 on a PNG with transparent areas placed in a template frame opens the Removal room directly, with no 「Transparent area detected」 dialog (expected: the transparency dialog). |
| Fail | defect | TC-100 |  | No transparency dialog in the photo editor either: 「AI Removal」 on a PNG with transparent areas opens the Removal room directly (expected the transparency dialog there too, Q-10 app-wide). |
| Fail | question | TC-135 |  | Q-14 outcome for PM: system Back on a selected empty frame deselects it and stays on the canvas. |
| Fail | question | TC-052 |  | Q-6 outcome: after saving, the cut-out layer's mask is still editable in the room (row note: any outcome is a Fail (question) until PM answers). |
| Fail | question | TC-060 |  | 「Removal」 shows no PRO badge for this Premium (「Set to subscriber」 ON) account; the spec does not say whether subscribers see it. |
| Fail | question | TC-112 |  | No guide line appears and the photo does not snap at any of the four frame edges. |
| Blocked | defect | TC-033 |  | Needs an empty frame in frame select, which long-press does not give (TC-032 Fail: it opens the Pages view). |
| Blocked | defect | TC-045 |  | No hint bubble to compare: the Cutout bubble does not show in the Swipe Collage canvas (TC-044 Fail), so its style and colour cannot be checked against the Cutout room's. |
| Blocked | defect | TC-114 |  | Step 1 (sticker): pass - a blue star sticker (Sticker › Trending) dragged left and back across the page centre: orange-red guide lines (about RGB 251,90,45, 2-3 px) appear on the page's vertical centre (x 540) and a hor… |
| Blocked | defect | TC-091 |  | Needs the transparency dialog open (TC-090), which never appears on this build: 「Removal」 on the cut-out layer of the 「Custom my canvas」 canvas opens the Removal room directly (TC-090 Fail, defect). |
| Blocked | defect | TC-092 |  | Needs the transparency dialog open (TC-090), which never appears on this build: 「Removal」 on the cut-out layer of the 「Custom my canvas」 canvas opens the Removal room directly (TC-090 Fail, defect). |
| Blocked | defect | TC-097 |  | Step 1 (Tap 「Removal」) shows no transparency dialog, so 「Don't show again today」 cannot be ticked and Cancel cannot be tapped: blocked behind TC-090 (Fail, defect: the dialog is not in this build). |
| Blocked | defect | TC-134 |  | Needs the transparency dialog open (TC-090), which never appears on this build: 「Removal」 on the cut-out layer of the 「Custom my canvas」 canvas opens the Removal room directly (TC-090 Fail, defect). |
| Blocked | defect | TC-094 |  | Step 1 (Tap 「Removal」) shows no transparency dialog, so 「Don't show again today」 cannot be ticked nor 「Continue」 tapped: blocked behind TC-090 (Fail, defect). |
| Blocked | defect | TC-095 |  | Needs a Removal tick from TC-094 (Blocked) and the Enhance transparency dialog, which does not appear (TC-093 step 1 Fail): blocked behind TC-090 / TC-093 (defect). |
| Blocked | defect | TC-096 |  | Needs 「Don't show again today」 ticked the day before (TC-094), impossible while the transparency dialog does not appear (TC-090 Fail, defect). |
| Blocked | test-data | TC-022 |  | No 2-page template exists on this build/server: all five tabs surveyed (Year-end Recap 1/6/9/3/7 pages; Minimalist Aesthetic 1 and 3; Travel Memories 1/5/6/7; Christmas 1/5/6; Trending Styles 1/4/5/6), so the 「2-page lo… |
| Blocked | test-data | TC-065 |  | No template with a cutout slot found on this build/server (Test server): browsed every card of the five tabs (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles) and opened the two likelie… |
| Blocked | test-data | TC-066 |  | No template with a cutout slot found on this build/server (Test server): browsed every card of the five tabs (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles) and opened the two likelie… |
| Blocked | test-data | TC-067 |  | No template with a cutout slot found on this build/server (Test server): browsed every card of the five tabs (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles) and opened the two likelie… |
| Blocked | test-data | TC-068 |  | No template with a cutout slot found on this build/server (Test server): browsed every card of the five tabs (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles) and opened the two likelie… |
| Blocked | test-data | TC-069 |  | No template with a cutout slot found on this build/server (Test server): browsed every card of the five tabs (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles) and opened the two likelie… |
| Blocked | test-data | TC-099 |  | No template with a cutout slot exists on this build / server: R1-b surveyed every tab of the Swipe Collage Template page (Year-end Recap, Minimalist Aesthetic, Travel Memories, Christmas, Trending Styles) and found none… |
<!-- /run-tables:fails -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (12: 3 not-reached, 6 determined, 3 filed)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | not-reached |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-2 | not-reached |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-4 | determined |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-5 | filed | ISS-SCC-11, PHA262026P0295 | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-6 | determined |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-7 | determined |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-8 | not-reached |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-9 | filed | ISS-SCC-14, PHA262026P0300 | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-10 | filed | ISS-SCC-12, PHA262026P0297 | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-11 | determined |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-13 | determined |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
| Q-14 | determined |  | R1 (2026-12-18-r1-pixel8a, 20.20.0) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (9: 4 finding, 2 knowledge, 1 environment, 2 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | spec | TC-010 | R1-a | ebug: ISS-SCC-15 | Custom my canvas: a new text layer's placeholder 「Add text」 is white, so on the Custom canvas's default white page the text box shows no text at all (only the empty selection fram… |
| O-2 | finding | TC-011 | R1-a | table: seen once and the evidence frame does not show the open sheet: add a row at the next draft (Layers sheet ⌄ after deleting layers) | Layers sheet on the Swipe Collage canvas: after deleting two layers from it, its ⌄ close button (bottom_sheet_close_btn, 953,1145) did nothing on two presses (id click, then a tap… |
| O-3 | finding | TC-034 | R1-a | ebug: ISS-SCC-17 | Year-end Recap 「3 photos · 1 page」 template: the selected frame's outline is drawn as two long lines across the whole page (from above the clip to below the strip, past both page… |
| O-4 | finding | TC-033 | R1-a | fixed: Tooling, not the app: a mistyped device.ts hold (1200 s instead of 1.2 s; hold takes seconds) kept a finger down at 537,1058 from ~18:27 until the UiAutomator2 restart at 18:35, so every later touch was a second pointer (picker ‹, canvas ‹/✕ and Discard ignored, drags panned the page). After the restart the buttons work; the affected rows were redone. | Photo Picker opened from an empty template frame: its ‹ (collageToolBarBackBtn) stopped responding - eight presses (id clicks, each logged 「clicked」) left the picker open, while o… |
| O-5 | environment | TC-065 | R1-c | ebug: ISS-SCC-14 | No Swipe Collage template on 20.20.0 (Test server) shows a cutout slot: five tabs browsed, HOLIDAYS and Trending 9-photo opened; TC-065 - TC-069 Blocked. |
| O-6 | knowledge | TC-042 | R1-c | knowledge: I-071 | Cutout on a Swipe Collage free image layer is a two-tap flow on 20.20.0: 1st tap applies the auto cut-out at once (an undo step), 2nd tap opens a pop-up 「Change Mask」 / 「Stroke」;… |
| O-7 | finding | TC-114 | R1-c | ebug: ISS-SCC-16 | Dragging the template's tilted film-strip element (Year-end Recap 「3 photos · 1 page」, selected by the 1st tap on its photo) straightens it: during the drag and after release the… |
| O-8 | spec | TC-090 | wrap-up | ebug: ISS-SCC-12 | 「Removal」 on a cut-out free image layer (Custom my canvas, Cutout + Stroke ✓) opens the Removal room with the ORIGINAL uncut photo, its street background back; 「AI Enhance」 on the… |
| O-9 | knowledge | TC-083 | wrap-up | knowledge: I-072 | On 20.20.0 the collage image toolbar labels the Enhance tool 「AI Enhance」 and the photo editor labels Removal 「AI Removal」 (the collage toolbar says 「Removal」); the table says 「En… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R1-a | 0h 33m |
| R1-b | 0h 16m |
| R1-c | 0h 22m |
| R1-d | 0h 09m |
| **Total** (with the time before the first case and after the last) | 1h 33m |

Wall 1h 33m (2026-12-18T10:04Z → 2026-12-18T11:37Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R1-a | Claude | claude-opus-5-5 | 211 | 0.00 M | 0.15 M | 27.94 M | 0.08 M | 3.38 M |
| R1-b | Claude | claude-opus-5-5 | 120 | 0.00 M | 0.14 M | 12.90 M | 0.04 M | 1.67 M |
| R1-c | Claude | claude-opus-5-5 | 170 | 0.00 M | 0.18 M | 19.14 M | 0.06 M | 2.44 M |
| R1-d | Claude | claude-opus-5-5 | 81 | 0.00 M | 0.11 M | 7.73 M | 0.03 M | 1.07 M |
| wrap-up | Claude | claude-opus-5-5 | 79 | 0.00 M | 0.16 M | 15.08 M | 0.06 M | 2.03 M |
| **Total** | Claude | claude-opus-5-5 | 661 | 0.00 M | 0.74 M | 82.79 M | 0.28 M | 10.59 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | the last log pull, the live capture stopped (the platform file, step 7) |
| ebug-drafts | done | eBug drafts with the reconciliation of every failed case and observation (ebugs.md step 1) |
| ebug-dedupe | done | the whole-pool dedupe, every candidate read (ebugs.md step 3) |
| ebug-review-page | done | the eBug review page built and looked at, 600 px wide (ebugs.md step 4) |
| questions | done | every Open question settled in question-status.json (ebugs.md step 1) |
| coverage | done | the coverage page built, its counts in the report (run.md › Tap log and coverage proof) |
| knowledge | done | I-071 -> KF-001; I-072 -> KF-004, KF-005, KF-007; run-state/O-2 -> KF-002, KF-003, KF-006 (new feature knowledge folder); KP-131 verified 20.20.0 |
| usage | done | time and AI usage read and written in the report (run.md › Time and token summary) |
| todo | done | Saved C:\Users\willy_wu\Desktop\Agent\spec-casebook\library\phd\summary.android.json: 3 versions (21 steps), 11 AT steps, by Claude. |
| hub | done | Hub: not sent: spawnSync rsync ENOENT |
| storage | done | the feature's run folders cleaned, after the eBug steps: runs-storage.ts logs, then dedupe, each with --apply (AGENTS.md › Storage and git) |
<!-- /run-tables:wrapup -->
