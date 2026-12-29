# Observations — 2026-12-24-r3-full

## O-1 · tooling · TC-013 · R3-b
Replay flow R3-a-02 stopped at step 29 (TC-013): the Enter key is pressed at 985,2175, the A53's position; on this A55 the keyboard's Enter is at 985,2115 and Delete at 993,1964. Later flows and recipes that press keyboard keys will stop the same way here.
Evidence: screenshots/TC-013-2.png
Outcome: knowledge — KP-318 (keyboard positions of the A55). TC-013 was finished by hand.

## O-2 · environment · TC-160 · R3-b
My AI Music lists only the one task of Dec 24 12:26 (2 songs), not the older 17.0.0 songs the run plan expects: before R3-c everything in the list is the TC-160 task (bears on TC-155).
Evidence: screenshots/TC-160-1.png
Outcome: none — Setup note, used for TC-155 (O-25). The run plan's setup line about older 17.0.0 songs was wrong.

## O-3 · finding · TC-043 · R3-c
In ja-JP, ru-RU and ar-SA these texts of the generator page are still English on 2612232: the placeholder 「Describe the music, Instrumentation, mood, BPM, structure, and lyrics direction」, 「Vocal」, 「Import Reference Image(0/10)」, 「(Optional)」, 「Add images to shape your music’s style and mood.」, 「Vocal Gender」, 「Language」, 「Generate Song」 and 「Charge 5 credits per song」. Also seen in rounds 1 and 2; the MUI rows are on hold.
Evidence: screenshots/TC-043-5.png screenshots/TC-044-5.png screenshots/TC-045-5.png
Outcome: table — MUI rows, on hold. Not raised as an eBug in this run, as in rounds 1 and 2.

## O-4 · environment · TC-059 · R3-c
Two 「AI Music Generator -5」 lines at 14:58 (createTime 14:58:34 and 14:58:35 CST, actionId genaudio_1_music_google_lyria3pro_none) are not from this phone: it had no touch at all between 14:58:21 (Copy & Generate) and 14:58:35 (the trash icon), its task cache and Music folder hold no task from that minute, and Generate was pressed only at 14:57:23 and 14:59:03. A second device on the shared account PDRA made a two-song task then, so the balance alone (1054 to 1044) does not match this run's charges. Confirms KP-173.
Evidence: screenshots/TC-059-6.png
Outcome: none — Another device on the shared account PDRA (KP-173). This phone's own charges all match.

## O-5 · knowledge · TC-060 · R3-c
Contradicts KF-002 (5-35 s): opened from AI Magic at 15:01:17 without an app launch, the page showed the spinner, 「Generate Song」 without a price and an empty Genre panel until 15:03:00, about 100 s, with ping at 0% loss and 55 ms, and no message. It then loaded by itself. The openings at 14:36, 14:52 and 14:55 took 3-5 s.
Evidence: screenshots/TC-060-1.png screenshots/TC-060-2.png screenshots/TC-060-2b.png screenshots/TC-060-2c.png
Outcome: knowledge — KF-002 corrected: one opening took about 100 s, then loaded by itself. Seen once, no eBug.

## O-6 · environment · TC-216 · R3-d
Another device keeps generating on the shared account PDRA during this run: 「AI Music Generator -5」 lines from 14:58 on that match no press of this phone (three at 15:01, several at 15:02 and 15:06, two at 15:10), some with actionId genaudio_1_music_google_lyria3pro_enable (Vocal on, never used in this segment), and 「Generation failed, credits returned +5」 lines at 15:07. This phone's own charges (one line per press) are all there. Later segments must match charges by time and should read the balance before each charged row: it falls faster than the run spends.
Evidence: screenshots/TC-216-ledger1.png screenshots/TC-216-ledger2.png screenshots/TC-216-ledger3.png screenshots/TC-216-ledger4.png screenshots/TC-216-ledger5.png screenshots/TC-216-ledger6.png
Outcome: none — Another device on the shared account PDRA (KP-173). Charges were matched by time.

## O-7 · tooling · TC-056 · R3-d
On the A55 the plain launch command brought the app back in Chinese (the per-app English is dropped): use launch --lang en. record start then failed with 'killall: screenrecord: No such process' and its file was broken (as KP-317 on the A53), so TC-056 has no recording. TC-052 used the Samsung Screen recorder tile (quick panel, 媒體 sound), which works; its file was pulled and removed from the phone. open-generator-a55.steps now handles the card at the bottom of a fresh AI Magic tab too. New helper tools/sound-class.swift names the instruments of a song offline and tells singing from none, which Whisper cannot (KF-010).
Outcome: knowledge — KP-317 (now also the A55) and KP-318. open-generator-a55.steps handles the card's place.

