# Run state — MUI MUI: translations from the APK, then a truncation walk per language

Table: library/pdr/ai-music-generator/android/cases.csv
Phases: library/pdr/ai-music-generator/android/drafts/20261222-104217/phases.json MUI
Started: 2026-12-29T01:39:57.897Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-29T02:24:48.403Z · next TC-218 (MUI-CHT-KOR)
{"Fail":1,"Not run":26}

SETUP done, no case recorded. A53 R5CTB22S05Y, 17.1.0 (2612281), Stage, media volume 0, Wi-Fi 17F-QAAPP-2.4G, app en-US, portrait, on the Launcher. Account qau2 CLT, tier Free, 24656 credits (24666 before; one 2-song task -10, ledger 10:19; 3 daily credits not claimed). My AI Music › Generated: 「Dec 29 - Failed」 with 1. and 2. 「Failed song sample, short acoustic guitar tune」 (View Details), 「Dec 29」 with 1. (01:02) and 2. (01:00) 「A calm instrumental piano tune with soft strings, slow and warm」; both finished songs are in Favorite. Never pm clear or delete them. Demo page: OPENS on 2612281 from AI Magic on every entry; capture it in each walk, wait 2 s, id btn_try_it_now, NEVER tick Don't show again. The AI Magic card needs scrollto, then tap 290 1740 (open-generator.steps stops at its AI Storytelling wait). Used up: Music page bubble (bubble-<TAG> for 26 languages, files/bubble.md: English everywhere, not cut); hint 「Your generated music is here!」 (hint-ENU only, closes on a language change). Not used up: Search Music notice, not opened. Launch pages to close: cancel_button, then btn_close. Logs pulled (setup), live logcat capture running.

### 2026-12-29T02:59:48.005Z · next TC-223 (MUI-DEU-PTB)
{"Fail":2,"Pass":4,"Not run":21}

MUI-CHT-KOR done. A53 R5CTB22S05Y, 17.1.0 (2612281), Stage, app language back to the system's en-US (per-app locale empty), portrait (rotation free/default, auto-rotate 1), media volume 0, on the Launcher. Account qau2 CLT, tier Free, 24656 credits unchanged (10:57, nothing generated). Fixture unchanged: 「Dec 29 - Failed」 1. and 2., 「Dec 29」 1. and 2., both favorites; Sort By on Newest. 「Don't show again」 not ticked; Search Music notice still comes back (left with Back). The Music page bubble is used up now. English baseline: ENU-<screen>.png/.txt. Next segments: tools/mui-walk.sh <TC> <code> (parts open form images music land search, about 4 min in all; keep each call under 2 min by giving parts), then look at every capture; it stops by itself where the screen differs; bounds in mui/walk-<TC>.log; CARDX / CARDY set another place for the AI Magic card. Logs pulled MUI-CHT-KOR-20261229-105920; live logcat capture running. Nothing half-done.

### 2026-12-29T03:22:46.064Z · next TC-228 (MUI-NLD-ESM)
{"Fail":3,"Pass":8,"Not run":16}

MUI-DEU-PTB done: TC-223, TC-224, TC-225, TC-227 Pass, TC-226 (RUS) Fail as defect. A53 R5CTB22S05Y, 17.1.0 (2612281), Stage, app language back to the system's en-US (per-app locale empty), portrait (rotation free/default, auto-rotate 1), media volume 0, on the Launcher. Account qau2 CLT, tier not re-read (Free at the last checkpoint), 24656 credits unchanged on every page seen (last 11:21, nothing generated). Fixture unchanged as last seen in TC-227: 「Dec 29 - Failed」 1. and 2., 「Dec 29」 1. and 2., both favorites; Sort By on Newest. 「Don't show again」 not ticked; Search Music notice still comes back (left with Back). Next segments: tools/mui-walk.sh <TC> <code>, about 4 min; languages can be chained in one background command while the captures of the previous one are looked at. Look closely at -menu-language (「Traditional Chinese」 row, not in the page source) and -addmedia-10 (panel text against the Next button): both failed in Russian. Bounds in mui/walk-<TC>.log. Logs pulled MUI-DEU-PTB-20261229-112220; live logcat capture running. Nothing half-done.

