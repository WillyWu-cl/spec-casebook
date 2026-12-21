# phd/batch-editing-phase2 (android) — 2026-12-18-r1 — report

**Run.** Round 1, first full run of table v2 (100 rows, approved 2026-12-03), REQ-003 (user, 2026-12-18), TR261216-0065 R2. Owner on To do: Willy. Nothing filed.

**Build, phone, server, account.** PhotoDirector for Android 20.20.0.v202612161943 (versionCode 90202000, a 1/M build: Crop & Rotate, Adjustments, AI Enhance, Filter, Text, Sticker, Background in the bar), installed with `adb install -r` over 20.19.5. Samsung Galaxy S23 (SM-S9110, RFCW2198L7B, Android 16, 1080 × 2340) through Appium / UiAutomator2 on port 4724. Test Server. Premium by the About debug dialog 「Set to subscriber」 (KP-131); Free for TC-047, TC-068, TC-079, TC-080, TC-088, TC-089 (R1-e), then Premium again. No purchase, no sign-in, no credits spent (balance 1779; 1986 after the TC-026 `pm clear`, KP-148).

**What changed since the last run.** This table had not run before (phase 2 split from Batch Editing on 2026-12-02). Phase-1 Android tickets on the same room (P0057 – P0061, P0120 – P0125) and the tracking bug P0272 were read in the dedupe; none matches a finding.

**Findings.** 86 Pass, 14 Fail (5 defect, 9 question), 0 Blocked.
- Defects (RD): removing down to one photo asks 「Only 1 photo left」 and never shows 「Switched to single photo editing」 (TC-013, TC-018); Background Art 「All」 does not skip no-subject photos (TC-086); the Batch Edit Discard Dialog reads 「Keep」, not 「Keep Editing」 (TC-094); the Launcher shortcut reads 「Batch Editing」 and sits before 「AI Removal」 (TC-002).
- Questions (PM, each drafted with a proposal): Reset's reach (Q-27, TC-041); Back with the Text menu open (Q-11, TC-051); ✕ in an untouched Text Room (TC-065); Sticker 「All」 and committed objects (TC-074); the Background Art layout (TC-081); the 14 s subject detection on entry (Q-25, TC-083); one Stock_Usage for 12 photos (Q-30, TC-087); a Free user's stock gate — Getty blocked at the pick, Pexels never blocked (Q-32, TC-088); Home after a removal alone (Q-33, TC-095).

**eBug drafts.** `ebugs/2026-12-18-r1/20261218_eBug_drafts_Batch-Editing-Phase-2-R1_20.20.0.md`: 13 entries (ISS-BEP-01…13), 4 to RD, 9 to PM; format check 0 errors, verify ALL CHECKS PASS, red boxes on 15 frames, dedupe per OS (`dedupe.txt`: no same-OS duplicate). Review page `20261218_eBug_review_Batch-Editing-Phase-2-R1_20.20.0.html` built (TR261216-0065 prefilled); not yet looked at in a browser at 600 px.

**Observations.** 19 (O-1 – O-19), each with an outcome; six knowledge ones parked as I-073 – I-078. O-19: the coverage page cannot read an Android run's presses (it reads taps.jsonl, the Android script writes actions.jsonl), so this run has no usable coverage counts.