## O-8 · environment · TC-074 · R3-d
One song failed on the server (TC-074, Female, German, press 15:32:59): 「Dec 24 - Failed」 after 43 s, View Details 「An Error Has Occurred / Server error. Try again to proceed.」, OK. Refunded in full: -5 at 15:33:02, 「Generation failed, credits returned」 +5 at 15:33:25, before the app showed the failure. The failed task is kept on top of its time in My AI Music for the failed-generation and Manage rows (R3-f to R3-h).
Evidence: screenshots/TC-074-failed.png screenshots/TC-074-failed-details.png screenshots/TC-074-failed-ledger.png
Outcome: none — One server failure, 5 credits returned within 23 s. TC-074 passed on its second song.

## O-9 · knowledge · TC-068 · R3-e
Fits KF-011, a hint only: inside the words the ten Female songs of TC-068 to TC-087 measure 327 to 467 Hz and the ten Male songs 219 to 294 Hz (median, song-check.ts), with no overlap. The singers were not heard: the rows stay Inconclusive until the user listens (files/listen.md).
Outcome: knowledge — KF-011. The voices were decided by tools/voice-check.py (REQ-007), so nothing is left to listen to.

## O-10 · knowledge · TC-086 · R3-e
Fits KF-008: 13 of the 20 finished 00:30 songs of TC-068 to TC-087 are longer than 40 s (41.0 to 65.9 s), DRA262612P0260 on 2612232. TC-075 is silent from 30.0 to 31.5 s and then goes on, TC-081 is silent from 51.6 to 59.4 s (KF-015).
Evidence: files/TC-086-1.mp3 files/TC-075-1.mp3 files/TC-081-1.mp3
Outcome: ticket — DRA262612P0260 (length) and DRA262612P0280 (TC-075, music after a silent gap). TC-081 is silent almost to its end, no music follows. No comment added.

## O-11 · knowledge · TC-074 · R3-e
Credit Details can open on its last list: at 15:36 it lacked the 15:35 charge of TC-074's second song (totalRemain was already 889); opened again, the line was there. tools/row-a55.sh reopens the page when its top line is older than the press.
Evidence: screenshots/TC-074-b-ledger.png screenshots/TC-074-b-ledger2.png
Outcome: knowledge — KP-070. tools/row-a55.sh reopens the page when its top line is older than the press.

## O-12 · tooling · TC-084 · R3-e
Whisper called the Hindi song of TC-084 English (en 0.52), so almost no pitch frame fell inside its timed words. tools/pitch-in-language.py times the words in the asked language; use it for the Malay rows too.
Evidence: files/TC-084-metrics.json
Outcome: fixed — tools/pitch-in-language.py times the words in the asked language. KF-010 updated.

## O-13 · environment · TC-081 · R3-e
On the shared account PDRA the other device made two songs in this segment: -5 at 15:50:31 and 15:50:32 (genaudio_1_music_google_lyria3pro_none), before this phone's press at 15:50:52. 924 to 814 = 20 finished songs of this phone (100) and those two (10); the failed song is net 0.
Evidence: screenshots/TC-081-ledger.png
Outcome: none — Another device on the shared account PDRA (KP-173). 20 songs of this phone, 100 credits, all matched.

## O-14 · knowledge · TC-103 · R3-f
Fits KF-011, a hint only: inside the words the nine Female songs of TC-088 to TC-105 measure 294 to 391 Hz and the nine Male songs 220 to 369 Hz (median), so here they overlap, unlike the first half (O-9). TC-097, TC-101 and TC-103 (Male, 346 to 369 Hz) are the ones to listen to first (files/listen.md).
Evidence: files/TC-097-1.mp3 files/TC-101-1.mp3 files/TC-103-1.mp3
Outcome: knowledge — KF-011. The voices were decided by tools/voice-check.py (REQ-007), so nothing is left to listen to.

## O-15 · knowledge · TC-101 · R3-f
Fits KF-008 and KF-015: 12 of the 18 songs of TC-088 to TC-105 asked at 00:30 are longer than 40 s (40.2 to 80.1 s), DRA262612P0260 on 2612232. TC-092 is silent from 29.8 to 32.3 s and TC-101 from 29.6 to 34.0 s, then the music goes on (silencedetect -55 dB, 1 s).
Evidence: files/TC-092-1.mp3 files/TC-101-1.mp3
Outcome: ticket — DRA262612P0260 (length) and DRA262612P0280 (TC-092, TC-101). No comment added.

