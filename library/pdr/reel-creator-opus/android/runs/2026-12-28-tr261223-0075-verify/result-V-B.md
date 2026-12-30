# Segment V-B: TR261223-0075 bug verification (AI Video Enhance, AI Mini Drama)

Device: Samsung Galaxy A55 (SM-A5560), serial R5CXA1FBTFJ, Android 17, app in English, font scale 1.15.
Build: PowerDirector 17.1.0, versionCode 2612232. Server: Stage (「STAGE」 pill). Account: 「PDRA」, Free at the start, **Pro** from 16:17 (yearly test
subscription bought on a Google Play sheet with 「測試卡片，一律核准」 and 「這是測試用的訂閱項目…你無須真正付費」). Credits: 564 at the start (599 with the
35 trial credits), 89 at the end; no credit pack bought. Time: 2026-12-28 16:06 to 18:10.

| Bug | Verdict | One line |
|---|---|---|
| DRA262611P0117 | OK | 02:31 in all three places; whole-second sources not pushed up |
| DRA262611P0433 | OK | the whole sentence is readable, nothing charged |
| DRA262610P0355 | **Fail** (needs a decision) | scene update from the video room is fixed; the filed steps (edit typed in the chat) still show neither line |
| DRA262610P0356 | OK | download blocked at 6 s, 28 s, 39 s (video room) and 2 min 13 s, no file; the new video saves afterwards |

## DRA262611P0117 — OK
Steps: Launcher › AI Video Enhance › `ve-023001-1080p30` (150.033 s): inline Preview, Selected Length, full-screen player; then whole-second and other sources.
What happened: inline Preview 「00:00/02:31」, Selected Length 「02:31」, full-screen player 「00:07/02:31」. Whole seconds are not pushed up by one:
90.000 s = 「01:30」 in all three places; 3.000 s = 「00:03」 and 1.000 s = 「00:01」 (inline and Selected Length). 3.200 s = 「00:04」 in both.
Evidence: `17.1.0.2612232_DRA262611P0117_01_inline_0231.png`, `…_02_fullscreen_0231.png`, `…_03_whole_second_0130.png`
RD note: preview total rounded down → rounds up like Selected Length. Matches.
Side effects: none seen (total stays 02:31 after the seek knob is moved, 「02:28/02:31」). The Add Media tile of the same video still reads 「02:30」 (not in the fix).

## DRA262611P0433 — OK
Steps: `ve-000100-720p30` (1.000 s, 720p) in Setup, Pro, 「Enhance 1」, Wi-Fi off (phone has no SIM), tapped 「Enhance」 twice, screen-recorded; Wi-Fi back on.
What happened: the page's own message shows the whole sentence on two lines both times: 「No connection available. Check your network connection and then try again.」, about 3 s. Credits 599 before and after; the task list reads 「No Generated Videos」.
Evidence: `17.1.0.2612232_DRA262611P0433_01_offline_toast.png`, `…_02_after_no_charge.png`, `recordings/P0433.mp4`
RD note: system toast cut to two lines on Android 12+ → the page's own toast. Confirmed on Android 17.
Side effects: the message lies over 「Selected Length」 and the thumbnail strip; its light box runs into the white strip, so its lower edge is hard to see and the second line sits right at the strip's top. Still readable.

