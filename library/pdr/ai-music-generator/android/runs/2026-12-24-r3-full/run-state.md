# Run state — R3 Round 3: repeat full run of Android v1 on 17.1.0 (2612232, TR261223-0075), Samsung Galaxy A55

Table: library/pdr/ai-music-generator/android/cases.csv
Phases: library/pdr/ai-music-generator/android/drafts/20261222-104217/phases.json R3
Started: 2026-12-24T04:26:40.985Z

## Environment
PowerDirector 17.1.0 (2612232), TR261223-0075. A55 SM-A5560, Android 17, USB R5CXA1FBTFJ. Stage config present, account PDRA (qaapp.pdra), 1,099 credits at 14:03 CST. App English, volume 0. No Pink on Android. The launch promotion was still open at hand-over.

## Checkpoints

### 2026-12-24T06:20:57.182Z · next TC-029 (R3-b)
{"Pass":19,"Fail":34,"Blocked":15,"Not run":148}

R3-a done. App on the AI Music Generator page (opened from AI Magic), form empty, all tag boxes closed, Vocal off, 01:30, 2 songs. No debug toggles on Android. Tier Free (Mine, 14:05), account PDRA, Stage. Balance 1,099 (pill 14:20, logcat totalRemain=1099), nothing charged. No task in progress; My AI Music holds only the TC-160 task (Dec 24, 2 songs, 17.0.0). Volume 0. Logs pulled 14:20 (logs/R3-a-20261224-142017), capture running again. Nothing half-done.

### 2026-12-24T06:35:46.055Z · next TC-049 (R3-c)
{"Pass":35,"Fail":35,"Blocked":16,"Not run":130}

R3-b done. App on the AI Music Generator page (opened from AI Magic), form empty, Vocal off, 01:30, 2 songs. App language English (per-app [en], restored after TC-043 to TC-045). No debug toggles on Android. Tier Free (Mine, 14:34), account PDRA, Stage. Balance 1,099 (pill and logcat totalRemain, 14:35), nothing generated or charged. No task in progress; My AI Music untouched (TC-160 task only). Volume 0. Logs pulled 14:35 (logs/R3-b-20261224-143516), capture running again. Neon pictures not on this phone yet. New recipe open-generator-a55.steps. Nothing half-done.

### 2026-12-24T07:15:22.785Z · next TC-068 (R3-d)
{"Pass":50,"Fail":36,"Blocked":16,"Not run":114}

R3-c done (16 rows run: 15 Pass, 1 Fail TC-056 question; 4 carried Fail). App on the AI Music Generator page (from AI Magic), form empty, Vocal off, 01:30, 2 songs. App language English: use launch --lang en, the plain launch brings Chinese back (O-7). No debug toggles on Android. Tier Free (Mine, 14:36), account PDRA, Stage, network CL-WiFi. Balance 1,099 at the start, 924 at the end (pill, 15:15). This run's own charges: 17 songs, 85 credits, one line each in Credit Details, none failed. The rest is another device on the shared account PDRA (O-4, O-6): from 14:58 to 15:11 21 lines of -5 and 3 refunds of +5, 90 net; all lines add up to the balance 924 at 15:12. Read the balance before each charged row. No task in progress. My AI Music holds one finished pair of this run (TC-049, 01:27 and 01:28) plus the TC-160 pair, and 15 single songs; no failed task, no favorite: a second pair of this run is still needed before R3-g. 「Your generated music is here!」 was shown at 14:39 and is used up. Volume 0. Neon pictures in /sdcard/Pictures/neon-city, first row of Add Media. New recipe add-neon-images-a55.steps; open-generator-a55.steps fixed for a fresh AI Magic tab. New helpers tools/sound-class.swift, task-fields.py, timed-song.sh, ledger-log.py. files/listen.md: TC-058, TC-060 (optional, by ear). Logs pulled 15:12 (logs/R3-c-20261224-151221), capture running again. Nothing half-done.

### 2026-12-24T08:10:18.315Z · next TC-068 (R3-d)
{"Pass":50,"Fail":36,"Blocked":16,"Inconclusive":20,"Not run":94}

R3-d done (20 rows run: 20 Inconclusive, only the singer by ear is open; Hindi TC-084, TC-085 also for a speaker; nothing seen is wrong; do not run them again, they wait for the user on files/listen.md). App on the Launcher, Mine tab (row-a55.sh starts from there). App language English (launch --lang en only). No debug toggles on Android. Tier Free (Mine, 16:11), account PDRA, Stage. Balance 924 at the start, 814 at the end (pill, 16:08): 20 finished songs of this phone 100, two songs of the other device 10, one failed song refunded. No task in progress. My AI Music now also holds 20 single vocal songs and one failed task (TC-074, 15:33, 「Server error」): keep it for the failed-generation and Manage rows. Still one finished pair of this run (TC-049); a second pair is needed before R3-g. No favorite. Volume 0. R3-e: bash <run>/tools/row-a55.sh TC-088 does form, song, play and Credit Details in one call (menu positions of all 19 languages are in tools/music-form-a55.ts; Italian to Portuguese not used yet, each value is read back), tools/analyse-song.sh <name> [--force ms,id] for the last song meanwhile, tools/rec-voice.sh to record, pitch-in-language.py for a language Whisper misnames. Logs pulled 16:08 (logs/R3-d-20261224-160825), capture running again. Nothing half-done.