## O-16 · environment · TC-097 · R3-f
On the shared account PDRA the other device made two songs in this segment: -5 at 16:31:45 and 16:31:46 (genaudio_1_music_google_lyria3pro_none), before this phone's press at 16:32:01. 814 to 714 = 18 songs of this phone (90) and those two (10); no refund, no failed song.
Evidence: screenshots/TC-097-ledger.png
Outcome: none — Another device on the shared account PDRA (KP-173). 18 songs of this phone, 90 credits, all matched.

## O-17 · knowledge · TC-093 · R3-f
Fits KF-010: Whisper scored both Malay songs as Indonesian (0.95 and 0.76) although the words are Malay ones (kereta, jom, hujung, gelak ketawa), and it wrote almost nothing for TC-093 and TC-100 as whole files; cut into 15 s pieces both could be read (cuts added to files/TC-093-words.txt and files/TC-100-words.txt).
Evidence: files/TC-093-words.txt files/TC-100-words.txt
Outcome: knowledge — KF-010 (Malay read as Indonesian; 15 s pieces).

## O-18 · knowledge · TC-109 · R3-g
Fits KF-009 (whether the description or the settings win is not consistent), R3-f on 2612232, one song a row: a description in another language than the setting: setting won (TC-106, TC-107). Own lyrics in another language: setting won, lyrics translated line by line (TC-108, TC-109; R2 sang TC-109 in Chinese). An explicit request for a language: description won (TC-110, TC-112). Singer's gender: setting won (TC-114, TC-115). Singing or lyrics asked with Vocal off: setting won, no voice (TC-116, TC-118). No voice asked with Vocal on: description won (TC-117). Length: setting won (TC-119).
Evidence: files/TC-109-1.mp3 files/TC-109-words.txt
Outcome: knowledge — KF-009 (I-416), Q-25. How description and settings weigh is a question for PM.

## O-19 · knowledge · TC-167 · R3-g
Fits KF-008: a two-song task asked at 00:30 gave 01:01 and 02:23, and the six songs of TC-167, also at 00:30, 00:43 to 01:12 (DRA262612P0260 on 2612232).
Evidence: screenshots/TC-168-done.png screenshots/TC-167-group.png
Outcome: ticket — DRA262612P0260 (length). No comment added.

## O-20 · tooling · TC-109 · R3-g
Two Whisper checks at once used up the Mac's memory (swap 7.3 of 8 GB) and neither ended in 3 minutes; run one at a time they take well under a minute. tools/song-words.py now prints up to 45 lines instead of 14, so all lyrics can be compared.
Outcome: fixed — One Whisper check at a time from then on; song-words.py prints up to 45 lines. KF-010 updated.

## O-21 · finding · TC-125 · R3-g
After changing to 「Favorite」 while a song plays and back to 「Generated」, playing that same song again gives sound but its time stays at 「00:00」 and the ring and waveform do not move (3 of 3: once in the recording, where the sound from 113.5 s to 118.4 s is the song from its start, r 0.999, while every frame reads 00:00; twice more read after 5 s and once after 8 s). Pause and play does not bring it back; playing another song, or leaving and reopening My AI Music, does. 2612232, A55, portrait, no favorite in the list. R3-h (18:03 to 18:05), with six favorites in the list: seen again, 1 of 1. 「1. Banana」 read 00:03 when first played; after 「Favorite」 and back it plays (Android's audio service lists the app's player as started; not listened to, volume 0) but reads 00:00 after 5 s and after 8 s. It happens on 「Favorite」 as well: the same song played there next also stays at 00:00 after 5 s, while 「2. Cherry」 played right after it counts normally (00:03, 00:11).
Evidence: screenshots/TC-125-play2.png screenshots/TC-125-counter-1.png screenshots/TC-125-counter-2.png recordings/TC-123-125-1.mp4 screenshots/O21-1-playing.png screenshots/O21-2-favorite.png screenshots/O21-4-again.png screenshots/O21-5-again.png screenshots/O21-6-favorite-play.png screenshots/O21-7-other.png screenshots/O21-8-paused.png
Outcome: ebug — ISS-AMG-23, filed as DRA262612P0303 (S2, RD) on 2026-12-28, ebugs/2026-12-24-r3/. KF-016.

