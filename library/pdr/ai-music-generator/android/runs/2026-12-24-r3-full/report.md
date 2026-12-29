# AI Music Generator on Android — Samsung Galaxy A55, R3

**157 Pass, 41 Fail and 18 Blocked across 216 functional cases** of the approved v1 table (REQ-006), on PowerDirector 17.1.0 build 2612232 (TR261223-0075), 24 December 2026. Samsung Galaxy A55 SM-A5560, Android 17, Stage, Free account PDRA. The 27 MUI cases stay on hold.

- **One new finding:** a song replayed after a tab change plays, but its time stays at 00:00 (ISS-AMG-23, filed as DRA262612P0303).
- **Two known bugs still fail on this build,** although both were in code review on 24 December: unselecting 「Drill」 (TC-028, DRA262612P0257) and the sort icon missing in 「Manage」 (TC-154, DRA262612P0272).
- **40 rows were not run.** They are known failures with open tickets, kept with their earlier result (30 Fail, 10 Blocked).
- **Nine failures are product questions** already raised in round 2, not defects.

See the [run plan](../RUN-PLAN-20261224-R3.md), [results](results.csv), [device checkpoints](run-state.md) and [observations](observations.md).

## Findings and decisions

**ISS-AMG-23, DRA262612P0303, S2, RD.** Play a song in My AI Music, change to 「Favorite」 and back, play the same song: it sounds, but the time, the ring and the waveform stand still. 4 of 4 on 「Generated」, once more on 「Favorite」. No spec text says the time must advance; the Design draws the playing row with a part-filled ring, and the reviewer took that as the requirement (S2, 2026-12-28). Rounds 1 and 2 did not check this, so it is not known whether it is new. The search of the ticket pool found no duplicate. [Draft](../../ebugs/2026-12-24-r3/20261224_eBug_drafts_AI-Music-Generator-R3_17.1.0.md) · [review page](../../ebugs/2026-12-24-r3/20261224_eBug_review_AI-Music-Generator-R3_17.1.0.html) · [existing tickets seen again](../../ebugs/2026-12-24-r3/dedupe.txt). No existing ticket was commented on.

**Not raised.** 「Generated」 reopens at the song that was on top of 「Favorite」 (O-24): S4, no spec covers it. English labels on localized pages (O-3) belong to the MUI rows.

**Known song problems, again on this build.** 25 of the 38 songs of TC-068 to TC-105, asked at 00:30, ran longer than 40 s, and one song of TC-168 reached 02:23 (DRA262612P0260). In seven songs the music goes on after a silent gap of 1.5 to 6.5 s: TC-067, 075, 092, 101, 112, 117 and 167 (DRA262612P0280; the gap in TC-067 was found at the wrap-up). TC-081 is silent for its last 8 s.

**Questions for PM.** The nine failures come down to the same seven decisions as in round 2 ([list](../2026-12-24-r2-full/pm-questions.md), unsent): TC-011, 014, 027, 029, 056, 143, 144, 183 and 185. TC-037 is blocked because the Design has no information icon.

## How the songs were judged

**Voice, by a tool and not by ear.** For TC-068 to TC-105, TC-114 and TC-115 the singer's voice (female or male) was decided by [tools/voice-check.py](tools/voice-check.py), as the user asked in REQ-007. Nobody listened to these songs. All 40 verdicts are clear: the 38 language rows as asked, and TC-114 and TC-115 with the voice of the setting ([values of the 38](files/voice-check.txt); the other two are in their rows of results.csv).

- **How it was checked:** it named 38 of 38 of round 1's songs that the user had confirmed by ear, each time on a language it had not heard in training. A second judge, trained only on spoken voices of known sex and with its cut-off set on round 1, has to agree.
- **Its limits:** it is only for songs of this generator. Music without a singer comes back `unclear`, so singing has to be shown first. On clean synthetic speech it was not reliable: 11 of 14 clips right.

**Language, by the agent from the words.** The speech tool named the other languages. For Hindi (TC-084, TC-085) and Malay (TC-092, TC-093) it was unsure or wrong, so the agent decided from the words. TC-092 is the least certain. No native speaker checked them.

**Sound, measured from recordings and not heard.** That a song plays, stops or sits at the right place on the timeline was read from screen recordings with the phone's sound, compared with the song files.

## What was run, and the comparison with the Galaxy A53

176 rows ran on the A55. The 40 carried rows were last run on the A53 with build 2612211 (37 in round 1, TC-003 to TC-005 in round 2). They say nothing about the A55 or about build 2612232, except where this run saw the same thing in passing (O-27: DRA262612P0265 and DRA262612P0269).

Against round 2 on the A53, one result differs: TC-167 went from Pass to Blocked, because no task failed in part this time. The two rounds differ in phone, Android version and build, so a difference cannot be put down to one of them. The table has not been run on any other phone.

The blocks: 10 carried, TC-037 (question) and 7 without test data (TC-048 needs an account with few credits; TC-161, 164, 165, 166 and 168 need refused or copyrighted content; TC-167 a part-failed task).

## Credits

This phone made 85 finished songs for 425 credits, each matched to its line in Credit Details. One song failed on the server and was refunded (TC-074). The balance went from 1,099 to 564. The other 110 credits were spent by another device on the shared account. The 1,000 credits bought at the start were a Google Play test order, nothing was paid. The five timed tasks of TC-216 took 51.2 s on average from Generate to playing.

## Coverage

The [coverage page](screenshots/coverage.html) of this run alone marks 81 of 94 controls, 4 of 4 inputs and 31 of 34 flow arrows. That includes carried results: 65 controls belong to rows this run ran itself. The counts come from the linked rows, not from tap proof, because the page does not read Android's action log.

