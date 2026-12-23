# phd/artwork-recent-task-status (android) — 2026-12-22-r1-pixel8a — report

**Run.** Round 1, first full run of table v1 (23 rows, draft `drafts/20261221-143625`), REQ-003 (user, 2026-12-22: 「用pixel 8a對Artwork: processing tasks shown in Recent進行測試」). One segment, R1-a, 15:55 → 16:27, then the wrap-up. Owner on To do: Willy Wu.

**Build, phone, server, account.** PhotoDirector for Android 20.20.0 (versionCode 90202000, the TR261216-0065 build 20.20.0.v202612161943), installed 2026-12-18 and kept with its data. Google Pixel 8a (42201JEKB02229), Android 16, through Appium / UiAutomator2 on the shared server (port 4724); the S23 was not touched. Test Server. Premium by 「Set to subscriber」 (KP-131) for the run, set back to Free at the end (Mine 「Upgrade to Premium!」). Credits 746 at the start, 668 at the end: 6 AI Headshot tasks (48) and one Image to Video Kling 3.0 5 s (30), all finished; nothing failed or refunded.

**What changed since the last run.** First run of this table. Preparation found no failed task on the account; this run found one after all: an Image to Video task of 2026/12/18 (Kling 4.5 Preview, tile with 「View Detail」, O-1). It stood in for the failed photo task (F-2) in the rows that test the control's rule; rows whose point needs several failed tasks (TC-018) or a tab with only failed tasks stay Blocked.

**Findings.** 13 Pass, 7 Fail (all defect), 3 Blocked (2 defect, 1 test-data), 0 Not run.
- Recent: processing tasks are listed with their 「Processing…」 tile and turn into the finished work in place (TC-002); the 「Failed」 control hides and shows failed tasks, keeps its state across Photo / Video, the viewer and Home (TC-011 – TC-013), is on again on every new visit (TC-014 – TC-016), is disabled in Select mode (TC-020, TC-021), and hiding refills the list with no gaps (TC-018 with one failed task).
- The control is a 「Failed」 switch on its own row, not the 「Show Failed Tasks」 check box at the right of 「Photo」 / 「Video」 (TC-001 → ISS-ART-03).
- No feature tab has the control: all 21 tabs swept (TC-006, TC-007, TC-009, TC-010, TC-017 → ISS-ART-01); TC-019 and TC-022 are Blocked by it.
- Leaving Recent for a feature tab and coming back turns the switch on again (TC-008 → ISS-ART-02).
- Off-case: the 「Image To Video Ready!」 push arrived 90 s after Generate while the tile showed 「Processing…」 for 10 more minutes (O-2 → ISS-ART-04); the closed PHA262026-0090 (fixed in 20.13 by syncing on the push) is back.

**eBug drafts.** `ebugs/2026-12-22-r1/20261222_eBug_drafts_Artwork-Recent-Task-Status-R1_20.20.0.md`: 4 entries (ISS-ART-01…04), all to RD; review page `20261222_eBug_review_Artwork-Recent-Task-Status-R1_20.20.0.html` (TR261216-0065, checked at 600 px: no overflow). Format check 0 errors; dedupe per OS in `dedupe.txt` (no same-OS duplicate; PHA262026-0090 named as related). Nothing filed: filing waits for the user's decisions.

**Observations.** 3 (O-1 environment, O-2 finding → ISS-ART-04, O-3 tooling: recipes `headshot-to-recent`, `to-recent` and helpers `tools/tab-sweep.sh`, `tools/list-scan.sh`). Knowledge parked as I-097 – I-099; the domain-knowledge pass is left to the orchestrator.

**Coverage.** Not built: the table has no control trace (the Figma inventory is owed, `figma-pending.json`).

**AI usage and time.** 37 min wall, 30 min of test time in R1-a; usage per segment in the table below.

**Phone at the end.** App on Mine (Launcher). Debug dialog: Test server on, 「Set to subscriber」 OFF (Free), nothing else changed. Media volume 0. Logcat capture stopped (`pull-logs R1-a --end`). No task in progress.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (23 rows of phase R1)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R1-a | 23 | 13 | 7 | 3 | 0 | 0 | 0 |
| **Total** | 23 | 13 | 7 | 3 | 0 | 0 | 0 |

