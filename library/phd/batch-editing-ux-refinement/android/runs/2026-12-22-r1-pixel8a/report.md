# phd/batch-editing-ux-refinement (android) — 2026-12-22-r1-pixel8a — report

**Run.** Round 1, first full run of table v2 (54 rows, draft `drafts/20261222-104159`), REQ-004 (user, 2026-12-22: 「請用pixel 8a跑Batch editing UX Refinement的測試」), TR261216-0065. Three segments (R1-a 15, R1-b 26, R1-c 13), each a subagent working from its brief. Owner on To do: Willy. Nothing filed.

**Build, phone, server, account.** PhotoDirector for Android 20.20.0.v202612161943 (versionCode 90202000, a 1/M build), installed 2026-12-18 18:02 and kept with its data. Google Pixel 8a (42201JEKB02229, Android 16, 1080 × 2400) through Appium / UiAutomator2 on port 4724 (the S23 was left to another run). Test Server. The app was Free at the start: Premium by the About debug dialog 「Set to subscriber」 (KP-131) from R1-a 11:04, set back OFF at the end (12:02, Mine 「Upgrade to Premium!」). Credits 772 throughout (no row charged anything, batch AI Enhance included).

**What changed since the last run.** This table had not run before. Its sister table phd/batch-editing-phase2 (run 2026-12-18-r1 on the S23, same build) filed 13 tickets on the same rooms (PHA262026P0290 – P0311); they were read in the dedupe.

**Findings.** 47 Pass, 7 Fail (all defect), 0 Blocked, 0 Not run.
- Delete mode: a tap on any dimmed control (a tool, Undo, compare, Home) closes delete mode instead of doing nothing (TC-004; Q-2 ruling: dimmed means disabled). Replayed at the wrap-up with the same result.
- Feature rooms against Design 318:5887: Filter, Text, Sticker and Background Art have no ⓘ at the top left, so the dialog Q-5 describes cannot be opened (TC-044 – TC-048); the Filter room has no ⊕ and no 「Lomo」 「Artistic」 「B&W」 (TC-046); the Text room has no compare button (TC-044); the Background Art room has no ⊕ (TC-047, already PHA262026P0307).
- Background Art 「All」 does not skip or mark no-subject photos (TC-043): the same-OS ticket PHA262026P0292 was ruled expected on 2026-12-22 (the mask comes from the server, the ! shows only for a transparent mask), so it is not drafted again.
- TC-050 (system Back on the Delete Confirm Dialog) was recorded Fail in R1-a; replayed at the wrap-up it behaves exactly as 「Cancel」 (same dimmed controls and enabled flags), and R1-a's own screenshot shows the same: re-recorded Pass (O-10).
- Last photo, 「Don't show again today」 and its reset by date (R1-c: TC-011 – TC-014, TC-035 – TC-042, TC-052) all pass.