## Time and usage

Wall time was 6 h 48 min, 5 h 13 min of it testing. The segment times below count to the moment a result was recorded: the voice verdicts of R3-d and R3-e were entered after R3-f, so their time and AI usage sit in R3-f. The AI figures cover what was in the run's ledger at the wrap-up, and miss most of the wrap-up itself. The account's weekly reading went from 47% to 50% between setup and wrap-up, other work included.

## Phone and wrap-up

App data was cleared once, at 18:54 for R3-k, and the same account signed in again. The run ended with 564 credits, no task in progress, and the log capture ended at 19:04. Recipes and positions for this phone are in `recipes/*-a55.steps`; the A53 replay lists stop on it.

Not done at this wrap-up:

- **Storage:** left to the run's orchestrator. No media was moved.
- **Hub:** no push from the wrap-up. Even the light push sends small copies of the screenshots, and this wrap-up was told to send none.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (216 rows of phase R3)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| R3-a | 33 | 19 | 8 | 6 | 0 | 0 | 10 |
| R3-b | 22 | 16 | 4 | 2 | 0 | 0 | 3 |
| R3-c | 20 | 15 | 5 | 0 | 0 | 0 | 4 |
| R3-d | 20 | 20 | 0 | 0 | 0 | 0 | 0 |
| R3-e | 18 | 18 | 0 | 0 | 0 | 0 | 0 |
| R3-f | 24 | 16 | 1 | 7 | 0 | 0 | 2 |
| R3-g | 21 | 16 | 4 | 1 | 0 | 0 | 5 |
| R3-h | 18 | 11 | 7 | 0 | 0 | 0 | 4 |
| R3-i | 15 | 9 | 5 | 1 | 0 | 0 | 4 |
| R3-j | 16 | 12 | 4 | 0 | 0 | 0 | 4 |
| R3-k | 9 | 5 | 3 | 1 | 0 | 0 | 4 |
| **Total** | 216 | 157 | 41 | 18 | 0 | 0 | 40 |

By disposition: Fail: 32 defect, 9 question · Blocked: 10 defect, 1 question, 7 test-data.
<!-- /run-tables:tally -->

<!-- run-tables:carried (run-log.ts report-tables: do not edit between the markers) -->
## Known failures carried forward (not run on this build)

