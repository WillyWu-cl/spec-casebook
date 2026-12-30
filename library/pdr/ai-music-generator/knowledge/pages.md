# Generator page and My AI Music

## KF-001 When the three first-use hints show
- kind: fact · platform: android · use: analysis, run · tags: hint, first-use, reset, search
- source: AI Music Generator Android run 2026-12-22-r1-full O-32, O-37, TC-066, TC-067, TC-208, TC-212, TC-213 / AI Music Generator Android A53 2026-12-24-r2-full TC-066, TC-067, TC-212, TC-214 / AI Music Generator Android A55 2026-12-24-r3-full TC-066, TC-067, TC-212 · verified: 17.1.0 build 2612232 (2026-12-24)

Each needs fresh app data. 「Start creating with Lyria 3」: only the first opening of the Music page, even when nothing closed it. 「Your
generated music is here!」: only the first return to the generator page after the first song; not in the page source, so read it from a
screenshot. Search Music's 「Can't find the right music? Generate one with Google Lyria 3.」: every opening until 「Close」 or 「Try it」 is
tapped, then never. Run the hint rows right after a clear, 「Close」 before 「Try it」 or with a clear between.

## KF-002 The price loads late after a launch
- kind: quirk · platform: android · use: run · tags: price, loading, launch
- source: AI Music Generator Android run 2026-12-22-r1-full O-4, O-8 / AI Music Generator Android A53 2026-12-24-r2-full TC-043 / AI Music Generator Android A55 2026-12-24-r3-full O-5, TC-060 · verified: 17.1.0 build 2612232 (2026-12-24)

After a fresh launch the page shows a spinner and 「Generate Song」 without a price for 5–35 s (longest on slow Wi-Fi); the settings work
meanwhile. Once, opened from AI Magic with no app launch and a good network, it took about 100 s with an empty Genre panel and no message, then
loaded by itself. Wait 2 minutes before calling it a failure. Wait for 「Charge 5 credits per song」 (`tv_credit_hint`) before reading the price.

## KF-003 The 「Generating...」 dialog opens My AI Music by itself at its end
- kind: quirk · platform: android · use: run · tags: dialog, navigation, generating
- source: AI Music Generator Android run 2026-12-22-r1-full O-12, O-38, TC-065, TC-066 / AI Music Generator Android A53 2026-12-24-r2-full TC-066, TC-067, O-9 / AI Music Generator Android A55 2026-12-24-r3-full TC-066 · verified: 17.1.0 build 2612232 (2026-12-24)

Left open, the dialog runs to its end (offline too) and the app opens My AI Music. A tap meant for the history icon then hits the home
icon at the same place and leaves for the AI Magic tab: look before tapping. The new song stays dimmed there for a few seconds, and
「Manage」 is missing until a first song is finished. If the page title loads late, wait for it and check the newest group
before retrying. A failed song lower down can belong to an older task.

## KF-004 Clearing the app data empties My AI Music
- kind: quirk · platform: android · use: run, ebug · tags: my-ai-music, reset, cloud
- source: AI Music Generator Android run 2026-12-22-r1-full O-1, TC-137 / AI Music Generator Android A53 2026-12-24-r2-full TC-009, TC-178, TC-155 / AI Music Generator Android A55 2026-12-24-r3-full O-27 · verified: 17.1.0 build 2612232 (2026-12-24)