**eBug drafts.** `ebugs/2026-12-22-r1/20261222_eBug_drafts_Batch-Editing-UX-Refinement-R1_20.20.0.md`: 4 entries (ISS-BUX-01…04), 3 to RD (ISS-BUX-01 dimmed controls not disabled, ISS-BUX-02 no ⓘ in four rooms, ISS-BUX-04 no compare in Text) and 1 to PM with a proposal (ISS-BUX-03 Filter room ⊕ and filter list); format check 0 errors, verify ALL CHECKS PASS, red boxes on 9 frames (`boxes.json`), dedupe per OS (`dedupe.txt`: TC-043 → PHA262026P0292, TC-047's ⊕ → PHA262026P0307). Review page `20261222_eBug_review_Batch-Editing-UX-Refinement-R1_20.20.0.html` built (TR261216-0065 prefilled) and looked at 600 px wide.

**Observations.** 11 (O-1 – O-11), each with an outcome; three knowledge ones parked as I-088 – I-090 (Exposure reads EV; batch AI Enhance charges nothing; the 「Don't show again today」 date is compared for equality, so a tick on a moved clock does not carry back).

**Coverage.** `android/coverage.html` built for this run: controls by result 27 ran, 8 not run, 22 n/a; 0 presses matched, because coverage-page.ts reads taps.jsonl and the Android script writes actions.jsonl (O-11, as in phase 2's O-19). Recorded not-done.

**Phone at the end.** App on Mine (Launcher), no batch open. Debug dialog: Test server on, 「Set to subscriber」 OFF (Free, as found), nothing else changed. 「Don't show again today」 ticked on 2026-12-22 (TC-014's precondition): the Delete Confirm Dialog stays hidden until tomorrow. Automatic date and time on (read back 12:06:09 after the wrap-up recheck, matching the computer). Media volume 0. Last log pull `logs/R1-c-recheck-20261222-120619` (`--end`), logcat capture not running. New recipe `recipes/batch2.steps`.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (54 rows of phase R1)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R1-a | 15 | 13 | 2 | 0 | 0 | 0 | 0 |
| R1-b | 26 | 21 | 5 | 0 | 0 | 0 | 0 |
| R1-c | 13 | 13 | 0 | 0 | 0 | 0 | 0 |
| **Total** | 54 | 47 | 7 | 0 | 0 | 0 | 0 |

By disposition: Fail: 7 defect.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-004 |  | A tap on any dimmed control in delete mode closes delete mode (as 「Done」 would) instead of leaving the strip in delete mode; the control's own action does not run. |
| Fail | defect | TC-043 |  | After ✓ in Background Art with 「All」, the two no-subject photos are skipped silently: no toast 「2 photos skipped: no subject detected」 and thumbnails 2 and 4 are neither darkened nor badged with !. |
| Fail | defect | TC-046 |  | The Filter room has no ⓘ at the top left, no 「Lomo」 「Artistic」 「B&W」 filters and no ⊕ in the bottom bar, against Design 297:8787. |
| Fail | defect | TC-044 |  | The Text room has no ⓘ at the top left and no compare button at the canvas bottom right, and its preset chips differ from Design 302:9605. |
| Fail | defect | TC-048 |  | The Text room has no ⓘ button, so no dialog explaining the room can be opened. |
| Fail | defect | TC-045 |  | The Sticker room has no ⓘ at the top left (Design 297:9224 draws one); the rest of the layout matches. |
| Fail | defect | TC-047 |  | The Background Art room has no ⓘ at the top left and no ⊕ in the bottom bar (Design 297:3734 draws both). |
<!-- /run-tables:fails -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (11: 1 finding, 3 knowledge, 1 environment, 3 tooling, 3 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | spec | TC-001 | R1-a | table: Next draft writes 「Adjustments」 as the app labels the tool | Batch Edit Room tool bar labels the tool 「Adjustments」 (plural); the table rows write 「Adjustment」. |
| O-2 | finding | TC-043 | R1-b | ticket: PHA262026P0292 | Background Art in Batch Edit: after Undo of a Background ✓ and a second Background › same background › 「All」 › ✓, the two no-subject photos (plain sky / dusk) are no longer left u… |
| O-3 | environment | TC-043 | R1-b | none: Fixture gap handled by generated stand-ins; fixtures.md already says to use the closest photo | No photo on the Pixel 8a is a landscape without a subject: Casebook seascape and HairColor pano are grid test charts and 1_Scene photos are landmarks; the subject detector found s… |
| O-4 | knowledge | TC-010 | R1-b | knowledge: I-088 | Batch Edit 「Adjustments」 › Exposure shows an EV value (a tap at +30 % of the slider's half range reads 「1.07」), not ±100: rows that say 「Exposure +30」 mean any visible Exposure ch… |
| O-5 | tooling | TC-017 | R1-c | none: Worked around: dialog buttons pressed by id (left_button / right_button) | device-android.ts lbl on a dialog button (「Remove」 in the Delete Confirm Dialog, 「Start」 in 「Enhance 4 photos?」) reported 「clicked」 but the dialog stayed open: lbl matched an elem… |
| O-6 | knowledge | TC-030 | R1-c | knowledge: I-089 | Batch AI Enhance on 20.20.0 (Premium, Test Server) enhances every photo of the batch at once (「Enhance 4 photos?」 / 「Processing takes a moment and cannot be canceled once started.… |
| O-7 | spec | TC-046 | R1-c | ebug: ISS-BUX-02 | Only the Adjustments room has the ⓘ (batchInfoBtn 「Help」) at the top left; Crop & Rotate shows ‹ (Cancel) there, and AI Enhance, Filter, Text, Sticker and Background Art show noth… |
| O-8 | knowledge | TC-014 | wrap-up | knowledge: I-090 | The 「Don't show again today」 tick keeps only the date it was ticked on and compares for equality: after ticking on a moved clock (Dec 23, TC-013) and returning to the real date (D… |
| O-9 | spec | TC-013 | wrap-up | none: Agrees with R-052: a removal alone is no edit, so ✓ stays disabled | In a feature room (Adjustments), removing a photo from the room's strip alone leaves ✓ disabled; the room could only be confirmed after an adjustment was made (TC-013 step 5 neede… |
| O-10 | tooling | TC-050 | wrap-up | fixed: TC-050 re-run at the wrap-up and re-recorded Pass | At the phase wrap-up TC-050 was played again (clock moved one day so the Delete Confirm Dialog shows): system Back leaves the page exactly as 「Cancel」 does (dimmed controls, same… |
| O-11 | tooling | - | wrap-up | none: Script gap for the orchestrator (coverage-page.ts should read actions.jsonl); not the app | coverage-page.ts reads only <run>/taps.jsonl; device-android.ts writes actions.jsonl and no taps.jsonl, so the coverage page built at the wrap-up (android/coverage.html) shows 0 p… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R1-a | 0h 28m |
| R1-b | 0h 18m |
| R1-c | 0h 13m |
| **Total** (with the time before the first case and after the last) | 1h 05m |

Wall 1h 05m (2026-12-22T03:05Z → 2026-12-22T04:11Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R1-a | Claude | claude-opus-5-5 | 208 | 0.00 M | 0.21 M | 27.13 M | 0.08 M | 3.36 M |
| R1-b | Claude | claude-opus-5-5 | 116 | 0.00 M | 0.17 M | 13.70 M | 0.05 M | 1.83 M |
| R1-c | Claude | claude-opus-5-5 | 92 | 0.00 M | 0.12 M | 8.65 M | 0.03 M | 1.18 M |
| wrap-up | Claude | claude-opus-5-5 | 47 | 0.00 M | 0.05 M | 10.26 M | 0.03 M | 1.25 M |
| **Total** | Claude | claude-opus-5-5 | 463 | 0.00 M | 0.56 M | 59.74 M | 0.19 M | 7.62 M |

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
| coverage | **not done** | coverage.html built, but coverage-page.ts reads only taps.jsonl and the Android run writes actions.jsonl: 0 presses matched, counts by result only (27 ran, 8 not run, 22 n/a) (O-11) |
| knowledge | done | I-088–I-090 filed; batch KF-001–004 of batch-editing and phase2 promoted to KP-179–182 (new library/phd/knowledge/batch-edit.md), new KP-183–185 (batch AI Enhance no credits, Don't-show-again date equality, dialog buttons by id); KP-131, KP-143 verified 2026-12-22 |
| usage | done | usage.jsonl readings at every segment; run-log usage per segment |
| todo | done | phd android To do refreshed: summary.android.json, 3 versions / 16 steps, 10 AT steps |
| hub | **not done** | Hub: not sent: spawnSync rsync ENOENT (rsync not installed on this Windows computer) |
| storage | done | runs-storage logs + dedupe --apply: 0 MB freed (no unzipped copies, no identical files) |
<!-- /run-tables:wrapup -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (1 recorded: 0.9 min, 0.0 min of it used for other rows, 0%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-030 | 0.9 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->