### 2026-12-29T03:48:10.264Z · next TC-234 (MUI-ARA-FAR)
{"Fail":6,"Pass":11,"Not run":10}

MUI-NLD-ESM done: TC-230 (THA), TC-232 (HIN), TC-233 (ESM) Pass; TC-228 (NLD), TC-229 (IND), TC-231 (MAY) Fail as defect. A53 R5CTB22S05Y, 17.1.0 (2612281), Stage, app language back to the system's en-US (per-app locale empty), portrait (rotation default, auto-rotate 1), media volume 0, on the Launcher after a plain launch. Account qau2 CLT, tier not re-read, 24656 credits unchanged (log, last 11:46; nothing generated). Fixture unchanged as last seen in TC-233: 「Dec 29 - Failed」 1. and 2., 「Dec 29」 1. and 2., both favorites; Sort By on Newest. 「Don't show again」 not ticked; Search Music notice still comes back (left with Back). Next segments: tools/mui-walk.sh <TC> <code>, about 4 min, then tools/walk-check.py <TC>; look closely at -menu-language (Traditional Chinese row), -addmedia-10 and the landscape title. Logs pulled MUI-NLD-ESM-20261229-114651; live logcat capture running. Nothing half-done.

### 2026-12-29T04:10:14.582Z · next TC-239 (MUI-HEB-UKR)
{"Fail":9,"Pass":13,"Not run":5}

MUI-ARA-FAR done: TC-236 (PLK), TC-237 (TRK) Pass; TC-234 (ARA), TC-235 (VIT), TC-238 (FAR) Fail as defect. A53 R5CTB22S05Y, 17.1.0 (2612281), Stage, app language back to the system's en-US (per-app locale empty), portrait (rotation default, auto-rotate 1), media volume 0, on the Launcher after a plain launch. Account qau2 CLT, tier not re-read, 24656 credits unchanged on every page seen (last 12:07; nothing generated). Fixture unchanged as last seen in TC-238: 「Dec 29 - Failed」 1. and 2., 「Dec 29」 1. and 2., both favorites; Sort By on Newest. 「Don't show again」 not ticked; Search Music notice still comes back (left with Back). Next segment: tools/mui-walk.sh <TC> <code>, about 4 min, then tools/walk-check.py <TC>; look closely at -menu-language (Traditional Chinese row), -addmedia-10, the landscape title and, for Hebrew, the Music page titles (tools/clip-sheet.py TC-239 <out.jpg>). Logs pulled MUI-ARA-FAR-20261229-120934; live logcat capture running. Nothing half-done.

### 2026-12-29T04:33:38.815Z · all recorded
{"Fail":10,"Pass":17}

MUI-HEB-UKR done: TC-239 (HEB), TC-240 (SVE), TC-241 (DAN), TC-242 (NOR) Pass; TC-243 (UKR) Fail as defect. A53 R5CTB22S05Y, 17.1.0 (2612281), Stage, app language back to the system's en-US (per-app locale empty), portrait (rotation free, auto-rotate 1), media volume 0, on the Launcher in English after a plain launch. Account qau2 CLT, tier not re-read, 24656 credits unchanged on every page seen (last 12:31; nothing generated). Fixture unchanged as last seen in TC-243: 「Dec 29 - Failed」 1. and 2., 「Dec 29」 1. and 2., both favorites; Sort By on Newest. 「Don't show again」 not ticked; Search Music notice left with Back. Logs pulled MUI-HEB-UKR-20261229-123323 with --end: the run's last pull, logcat capture not running. No row Not run or Inconclusive; the phase wrap-up is left to its own agent. Nothing half-done.
