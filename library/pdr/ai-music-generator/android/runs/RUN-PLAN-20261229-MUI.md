# Run plan — AI Music Generator Android, MUI phase, Samsung Galaxy A53, 2026-12-29

Approved v1, REQ-009. Phase `MUI` of draft 20261222-104217: 27 rows, TC-217 from the APK and TC-218 to TC-243 one truncation walk per language. Build 17.1.0 (2612281), TR261228-0065 (R3 rebuild). Run folder runs/2026-12-29-mui. Nothing is filed: drafts and review page only.

**Status (2026-12-29): phase MUI complete: 15 Pass, 12 Fail (11 defects, 1 question), 0 Blocked of 27; wrap-up done, To do summary and hub push included. 37 eBugs (ISS-AMG-24 to 60) filed as DRA262612P0308 to P0344.**

## Segments
| Segment | Cases | Status |
|---|---|---|
| MUI-apk | TC-217 | done |
| MUI-CHT-KOR | TC-218 to TC-222 (CHT, CHS, JPN, ESP, KOR) | done |
| MUI-DEU-PTB | TC-223 to TC-227 (DEU, FRA, ITA, RUS, PTB) | done |
| MUI-NLD-ESM | TC-228 to TC-233 (NLD, IND, THA, MAY, HIN, ESM) | done |
| MUI-ARA-FAR | TC-234 to TC-238 (ARA, VIT, PLK, TRK, FAR) | done |
| MUI-HEB-UKR | TC-239 to TC-243 (HEB, SVE, DAN, NOR, UKR) | done |

## Setup
- Only the Samsung A53 SM-A5360, serial R5CTB22S05Y (the run's .serial), Android 15, 1080 × 2400, density 450, font scale 1.1 (the phone's own setting: leave it and name it in every truncation finding). The A55 R5CXA1FBTFJ is on USB too: never touch it. Never stop the shared Appium (4724) or a pages server.
- Build 2612281 from `~/.spec-agent-v2/android/apks/2612281/`, installed with `install -r` over 2612211. Stage config present. Account qau2 CLT, tier Free, 24,266 credits on 2026-12-24.
- Volume 0 before the first test action. No password is ever typed.
- My AI Music is empty on this phone since R2-k. The setup step makes the fixture once, before the first language: at least one finished two-song task, one failed song if a network loss during a generation still leaves one, and two favorites. It is reused by every language: never delete it, no `pm clear` after it.

## One-way state: the Music page bubble
「Start creating with Lyria 3」 shows once per app data. It is captured for all 26 languages in one scripted pass BEFORE the fixture is made (clear the app data, launch in the language, open the Music page, one capture; no sign-in needed), screenshots `bubble-<TAG>`. The walks take the bubble from there and do not look for it again. The Search Music notice comes back after Back: leave it with Back, never 「Try it」 or 「Close」.