## DRA262610P0355 — Fail (needs a decision: the RD path is OK, the filed steps are not)
**A. Scene update from the video room (RD's Solution) — met.** Full Edit itself has no Regenerate on a clip that succeeded (clip toolbar to its end, Tools, video room
thumbnails and ⋯, storyboard scene page all looked at). 「Regenerate Clip」 was reached only on a failed scene, so both scenes of a new drama (「Checkmate Recipe」) were made to fail
for real (Wi-Fi off as the clips were sent, not charged): 「Fix scenes」 › 「Edit」 › 「Done」 › 「Regenerate Clip 45」 › Back to chat.
- Scene 1 (17:41:39) and scene 2 (17:48:45): the existing card at once shows 「Updating 1 scene… / Your video will refresh when it's done.」; no new card.
- Scene 2 done (17:56:12): the same card shows 「Your video has been updated.」 with a tick; still there after a download, gone after the video was opened. Leaving the chat was not checked as a way to clear it.
**B. The filed steps, 2 of 2 — not met.** 「In the video, change scene 2 only: …」 › Create storyboard › 「Create the rest of the video (15 sec)」 › Generate, on two dramas (16:51:39 to 16:57:33 and
17:58:41 to 18:05:00). During the update the existing card shows no 「Updating 1 scene…」; afterwards no 「Your video has been updated.」. No new card is added either: the
old card's video is replaced silently (its download gives the new scene), and the chat's end shows only 「Ready for the next episode?」.
**Why Fail:** the Expect Result (both lines) is not met on the filed steps, and what shows is not RD's note either (「still adds a new card, as in the PM spec」). If chat edits are accepted
as out of scope, part A alone is OK.
Evidence: `17.1.0.2612232_DRA262610P0355_03_updating_1_scene.png`, `…_04_video_updated.png`, `…_05_chat_edit_during_no_line.png`, `…_06_chat_edit_after_no_line.png`; also `…_01_full_edit_no_regenerate.png`,
`…_02_chat_edit_end_no_new_card.png`, `…_07_chat_edit_after_bottom.png`; `17.1.0.2612232_DRA262610P0355_log.txt`; `recordings/p0355-*.mp4`
RD note: finished update not recorded → updated line after a Full Edit scene update. Matches A; the new card RD describes for chat edits did not appear.
Side effects: none seen on the lines (two lines, clear of the card and the input box).

## DRA262610P0356 — OK
Steps: 「Sweet Rivalry」 (full video, 2 scenes), chat edit of scene 2, Generate 16:51:39; downloads tapped during the update; folder listed before and after. Repeated on 「Checkmate Recipe」.
What happened: 「Your video is still updating. Try again when it's done.」 and no new file at each tap: chat card 16:51:45 (6 s), 16:52:07 (28 s) and 16:53:52 (2 min 13 s, after the clip was sent
at 16:52:29); video room ⋯ › Download 16:52:18 (39 s). Second drama: chat card 6 s after Generate, same message, no file.
After the update the chat card saved the new video: 19,338,033 B with Leo in the new chef hat (before: 19,367,018 B, no hat). Second drama: 19,333,876 B → 19,355,511 B, scene 2 newly made.
Evidence: `17.1.0.2612232_DRA262610P0356_01_chat_card_first_minute.png`, `…_02_video_room.png`, `…_03_chat_card_later.png`, `17.1.0.2612232_DRA262610P0356_log.txt`; `recordings/u1-*.mp4`
RD note: update seen only about a minute after Generate → blocked from the tap. Matches.
Side effects: none seen. Not checked: downloads during a 「Regenerate Clip」 update (the card has no download icon while a scene is missing).

## Other observations (not filed)
- **「Export Full Video」 is not blocked during an update.** Tapped in the video room at 16:52:27, it saved the old video (`Sweet_Rivalry - 1798447957762.mp4`, 19,367,018 B). The filing notes put this under DRA262610P0192.
- **A failed chat update says nothing.** Second update of 「Sweet Rivalry」 (17:05:37), Wi-Fi off around the moment the clip was sent: log 「credit_check_failed - CreditRemainExpired」; the chat only shows 「Ready for the next episode?」, the old scene stays, not charged.
- A one-scene storyboard was made from 「2 scenes only, 15 seconds in total」. In 「Checkmate Recipe」 the asked-for yellow raincoat is not in the frames looked at (AI content).
- On 「Sweet Rivalry」 the video settings card did not follow the storyboard by itself; it came after 「Create the video」 was typed. On 「Unexpected Duet」 and 「Overnight Growth」 it came by itself (「Checkmate Recipe」 not judged).
- Wi-Fi off for about 90 s and 160 s during a generation, or for 20 s at the download, did not fail it; it finished once the network was back.

## State left
App language English, Wi-Fi on, media volume 0, Stage, app on the Launcher, **Pro** (test subscription, ends by itself), 89 credits. `svc data disable` was also sent for the offline test and undone (no SIM;
`mobile_data` read 1 before and after the undo). New on the phone: dramas 「Sweet Rivalry」, 「Unexpected Duet」, 「Overnight Growth」, 「Checkmate Recipe」 and five MP4 files in `Movies/cyberlink/PowerDirector/Mini Drama/`.
