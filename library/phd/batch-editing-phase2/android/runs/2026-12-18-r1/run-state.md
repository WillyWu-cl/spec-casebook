# Run state — R1 Round 1: first full run of table v2 on 20.20.0.v202612161943 (TR261216-0065 R2, S23)

Table: library/phd/batch-editing-phase2/android/cases.csv
Phases: library/phd/batch-editing-phase2/android/drafts/20261202-162746/phases.json R1
Started: 2026-12-18T10:05:33.332Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-18T10:36:31.563Z · next TC-028 (R1-b)
{"Pass":26,"Fail":3,"Not run":71}

R1-a done (29/29: 26 Pass, 3 Fail defect TC-002/TC-013/TC-018). Build 20.20.0 (90202000) on S23 RFCW2198L7B, Test Server on. Tier Premium: 「Set to subscriber」 turned ON this segment (was Free; Mine 「Hello VIP!」, screenshots tier-*.png); no other debug option changed. Credits 1779 (Mine, 18:07; nothing charged, no AI Enhance run). Media volume 0. Picker album = Set01 (recipe batch-pick.steps Set01 picks 12). 「Don't show again today」 never ticked. One batch save made (TC-009, 11 files in DCIM/PhotoDirector 18:28). App on the Launcher, no batch open. Last log pull logs/R1-a-20261218-183524 (logcat capture restarted by pull-logs, still running for the next segment). No Wi-Fi or phone setting changed.

### 2026-12-18T10:55:55.846Z · next TC-049 (R1-c)
{"Pass":45,"Fail":4,"Not run":51}

R1-b done (20/20: 19 Pass, 1 Fail question TC-041 Reset reach Q-27). Build 20.20.0 (90202000) on S23 RFCW2198L7B, Test Server on. Tier Premium (「Set to subscriber」 ON, Mine 「Hello VIP!」), unchanged. Credits 1779 (Mine, 18:55; nothing charged; one batch AI Enhance of 12 at 18:42, free, then discarded). Media volume 0. Picker album = Set01 (batch-pick.steps Set01). 「Don't show again today」 never ticked. Batch saves: R1-a 1, R1-b 1 (TC-048, 12 files DCIM/PhotoDirector 18:54:21–22, photos 1-2 Warm); no Rate Us dialog yet. A Custom Filter 「Custom 1」 tile now exists in the Filter list (made in TC-043). App on the Launcher, no batch open. Last log pull logs/R1-b-20261218-185525 (capture restarted, still running). No Wi-Fi or phone setting changed. Helper tools/warmth.py added (TC-048). Tooling: lbl matches substrings, press dialog buttons by id left_button/right_button (O-6).

### 2026-12-18T11:24:06.750Z · next TC-081 (R1-d)
{"Pass":71,"Fail":7,"Not run":22}

R1-c done (29/29: 26 Pass, 3 Fail question TC-051, TC-065, TC-074). Build 20.20.0 (90202000) on S23 RFCW2198L7B, Test Server on. Tier Premium (「Set to subscriber」 ON), unchanged; credits not read this segment (nothing charged: Text and Sticker only, no AI). Media volume 0. No batch saved this segment (Rate Us not seen). Text/Sticker ✓ commits through a 「Save changes?」 merge dialog (O-7). Picker album now Set01 (it keeps the last album; Casebook = Section 3 stand-ins, reached through the album dropdown by drags; recipes/batch-pick-s3.steps starts in the picker on Casebook). New gallery file: /sdcard/Pictures/SpecAgentLogo/spec_agent_v2_logo.png (album SpecAgentLogo, first tile in 「All」; KF-002). 「Don't show again today」 never ticked. App on the Launcher, no batch open. Last log pull logs/R1-c-20261218-192310 (capture restarted, still running). No Wi-Fi or phone setting changed. Next TC-081 (R1-d).

### 2026-12-18T11:45:32.168Z · next TC-047 (R1-e)
{"Pass":78,"Fail":13,"Not run":9}

R1-d done (13/13: 6 Pass, 7 Fail: TC-086, TC-094 defect; TC-081, TC-083, TC-087, TC-095 question; wait TC-083 question). Build 20.20.0 (90202000) on S23 RFCW2198L7B, Test Server on. Tier Premium (「Set to subscriber」 ON), unchanged; credits not read (nothing charged: Background Art built-in, Getty stock and template backgrounds are free for Premium). Media volume 0. One 12-photo batch save this segment (TC-087, stock background; 「Saved 12 photos」, no Rate Us). New album /sdcard/Pictures/SpecAgentP2/ (10 Set01 copies + 2 gradient no-subject stand-ins at grid positions 3 and 7, O-13); picker album now SpecAgentP2 (it keeps the last album; Set01 is just above it in the dropdown, below SpecAgentLogo). Batch main-screen Discard Dialog: left_button = 「Keep」, right_button = 「Discard」 (feature rooms: left = Discard, O-10). Do not use scrollto in the Background Art Room (it moves the cutout, O-11). 「Don't show again today」 never ticked. App on the Launcher, no batch open. Last log pull logs/R1-d-20261218-194502 (capture restarted, still running). No Wi-Fi or phone setting changed. Next TC-047 (R1-e, Free tier).

### 2026-12-18T12:07:57.363Z · all recorded
{"Pass":86,"Fail":14}

R1-e done (9/9: 8 Pass, 1 Fail question TC-088). Phase R1 rows all recorded (86 Pass, 14 Fail: 5 defect, 9 question). App data reset by pm clear in TC-026 (logs pulled first): debug dialog now Test server ON, Set to subscriber ON (Premium, Mine 「Hello VIP!」), Support ScreenShot for free user ON; nothing else changed. Credits 1986 after the clear (1779 before, KP-148). 「Don't show again today」 ticked today (TC-026). Phone date auto again (auto_time 1, read back 20:06:39 Dec 18). Media volume 0. Picker album 「All」 after the clear. App on the Launcher, no batch open. Last log pull logs/R1-e-20261218-200721 (--end; logcat not running). No Wi-Fi changed. Next: phase R1 wrap-up.