### 2026-12-24T08:52:44.822Z · next TC-068 (R3-d)
{"Pass":50,"Fail":36,"Blocked":16,"Inconclusive":38,"Not run":76}

R3-e done (18 rows run: 18 Inconclusive, only the singer by ear is open; Malay TC-092, TC-093 also for a speaker; nothing seen is wrong; do not run TC-068 to TC-105 again, they wait for the user on files/listen.md). Next TC-106 (R3-f). App on the Launcher, Mine tab. App language English. No debug toggles on Android. Tier Free (Mine, 16:52), account PDRA, Stage. Balance 814 at the start, 714 at the end (Mine, 16:52): 18 songs of this phone 90, two songs of the other device 10, no refund. No task in progress. My AI Music now also holds 18 more single vocal songs; the failed task (TC-074, 15:33) is kept. Still one finished pair of this run (TC-049); a second pair is needed before R3-g. No favorite. Volume 0. All 19 language positions of tools/music-form-a55.ts are now used and read back. Logs pulled 16:51 (logs/R3-e-20261224-165118), capture running again; each row was recorded after the next one had started, so its by-case window mostly holds the next row's log: search by the press time in the result. Nothing half-done.

### 2026-12-24T09:35:08.120Z · next TC-068 (R3-d)
{"Pass":66,"Fail":36,"Blocked":18,"Inconclusive":38,"Not run":58}

R3-f done (18 rows run: 16 Pass, 2 Blocked; 6 carried). Next R3-g; TC-068 to TC-105 stay Inconclusive until the orchestrator enters the voice-check.py verdicts. App on the Launcher, Mine tab. App language English. No debug toggles on Android. Tier Free (Mine, 17:35), account PDRA, Stage. Balance 714 at the start, 604 at the end (Mine, 17:35): 22 songs of this phone 110, no refund, nothing of the other device. No task in progress. Two finished pairs of this run: 「A calm solo piano melody for a quiet winter evening.」 (TC-168, 17:29, 01:01 and 02:23) and TC-049; also a six-song guitar task (TC-167, 17:28, all finished). No failed task is left: TC-153 deleted the one of TC-074; a new one cannot be forced. No favorite. Volume 0. Logs pulled 17:34 (logs/R3-f-20261224-173429), capture running again. Run only one Whisper check at a time (memory). Nothing half-done.

### 2026-12-24T09:53:06.952Z · next TC-139 (R3-h)
{"Pass":119,"Fail":36,"Blocked":19,"Not run":42}

R3-g done (16 rows run: 15 Pass, 1 Blocked TC-127; 5 carried: 4 Fail, 1 Blocked). Next R3-h. App on the Launcher, Mine tab. App language English. No debug toggles on Android. Tier Free (Mine, 17:52), account PDRA, Stage. Balance 604 at the start, 584 at the end (Mine and Credit Details, 17:52): 4 songs of this phone 20, no refund, nothing of the other device. No task in progress. Top of My AI Music: 「A smooth evening song about city lights in the rain, Jazz」 (TC-156, 17:48, three songs 00:59, 00:58, 00:58), then the TC-168 pair, whose second song (02:23) is now named 「Project 01」, then the six guitar songs of TC-167; the TC-160 legacy pair is at the end, untouched. No failed task, no favorite. Volume 0. Phone recordings of this segment removed from the phone. Logs pulled 17:52 (logs/R3-g-*), capture running again. New finding O-21. Nothing half-done.

### 2026-12-24T10:13:35.363Z · next TC-169 (R3-i)
{"Pass":130,"Fail":39,"Blocked":19,"Not run":28}

R3-h done (14 rows run: 11 Pass, 3 Fail TC-143, TC-144, TC-154; 4 carried Fail). Next R3-i. App on the Launcher, Mine tab, portrait; forced rotation of TC-147 set back (free, default, accelerometer_rotation 1). App language English. No debug toggles on Android. Tier Free, account PDRA, Stage. Balance 584 at the start and at 18:12 (Mine, My Credits): nothing generated. My AI Music: 79 songs, no failed task. Five favorites: 2. Cherry, Mango, 1. Apple (one-song tasks of R3-f), 10. Date (first song of the TC-168 pair, second is Project 01), 1. Banana (first of the three TC-156 songs, top of Generated); Sort By on Newest. TC-167's task has songs 4, 5 and 6 left (1 to 3 deleted by TC-141 and TC-152). The TC-160 legacy pair is at the end, untouched. Volume 0. Logs pulled 18:12 (logs/R3-h-20261224-181255), capture running again. O-21 extended, O-24 new. Nothing half-done.

### 2026-12-24T10:35:54.201Z · next TC-202 (R3-j)
{"Pass":140,"Fail":41,"Blocked":18,"Not run":17}

