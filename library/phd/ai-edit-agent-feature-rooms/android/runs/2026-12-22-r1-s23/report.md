# phd/ai-edit-agent-feature-rooms (android) — 2026-12-22-r1-s23 — report

Phase R1 of table v2 (draft `20261222-094730`, 52 rows), REQ-006 (「請用S23進行測試」). First run of this table. **Phase R1 complete: 25 Pass, 16 Fail, 11 Blocked (8 of them on Q-9, moved from Inconclusive at the user's request, 「改成 Blocked」); wrap-up done.**

## Build, phone, server, account

- PhotoDirector for Android **20.20.0.v202612161943** (versionCode 90202000), TR261216-0065, already on the phone.
- Samsung Galaxy S23 (SM-S9110, RFCW2198L7B), Android 16, USB, Appium / UiAutomator2. Test Server.
- Tier by the debug 「Set to subscriber」 switch (KP-131): Premium for R1-a / R1-b, Free for R1-c. Found Free at the start, left Free.
- Credits: test-card packs only (I-092 → KP-195): 2000 at R1-a (after a 200 pack that was never credited, O-1), then four 500 packs on fake credit UUIDs after app-data clears. Each Google Play sheet showed 「Test card, always approves」 / 「This is a test order, you will not be charged.」
- The daily Agent limit (30 image requests on the Test Server) was hit three times. A UUID or member-token reset did not lift it; only `pm clear` did (O-11, KP-193). History and the fake-UUID balances were lost at each clear.

## Segments

R1-a (24 rows): 10 Pass, 12 Fail, 2 Blocked. R1-b (24 rows, plus two reruns of its room rows; the user chose the second rerun, 「先重跑 12 列」): 12 Pass, 4 Fail, 8 Blocked (question, Q-9; Inconclusive until the user moved them, 「改成 Blocked」). R1-c (4 rows, Free): 3 Pass, 1 Blocked (TC-023, no build older than 20.20.0 here).

## Findings and eBug drafts

`ebugs/2026-12-22-r1/20261222_eBug_drafts_AI-Edit-Agent-Feature-Rooms_20.20.0.md`: **16 entries, 12 to RD and 4 to PM**. The review page is `20261222_eBug_review_AI-Edit-Agent-Feature-Rooms_20.20.0.html` (TRCode TR261216-0065, checked at 600 px). Nothing filed.

- **Way back from a room (S2).** ✕ and system Back in a room opened from the Agent go to the Edit Room, not to the chat. This is contrary to PM Meg Chen's answer #30b8d970b911 (ISS-AFR-01: TC-052, TC-048, TC-007).
- **No discard dialog (ISS-AFR-02).** A change is dropped with no discard dialog (TC-007, TC-049).
- **No ‹ in the room (ISS-AFR-03, PM).** The room has no ‹ although the flow draws one (TC-004).
- **Section titles.** The titles are AI-written and change per reply, and some are Chinese in the English UI (ISS-AFR-04: TC-001, TC-003, TC-012, TC-018, TC-019; Q-13). A room chip can sit inside the GAI section (ISS-AFR-05, O-13). Chips also come in Chinese (ISS-AFR-06, O-7).
- **Quick Actions tab (ISS-AFR-07).** It has no 「AI Edit Agent」 button (TC-009).
- **Image added on return (ISS-AFR-08).** Back in the chat, the edited image is put in the composer as an attachment, against the Q-6 answer (TC-010).
- **New chat after another room (ISS-AFR-09).** The Edit Room's 「AI Edit Agent」 opened a new chat after another room had been opened there (O-15).
- **Chips from the Edit Room entry (ISS-AFR-10, S2).** When the Agent was opened from the Edit Room, room chips land on the Edit Room's Edit tab and the room never opens (TC-047, IllegalStateException).
- **Discard in the Edit Room (ISS-AFR-11, PM).** It returns to the chat, not the Launcher (TC-050, Q-14).
- **Tracking (ISS-AFR-12, PM).** No event tells a room opened from the Agent apart from one opened elsewhere (TC-043, Q-7).
- **Home during 「Thinking...」 (TC-044).** The request fails with 「Network Error」. That failure is the open same-OS ticket **PHA262026-0422** (`dedupe.txt`; ISS-AFR-13 withdrawn). The 7 credits charged for each of the two failed requests were not refunded: **ISS-AFR-14 (S2)**. Credits Details was read at about 15:00 with no refund row. It cannot be re-read now: the 16:29 app-data clear replaced the fake credit UUID those charges were on, and the phone was not driven after the run.
- **Room chips are rare (ISS-AFR-15, PM).** Room chips came on about 1 result in 5, and 8 of the 14 rooms were never offered (Q-9). TC-028, TC-029 and TC-033 – TC-038 are **Blocked (question)** on Q-9: the user chose one rerun, it did not change them, and the user then had them recorded Blocked (「改成 Blocked」) until Q-9 is answered.
- **New photo ignored (ISS-AFR-16, O-8).** A newly attached photo was ignored and the previous result was edited.
- **Stuck on 「Thinking...」 (ISS-AFR-17, O-16).** The chat stayed on 「Thinking...」 for over 10 minutes after the turn completed.

Not raised: Q-12 was determined (✓ opens the room's own Edit Room tab). O-2 is a debug-switch artefact, O-14 was not reproduced, and the environment and knowledge observations went to the knowledge base.

## Knowledge

A domain-knowledge subagent processed the inbox and the observations:

- **New product entries:** KP-192 – KP-198 (Agent chats, limits and costs; only an app-data clear lifts the daily limit; test credit pack delay; test-card packs only; moderation of one test portrait; 20.20.0 suggestion chips; Body Tuner).
- **New feature entries:** KF-001 – KF-006, in the new `ai-edit-agent-feature-rooms/knowledge/`.
- **Corrected or verified:** KP-162 is replaced by KP-192. KP-148 and KP-105 were corrected. KP-137, KP-145 and KP-157 were stamped verified.
- **Inbox:** I-080, I-081, I-082, I-087, I-091, I-092 and I-094 are closed. I-091 was wrong and was corrected by I-094 (→ KP-193).

## Coverage

`android/coverage.html`:

- **Controls:** 7 ran, 3 not run, 13 n/a.
- **Board notes:** 22 ran, 5 not run, 2 n/a.
- **Tap proof:** 0 taps. The run left no `taps.jsonl`, so the page has no tap screenshots.

## Usage

- **Time:** wall 7 h 00 min (10:04 → 17:04), test time 5 h 31 min, idle 1 h 29 min (the daily-limit wait and the time before the rerun).
- **AI usage:** about 15.2 M weighted tokens (Claude Opus 5.5, 888 steps), most of it in R1-b (9.8 M) with its two reruns.
- **Usage card (6.25× seat):** the only readings logged are 5-hour 7 % → 16 % and weekly 63 % → 65 % over R1-a (`runs/usage.jsonl`). No later reading was logged, so the whole-run account figure is not known.

## Phone state at the end

Free (Set to subscriber OFF, Mine 「Upgrade to Premium!」), as found at the start. Debug switches left on: Test server, Support ScreenShot for free user, Get Fake Credit UUID. Credits 381 on the current fake UUID. Volume 0, phone on Mine. Logcat capture stopped with the last pull (`R1-b2-20261222-170359`, `--end`). Nothing was run on the phone in the wrap-up.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (52 rows of phase R1)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R1-a | 24 | 10 | 12 | 2 | 0 | 0 | 0 |
| R1-b | 24 | 12 | 4 | 8 | 0 | 0 | 0 |
| R1-c | 4 | 3 | 0 | 1 | 0 | 0 | 0 |
| **Total** | 52 | 25 | 16 | 11 | 0 | 0 | 0 |

By disposition: Fail: 11 defect, 5 question · Blocked: 10 question, 1 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-001 |  | The reply has no 2 + 2 suggestions: under the single result there is one section 「Explore another style」 with 4 chips, and no 「Want to try something more creative?」 or 「Continue editing in other rooms」 section. |
| Fail | defect | TC-003 |  | The newest result's two sections do not carry the spec's titles: the GAI section reads 「Explore another style」 (spec 「Want to try something more creative?」) and the room section reads 「用其他工具編輯」, Chinese in the English U… |
| Fail | defect | TC-048 |  | System Back in the unchanged room goes to the Edit Room, not back to the chat as 「‹」 should. |
| Fail | defect | TC-007 |  | ✕ in the room with a change shows no discard dialog and goes to the Edit Room, not back to the chat (PM's answer #30b8d970b911: ✕ acts as back; RD still to confirm). |
| Fail | defect | TC-052 |  | ✕ in the unchanged room goes to the Edit Room, not back to the chat (PM's answer #30b8d970b911: ✕ acts as back). |
| Fail | defect | TC-009 |  | The 「Quick Actions」 tab has no 「AI Edit Agent」 button: its first button is 「Auto」 (then Subject, Retouch, Background, Presets). |
| Fail | defect | TC-012 |  | The new single result has no 2 + 2: under 「Result 3」 there is one section 「Try another sketch style」 with 4 chips and no room section. |
| Fail | defect | TC-019 |  | The two-image reply's GAI section is titled 「Explore another look」, not the spec's 「Want to try something more creative?」 (same as TC-001/TC-003); the rest matches. |
| Fail | defect | TC-018 |  | The 4 all-GAI chips are not under 「Want to try something more creative?」: the section title is AI-written and changes per reply (「Explore another style」, 「Explore another direction」, 「Try another style」, and in Chinese… |
| Fail | defect | TC-044 |  | The result never shows: about 5-10 s after the app goes to the background while 「Thinking...」, the request fails with 「Network Error」 「No connection available. |
| Fail | defect | TC-047 |  | From the Edit Room entry a room chip does not open its room: the chat closes and the app shows the Edit Room on its 「Edit」 tab with the result image, for a Beautify chip (twice) and a Filter chip (log 「IllegalStateExcep… |
| Fail | question | TC-004 |  | The room opened by the chip has no 「‹」 top left: only ✕ bottom left and ✓ bottom right (the Edit Room's own Beautify room, opened from its Portrait tab, has no ‹ either), against the row's ‹ top left. |
| Fail | question | TC-049 |  | System Back in the room with a change shows no discard dialog: the change is dropped silently and the app goes to the Edit Room, not the chat. |
| Fail | question | TC-010 |  | The original chat opens, but the image from the Edit Room is put into the composer as an attachment (thumbnail with ✕ above 「Tell AI Edit Agent your requirements」), against Q-6's answer that room edits are not added to… |
| Fail | question | TC-050 |  | After the Edit Room's discard, the app goes back to the chat, not to the Launcher where the flow was first opened (Q-14 assumption from the Q-8 answer). |
| Fail | question | TC-043 |  | No event names the chip tap or the room trip: logcat ([PHD-A] Analytics/UMA, UMAAgentHelper) for the TC-042 trip (10:55:54-10:56:10) has no AIEditAgent_* event and nothing with a chip, room or Agent source. |
| Blocked | question | TC-005 |  | The room has no 「‹」 to tap (TC-004): the Beautify room opened from the chip shows only ✕, undo, redo and ✓, as the Edit Room's own Beautify room. |
| Blocked | question | TC-006 |  | The room has no 「‹」 to tap (TC-004): the Beautify room opened from the chip has only ✕, undo, redo and ✓. |
| Blocked | question | TC-028 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-029 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-033 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-034 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-035 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-036 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-037 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | question | TC-038 |  | Blocked on Q-9 (user, 2026-12-22): which request should bring this row's room chip is not known; the room chip never appeared in two reruns of 3 results each. |
| Blocked | test-data | TC-023 |  | Not run by policy: needs old-build (no PhotoDirector Android build before 20.20.0 on this computer (only 20.20.0.v202612161943 in ~/.spec-agent-v2/android/apks/)) |
<!-- /run-tables:fails -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (5 recorded: 21.3 min, 0.0 min of it used for other rows, 0%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-001 | 5.0 | in-place | 0.0 |  | none planned |
| TC-002 | no end recorded | in-place |  |  | none planned |
| TC-012 | 1.3 | in-place | 0.0 |  | none planned |
| TC-019 | 5.1 | in-place | 0.0 |  | none planned |
| TC-019 | 5.9 | in-place | 0.0 |  | none planned |
| TC-022 | 4.0 | in-place | 0.0 |  | none planned |
| TC-017 | no end recorded | in-place |  |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (5: 4 filed, 1 determined)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-7 | filed |  | R1 (2026-12-22-r1-s23, 20.20.0) |
| Q-9 | filed |  | R1 (2026-12-22-r1-s23, 20.20.0) |
| Q-12 | determined |  | R1 (2026-12-22-r1-s23, 20.20.0) |
| Q-13 | filed |  | R1 (2026-12-22-r1-s23, 20.20.0) |
| Q-14 | filed |  | R1 (2026-12-22-r1-s23, 20.20.0) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (17: 7 finding, 3 knowledge, 5 environment, 1 tooling, 1 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | environment | - | R1-a | knowledge: KP-194 (test credit pack credited late) | Test credit pack bought at R1-a start (Mine › Buy Now › 200 credits NT$540, Play sheet 「Test card, always approves」, adb tap on 1-tap buy): log 「handlePurchaseResponse success … p… |
| O-2 | finding | TC-001 | R1-a | none: debug Set to subscriber sets only the local flag; not raised without a real subscription to check it | With 「Set to subscriber」 ON (Mine 「Hello VIP!」) and 0 credits, the Agent's image request opens 「Upgrade to Premium」 / 「You don't have enough credits to use this feature. |
| O-3 | spec | TC-016 | R1-a | table: no spec states the Edit Room's continue-editing dialog after the round trip: row/question at the next draft; KF-001 | Leaving the Agent chat to the Launcher after an Agent room -> Edit Room -> AI Edit Agent trip shows the Edit Room's 「Do you want to continue editing? |
| O-4 | knowledge | TC-002 | R1-b | ebug: ISS-AFR-04 (untranslated room-section header); chip behaviour in KP-197 | On 20.20.0 a GAI suggestion chip does not send at once: its tap puts the chip's full prompt into the composer and the user sends it with the arrow. |
| O-5 | tooling | TC-010 | R1-b | ebug: ISS-AFR-08 (the composer attachment behind the tooling workaround); KF-006 | After a return from the Edit Room the composer carries the Edit Room image as an attachment, which makes the composer taller and covers the lower chips: a chip tap then lands on t… |
| O-6 | environment | TC-019 | R1-b | knowledge: KP-196 | The server's moderation rejects the 00PHDa_Testing_Material red-haired close-up portrait (log AIEditAgent_Generate_Status generate_status nsfw_failed, errorCode 4000 External Erro… |
| O-7 | finding | TC-017 | R1-b | ebug: ISS-AFR-06 | In an English UI, the reply to a GAI chip's request (chip 「Storybook illustration」 under Result 2, two children watercolor) came back with its suggestion section and all 4 chips i… |
| O-8 | finding | TC-025 | R1-b | ebug: ISS-AFR-16 | In a chat that already held Result 1-4, a new photo attached in the composer (woman at a chess board, Background album) with 「Make it a watercolor painting」 was ignored: the Agent… |
| O-9 | knowledge | TC-029 | R1-b | knowledge: KP-192 | Daily Agent limit reached at 12:07 on the S23 (Premium by Set to subscriber, Test Server): the 27th Agent request of R1-b (after about 30 requests today counting R1-a's) opened 「T… |
| O-10 | environment | - | R1-b | knowledge: KP-148, KP-105, KP-195 | R1-b rerun setup (13:26): daily Agent limit lifted by Settings > About debug dialog 'Rest uuid : RESET' (row under 'Get Fake Credit UUID', which is on) + OK + relaunch; log 'reset… |
| O-11 | knowledge | - | R1-b | knowledge: KP-193 (corrects I-091) | The UUID reset does not lift the AI Edit Agent daily limit on 20.20.0 (contradicts I-091): after 'Rest uuid : RESET' (13:26, new creditSystemUUID 3d67e502-...) and then 'Rest memb… |
| O-12 | environment | - | R1-b | knowledge: KP-192, KP-193 | Second daily-limit reset of R1-b (14:31): 'Today's AI Chats Are Used Up' came on the 31st image request after the 13:38 clear (30 answered: TC-017 1 + TC-025 - TC-034 27 + TC-035… |
| O-13 | finding | TC-026 | R1-b | ebug: ISS-AFR-05 | A room chip can show inside the GAI section with no 「Continue editing in other rooms」 title: TC-038 chat Result 2 (14:52) listed 「Classic black and white」 (iris-action://open-edit… |
| O-14 | finding | TC-040 | R1-c | none: not reproduced on the same image (Edit Room and a retry found the face) | Free user, Beautify room opened from the chip 「柔化眼下陰影」 (Result 2 watercolor portrait): the first 「Auto」 after closing AI Glow Up said 「Please choose another photo. |
| O-15 | finding | TC-040 | R1-c | ebug: ISS-AFR-09 (new chat); chip to Edit tab merged into ISS-AFR-10 | After the chip room's ✕ landed in the Edit Room and Beautify was opened and closed there, the Edit Room's 「AI Edit Agent」 opened a new empty chat, not the chat the chip came from… |
| O-16 | finding | TC-041 | R1-c | ebug: ISS-AFR-17 | Free user's third chat (「Make it a pastel pencil drawing」 on Result 2, sent 15:20:18): the turn completed in the log at 15:21:28 (handleTurnComplete finalState complete, outputs 1… |
| O-17 | environment | - | R1-b | knowledge: KP-192, KP-193 | R1-b second rerun, daily-limit reset (16:27): 「Today's AI Chats Are Used Up」 came on the 17th image request of this segment (16 answered since 15:56: TC-025 2, TC-027 - TC-029 9,… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R1-a | 0h 57m |
| R1-b | 4h 07m |
| R1-c | 0h 27m |
| **Total** (with the time before the first case and after the last) | 5h 31m |

Wall 7h 50m (2026-12-22T02:04Z → 2026-12-22T09:54Z) · idle 2h 19m in 3 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Input | Cache write | Cache read | Output | Weighted |
|---|---|---|---|---|---|---|---|---|
| R1-a | Claude | claude-opus-5-5 | 207 | 0.00 M | 0.29 M | 27.42 M | 0.09 M | 3.54 M |
| R1-b | Claude | claude-opus-5-5 | 565 | 0.00 M | 0.64 M | 79.80 M | 0.24 M | 9.97 M |
| R1-c | Claude | claude-opus-5-5 | 116 | 0.00 M | 0.23 M | 11.67 M | 0.04 M | 1.68 M |
| **Total** | Claude | claude-opus-5-5 | 888 | 0.00 M | 1.17 M | 118.89 M | 0.37 M | 15.18 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | last pull R1-b2-20261222-170359 (--end): live logcat capture stopped; S23 back to Free (Set to subscriber OFF) as found; no phone commands in the wrap-up |
| ebug-drafts | done | ebugs/2026-12-22-r1: 16 entries (12 RD, 4 PM) from 16 Fail, the Blocked/Inconclusive rows behind them and 5 observations; ISS-AFR-13 withdrawn as PHA262026-0422; reconciliation maps every Fail and O-1..O-17; format check 0 errors |
| ebug-dedupe | done | ecl_query dedupe on PhotoDirector Mobile for Android (21 candidates, both name spellings) + pool text search; every open 20.20.0 ticket read: PHA262026-0422 (open) covers TC-044's Network Error, ISS-AFR-13 withdrawn to dedupe.txt; no other duplicate |
| ebug-review-page | done | ebugs/2026-12-22-r1/20261222_eBug_review_AI-Edit-Agent-Feature-Rooms_20.20.0.html: 16 cards, TR261216-0065 prefilled; checked at 600 px with every section open, nothing past the right edge |
| questions | done | question-status.json: Q-12 determined; Q-7, Q-9, Q-13, Q-14 filed (ISS-AFR-12, -15, -04, -11); TC-028/029/033-038 stay Inconclusive under Q-9 |
| coverage | done | android/coverage.html (run 2026-12-22-r1-s23): controls 7 ran, 3 not run, 13 n/a; notes 22 ran, 5 not run, 2 n/a; 0 taps (the run left no taps.jsonl, so no tap proof) |
| knowledge | done | domain-knowledge subagent: added KP-192..KP-198 and KF-001..KF-006; KP-162 replaced by KP-192; KP-148, KP-105 corrected; KP-137/145/157 verified; inbox I-080, I-081, I-082, I-087, I-091, I-092, I-094 closed (I-091 corrected by I-094 -> KP-193) |
| usage | done | report.md › Usage: wall 7h00m, test 5h31m; 15.2 M weighted tokens (888 steps); usage card only R1-a readings (5-hour 7->16%, weekly 63->65%) |
| todo | done | whats-next subagent: saved library/phd/summary.android.json (4 versions, 20 steps, 10 AT steps) |
| hub | done | Hub: not sent: spawnSync rsync ENOENT (rsync not installed on this Windows computer); reported once, not retried |
| storage | done | runs-storage logs --apply: 0 MB freed; dedupe --apply: 0 MB; only run of the feature, no older media to prune |
<!-- /run-tables:wrapup -->