## O-22 · environment · TC-127 · R3-h
The A55 has no share target that saves an audio file on the phone: the share sheet of a song (also under 「更多」) offers only messaging, cloud and Quick Share apps, and Samsung My Files and Android's Files do not take shares. TC-127 step 3 needs a local target such as the 「File Manager +」 app of the A53; not installed here, since the segment had no go-ahead for a new app.
Evidence: screenshots/TC-127-more.png
Outcome: fixed — Solved in R3-i: File Manager + (com.alphainventor.filemanager 3.8.5, Google Play) installed on the A55 with the user's go-ahead; it takes the share under 更多 and saves to Downloads. TC-127 is now Pass.

## O-23 · tooling · TC-129 · R3-h
Positions on the A55 differ from the replay flows of the A53: the ⋮ sheet's Share / Rename / Delete are at y 1773 / 1909 / 2044, 「Delete」 of the dialog at 731,1312, the first Add Media row at y 780. replay/R3-g-03-a55.steps holds the rename rows with them. The Samsung recorder's floating bar lies over the history and home icons: a press on the history icon stopped the recording once, so reopen the list first or press elsewhere. tools/which-song.py tells which song file a recording holds.
Evidence: replay/R3-g-03-a55.steps tools/which-song.py
Outcome: knowledge — KP-318 (positions) and KP-317 (recorder bar).

## O-24 · finding · TC-147 · R3-h
Going from 「Favorite」 back to 「Generated」 opens the list scrolled to the song that was on top of 「Favorite」, not to the top of 「Generated」 or where it was left: with 「2. Cherry」 on top of 「Favorite」 and 「Generated」 left at its top, it came back at 「2. Cherry」; same with 「1. Apple」 on top. Also seen in round 1 (2612211). No spec covers the list position.
Evidence: screenshots/O21-2-favorite.png screenshots/O21-3-back.png screenshots/TC-143-cherry-off.png screenshots/TC-143-gen.png
Outcome: none — S4, not filed: no spec covers the list position and nothing is lost (as O-27 of round 1). KF-017.

## O-25 · environment · TC-155 · R3-k
My AI Music on the A55 at 18:48, by looking only: 81 songs in 74 groups, all dated Dec 24, none failed (the whole list scrolled with tools/list-songs-a55.py, and the phone's task cache read with tools/tasks-vs-run.py: both 74 tasks and 81 songs). 73 tasks (79 songs) each match one Generate press of this run in waits.jsonl within 7 s; the 74th is the TC-160 legacy pair made on this phone at 12:25:48 on 17.0.0, last in the list. No other song. The run plan's setup line 「Older 17.0.0 songs are in the list too」 is wrong: the list held only that pair at 12:26 and 14:06 too (screenshots g2, TC-160-1). The Music folder holds 45 older files of earlier runs (Nov 30 to Dec 22) that are not in the list.
Evidence: files/my-ai-music-R3-j.txt tools/tasks-vs-run.py tools/list-songs-a55.py screenshots/J-list-top.png screenshots/J-list-end.png screenshots/g2.png
Outcome: none — Setup note. All 81 songs explained by this run's own presses and the TC-160 pair.

## O-26 · tooling · TC-210 · R3-k
The A53 replay flows were not played on the A55 (first photo at y 780, other list and button positions). New for the A55: recipes controls-pass-a55 (played for TC-202, 206, 210, 214) and samsung-record-a55 (played for TC-135). 「lbl Music」 right after Audio opens presses nothing while the menu is still sliding in: wait 1 s, or tap the button.
Outcome: fixed — New recipes controls-pass-a55 and samsung-record-a55, both played in this run. KP-318.

## O-27 · knowledge · TC-137 · wrap-up
After the app-data clear of 18:54 and signing in to the same account (PDRA, balance 574 back), My AI Music is empty on 2612232 too: the 81 songs of this run listed at 18:48 did not come back, by 18:57 nor at 19:03 (TC-137, DRA262612P0265, KF-004 confirmed). The sign-in dialog says 「Your credits and cloud AI tasks are now stored under this account.」 The empty Generated tab again has no 「Manage」 (TC-120, DRA262612P0269). The song files in /sdcard/Music/cyberlink stayed (126 before and after). Both rows stay carried; this is what was seen on this build.
Evidence: screenshots/k-list-after-clear.png screenshots/k-sign3.png screenshots/TC-155-4.png files/music-folder-k1-before-clear.txt files/music-folder-k2-after-clear.txt
Outcome: ticket — DRA262612P0265 and DRA262612P0269, seen again on 2612232. TC-137 and TC-120 stay carried. KF-004. No comment added.