R3-i done (11 rows run: 9 Pass, 2 Fail TC-183, TC-185, both questions; 4 carried: 3 Fail, 1 Blocked). TC-127 of R3-g finished before it: Pass. Next R3-j. App on the Launcher, Home tab, portrait; rotation set back (free, default, accelerometer_rotation 1, user_rotation 0); editor's Change UI Edit Mode back on Portrait. App language English. No debug toggles on Android. Tier Free, account PDRA, Stage. Balance 584 at the start (Mine), 574 at 18:32 (My Credits, Credit Details: -5 at 18:24 TC-175, -5 at 18:31 TC-177). My AI Music: 81 songs, no failed task; on top the TC-177 song (1. A short instrumental acoustic…, 00:44), then 「Landscape 183」 (TC-175's song, 01:27, renamed by TC-183), then 1. Banana. Five favorites as before: 2. Cherry, Mango, 1. Apple, 10. Date, 1. Banana; Sort By on Newest. The TC-160 legacy pair is at the end, untouched. Search Music not opened; 「Try it」 and 「Close」 not used. File Manager + stays installed, all-files access back to default, notifications denied; the shared copy is deleted from Download. Volume 0. Logs pulled 18:35 (logs/R3-i-20261224-183520), capture running again. Nothing half-done.

### 2026-12-24T10:50:23.775Z · next TC-178 (R3-k)
{"Pass":152,"Fail":41,"Blocked":18,"Not run":5}

R3-j done (12 rows run: 12 Pass; 4 carried: 4 Fail TC-201, TC-205, TC-209, TC-213). Next R3-k. App on the Launcher, Home tab, portrait, English, Stage; tier Free, account PDRA; no debug toggles on Android; volume 0. Balance 574 at the start and at 18:49 (Mine); Credit Details' newest line is 18:31 (TC-177), so nothing was charged in this segment and the other device spent nothing.
MY AI MUSIC (for TC-155, by looking only, 18:48, O-25): 81 songs in 74 tasks, none failed. Every one was made on this phone today: 79 songs (73 tasks) each match a Generate press of this run, and the last pair is the TC-160 legacy task of 12:25:48 made on 17.0.0. No song of another run or device is in the list (list: files/my-ai-music-R3-j.txt; recheck with tools/tasks-vs-run.py). The Music folder on the phone also holds 45 song files of earlier runs (Nov 30 to Dec 22) that are not in the list: count the files before and after a delete-all. After the clear and sign-in list the songs again before TC-155.
ONE-WAY STATES: 「Try it」 of Search Music was tapped (TC-214, as planned), so the notice no longer shows; 「Close」 was not used. The Music page's bubble 「Start creating with Lyria 3」 was shown once at 18:41 and is used up. TC-212 (Close) therefore needs R3-k's app-data clear first, as do TC-066 and TC-067. Nothing was deleted in My AI Music.
PROJECTS: only two on the Project tab, both of this segment: 「Project 12-24」 (colour-bar video) and 「Project 12-24(1)」 (TC-135's song); the clear removes them, no other project is on the phone. Fixture made for this run: /sdcard/Movies/QA-TC440-90s/QA-TC440-90s.mp4 (silent, 01:30). Both Samsung screen recordings pulled and removed from the phone. Logs pulled 18:49 (logs/R3-j-20261224-184951), capture running again. Nothing half-done.

### 2026-12-24T11:04:18.966Z · all recorded
{"Pass":157,"Fail":41,"Blocked":18}

R3-k done, the last segment (5 rows run: 5 Pass TC-178, TC-212, TC-066, TC-067, TC-155; 4 carried: 3 Fail TC-137, TC-120, TC-208, 1 Blocked TC-184). Every row has a result; the phase wrap-up is NOT done (the orchestrator does it). Logs pulled 18:53 (logs/R3-k-preclear-*), then pm clear of the PDRA package only at 18:54, permissions granted again, Stage config kept, Google sign-in to PDRA with no password asked, English. App on the Launcher, Home tab, portrait; rotation set back (free, default, accelerometer_rotation 1); volume 0; tier Free; no debug toggles on Android. Balance 574 at the start, 564 at 19:03 (Mine): two -5 lines at 18:59 (TC-066) and 19:01 (TC-067) in Credit Details, nothing from another device; the daily free credits offer was closed with Back, not claimed.
MY AI MUSIC is empty: the 81 songs were not listed after the clear (O-27, DRA262612P0265), and TC-155 deleted only the 2 songs of this segment. /sdcard/Music/cyberlink: 126 files before the clear, 126 after it, 128 after two songs, 126 after TC-155; only those two songs' files went, no older file changed (files/music-folder-k1 to k4). ONE-WAY STATES used up since the clear: Search Music's notice (Close), Music page bubble (shown), first-song bubble. PROJECT on the phone: one with QA-TC440-90s.mp4, made for TC-212. Replay flows not played: A53 positions and another project name; the same steps were run by hand. Logs pulled 19:04 with --end (logs/R3-k-20261224-190402), capture stopped. Nothing half-done.