## Rules of the walks
- mui.md §2 to §4 holds. Per language: `launch --lang <code>`, `locale status`, then one `texts <TC>-<screen>` per screen; end with `locale reset` or the next language.
- Screens: demo page (it opens on this build, DRA262612P0254 no longer happens: capture it in every language, never tick 「Don't show again」, wait about 2 s before 「Try It Now」), generator page with each tag box, reference images, 「Vocal」 on with both menus and both hints, My AI Music (Generated and Favorite, ⋮, Rename, Delete, Manage, Sort By, View Details), the Search Music notice; generator and My AI Music again in landscape. Dialogs are left with Cancel or Back.
- Bubble results: `files/bubble.md` (setup pass); untranslated strings: `mui/untranslated.md`. The one-time hint 「Your generated music is here!」 was captured in English only (`hint-ENU`): cite it, not reached in the walks.
- Nothing is generated in a walk. Delete is opened and cancelled only.
- The ⋮ sheet and the Sort By panel are not in the page source: judge them from the screenshot (`look`).
- Translation problems (English shown, wrong text) belong to TC-217; a walk names each English string and its screen for that finding. A walk's verdict is truncation, clipping and overlap, and what 「Language」 shows with 「Vocal」 just turned on (R-040). The app names no Arabic or Russian among its 19 song languages (Q-1): record what the field shows.
- Tag names are CMS text: record their language, no verdict on it.
- ARA, FAR, HEB: right-to-left text in the English layout is expected (KP-151).
- Known tickets on these screens (missing 「Report」 P0266, delete dialog text P0268, 「Manage」 P0269, Favorite empty state P0270, sort icon P0272, landscape tag boxes P0273) are not MUI findings; say so when a ticket's behaviour is gone on this build, and never comment on a ticket.
- Doubts go to `mui-doubts.md` (TD-1 on; the APK row starts the list, later segments add to it).
- After the first language, turn the walk into recipes in `../recipes/` (`mui-walk-*.steps`) and play them for the others; check each capture, since label widths move controls.

## Log
- 2026-12-29: plan written, run folder initialised (27 rows Not run).
- 2026-12-29: build zip 480,085,256 bytes, APK and AAB MD5 match the TR; installed with `install -r` on the A53 (versionCode 2612281). `mui.json` android_prefixes = `ai_music_`.
- 2026-12-29: MUI-apk done: TC-217 Fail (defect), 28 Lyria 3 strings untranslated in all 26 languages (`mui/untranslated.md`), no language with a gap of its own, 86 doubts (`mui-doubts.md`). String use read from the APK's layouts and code; the walks confirm it. `mui-strings.ts` does not read plurals: `ai_music_multi_select_songs` was read by hand.
- 2026-12-29: phone setup done on the A53 (no case recorded). Demo page opens on 2612281 (every entry; never tick 「Don't show again」). Bubble captured in 26 languages: English in all, none cut (`files/bubble.md`). Fixture: one two-song task, both songs favorite, one failed two-song task (Wi-Fi off, no charge). Free, 24,656 credits. 「Your generated music is here!」 used up, English capture only (`hint-ENU`).
- 2026-12-29 10:25–11:00: MUI-CHT-KOR done: TC-218, TC-220, TC-221, TC-222 Pass; TC-219 (CHS) Fail as question: 「Language」 shows 「繁体中文」 with 「Vocal」 on, the row expects English (Q-1). No truncation, clipping or overlap in the five languages. English baseline `ENU-<screen>`. 22 of the 28 untranslated strings confirmed on screen in all five languages (bubble included); #8 seen in the English app only, #2, #4, #6, #9 not reachable in a walk, #18 cannot show. Doubts TD-87 to TD-93 added. Next segments: `tools/mui-walk.sh TC-223 de-DE` (recipes `mui-walk-*.steps`).
- 2026-12-29 11:00–11:25: MUI-DEU-PTB done: TC-223 (DEU), TC-224 (FRA), TC-225 (ITA), TC-227 (PTB) Pass; TC-226 (RUS) Fail as defect: 「Китайский (традиц…」 cut in the Language menu, and 「Далее」 covers the end of the Add Media count 「(10/10)」. 「Language」 with 「Vocal」 on: Deutsch, Français, Italiano, Английский, Português, all as expected. The same untranslated strings show in English as in the first five languages. Doubts TD-94 to TD-100 added, TD-13 to TD-35 and TD-86, TD-87 marked with what was seen; O-15 to O-17. Recipes played unchanged. Next: `tools/mui-walk.sh TC-228` (NLD).
- 2026-12-29 11:25–11:55: MUI-NLD-ESM done: TC-230 (THA), TC-232 (HIN), TC-233 (ESM) Pass; Fail as defect: TC-228 (NLD, landscape title shows only 「AI-muziek」), TC-229 (IND, 「Bahasa Tionghoa Tr…」) and TC-231 (MAY, 「Bahasa Cina Tradisi…」) in the Language menu. 「Language」 with 「Vocal」 on: Nederlands, Indonesia, ไทย, Bahasa Melayu, हिंदी, español, all as expected. The same untranslated strings show in English as before. Doubts TD-101 to TD-113 added, TD-36 to TD-50, TD-86 and TD-87 marked with what was seen; O-18 to O-20. Recipes played unchanged; `tools/walk-check.py` added. Next: `tools/mui-walk.sh TC-234` (ARA).
- 2026-12-29 11:49–12:15: MUI-ARA-FAR done: TC-236 (PLK), TC-237 (TRK) Pass; Fail as defect: TC-234 (ARA) and TC-238 (FAR), the Music page titles 「By Theme」 and 「By Mood」 are cut at the bottom, and TC-235 (VIT), 「Tiếng Trung Phồn T…」 in the Language menu. 「Language」 with 「Vocal」 on: الإنجليزية, Tiếng Việt, Polski, ingilizce, فارسی, all as expected. The same untranslated strings show in English as before, with local digits in ARA and FAR. Doubts TD-114 to TD-130 added, TD-51 to TD-69, TD-86 and TD-87 marked with what was seen; O-21 to O-26. Recipes played unchanged; `tools/clip-sheet.py` added for letters cut at the top or bottom (use it for HEB). Next: `tools/mui-walk.sh TC-239` (HEB).
- 2026-12-29 12:11–12:35: MUI-HEB-UKR done: TC-239 (HEB), TC-240 (SVE), TC-241 (DAN), TC-242 (NOR) Pass; TC-243 (UKR) Fail as defect: 「Традиційна китайс…」 in the Language menu. 「Language」 with 「Vocal」 on: עברית, Engelska, Engelsk, Engelsk, Українська, all as expected. The Hebrew Music page titles are whole (tools/clip-sheet.py). The same untranslated strings show in English as before. Doubts TD-131 to TD-144 added, TD-70 to TD-87 marked with what was seen; O-27 to O-30. The first Danish walk stopped on a slow AI Magic tab and was played again whole; recipes unchanged. Logs pulled with `--end`, capture stopped. All 27 rows recorded; next: the phase wrap-up.
- 2026-12-29: wrap-up: TC-230 (THA) and TC-232 (HIN) corrected to Fail after the clip check. eBug batch `../ebugs/2026-12-29-mui/`: 37 drafts, 1 duplicate left off (DRA262611P0375), 35 doubts kept for the user, 17 dropped. Q-27 prepared for PM, not sent. Knowledge KP-311, KP-087, KF-006 corrected, KF-018 to KF-021 new. Nothing filed or commented.
- 2026-12-29 15:40–15:51: eBug batch `../ebugs/2026-12-29-mui/` filed on TR261228-0065 by the user's decision "File all 37": DRA262612P0308 to P0344 (ISS-AMG-24 to 60 in order; 1 S2, 36 S3; 26 PC-Doc, 11 RD; ETHAN_HSU), all files attached, each read back. Dedupe refreshed first: no ticket newer than the drafts' search.
- 2026-12-29 16:03: second eBug batch `../ebugs/2026-12-29-mui-2/` filed on TR261228-0065 by the user's "file all" and "combine them into groups if applicable": DRA262612P0350 to P0354 (ISS-AMG-61 to 65; 4 PC-Doc S3 with the 35 doubts, 1 RD S4 for O-22 and O-28; ETHAN_HSU), 27 files, each read back. O-4 and O-12 held: the Design draws them. No duplicate in the Android pool. Several languages per ticket is for this batch only.