After `pm clear` and signing in to the same account the list stayed empty in R1, R2 and R3, although the page says 「Tasks are stored on the cloud
for 1 Year.」 (DRA262612P0265: RD
answered that the list is read from a file in the app's own storage; Propose Wont Fix on 2026-12-24). Judge rows that need old tasks before any clear; the files in Music stay (KP-087).

## KF-005 A ticked failed song dims Share in 「Manage」
- kind: fact · platform: android · use: analysis, run · tags: manage, share, failed
- source: AI Music Generator Android run 2026-12-22-r1-full O-29, TC-149, TC-153 / AI Music Generator Android A53 2026-12-24-r2-full TC-149, TC-153 / AI Music Generator Android A55 2026-12-24-r3-full TC-149, TC-153 · verified: 17.1.0 build 2612232 (2026-12-24)

Share is dimmed as soon as a failed song is ticked, also among finished ones, with no message, so 「Select All」 cannot share while the list
holds one. 19 finished songs ticked together (82 on R3) keep it enabled; delete works either way.

## KF-006 Menus and sheets missing from the page source
- kind: quirk · platform: android · use: run · tags: page-source, menu, sheet, back, tools
- source: AI Music Generator Android run 2026-12-22-r1-full O-21, O-25, TC-190, TC-194, TC-196, TC-199; run-state.md R1-b, R1-d, R1-g / AI Music Generator Android A53 2026-12-29-mui O-9 · verified: 17.1.0 build 2612281 (2026-12-29)

The Vocal Gender and Language menus and their two hints are not in UiAutomator's page source: tap by position from a screenshot. On 2612281 the
⋮ sheet (`layout_more_*`), the delete dialog (`btn_message_*`) and the Sort By panel (`layout_sort_*`) are there with ids; on 2612211 the ⋮ sheet and the
delete dialog were not. `btn_message_positive` is 「OK」 in the error dialog and 「Delete」 in the delete dialog. The 「Rename」 dialog is always there. Close any of them with a tap outside, never system Back, which also leaves the page and
loses the form (drafted ISS-AMG-03).

## KF-007 The expand icon needs about 330 characters on the A53 and A55
- kind: fact · platform: android · use: analysis, run · tags: description, text-box, device
- source: AI Music Generator Android run 2026-12-22-r1-full O-3, TC-015 / AI Music Generator Android A53 2026-12-24-r2-full TC-015, TC-016 / AI Music Generator Android A55 2026-12-24-r3-full TC-015 · verified: 17.1.0 build 2612232 (2026-12-24)

On the SM-A5360, 285 characters fit in six lines and the expand icon appeared at 326. The SM-A5560 behaves the same. Use about 330 characters to test expansion.

## KF-012 Which date should 「Favorite」 use for 「Newest」 and 「Oldest」?
- kind: question · platform: android · use: analysis, run, ebug · tags: favorite, sort, my-ai-music
- source: AI Music Generator Android A53 2026-12-24-r2-full TC-143, TC-144 (I-410, Q-R2-143) / AI Music Generator Android A55 2026-12-24-r3-full TC-143, TC-144 · verified: 17.1.0 build 2612232 (2026-12-24)
- status: disputed: TC-143 and TC-144 expect creation time. R-076 names the orders but leaves the date unspecified. Awaiting PM.

The order followed the latest time each song was added to 「Favorite」. Removing and re-adding only 「2. Cherry」 moved it from fourth
to first under 「Newest」 and last under 「Oldest」. It was still third by creation time among the six songs in 「Generated」. Same on 2612232.

## KF-013 Reading AI Music task status and duration
- kind: howto · platform: android · use: run · tags: ai-music, cache, timing, images
- source: AI Music Generator Android A53 2026-12-24-r2-full O-6, TC-058, TC-216 (I-411, tools/observe-music-timing.py) · verified: 17.1.0 build 2612211 (2026-12-24)

The app's shared files contain `AIMusicGenerator/Cache/ai_music_generator_task_cache.json`. It contains credentials. Never print or export it.
Read only the needed fields of `lyria3Run` in memory, such as `referenceImageCount`, prompt length, `requestedSongCount` and each song's
`status` and `durationMillis`. Task and session creation timestamps coincided. Neither isolates image upload time.

## KF-014 Should the playback counter update during a drag?
- kind: question · platform: android · use: analysis, run · tags: waveform, playback, seek
- source: AI Music Generator Android A53 2026-12-24-r2-full O-21, TC-123 (R-066) / AI Music Generator Android A55 2026-12-24-r3-full TC-123 · verified: 17.1.0 build 2612232 (2026-12-24)

The waveform moved during the drag while the counter stayed at 「00:00」. It jumped to 「00:15」 on release. Same on 2612232.
R-066 leaves live preview during the drag unspecified. Confirm the intended timing with PM.

## KF-016 The playing time stays at 00:00 when a song is replayed after a tab change
- kind: risk · platform: android · use: analysis, run, ebug · tags: my-ai-music, playback, waveform, favorite
- source: AI Music Generator Android A55 2026-12-24-r3-full O-21, TC-125 (I-417, ISS-AMG-23, DRA262612P0303) · verified: 17.1.0 build 2612232 (2026-12-24)

Play a song in My AI Music, change to 「Favorite」 and back to 「Generated」, play the same song: it sounds, but the time stays 「00:00」 and the
ring and waveform stand still (4 of 4; once also when replayed on 「Favorite」). Playing another song, or leaving and reopening the page, cures
it; pause and play does not. Not checked before R3. In a run, read the time before the first tab change, or reopen the page.

## KF-017 「Generated」 opens at the song that was on top of 「Favorite」
- kind: quirk · platform: android · use: run, ebug · tags: my-ai-music, favorite, scroll
- source: AI Music Generator Android run 2026-12-22-r1-full O-27 / AI Music Generator Android A55 2026-12-24-r3-full O-24, TC-147 · verified: 17.1.0 build 2612232 (2026-12-24)

Going back from 「Favorite」 scrolls 「Generated」 to the song on top of 「Favorite」, not to the top or to where it was left. No spec covers it:
S4, not filed in R1 and R3. Scroll to the top before reading the order or tapping by position.

## KF-018 Making a failed song without paying
- kind: howto · platform: android · use: run · tags: failed, network, credits, fixtures
- source: AI Music Generator Android A53 2026-12-29-mui O-6 (inbox I-427) · verified: 17.1.0 build 2612281 (2026-12-29)

Turn Wi-Fi off about 1 s after 「Generate Song」: every song of the task becomes Failed with 「View Details」, nothing is charged (balance and
ledger unchanged), and the songs stay after a relaunch. Tried once, with a two-song task.

## KF-019 The eleventh reference photo is stopped in Add Media
- kind: fact · platform: android · use: analysis, run, ebug · tags: reference-image, add-media, limit, mui, strings
- source: AI Music Generator Android A53 2026-12-29-mui O-11 · verified: 17.1.0 build 2612281 (2026-12-29)

「You can add up to 10 reference photos.」 cannot be brought up: Add Media refuses an eleventh photo with its own message (KP-311), and the form
has no add button once it holds 10. Judge that string from the APK only.

## KF-020 Which texts of the feature come from the CMS
- kind: fact · platform: android · use: run, ebug · tags: mui, cms, tags, music-page, stage
- source: AI Music Generator Android A53 2026-12-29-mui O-24, O-25, O-29, TC-234 – TC-243 · verified: 17.1.0 build 2612281 on Stage (2026-12-29)

The Genre / Mood / Theme names, the Music page tiles and the Search Music keywords are CMS texts, not in the APK. On Stage the generator's tags are
translated in ARA, VIT, PLK, TRK, FAR, HEB, SVE, DAN, NOR and UKR; the tiles and keywords are translated in VIT but English in the other nine. Some tags show the raw
code 「&amp;」 (one each in ARA, PLK, HEB). A wrong tag name is a data fix, with no new build.

## KF-021 The Language menu cuts long names for Traditional Chinese
- kind: risk · platform: android · use: analysis, run, ebug · tags: mui, truncation, vocal, language
- source: AI Music Generator Android A53 2026-12-29-mui O-15, O-19, O-23, O-27 (ISS-AMG-26, 28, 30, 33, 35; DRA262612P0310, P0312, P0314, P0317, P0319) · verified: 17.1.0 build 2612281 (2026-12-29)

The menu's width is fixed, so the name ends in 「…」 in RUS, IND, MAY, VIT and UKR (A53, font scale 1.1); the other 21 languages are whole. The menu
is not in the page source (KF-006): judge it from a screenshot. With 「Vocal」 on, Simplified Chinese starts with Traditional Chinese (Q-27).