**Phone at the end.** App on the Launcher, no batch open; debug dialog: Test server on, Set to subscriber on (Premium), Support ScreenShot for free user on (all re-set after TC-026's `pm clear`). 「Don't show again today」 ticked today (TC-026). Phone date back on automatic (read 2026-12-18 20:06:39 after TC-027). Media volume 0. Last log pull `logs/R1-e-20261218-200721` (`--end`), logcat capture stopped.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (100 rows of phase R1)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R1-a | 29 | 26 | 3 | 0 | 0 | 0 | 0 |
| R1-b | 20 | 19 | 1 | 0 | 0 | 0 | 0 |
| R1-c | 29 | 26 | 3 | 0 | 0 | 0 | 0 |
| R1-d | 13 | 7 | 6 | 0 | 0 | 0 | 0 |
| R1-e | 9 | 8 | 1 | 0 | 0 | 0 | 0 |
| **Total** | 100 | 86 | 14 | 0 | 0 | 0 | 0 |

By disposition: Fail: 5 defect, 9 question.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-002 |  | The Launcher shortcut is 「Batch Editing」 at the start of the Features grid's second row (before 「AI Removal」), not 「Batch Edit」 between 「AI Removal」 and 「Beautify」 as the Design Launcher board draws it. |
| Fail | defect | TC-013 |  | Removing the last-but-one photo does not switch to single-photo editing with the toast: the app first asks in a dialog 「Only 1 photo left」 (「Continue editing this photo in Single Photo mode to access more tools? |
| Fail | defect | TC-018 |  | Removing photo 2 of a 2-photo batch from the Adjustments room does not switch straight to single-photo editing with the toast: the 「Only 1 photo left」 dialog (「Continue in Single Edit」 / 「Stay in Batch Edit」) comes firs… |
| Fail | defect | TC-086 |  | Photos with no subject are not skipped: 「All」 applies the background to them too, with no 「2 photos skipped: no subject detected」 toast and no red ! on their thumbnails. |
| Fail | defect | TC-094 |  | The Batch Edit Discard Dialog's keep button reads 「Keep」, not 「Keep Editing」 (and sits on the left, 「Discard」 in red on the right). |
| Fail | question | TC-041 |  | Reset's reach is still an open question (Q-27): on this build Reset clears only the current photo, recorded for PM as the row asks. |
| Fail | question | TC-051 |  | System Back with the Text / Text Bubble menu open leaves Batch Edit Room instead of closing the menu: the app went straight back to the photo picker (album Set01, 「Batch」, 12 photos still ticked, 「(12/20)」, 「Next」), no… |
| Fail | question | TC-065 |  | ✕ in a Text Room the user has not touched opens the Discard Dialog instead of returning at once. |
| Fail | question | TC-074 |  | Step 3: ② keeps its own sticker and does not get ①'s 「Sky」 text: after 「All」 in the Sticker Room, ② shows its own pink star (stand-in for 🎃) plus ①'s gold star (stand-in for ⭐), and no Sky text; expected only ①'s Sky t… |
| Fail | question | TC-081 |  | The Background Art Room differs from the Expected Result in three places: no 「Favorites」 or 「Teens」 category, and the bottom bar is ✕ / Undo / Redo / ✓ with no ⊕. |
| Fail | question | TC-083 |  | The cutout wait for 12 photos lasts about 14 s with an animated progress bar, over the 10 s QA limit for a wait with animation; it runs when the room opens, not after 「All」. |
| Fail | question | TC-087 |  | The log counts a stock background once per pick, not once per photo: applying one Getty image to 12 photos logs a single Stock_Usage, where PM's note 「套 N 張算 N 次」 (and this row's assumption) is 12. |
| Fail | question | TC-095 |  | Recorded for PM as the row asks (Q-33): after a removal alone, Home goes straight to the Launcher with no Discard Dialog. |
| Fail | question | TC-088 |  | A Free user is never stopped at 「All」 with a stock background: a Getty / iStock photo opens the Premium page already at the pick (nothing applied), and a Pexels photo applies to all 12 and saves through ✓ with no upgrad… |
<!-- /run-tables:fails -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (6: 6 filed)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-11 | filed | ISS-BEP-06 | R1 (2026-12-18-r1, 20.20.0) |
| Q-25 | filed | ISS-BEP-10 | R1 (2026-12-18-r1, 20.20.0) |
| Q-27 | filed | ISS-BEP-05 | R1 (2026-12-18-r1, 20.20.0) |
| Q-30 | filed | ISS-BEP-11 | R1 (2026-12-18-r1, 20.20.0) |
| Q-32 | filed | ISS-BEP-12 | R1 (2026-12-18-r1, 20.20.0) |
| Q-33 | filed | ISS-BEP-13 | R1 (2026-12-18-r1, 20.20.0) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (19: 1 finding, 6 knowledge, 4 environment, 5 tooling, 3 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | spec | TC-013 | R1-b | ebug: ISS-BEP-01 | On 20.20.0 removing the second-to-last photo (Batch Edit Room or a feature room) opens an unspecced dialog 「Only 1 photo left」 / 「Continue editing this photo in Single Photo mode… |
| O-2 | finding | TC-015 | R1-b | table: next draft: a row for which photo a feature room opens on | A feature room opens on the photo last made current in the previous feature room, not on the main screen's current photo: after tapping photo 2 in Crop & Rotate and leaving with D… |
| O-3 | environment | TC-010 | R1-b | table: fixtures.md at the next draft: stand-ins in /sdcard/Pictures/Casebook (album 「Casebook」), people photos in album Set01 | S23 gallery: the album fixtures.md names (/sdcard/Pictures/Spec-Agent-v2/) does not exist; the stand-ins are still in /sdcard/Pictures/Casebook/ (casebook_s3_*.jpg, old name). |
| O-4 | tooling | - | R1-b | fixed: recipes/batch-pick.steps written and waits for the Batch tab | recipes/batch-pick.steps written (Launcher › Edit › Batch, 12 tiles of the current album, Next); first version tapped tiles while the picker was still on 「Single」 and opened the s… |
| O-5 | knowledge | TC-040 | R1-b | knowledge: I-073 | Filter room Undo: after choosing a filter on photo 1 and tapping 「All」, the second Undo removes only the 「All」 step; photo 1 keeps its own filter (an earlier history step) and 「Al… |
| O-6 | tooling | TC-028 | R1-c | none: a tool matching quirk; dialog buttons pressed by id, nothing pressed wrongly | device-android.ts lbl matches a substring of text: 「lbl Discard」 hit the dialog title 「Discard changes?」 and 「lbl Start」 hit the message 「… once started.」, so dialog buttons were… |
| O-7 | spec | TC-064 | R1-c | table: next draft: Text / Sticker ✓ rows list the 「Save changes?」 merge dialog; noted in ISS-BEP-08 | Text Room ✓ on 20.20.0 opens an unspecced dialog before leaving: 「Save changes?」 / 「All the items will merge into one image and cannot be modified again.」 / 「Later」 / 「Yes」; 「Yes」… |
| O-8 | knowledge | TC-065 | R1-d | knowledge: I-074 (also in ISS-BEP-07) | In the Text and Text Bubble rooms a default 「Text here」 object is added on entry (selected, Undo enabled), so ✕ always shows the Discard Dialog (TC-065) and an 「All」 with 「no text… |
| O-9 | environment | TC-059 | R1-d | fixed: recipes/batch-pick-s3.steps written | Section 3 stand-ins are picked through album 「Casebook」, reached by the picker's album dropdown (rows not in the page source; scroll by drags and read a screenshot); the picker ke… |
| O-10 | tooling | TC-094 | R1-d | ebug: ISS-BEP-03 | The two Discard dialogs put their buttons in opposite places: in a feature room (Background Art ✕/Back) left_button = 「Discard」, right_button = 「Keep Editing」; on the Batch Edit m… |
| O-11 | tooling | TC-087 | R1-d | none: tooling only: no scrollto over the Background Art canvas; the move was undone before judging | device-android.ts scrollto sweeps vertically over the middle of the screen; in the Background Art Room that drag lands on the canvas and moves the cut-out subject (photo 6's subje… |
| O-12 | spec | TC-083 | R1-e | ebug: ISS-BEP-10 | Background Art Room on 20.20.0 runs subject detection for the whole batch when the room opens (blocking overlay 「Detecting subjects n / 12」 + progress bar + 「Please do not leave t… |
| O-13 | environment | TC-086 | R1-e | table: fixtures.md at the next draft: album SpecAgentP2 for TC-086 | S23 gallery: new album SpecAgentP2 (/sdcard/Pictures/SpecAgentP2/) made for TC-086: copies of the first 10 Set01 photos (p2_person_01–10.jpg) and two plain-gradient no-subject sta… |
| O-14 | knowledge | TC-087 | R1-e | ebug: ISS-BEP-11 (knowledge I-075) | A Getty / iStock background picked in the Background Art Room logs one Stock_Usage (UMA, source GettyImagesFree) and one Photo_Feature_Apply {feature: getty} at the pick; 「All」, ✓… |
| O-15 | knowledge | TC-088 | wrap-up | ebug: ISS-BEP-12 (knowledge I-076) | Free tier, Batch Background Art: the photo-add tile's Stock › Getty / iStock photos (all crowned) open 「PhotoDirector Premium」 at the pick, before anything is applied; Pexels phot… |
| O-16 | knowledge | TC-026 | wrap-up | knowledge: I-077 | After pm clear on 20.20.0 the first Mine visit shows a 「Check Backup Protection」 dialog (「Back up now」 / 「Later」 / 「Don't show again」), not listed in KP-137's after-clear sequence… |
| O-17 | knowledge | TC-026 | wrap-up | knowledge: I-078 | In a feature room with delete mode on, ✕ is greyed: the first ✕ press only closes delete mode, a second ✕ leaves the room. |
| O-18 | environment | TC-026 | wrap-up | none: no effect on the delete rows; credits not used this segment | After pm clear the picker opens on 「All」, whose first tiles were this run's screenshots (Mine page captures, KP-153); TC-026 / TC-027 batches used them, which does not matter for… |
| O-19 | tooling | - | wrap-up | none: a script gap for the orchestrator: the coverage counts of this run are not usable until coverage-page.ts reads actions.jsonl | coverage-page.ts reads only <run>/taps.jsonl; device-android.ts writes actions.jsonl (1400 actions this run) and no taps.jsonl, so the coverage page shows 0 taps and every control… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R1-a | 0h 30m |
| R1-b | 0h 20m |
| R1-c | 0h 28m |
| R1-d | 0h 21m |
| R1-e | 0h 23m |
| **Total** (with the time before the first case and after the last) | 2h 12m |

Wall 2h 12m (2026-12-18T10:06Z → 2026-12-18T12:17Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R1-a | Claude | claude-opus-5-5 | 228 | 0.00 M | 0.13 M | 28.45 M | 0.07 M | 3.38 M |
| R1-b | Claude | claude-opus-5-5 | 136 | 0.00 M | 0.17 M | 16.00 M | 0.06 M | 2.09 M |
| R1-c | Claude | claude-opus-5-5 | 346 | 0.00 M | 0.30 M | 43.67 M | 0.11 M | 5.28 M |
| R1-d | Claude | claude-opus-5-5 | 256 | 0.00 M | 0.36 M | 39.73 M | 0.14 M | 5.10 M |
| R1-e | Claude | claude-opus-5-5 | 166 | 0.00 M | 0.18 M | 19.14 M | 0.06 M | 2.42 M |
| wrap-up | Claude | claude-opus-5-5 | 82 | 0.00 M | 0.14 M | 20.67 M | 0.06 M | 2.52 M |
| **Total** | Claude | claude-opus-5-5 | 1214 | 0.00 M | 1.28 M | 167.68 M | 0.49 M | 20.79 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | the last log pull, the live capture stopped (the platform file, step 7) |
| ebug-drafts | done | eBug drafts with the reconciliation of every failed case and observation (ebugs.md step 1) |
| ebug-dedupe | done | the whole-pool dedupe, every candidate read (ebugs.md step 3) |
| ebug-review-page | done | rebuilt as 20261218_eBug_review_Batch-Editing-Phase-2-R1_20.20.0.html (drafts renamed -R1 so the page reads round R1); 13 cards, 18 images load, no overflow at 600 px (orchestrator, built-in browser) |
| questions | done | every Open question settled in question-status.json (ebugs.md step 1) |
| coverage | **not done** | coverage.html built, but coverage-page.ts reads only taps.jsonl and the Android run has actions.jsonl only: 0 taps matched, counts unusable (O-19) |
| knowledge | done | I-073–I-078 filed: new KF-007–KF-010; KP-137, KP-166 extended; verified 20.20.0 on KP-131/137/140/143/148/153/166, KF-001–003 |
| usage | done | time and AI usage read and written in the report (run.md › Time and token summary) |
| todo | done | Saved C:\Users\willy_wu\Desktop\Agent\spec-casebook\library\phd\summary.android.json: 3 versions (21 steps), 12 AT steps, by Claude. |
| hub | **not done** | hub.ts push phd/batch-editing-phase2: not sent, spawnSync rsync ENOENT (rsync not installed on this computer); the To do refresh it follows was not run either |
| storage | done | the feature's run folders cleaned, after the eBug steps: runs-storage.ts logs, then dedupe, each with --apply (AGENTS.md › Storage and git) |
<!-- /run-tables:wrapup -->