| Case | Result | eBug (status when read) | Read | Last run in | What that run saw |
|---|---|---|---|---|---|
| TC-001 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page of AI Music Generator never opens: the card leads straight to the generator page. |
| TC-002 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001. |
| TC-003 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-24-r2-full | Blocked by TC-001 (DRA262612P0254). |
| TC-004 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-24-r2-full | Blocked by TC-001 (DRA262612P0254). |
| TC-186 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001: Back on the demo page cannot be tested (Back on the generator page: TC-187). |
| TC-005 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-24-r2-full | Blocked by TC-001 (DRA262612P0254). |
| TC-006 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001: no 「Don’t show again」 to tick. |
| TC-010 | Fail | DRA262612P0255 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | ‹ on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab. |
| TC-187 | Fail | DRA262612P0255 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab; the same as ‹ (TC-010). |
| TC-189 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the larger text view open closes the whole generator page, not just the larger view, and the description is lost: the empty video editor (「Tap to insert media on main track.」) is shown with no leave dia… |
| TC-030 | Fail | DRA262612P0258 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The picked photos are numbered 「1」 and 「2」 in the grid, not 「01」 and 「02」. |
| TC-190 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the 「Language」 menu open leaves the whole AI Music Generator page instead of closing only the menu. |
| TC-046 | Fail | DRA262612P0259 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The shortest length is 00:30, not 00:10. |
| TC-061 | Fail | DRA262612P0259 (Assigned), DRA262612P0260 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The shortest song the build makes is about 30 seconds, not about 10. |
| TC-062 | Fail | DRA262612P0261 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Two of the six songs were the very same recording, both charged, and one was not made. |
| TC-064 | Fail | DRA262612P0262 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Generate does nothing and says nothing when the phone is offline. |
| TC-065 | Fail | DRA262612P0263 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | A song cut off by a network loss is shown as failed but its 5 credits are not returned. |
| TC-163 | Fail | DRA262612P0264 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | A request for a published song is refused with the wrong message: 「View Details」 opens 「An Error Has Occurred」 「Server error. |
| TC-197 | Blocked | DRA262612P0256 (Assigned), DRA262612P0264 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-163: the 「Try Different Content」 dialog could not be opened, because the refused song shows 「An Error Has Occurred」 instead, and TC-161 and TC-164 wait for RD's refused text. |
| TC-126 | Fail | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The ⋮ sheet has no 「Report」: it shows only 「Share」, 「Rename」 and 「Delete」. |
| TC-194 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the ⋮ sheet open closes My AI Music together with the sheet and lands on the generator page; only the sheet should close. 3 of 3 (Back twice, the phone's on-screen Back button once), on songs of two tas… |
| TC-134 | Blocked | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The ⋮ sheet has no 「Report」 on this build (TC-126, Fail), so there is nothing to open or leave. |
| TC-132 | Fail | DRA262612P0268 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The delete dialog's text is not the one the spec gives: it reads 「Songs irretrievable once deleted. |
| TC-196 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the 「Permanently Delete」 dialog open closes My AI Music together with the dialog and lands on the generator page; only the dialog should close. 3 of 3 (Back twice, the phone's on-screen Back button once… |
| TC-138 | Fail | DRA262612P0269 (Assigned), DRA262612P0270 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | 「Manage」 is missing on the empty 「Favorite」 tab instead of being shown dimmed, and the hint has no quotation marks around Favorite. |
| TC-140 | Fail | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | 「Report」 is missing from the ⋮ sheet on 「Favorite」, so three actions are offered instead of four. |
| TC-199 | Fail | DRA262612P0256 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | System Back with the 「Sort By」 panel open closes My AI Music together with the panel and lands on the generator page; only the panel should close. 3 of 3 (Back twice, the phone's on-screen Back button once). |
| TC-148 | Fail | DRA262612P0271 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | With 「Manage」 on, 「Copy & Generate」 stays shown and works, and play is not dimmed. |
| TC-171 | Fail | DRA262612P0273 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | In landscape each open tag box shows only its first tag, stretched wide and cut off at the right, so no other tag can be reached. |
| TC-174 | Fail | DRA262612P0259 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The shortest length in landscape is 00:30, not 00:10 (same as portrait, TC-046, Q-2). |
| TC-179 | Fail | DRA262612P0266 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The ⋮ sheet has no 「Report」, as in portrait (same defect as TC-126). |
| TC-180 | Blocked | DRA262612P0264 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-163: the 「Try Different Content」 dialog cannot be opened; the content-refused task there showed 「An Error Has Occurred」 and the only failed task in the list now is the 01:30 one cut off by airplane mode, w… |
| TC-201 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from Audio › AI Music Generator, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| TC-205 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from AI Magic › AI Music Generator in the editor, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| TC-209 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from the Music library's 「AI Music Generator」 tab, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| TC-213 | Fail | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The demo page never opens from 「Try it」 in Search Music, although it was never turned off on this account; the empty generator page (「Describe your idea」) opens instead (same cause as TC-001): defect. |
| TC-137 | Fail | DRA262612P0265 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | After the app data was cleared and the same account signed in again, My AI Music is empty: the tasks are not listed again, although the page says 「Tasks are stored on the cloud for 1 Year.」. |
| TC-120 | Fail | DRA262612P0269 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | 「Manage」 is missing on the empty 「Generated」 tab instead of being shown dimmed, the same as on the empty 「Favorite」 tab (TC-138). |
| TC-184 | Blocked | DRA262612P0254 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | Blocked by TC-001: the demo page does not open on this build. |
| TC-208 | Fail | DRA262612P0274 (Assigned) | 2026-12-24 | 2026-12-22-r1-full | The bubble 「Start creating with Lyria 3」 does not close when another part of the Music page is tapped; it stays over 「See All」 until the bubble itself is tapped or the page is left. |
<!-- /run-tables:carried -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-001 | carried | The demo page of AI Music Generator never opens: the card leads straight to the generator page. |
| Fail | defect | TC-010 | carried | ‹ on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab. |
| Fail | defect | TC-187 | carried | System Back on the generator page opened from AI Magic lands in an empty video editor (「Tap to insert media on main track.」) instead of the AI Magic tab; the same as ‹ (TC-010). |
| Fail | defect | TC-189 | carried | System Back with the larger text view open closes the whole generator page, not just the larger view, and the description is lost: the empty video editor (「Tap to insert media on main track.」) is shown with no leave dia… |
| Fail | defect | TC-028 |  | Unselecting 「Drill」 also removes the word from inside 「Sexy Drill」 and unselects that tag: DRA262612P0257 (in code review) is not fixed on 2612232. |
| Fail | defect | TC-030 | carried | The picked photos are numbered 「1」 and 「2」 in the grid, not 「01」 and 「02」. |
| Fail | defect | TC-190 | carried | System Back with the 「Language」 menu open leaves the whole AI Music Generator page instead of closing only the menu. |
| Fail | defect | TC-046 | carried | The shortest length is 00:30, not 00:10. |
| Fail | defect | TC-061 | carried | The shortest song the build makes is about 30 seconds, not about 10. |
| Fail | defect | TC-062 | carried | Two of the six songs were the very same recording, both charged, and one was not made. |
| Fail | defect | TC-064 | carried | Generate does nothing and says nothing when the phone is offline. |
| Fail | defect | TC-065 | carried | A song cut off by a network loss is shown as failed but its 5 credits are not returned. |
| Fail | defect | TC-163 | carried | A request for a published song is refused with the wrong message: 「View Details」 opens 「An Error Has Occurred」 「Server error. |
| Fail | defect | TC-126 | carried | The ⋮ sheet has no 「Report」: it shows only 「Share」, 「Rename」 and 「Delete」. |
| Fail | defect | TC-194 | carried | System Back with the ⋮ sheet open closes My AI Music together with the sheet and lands on the generator page; only the sheet should close. 3 of 3 (Back twice, the phone's on-screen Back button once), on songs of two tas… |
| Fail | defect | TC-132 | carried | The delete dialog's text is not the one the spec gives: it reads 「Songs irretrievable once deleted. |
| Fail | defect | TC-196 | carried | System Back with the 「Permanently Delete」 dialog open closes My AI Music together with the dialog and lands on the generator page; only the dialog should close. 3 of 3 (Back twice, the phone's on-screen Back button once… |
| Fail | defect | TC-138 | carried | 「Manage」 is missing on the empty 「Favorite」 tab instead of being shown dimmed, and the hint has no quotation marks around Favorite. |
| Fail | defect | TC-140 | carried | 「Report」 is missing from the ⋮ sheet on 「Favorite」, so three actions are offered instead of four. |
| Fail | defect | TC-199 | carried | System Back with the 「Sort By」 panel open closes My AI Music together with the panel and lands on the generator page; only the panel should close. 3 of 3 (Back twice, the phone's on-screen Back button once). |
| Fail | defect | TC-154 |  | The sort icon disappears when 「Manage」 is on instead of being shown dimmed: DRA262612P0272 is not fixed in 2612232. |
| Fail | defect | TC-148 | carried | With 「Manage」 on, 「Copy & Generate」 stays shown and works, and play is not dimmed. |
| Fail | defect | TC-171 | carried | In landscape each open tag box shows only its first tag, stretched wide and cut off at the right, so no other tag can be reached. |
| Fail | defect | TC-174 | carried | The shortest length in landscape is 00:30, not 00:10 (same as portrait, TC-046, Q-2). |
| Fail | defect | TC-179 | carried | The ⋮ sheet has no 「Report」, as in portrait (same defect as TC-126). |
| Fail | defect | TC-201 | carried | The demo page never opens from Audio › AI Music Generator, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-205 | carried | The demo page never opens from AI Magic › AI Music Generator in the editor, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-209 | carried | The demo page never opens from the Music library's 「AI Music Generator」 tab, although it was never turned off on this account; the generator page opens instead (same cause as TC-001). |
| Fail | defect | TC-213 | carried | The demo page never opens from 「Try it」 in Search Music, although it was never turned off on this account; the empty generator page (「Describe your idea」) opens instead (same cause as TC-001): defect. |
| Fail | defect | TC-137 | carried | After the app data was cleared and the same account signed in again, My AI Music is empty: the tasks are not listed again, although the page says 「Tasks are stored on the cloud for 1 Year.」. |
| Fail | defect | TC-120 | carried | 「Manage」 is missing on the empty 「Generated」 tab instead of being shown dimmed, the same as on the empty 「Favorite」 tab (TC-138). |
| Fail | defect | TC-208 | carried | The bubble 「Start creating with Lyria 3」 does not close when another part of the Music page is tapped; it stays over 「See All」 until the bubble itself is tapped or the page is left. |
| Fail | question | TC-011 |  | Tapping an empty area of the page does not close the keyboard. |
| Fail | question | TC-014 |  | A paste over the limit is neither cut nor refused: the box takes all 5,010 characters and flags them. |
| Fail | question | TC-027 |  | Adding 「Acoustic」 at 4,998 characters takes the description over its 5,000-character limit. |
| Fail | question | TC-029 |  | With no photo picked, Add Media shows no bottom panel: neither 「Upload up to 10 photos (0/10)」 nor 「Next」 is there. |
| Fail | question | TC-056 |  | The app gives no message that the music is ready, so nothing leads to My AI Music from it (Q-5: the spec draws no completion message). |
| Fail | question | TC-143 |  | 「Newest」 sorts by when a song was marked as favorite, not by when it was made, so the song made last (1. |
| Fail | question | TC-144 |  | 「Oldest」 sorts by when a song was marked as favorite, not by when it was made, so the song made last (1. |
| Fail | question | TC-183 |  | In landscape the phone's full-screen keyboard hides the Rename dialog, so 「Cancel」 and 「OK」 cannot be reached while it is open. |
| Fail | question | TC-185 |  | In landscape the Music library has no search box, so the notice of Search Music with 「Try it」 and 「Close」 cannot be shown there. |
| Blocked | defect | TC-002 | carried | Blocked by TC-001. |
| Blocked | defect | TC-003 | carried | Blocked by TC-001 (DRA262612P0254). |
| Blocked | defect | TC-004 | carried | Blocked by TC-001 (DRA262612P0254). |
| Blocked | defect | TC-186 | carried | Blocked by TC-001: Back on the demo page cannot be tested (Back on the generator page: TC-187). |
| Blocked | defect | TC-005 | carried | Blocked by TC-001 (DRA262612P0254). |
| Blocked | defect | TC-006 | carried | Blocked by TC-001: no 「Don’t show again」 to tick. |
| Blocked | defect | TC-197 | carried | Blocked by TC-163: the 「Try Different Content」 dialog could not be opened, because the refused song shows 「An Error Has Occurred」 instead, and TC-161 and TC-164 wait for RD's refused text. |
| Blocked | defect | TC-134 | carried | The ⋮ sheet has no 「Report」 on this build (TC-126, Fail), so there is nothing to open or leave. |
| Blocked | defect | TC-180 | carried | Blocked by TC-163: the 「Try Different Content」 dialog cannot be opened; the content-refused task there showed 「An Error Has Occurred」 and the only failed task in the list now is the 01:30 one cut off by airplane mode, w… |
| Blocked | defect | TC-184 | carried | Blocked by TC-001: the demo page does not open on this build. |
| Blocked | question | TC-037 |  | Not applicable: there is no ⓘ next to 「Import Reference Image(0/10)」 「(Optional)」, neither on the screen nor in the page source, so there is no hint to open (Q-19). |
| Blocked | test-data | TC-048 |  | Not run: the A55 account held 99 credits before the run's top-up and 1,099 after it, more than the highest price (6 songs, 30 credits), and no test account with fewer credits is available. |
| Blocked | test-data | TC-161 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-164 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-165 |  | Not run by policy: needs copyrighted-image (test-data: no image of a well-known copyrighted character provided (user, 2026-12-22)) |
| Blocked | test-data | TC-166 |  | Not run by policy: needs refused-content (test-data: the description / image the content check refuses has to come from RD (table precondition)) |
| Blocked | test-data | TC-168 |  | Blocked by the missing fixture of TC-161 (a description the content check refuses, from RD): no refused task and no 「Try Different Content」 dialog to go on from. |
| Blocked | test-data | TC-167 |  | Blocked: no task failed in part, so a group with failed and finished songs could not be looked at (the row's Notes). |
<!-- /run-tables:fails -->

<!-- run-tables:replay (run-log.ts report-tables: do not edit between the markers) -->
## Replay (54 rows had a replay list)

| What the result says | Rows | Results | Cases |
|---|---|---|---|
| 「Replayed from <run>」: played to the end, judged from its screenshots | 20 | 20 Pass | TC-008, TC-009, TC-188, TC-012, TC-015, TC-016, TC-020, TC-021, TC-022, TC-023, TC-024, TC-025, TC-035, TC-036, TC-038, TC-039, TC-040, TC-042, TC-122, TC-193 |
| 「Replay stopped at step N」: finished by hand | 2 | 2 Pass | TC-013 (step 29), TC-191 (step 42) |
| Had a list, the result names neither: run by hand | 32 | 32 Pass | TC-050, TC-192, TC-157, TC-128, TC-129, TC-130, TC-195, TC-131, TC-158, TC-139, TC-142, TC-145, TC-146, TC-147, TC-141, TC-150, TC-198, TC-151, TC-170, TC-182, TC-202, TC-204, TC-207, TC-210, TC-211, TC-200, TC-214, TC-215, TC-135, TC-178, TC-212, TC-155 |
<!-- /run-tables:replay -->

<!-- run-tables:waits (run-log.ts report-tables: do not edit between the markers) -->
## Generation waits (77 recorded: 63.5 min, 1.4 min of it used for other rows, 2%)

| Generation of | Minutes | How | Minutes used | Rows worked on meanwhile | Planned rows run in it |
|---|---|---|---|---|---|
| TC-049 | 0.7 | in-place | 0.6 | TC-050, TC-051 | none planned |
| TC-053 | 0.7 | in-place | 0.0 |  | none planned |
| TC-192 | 0.8 | left | 0.8 | TC-054 | none planned |
| TC-054 | 0.7 | in-place | 0.0 |  | none planned |
| TC-055 | 4.2 | left | 0.0 |  | none planned |
| TC-056 | 1.4 | left | 0.0 |  | none planned |
| TC-057 | 0.7 | in-place | 0.0 |  | none planned |
| TC-058 | 0.7 | in-place | 0.0 |  | none planned |
| TC-059 | 0.9 | in-place | 0.0 |  | none planned |
| TC-060 | 0.7 | in-place | 0.0 |  | none planned |
| TC-063 | 0.7 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.9 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.8 | in-place | 0.0 |  | none planned |
| TC-216 | 0.9 | in-place | 0.0 |  | none planned |
| TC-068 | 0.8 | in-place | 0.0 |  | none planned |
| TC-069 | 0.8 | in-place | 0.0 |  | none planned |
| TC-070 | 0.7 | in-place | 0.0 |  | none planned |
| TC-071 | 0.8 | in-place | 0.0 |  | none planned |
| TC-072 | 0.8 | in-place | 0.0 |  | none planned |
| TC-073 | 0.8 | in-place | 0.0 |  | none planned |
| TC-074 | 0.7 | in-place | 0.0 |  | none planned |
| TC-074 | 0.8 | in-place | 0.0 |  | none planned |
| TC-075 | 0.8 | in-place | 0.0 |  | none planned |
| TC-076 | 0.9 | in-place | 0.0 |  | none planned |
| TC-077 | 0.8 | in-place | 0.0 |  | none planned |
| TC-078 | 0.8 | in-place | 0.0 |  | none planned |
| TC-079 | 0.7 | in-place | 0.0 |  | none planned |
| TC-080 | 0.8 | in-place | 0.0 |  | none planned |
| TC-081 | 0.7 | in-place | 0.0 |  | none planned |
| TC-082 | 0.8 | in-place | 0.0 |  | none planned |
| TC-083 | 0.8 | in-place | 0.0 |  | none planned |
| TC-084 | 0.8 | in-place | 0.0 |  | none planned |
| TC-085 | 0.8 | in-place | 0.0 |  | none planned |
| TC-086 | 0.8 | in-place | 0.0 |  | none planned |
| TC-087 | 0.8 | in-place | 0.0 |  | none planned |
| TC-088 | 0.8 | in-place | 0.0 |  | none planned |
| TC-089 | 0.8 | in-place | 0.0 |  | none planned |
| TC-090 | 0.8 | in-place | 0.0 |  | none planned |
| TC-091 | 0.7 | in-place | 0.0 |  | none planned |
| TC-092 | 0.7 | in-place | 0.0 |  | none planned |
| TC-093 | 0.7 | in-place | 0.0 |  | none planned |
| TC-094 | 0.8 | in-place | 0.0 |  | none planned |
| TC-095 | 0.8 | in-place | 0.0 |  | none planned |
| TC-096 | 0.8 | in-place | 0.0 |  | none planned |
| TC-097 | 0.8 | in-place | 0.0 |  | none planned |
| TC-098 | 0.8 | in-place | 0.0 |  | none planned |
| TC-099 | 0.8 | in-place | 0.0 |  | none planned |
| TC-100 | 0.8 | in-place | 0.0 |  | none planned |
| TC-101 | 0.8 | in-place | 0.0 |  | none planned |
| TC-102 | 0.7 | in-place | 0.0 |  | none planned |
| TC-103 | 0.7 | in-place | 0.0 |  | none planned |
| TC-104 | 0.8 | in-place | 0.0 |  | none planned |
| TC-105 | 0.8 | in-place | 0.0 |  | none planned |
| TC-106 | 0.8 | in-place | 0.0 |  | none planned |
| TC-107 | 0.7 | in-place | 0.0 |  | none planned |
| TC-108 | 0.8 | in-place | 0.0 |  | none planned |
| TC-109 | 0.8 | in-place | 0.0 |  | none planned |
| TC-110 | 0.8 | in-place | 0.0 |  | none planned |
| TC-111 | 0.8 | in-place | 0.0 |  | none planned |
| TC-112 | 0.8 | in-place | 0.0 |  | none planned |
| TC-113 | 0.8 | in-place | 0.0 |  | none planned |
| TC-114 | 0.8 | in-place | 0.0 |  | none planned |
| TC-115 | 0.8 | in-place | 0.0 |  | none planned |
| TC-116 | 0.8 | in-place | 0.0 |  | none planned |
| TC-117 | 0.8 | in-place | 0.0 |  | none planned |
| TC-118 | 0.8 | in-place | 0.0 |  | none planned |
| TC-119 | 0.8 | in-place | 0.0 |  | none planned |
| TC-167 | 0.8 | in-place | 0.0 |  | none planned |
| TC-168 | 0.8 | in-place | 0.0 |  | none planned |
| TC-156 | 0.7 | in-place | 0.0 |  | none planned |
| TC-159 | 0.7 | in-place | 0.0 |  | none planned |
| TC-175 | 0.8 | in-place | 0.0 |  | none planned |
| TC-177 | 0.7 | in-place | 0.0 |  | none planned |
| TC-066 | 0.8 | in-place | 0.0 |  | none planned |
| TC-067 | 0.9 | in-place | 0.0 |  | none planned |
<!-- /run-tables:waits -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (26: 24 determined, 2 not-reached)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-2 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-3 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-4 | not-reached |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-5 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-6 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-7 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-8 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-9 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-10 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-11 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-12 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-13 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-14 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-15 | not-reached |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-16 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-17 | determined |  | R1 (2026-12-22-r1-full, 17.1.0) |
| Q-18 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-19 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-20 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-21 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-22 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-23 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-24 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-25 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
| Q-26 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53) |
<!-- /run-tables:questions -->

<!-- run-tables:observations (run-log.ts report-tables: do not edit between the markers) -->
## Observations (27: 3 finding, 10 knowledge, 8 environment, 6 tooling)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | tooling | TC-013 | R3-b | knowledge: KP-318 (keyboard positions of the A55). TC-013 was finished by hand. | Replay flow R3-a-02 stopped at step 29 (TC-013): the Enter key is pressed at 985,2175, the A53's position; on this A55 the keyboard's Enter is at 985,2115 and Delete at 993,1964. |
| O-2 | environment | TC-160 | R3-b | none: Setup note, used for TC-155 (O-25). The run plan's setup line about older 17.0.0 songs was wrong. | My AI Music lists only the one task of Dec 24 12:26 (2 songs), not the older 17.0.0 songs the run plan expects: before R3-c everything in the list is the TC-160 task (bears on TC-… |
| O-3 | finding | TC-043 | R3-c | table: MUI rows, on hold. Not raised as an eBug in this run, as in rounds 1 and 2. | In ja-JP, ru-RU and ar-SA these texts of the generator page are still English on 2612232: the placeholder 「Describe the music, Instrumentation, mood, BPM, structure, and lyrics di… |
| O-4 | environment | TC-059 | R3-c | none: Another device on the shared account PDRA (KP-173). This phone's own charges all match. | Two 「AI Music Generator -5」 lines at 14:58 (createTime 14:58:34 and 14:58:35 CST, actionId genaudio_1_music_google_lyria3pro_none) are not from this phone: it had no touch at all… |
| O-5 | knowledge | TC-060 | R3-c | knowledge: KF-002 corrected: one opening took about 100 s, then loaded by itself. Seen once, no eBug. | Contradicts KF-002 (5-35 s): opened from AI Magic at 15:01:17 without an app launch, the page showed the spinner, 「Generate Song」 without a price and an empty Genre panel until 15… |
| O-6 | environment | TC-216 | R3-d | none: Another device on the shared account PDRA (KP-173). Charges were matched by time. | Another device keeps generating on the shared account PDRA during this run: 「AI Music Generator -5」 lines from 14:58 on that match no press of this phone (three at 15:01, several… |
| O-7 | tooling | TC-056 | R3-d | knowledge: KP-317 (now also the A55) and KP-318. open-generator-a55.steps handles the card's place. | On the A55 the plain launch command brought the app back in Chinese (the per-app English is dropped): use launch --lang en. record start then failed with 'killall: screenrecord: N… |
| O-8 | environment | TC-074 | R3-d | none: One server failure, 5 credits returned within 23 s. TC-074 passed on its second song. | One song failed on the server (TC-074, Female, German, press 15:32:59): 「Dec 24 - Failed」 after 43 s, View Details 「An Error Has Occurred / Server error. |
| O-9 | knowledge | TC-068 | R3-e | knowledge: KF-011. The voices were decided by tools/voice-check.py (REQ-007), so nothing is left to listen to. | Fits KF-011, a hint only: inside the words the ten Female songs of TC-068 to TC-087 measure 327 to 467 Hz and the ten Male songs 219 to 294 Hz (median, song-check.ts), with no ove… |
| O-10 | knowledge | TC-086 | R3-e | ticket: DRA262612P0260 (length) and DRA262612P0280 (TC-075, music after a silent gap). TC-081 is silent almost to its end, no music follows. No comment added. | Fits KF-008: 13 of the 20 finished 00:30 songs of TC-068 to TC-087 are longer than 40 s (41.0 to 65.9 s), DRA262612P0260 on 2612232. |
| O-11 | knowledge | TC-074 | R3-e | knowledge: KP-070. tools/row-a55.sh reopens the page when its top line is older than the press. | Credit Details can open on its last list: at 15:36 it lacked the 15:35 charge of TC-074's second song (totalRemain was already 889); opened again, the line was there. tools/row-a5… |
| O-12 | tooling | TC-084 | R3-e | fixed: tools/pitch-in-language.py times the words in the asked language. KF-010 updated. | Whisper called the Hindi song of TC-084 English (en 0.52), so almost no pitch frame fell inside its timed words. tools/pitch-in-language.py times the words in the asked language;… |
| O-13 | environment | TC-081 | R3-e | none: Another device on the shared account PDRA (KP-173). 20 songs of this phone, 100 credits, all matched. | On the shared account PDRA the other device made two songs in this segment: -5 at 15:50:31 and 15:50:32 (genaudio_1_music_google_lyria3pro_none), before this phone's press at 15:5… |
| O-14 | knowledge | TC-103 | R3-f | knowledge: KF-011. The voices were decided by tools/voice-check.py (REQ-007), so nothing is left to listen to. | Fits KF-011, a hint only: inside the words the nine Female songs of TC-088 to TC-105 measure 294 to 391 Hz and the nine Male songs 220 to 369 Hz (median), so here they overlap, un… |
| O-15 | knowledge | TC-101 | R3-f | ticket: DRA262612P0260 (length) and DRA262612P0280 (TC-092, TC-101). No comment added. | Fits KF-008 and KF-015: 12 of the 18 songs of TC-088 to TC-105 asked at 00:30 are longer than 40 s (40.2 to 80.1 s), DRA262612P0260 on 2612232. |
| O-16 | environment | TC-097 | R3-f | none: Another device on the shared account PDRA (KP-173). 18 songs of this phone, 90 credits, all matched. | On the shared account PDRA the other device made two songs in this segment: -5 at 16:31:45 and 16:31:46 (genaudio_1_music_google_lyria3pro_none), before this phone's press at 16:3… |
| O-17 | knowledge | TC-093 | R3-f | knowledge: KF-010 (Malay read as Indonesian; 15 s pieces). | Fits KF-010: Whisper scored both Malay songs as Indonesian (0.95 and 0.76) although the words are Malay ones (kereta, jom, hujung, gelak ketawa), and it wrote almost nothing for T… |
| O-18 | knowledge | TC-109 | R3-g | knowledge: KF-009 (I-416), Q-25. How description and settings weigh is a question for PM. | Fits KF-009 (whether the description or the settings win is not consistent), R3-f on 2612232, one song a row: a description in another language than the setting: setting won (TC-1… |
| O-19 | knowledge | TC-167 | R3-g | ticket: DRA262612P0260 (length). No comment added. | Fits KF-008: a two-song task asked at 00:30 gave 01:01 and 02:23, and the six songs of TC-167, also at 00:30, 00:43 to 01:12 (DRA262612P0260 on 2612232). |
| O-20 | tooling | TC-109 | R3-g | fixed: One Whisper check at a time from then on; song-words.py prints up to 45 lines. KF-010 updated. | Two Whisper checks at once used up the Mac's memory (swap 7.3 of 8 GB) and neither ended in 3 minutes; run one at a time they take well under a minute. tools/song-words.py now pri… |
| O-21 | finding | TC-125 | R3-g | ebug: ISS-AMG-23, filed as DRA262612P0303 (S2, RD) on 2026-12-28, ebugs/2026-12-24-r3/. KF-016. | After changing to 「Favorite」 while a song plays and back to 「Generated」, playing that same song again gives sound but its time stays at 「00:00」 and the ring and waveform do not mo… |
| O-22 | environment | TC-127 | R3-h | fixed: Solved in R3-i: File Manager + (com.alphainventor.filemanager 3.8.5, Google Play) installed on the A55 with the user's go-ahead; it takes the share under 更多 and saves to Downloads. TC-127 is now Pass. | The A55 has no share target that saves an audio file on the phone: the share sheet of a song (also under 「更多」) offers only messaging, cloud and Quick Share apps, and Samsung My Fi… |
| O-23 | tooling | TC-129 | R3-h | knowledge: KP-318 (positions) and KP-317 (recorder bar). | Positions on the A55 differ from the replay flows of the A53: the ⋮ sheet's Share / Rename / Delete are at y 1773 / 1909 / 2044, 「Delete」 of the dialog at 731,1312, the first Add… |
| O-24 | finding | TC-147 | R3-h | none: S4, not filed: no spec covers the list position and nothing is lost (as O-27 of round 1). KF-017. | Going from 「Favorite」 back to 「Generated」 opens the list scrolled to the song that was on top of 「Favorite」, not to the top of 「Generated」 or where it was left: with 「2. |
| O-25 | environment | TC-155 | R3-k | none: Setup note. All 81 songs explained by this run's own presses and the TC-160 pair. | My AI Music on the A55 at 18:48, by looking only: 81 songs in 74 groups, all dated Dec 24, none failed (the whole list scrolled with tools/list-songs-a55.py, and the phone's task… |
| O-26 | tooling | TC-210 | R3-k | fixed: New recipes controls-pass-a55 and samsung-record-a55, both played in this run. KP-318. | The A53 replay flows were not played on the A55 (first photo at y 780, other list and button positions). |
| O-27 | knowledge | TC-137 | wrap-up | ticket: DRA262612P0265 and DRA262612P0269, seen again on 2612232. TC-137 and TC-120 stay carried. KF-004. No comment added. | After the app-data clear of 18:54 and signing in to the same account (PDRA, balance 574 back), My AI Music is empty on 2612232 too: the 81 songs of this run listed at 18:48 did no… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| R3-a | 0h 17m |
| R3-b | 0h 20m |
| R3-c | 0h 36m |
| R3-d | 0h 01m |
| R3-e | 0h 00m |
| R3-f | 2h 22m |
| R3-g | 0h 26m |
| R3-h | 0h 19m |
| R3-i | 0h 16m |
| R3-j | 0h 10m |
| R3-k | 0h 17m |
| **Total** (with the time before the first case and after the last) | 5h 13m |

Wall 6h 48m (2026-12-24T04:23Z → 2026-12-24T11:11Z) · idle 1h 35m in 1 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Uncached input | Cache write | Cache read | Output | Raw tokens | Weighted |
|---|---|---|---|---|---|---|---|---|---|
| R3-a | Claude | claude-opus-5-6 | 56 | 0.00 M | 0.20 M | 7.90 M | 0.03 M | 8,124,714 | 1.17 M |
| R3-b | Claude | claude-opus-5-6 | 66 | 0.00 M | 0.44 M | 10.67 M | 0.04 M | 11,155,127 | 1.82 M |
| R3-c | Claude | claude-opus-5-6 | 69 | 0.00 M | 0.24 M | 11.58 M | 0.05 M | 11,867,419 | 1.70 M |
| R3-d | Claude | claude-opus-5-6 | 5 | 0.00 M | 0.01 M | 0.96 M | 0.00 M | 971,315 | 0.12 M |
| R3-f | Claude | claude-opus-5-6 | 154 | 0.00 M | 0.77 M | 26.47 M | 0.14 M | 27,387,105 | 4.33 M |
| R3-g | Claude | claude-opus-5-6 | 100 | 0.00 M | 0.33 M | 13.64 M | 0.05 M | 14,024,555 | 2.05 M |
| R3-h | Claude | claude-opus-5-6 | 44 | 0.00 M | 0.19 M | 5.71 M | 0.03 M | 5,923,090 | 0.95 M |
| R3-i | Claude | claude-opus-5-6 | 72 | 0.00 M | 0.12 M | 12.92 M | 0.03 M | 13,064,396 | 1.59 M |
| R3-j | Claude | claude-opus-5-6 | 43 | 0.00 M | 0.19 M | 6.35 M | 0.03 M | 6,571,522 | 1.00 M |
| R3-k | Claude | claude-opus-5-6 | 51 | 0.00 M | 0.18 M | 7.21 M | 0.03 M | 7,427,768 | 1.11 M |
| wrap-up | Claude | claude-opus-5-6 | 63 | 0.00 M | 0.73 M | 14.30 M | 0.07 M | 15,100,192 | 2.70 M |
| **Total** | Claude | claude-opus-5-6 | 723 | 0.00 M | 3.41 M | 117.70 M | 0.50 M | 121,617,203 | 18.56 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | Last pull logs/R3-k-20261224-190402 (19:04, capture ended, run plan log); no logcat process of the A55 was running at the wrap-up. The phone itself was not touched by the wrap-up. |
| ebug-drafts | done | ISS-AMG-23 from O-21, filed 2026-12-28 as DRA262612P0303 (S2 by the user's decision, RD). O-24 is S4, not filed. 216 rows and 27 observations reconciled; verify_ebug_drafts and check_ebug_format pass. |
| ebug-dedupe | done | 124 Music Generator tickets and the AI Music ones searched, 37 open on 17.1.0, nearest ones read. No duplicate of ISS-AMG-23. TC-028 and TC-154 still fail on 2612232 under DRA262612P0257 and P0272. Listed in dedupe.txt, no comment added. |
| ebug-review-page | done | One card, two images (one boxed), log excerpt. Looked at in a browser at 600 px with every section open: no overflow. Own server on port 4877, stopped. |
| questions | done | 26 device questions: 24 determined, Q-4 and Q-15 not reached; eight notes extended with what 2612232 showed. The seven PM decisions behind the nine question failures are the same as in the R2 folder's pm-questions.md, all unsent. |
| coverage | done | This run only, screenshots/coverage.html: 81 of 94 controls, 4 of 4 inputs, 31 of 34 arrows by linked rows, carried results included; 65 controls by rows this run ran itself. No tap proof: Android writes actions.jsonl, the page reads taps.jsonl. Opened in a browser: no broken image, no overflow at 1024 px. |
| knowledge | done | I-415 to I-417 processed. New KF-016, KF-017, KP-318; KF-011 now names voice-check.py, KF-002 has the 100 s load; 11 other entries re-verified on 2612232. Check: 333 entries OK. Other sessions' inbox items left alone. |
| usage | done | Time and AI usage in report.md; plan reading at the wrap-up logged in runs/usage.jsonl. |
| todo | done | Saved library/pdr/summary.android.json: 2 versions (15 steps), 9 AT steps, by Claude. Read on the Dashboard in both languages, on an own server (port 4879, stopped). |
| hub | done | hub.ts push pdr/ai-music-generator after the To do refresh; the camera view of TC-036-replay-3 covered first, here and on the hub |
| recipes | done | 25 repeats read. Written during the run: open-generator-a55, controls-pass-a55, rename-song-a55, sort-favorites-a55, samsung-record-a55, add-neon-images-a55. Left: 1-8, 10, 12, 15 are the calls of tools/row-a55.sh, desc-row-a55.sh and vocal-check-a55.sh; 9, 11, 14, 16, 25 are covered by those recipes; 13, 17-19 by credits-from-history and timed-song.sh; 20-24 are too short. |
| storage | done | logs --apply: 0 MB; dedupe --apply: up to 186 MB of identical files cloned. Older runs' media not moved: R1 is the last full run without carried rows and R2 belongs to another session |
<!-- /run-tables:wrapup -->