By disposition: Fail: 7 defect · Blocked: 2 defect, 1 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-001 |  | The failed-task control is a toggle switch labelled 「Failed」 on its own row under 「Photo」/「Video」, not a check box 「Show Failed Tasks」 at the right of the 「Photo」/「Video」 row. |
| Fail | defect | TC-006 |  | The feature tab shows no failed-task control at all: on 「Image to Video」 (the tab of the failed task, F-2v standing in for F-2) there is no 「Show Failed Tasks」 box and no 「Failed」 switch (and no Photo/Video row); only 「… |
| Fail | defect | TC-007 |  | No feature tab shows the failed-task control: swiped the tab bar and tapped all 21 feature tabs in turn (AI Anime Video, AI Art, AI Background, AI Creative Studio, AI Edit Agent, AI Enhance, AI Expand, AI Exposure, AI G… |
| Fail | defect | TC-008 |  | Leaving Recent for a feature tab and coming back turns the 「Failed」 switch back on: the unticked state is not kept within the visit. |
| Fail | defect | TC-009 |  | A feature tab has no failed-task control, so the state cannot be changed there. |
| Fail | defect | TC-010 |  | The feature tab opened from 「All categories」 has no failed-task control and still lists the failed task after it was hidden on Recent. |
| Fail | defect | TC-017 |  | My AI Artwork opened from a feature's History button lands on the feature tab, which has no failed-task box to be ticked. |
| Blocked | defect | TC-019 |  | Depends on the failed-task control on a feature tab, which no feature tab has (TC-007 Fail: none of the 21 tabs shows 「Show Failed Tasks」 or the 「Failed」 switch), so there is nothing to untick on the tab; also no featur… |
| Blocked | defect | TC-022 |  | Depends on the failed-task control on a feature tab, which is missing (TC-007 Fail; TC-006). |
| Blocked | test-data | TC-018 |  | Needs F-3 (several failed tasks among the first screen's entries): the account has one failed task (Image to Video, under 「Video」), no failed photo task. |
<!-- /run-tables:fails -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (7 recorded: 15.2 min, 9.1 min of it used for other rows, 60%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-001 | 0.8 | in-place | 0.0 |  | none planned |
| TC-002 | 0.4 | in-place | 0.1 | TC-001 | none planned |
| TC-005 | 12.2 | left | 9.0 | TC-004, TC-006, TC-007, TC-008, TC-010, TC-011, TC-012, TC-013, TC-014 | none planned |
| TC-023 | 0.4 | in-place | 0.0 |  | none planned |
| TC-023 | 0.4 | in-place | 0.0 |  | none planned |
| TC-003 | 0.5 | in-place | 0.0 |  | none planned |
| TC-003 | 0.4 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (6: 5 determined, 1 not-reached)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | determined |  | R1 (2026-12-22-r1-pixel8a, 20.20.0) |
| Q-2 | determined |  | R1 (2026-12-22-r1-pixel8a, 20.20.0) |
| Q-3 | determined |  | R1 (2026-12-22-r1-pixel8a, 20.20.0) |
| Q-4 | determined |  | R1 (2026-12-22-r1-pixel8a, 20.20.0) |
| Q-5 | determined |  | R1 (2026-12-22-r1-pixel8a, 20.20.0) |
| Q-6 | not-reached |  | R1 (2026-12-22-r1-pixel8a, 20.20.0) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (3: 1 finding, 1 environment, 1 tooling)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | environment | TC-005 | R1-a | none: used as F-2v; fixtures.md to name it | A failed task was on the account after all: Image to Video, 2026/12/18, Kling 4.5 Preview, prompt starting 「CAMERA: Single uninterrupted shot…」 (girl with red horns); its tile sho… |
| O-2 | finding | TC-005 | R1-a | ebug: ISS-ART-04 | Image to Video posted 「Image To Video Ready! · Tap to see your results.」 at 16:02:10, about 90 s after Generate (16:00:43, Kling 3.0, 5 s), while the task's tile in Recent and on… |
| O-3 | tooling | - | wrap-up | fixed: recipes headshot-to-recent / to-recent, tools tab-sweep / list-scan path fix | Recipes and helpers made or fixed this segment: recipes/headshot-to-recent.steps (AI Headshot advice sheet comes up late: added waitfor before 「Continue」 and 「Generate」), recipes/… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R1-a | 0h 30m |
| **Total** (with the time before the first case and after the last) | 0h 39m |

Wall 0h 39m (2026-12-22T07:55Z → 2026-12-22T08:33Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R1-a | Claude | claude-opus-5-5 | 189 | 0.00 M | 0.14 M | 23.54 M | 0.08 M | 2.90 M |
| wrap-up | Claude | claude-opus-5-5 | 71 | 0.00 M | 0.10 M | 17.65 M | 0.04 M | 2.09 M |
| **Total** | Claude | claude-opus-5-5 | 260 | 0.00 M | 0.23 M | 41.19 M | 0.12 M | 4.99 M |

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
| coverage | n/a | no control-trace.json: the Figma inventory is owed (figma-pending.json; use_figma not available to qa1), so coverage-page.ts has no boards to count |
| knowledge | done | I-095–I-099 filed: KP-187–KP-191, KF-001 (new feature folder); KP-163, KP-029, KP-179 updated; O-2 noted on KP-029 as defect ISS-ART-04 |
| usage | done | time and AI usage read and written in the report (run.md › Time and token summary) |
| todo | done | Saved C:\Users\willy_wu\Desktop\Agent\spec-casebook\library\phd\summary.android.json: 3 versions (18 steps), 10 AT steps, by Claude. |
| hub | **not done** | hub.ts push phd/artwork-recent-task-status: not sent: spawnSync rsync ENOENT (no rsync on this Windows machine) |
| storage | done | the feature's run folders cleaned, after the eBug steps: runs-storage.ts logs, then dedupe, each with --apply (AGENTS.md › Storage and git) |
<!-- /run-tables:wrapup -->
