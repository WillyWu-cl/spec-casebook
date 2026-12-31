# AI Music Generator on Android — Samsung Galaxy A53, language check (MUI)

**15 Pass and 12 Fail across the 27 language cases** of the approved v1 table (REQ-009), on PowerDirector 17.1.0 build 2612281 (TR261228-0065), 29 December 2026. Samsung Galaxy A53 SM-A5360, Android 15, font scale 1.1, Stage, Free account qau2 CLT. TC-217 compares the app's texts in the APK; TC-218 to TC-243 walk every screen in one language each.

- **28 texts of the new form are English in all 26 languages** (TC-217). 22 of them were seen on the phone in every language.
- **Ten languages have a cut text** (TC-226, 228 to 232, 234, 235, 238, 243).
- **One failure is a product question:** Simplified Chinese starts with Traditional Chinese as the song language (TC-219).
- **37 eBugs are filed:** ISS-AMG-24 to ISS-AMG-60 are DRA262612P0308 to DRA262612P0344, in the same order, on TR261228-0065 (2026-12-29, [tickets](../../ebugs/2026-12-29-mui/filed_bugcodes.md)).
- **5 more are filed in a second batch:** ISS-AMG-61 to 65 are DRA262612P0350 to P0354 (2026-12-29, [tickets](../../ebugs/2026-12-29-mui-2/filed_bugcodes.md)): the 35 wording doubts and the length label spacing, grouped across languages as the user asked.

See the [run plan](../RUN-PLAN-20261229-MUI.md), [results](results.csv), [device checkpoints](run-state.md), [observations](observations.md) and [eBug drafts](../../ebugs/2026-12-29-mui/20261229_eBug_drafts_AI-Music-Generator-MUI_17.1.0.md).

## Failures by cause

| Cause | Languages | Cases | Draft |
|---|---|---|---|
| 28 texts with no translation | all 26 | TC-217 | ISS-AMG-24 |
| Traditional Chinese cut in the Language menu | RUS, IND, MAY, VIT, UKR | TC-226, 229, 231, 235, 243 | ISS-AMG-26, 28, 30, 33, 35 |
| 「Далее」 covers the end of the photo count in Add Media | RUS | TC-226 | ISS-AMG-26 |
| The landscape title drops 「generator」 | NLD | TC-228 | ISS-AMG-27 |
| Music page heading Personal Library cut at the top | THA, HIN | TC-230, 232 | ISS-AMG-29, 31 |
| Music page titles By Theme and By Mood cut at the bottom | ARA, FAR | TC-234, 238 | ISS-AMG-32, 34 |
| Simplified Chinese starts with Traditional Chinese | CHS | TC-219 | none: Q-27 for PM |

TC-230 and TC-232 were recorded as Pass in the walk and corrected to Fail at the wrap-up: a second look at enlarged screenshots found the cut letters ([clip check](files/clip-recheck.md)). The phone's font scale of 1.1 is its own setting; the cuts were not checked at 1.0.

## eBugs filed

| Drafts | Type | Owner | Severity |
|---|---|---|---|
| ISS-AMG-24 (DRA262612P0308) | 28 untranslated texts, one bug for all languages | PC-Doc | S2 |
| ISS-AMG-25 (DRA262612P0309) | My AI Music dates keep the English month-day order | RD | S3 |
| ISS-AMG-26 to 35 (DRA262612P0310 to P0319) | cut texts, one bug per language | RD | S3 |
| ISS-AMG-36 to 60 (DRA262612P0320 to P0344) | wrong wording, one bug per language, all but CHT | PC-Doc | S3 |
| ISS-AMG-61 (DRA262612P0350) | Favorite tab and its empty texts, 12 languages, 13 doubts | PC-Doc | S3 |
| ISS-AMG-62 (DRA262612P0351) | page title differs from the AI Magic card, 4 languages, 4 doubts | PC-Doc | S3 |
| ISS-AMG-63 (DRA262612P0352) | name My AI Music and the Generating dialog, 10 languages, 12 doubts | PC-Doc | S3 |
| ISS-AMG-64 (DRA262612P0353) | less common messages, 5 languages, 6 doubts | PC-Doc | S3 |
| ISS-AMG-65 (DRA262612P0354) | length label touches its value in ARA, FAR, HEB | RD | S4, named by the user |

The search of the whole Android pool found one duplicate: the Indonesian Close button that reads 「Pilih」 is DRA262611P0375, so it is not drafted.

**Wording doubts.** The run listed 144. 89 are in the drafts, 17 were dropped because the better wording is not certain, 35 were left to the user and are filed in the second batch, and 3 are covered elsewhere (ISS-AMG-25, ISS-AMG-27, DRA262611P0375). The agent judged the wording; no native speaker and no translation sheet confirmed it.

## Decisions for the user

1. Decided on 2026-12-29: all 37 drafts are filed, ISS-AMG-25 (the date format, DRA262612P0309) included. Items 2 to 5 are decided too ("file all", grouped); item 6 is still open.
2. The 35 doubts on the review page: 22 texts not seen on a screen, 7 names of the feature that may be intended, 6 about the singular 「Favorite」 tab. Filed as DRA262612P0350 to P0353.
3. The bubble 「Start creating with Lyria 3」 covers 「See All」, in English too (O-4). Not filed: the Design draws the bubble over the same link.
4. Cuts that are the same in English: song titles, the Search Music notice, the landscape tag row and 「Manage」 bar (O-12). Not filed: the Design draws or describes each of them. The Search Music notice stands higher than in the Design; that was not measured.
5. In ARA, FAR and HEB the length label touches its value (O-22, O-28). Nothing is cut. Filed as DRA262612P0354 (S4).
6. Q-27: send it to PM or not. It is prepared locally only.

## Earlier tickets that behave differently on this build

For information only. All three are BuildResolved on eCL, and nothing was commented or changed.

| Ticket | Now | Screenshot |
|---|---|---|
| DRA262612P0254 | The demo page opens from the AI Magic card on every entry | [demo page](screenshots/setup-demo-2nd.png) |
| DRA262612P0255 | ‹ on the generator page returns to the AI Magic tab | [after ‹](screenshots/setup-after-back.png) |
| DRA262612P0266 | 「Report」 is in a song's ⋮ menu; it was not pressed | [⋮ menu](screenshots/ENU-more.png) |

This was seen in passing and is not a full verification of the tickets.

## Coverage and limits

- Six of the 28 untranslated texts were not seen in the walks. Four need a generation, an empty list or refused content; one shows only once, and was captured in English only; one cannot be brought up (O-11). They are judged from the APK.
- The [coverage page](screenshots/coverage.html) counts 0 of 94 controls and 0 of 34 arrows for this run: the language rows are not linked to controls, and the page does not read Android's action log. All four runs together stand at 81 of 94 controls and 31 of 34 arrows.
- `scripts/mui-strings.ts` does not read plural texts. The one that matters, `ai_music_multi_select_songs`, was read by hand and is translated.

## Phone and wrap-up

The app is back in English on the Launcher, volume 0, 24,656 credits, unchanged by the walks. The songs made for the walks stay on the phone ([fixtures](../../fixtures.md)). The wrap-up used no phone, so two recipes it corrected (`open-generator`, `ai-magic-music-card-any-language`) have not been played yet.

Not done by this wrap-up: the To do summary and the hub push, both left to the run's orchestrator.

<!-- run-tables:tally (run-log.ts report-tables: do not edit between the markers) -->
## Tally (27 rows of phase MUI)

| Segment | Rows | Pass | Fail | Blocked | Inconclusive | Not run | Carried, not run (in Fail / Blocked) |
|---|---|---|---|---|---|---|---|
| MUI-apk | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| MUI-CHT-KOR | 5 | 4 | 1 | 0 | 0 | 0 | 0 |
| MUI-DEU-PTB | 5 | 4 | 1 | 0 | 0 | 0 | 0 |
| MUI-NLD-ESM | 6 | 1 | 5 | 0 | 0 | 0 | 0 |
| MUI-ARA-FAR | 5 | 2 | 3 | 0 | 0 | 0 | 0 |
| MUI-HEB-UKR | 5 | 4 | 1 | 0 | 0 | 0 | 0 |
| **Total** | 27 | 15 | 12 | 0 | 0 | 0 | 0 |

By disposition: Fail: 11 defect, 1 question.
<!-- /run-tables:tally -->

<!-- run-tables:fails (run-log.ts report-tables: do not edit between the markers) -->
## Fail and Blocked, by disposition

| Result | Disposition | Case | Carried | What |
|---|---|---|---|---|
| Fail | defect | TC-217 |  | 28 strings of the new Lyria 3 form have no translation in any of the 26 languages, so the app shows them in English (all keys ai_music_lyria3_*, list with screens in mui/untranslated.md), among them 「Generate Song」, 「Vo… |
| Fail | defect | TC-226 |  | In Russian the 「Language」 menu cuts 「Китайский (традиционный)」 (Traditional Chinese) to 「Китайский (традиц…」, and in Add Media the 「Далее」 (Next) button covers the end of 「Выгрузите не более 10 фотографий (10/10)」 (Uplo… |
| Fail | defect | TC-228 |  | In Dutch the generator page title in landscape loses its second word: it shows 「AI-muziek」 instead of 「AI-muziek generator」 (AI Music Generator). |
| Fail | defect | TC-229 |  | In Indonesian the 「Language」 menu cuts 「Bahasa Tionghoa Tradisional」 (Traditional Chinese) to 「Bahasa Tionghoa Tr…」. |
| Fail | defect | TC-230 |  | In Thai the panel title 「ไลบรารี่ส่วนตัว」 (Personal Library) on the Music page is cut at the top: 「ไ」 ends in a flat line and the tone mark over 「รี่」 is about half as high as the one over 「ส่」 beside it. |
| Fail | defect | TC-231 |  | In Malay the 「Language」 menu cuts 「Bahasa Cina Tradisional」 (Traditional Chinese) to 「Bahasa Cina Tradisi…」. |
| Fail | defect | TC-232 |  | In Hindi the panel title 「निजी लाइब्रेरी」 (Personal Library) on the Music page is cut at the top: the loops of 「नि」, 「जी」, 「ब्रे」 and 「री」 all end in one flat line. |
| Fail | defect | TC-234 |  | In Arabic the two section titles of the Music page are cut at the bottom: 「حسب الموضوع」 (By Theme) loses the lower part of its 「ع」, and 「حسب الحالة المزاجية」 (By Mood) the dot of its 「ج」. |
| Fail | defect | TC-235 |  | In Vietnamese the 「Language」 menu cuts 「Tiếng Trung Phồn Thể」 (Traditional Chinese) to 「Tiếng Trung Phồn T…」. |
| Fail | defect | TC-238 |  | In Persian the two section titles of the Music page are cut at the bottom: 「بر اساس موضوع」 (By Theme) and 「بر اساس حالت روحی」 (By Mood) lose the lower part of 「س」, 「ع」 and 「ی」 and the dot of 「ب」. |
| Fail | defect | TC-243 |  | In Ukrainian the 「Language」 menu cuts 「Традиційна китайська」 (Traditional Chinese) to 「Традиційна китайс…」. |
| Fail | question | TC-219 |  | With the app in Simplified Chinese and 「Vocal」 just turned on, 「Language」 shows 「繁体中文」 (Traditional Chinese), while the table expects English because Simplified Chinese is not a song language (open Q-1: the PM list writ… |
<!-- /run-tables:fails -->

<!-- run-tables:questions (run-log.ts report-tables: do not edit between the markers) -->
## Open questions (26: 24 determined, 2 not-reached)

| Question | Outcome | eBug | Settled by |
|---|---|---|---|
| Q-1 | determined |  | R2 (2026-12-24-r2-full, 17.1.0.2612211, A53); MUI (2026-12-29-mui, 17.1.0.2612281, A53) |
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
## Observations (30: 13 finding, 8 knowledge, 1 environment, 7 tooling, 1 spec)

| Observation | Category | Closest case | Segment | Outcome | What |
|---|---|---|---|---|---|
| O-1 | tooling | TC-217 | MUI-apk | none: The one plural string was read by hand and is translated; mui-strings.ts not changed, named in report.md | scripts/mui-strings.ts reads only string resources, not plurals: ai_music_multi_select_songs (「%d songs selected」), used by My AI Music, is missing from mui-strings.json. |
| O-2 | knowledge | TC-218 | MUI-CHT-KOR | knowledge: KP-311 corrected (I-426); DRA262612P0254 listed in report.md for information | The demo page opens from the AI Magic card on 17.1.0 (2612281), on every entry while 「Don't show again」 is not ticked (also signed out after a clear): DRA262612P0254 no longer hap… |
| O-3 | knowledge | TC-218 | MUI-CHT-KOR | knowledge: KP-311 corrected (I-426); DRA262612P0255 listed in report.md for information | ‹ on the generator page opened from AI Magic returns to the AI Magic tab on 2612281, not to an empty editor; contradicts KP-311 (ISS-AMG-02). |
| O-4 | finding | TC-218 | MUI-CHT-KOR | none: Not filed: the Design (Other new entry, 2914:61700) draws the bubble over the same 「See All」; checked after the user's file all of 2026-12-29 | The Music page bubble 「Start creating with Lyria 3」 is English in all 26 languages, whole and unclipped; it covers part or all of the 「See All」 link of 「By Theme」 in every languag… |
| O-5 | environment | TC-218 | MUI-CHT-KOR | none: One-time hint, English capture kept; fixtures.md says it is used up | The generator hint 「Your generated music is here!」 (once per app data, after the first song) was used up by the setup and captured in English only; changing the language in place… |
| O-6 | knowledge | TC-218 | MUI-CHT-KOR | knowledge: KF-018 (I-427) | Wi-Fi turned off about 1 s after Generate leaves both songs of the task Failed with 「View Details」, nothing charged (24656 before and after a relaunch, no ledger line); they stay… |
| O-7 | tooling | TC-218 | MUI-CHT-KOR | none: Script has a lock; the 2 s wait is in the recipe and fixtures.md | Two bubble-pass.sh batches overlapped once (a call moved to the background); HIN, ESM, ARA, VIT, PLK, TRK, FAR and NOR were captured again one at a time and the script now has a l… |
| O-8 | knowledge | TC-218 | MUI-DEU-PTB | knowledge: KP-087 corrected; DRA262612P0266 listed in report.md for information | The ⋮ sheet of a song shows 「Report」 on 2612281 (after 「Share」, 「Rename」, 「Delete」): the missing 「Report」 of DRA262612P0266 no longer happens; contradicts KP-087 for this build. |
| O-9 | knowledge | TC-218 | MUI-DEU-PTB | knowledge: KF-006 corrected | On 2612281 the ⋮ sheet, the delete dialog and the Sort By panel are in the page source with ids (layout_more_*, btn_message_*, layout_sort_*); the Vocal Gender and Language menus… |
| O-10 | spec | TC-219 | MUI-DEU-PTB | table: Q-27 for PM prepared, not sent; Q-1 note extended; cases.csv not changed; KF-021 | In Simplified Chinese the 「Language」 menu has no Simplified Chinese and 「Vocal」 on picks 「繁体中文」 (Traditional Chinese), not English; the menu lists 19 languages (English, Japanese,… |
| O-11 | knowledge | TC-218 | MUI-DEU-PTB | knowledge: KF-019 | 「You can add up to 10 reference photos.」 cannot be reached: Add Media stops an 11th photo with its own translated message and the form has no add button at 10 images. |
| O-12 | finding | TC-218 | MUI-DEU-PTB | none: Not filed: the Design draws or describes each cut (titles with 「…」, sliding tag row, Manage bar and notice over the list); 2026-12-29 | Same in English, so not language findings: song titles end in 「…」 in portrait, the Search Music notice covers the 「Mood」 keywords, the last tag of a row is cut at the edge of its… |
| O-13 | finding | TC-218 | MUI-DEU-PTB | ebug: ISS-AMG-25 = DRA262612P0309; filed 2026-12-29 | The My AI Music task header keeps the English month-day pattern in other languages (「12月 29」, 「12월 29」, 「dic 29」): TD-87. |
| O-14 | tooling | TC-218 | MUI-DEU-PTB | none: How the walk was scripted; recipes kept in recipes/mui-walk-* | The walk is five recipes (mui-walk-1-form, -2-images, -3-my-music, -4-landscape, -4-search-notice) played by tools/mui-walk.sh PREFIX code, about 4 min a language. |
| O-15 | finding | TC-226 | MUI-NLD-ESM | ebug: ISS-AMG-26 = DRA262612P0310; filed 2026-12-29 | Truncation in Russian only (of DEU, FRA, ITA, RUS, PTB): 「Китайский (традиционный)」 ends in 「…」 in the Language menu, whose width is fixed, and the Add Media panel text 「Выгрузите… |
| O-16 | finding | TC-226 | MUI-NLD-ESM | none: Whole after a drag; the two Russian tiles are S4, on the review page | Rows that slide sideways are cut at the screen edge when labels are long, and are whole after a drag or in the page source: the Music page tabs (ESP, FRA, ITA, RUS, PTB) and the A… |
| O-17 | tooling | TC-223 | MUI-NLD-ESM | none: Captures retaken; no recipe change needed | mui-walk-1-form drags the Language menu by a fling whose length varies: in German the captures jumped over 「Koreanisch」, taken again as TC-223-menu-language-korean. |
| O-18 | finding | TC-228 | MUI-ARA-FAR | ebug: ISS-AMG-27 = DRA262612P0311; filed 2026-12-29 | Dutch only: the generator page title in landscape shows 「AI-muziek」 and drops 「generator」. |
| O-19 | finding | TC-229 | MUI-ARA-FAR | ebug: ISS-AMG-28 = DRA262612P0312 (IND), ISS-AMG-30 = DRA262612P0314 (MAY); filed 2026-12-29 | The Language menu cuts long names for Traditional Chinese in Indonesian (「Bahasa Tionghoa Tr…」) and Malay (「Bahasa Cina Tradisi…」), as in Russian (O-15): same cause, fixed menu wi… |
| O-20 | tooling | TC-233 | MUI-ARA-FAR | none: Tool note; KP-109 already says it | The five recipes played without a stop in NLD, IND, THA, MAY, HIN and ESM; none was changed. tools/walk-check.py was added: it reads the bounds in mui/walk-<TC>.log and lists text… |
| O-21 | finding | TC-238 | MUI-HEB-UKR | ebug: ISS-AMG-32 = DRA262612P0316 (ARA), ISS-AMG-34 = DRA262612P0318 (FAR); HEB is whole (O-28); filed 2026-12-29 | Arabic and Persian only (Hebrew still to come): the Music page's section titles 「By Theme」 and 「By Mood」 (first_title, second_title) are cut at the bottom; their box is 56 px high… |
| O-22 | finding | TC-234 | MUI-HEB-UKR | ebug: ISS-AMG-65 = DRA262612P0354 (ARA, FAR, HEB); S4 named by the user; filed 2026-12-29 | In Arabic and Persian the length label is right-aligned in its box, so it runs up to the value (「01:30المدة المقدرة للأغنية」, about 4 px apart, portrait and landscape) and reads a… |
| O-23 | finding | TC-235 | MUI-HEB-UKR | ebug: ISS-AMG-33 = DRA262612P0317; filed 2026-12-29 | The Language menu cuts Traditional Chinese in Vietnamese too (「Tiếng Trung Phồn T…」), as in Russian, Indonesian and Malay (O-15, O-19); Arabic, Polish (「Chiński (tradycyjny)」), Tu… |
| O-24 | finding | TC-236 | MUI-HEB-UKR | ebug: ISS-AMG-51 = DRA262612P0335 (ARA), ISS-AMG-53 = DRA262612P0337 (PLK), ISS-AMG-56 = DRA262612P0340 (HEB); KF-020; filed 2026-12-29 | CMS tag names show the raw code 「&amp;」 instead of 「&」: Polish Theme 「Reklamy &amp; Zwiastuny」 and Arabic Mood 「مشغول &amp; محموم」; not in Vietnamese, Turkish or Persian. |
| O-25 | knowledge | TC-234 | MUI-HEB-UKR | knowledge: KF-020 | The Music page tiles and Search Music keywords (CMS) are English in Arabic, Polish, Turkish and Persian, and translated in Vietnamese; the generator's tag names (CMS) are translat… |
| O-26 | tooling | TC-234 | MUI-HEB-UKR | none: Tool note, no fault in the app | The five recipes played without a stop in ARA, VIT, PLK, TRK and FAR; none was changed. walk-check.py lists the length and song count labels under the Generate button in ARA and F… |
| O-27 | finding | TC-243 | wrap-up | ebug: ISS-AMG-35 = DRA262612P0319; filed 2026-12-29 | The Language menu cuts Traditional Chinese in Ukrainian too (「Традиційна китайс…」), so in five languages of the run: RUS, IND, MAY, VIT, UKR (O-15, O-19, O-23); Hebrew, Swedish, D… |
| O-28 | finding | TC-239 | wrap-up | ebug: Label spacing: ISS-AMG-65 = DRA262612P0354; Hebrew titles whole; filed 2026-12-29 | Hebrew's Music page titles 「לפי נושא」 and 「לפי מצב רוח」 are whole in the same 56 px box that cuts Arabic and Persian (O-21): the cut stays with ARA and FAR. |
| O-29 | knowledge | TC-239 | wrap-up | knowledge: KF-020 | CMS texts on Stage, 2026-12-29: the generator's tag names are translated in HEB, SVE, DAN, NOR and UKR, the Music page tiles and Search Music keywords are English in all five; the… |
| O-30 | tooling | TC-241 | wrap-up | fixed: Recipe now waits for a card; not played on a phone yet | The first Danish walk stopped by itself: the AI Magic tab was still loading (credits 「--」) when the recipe dragged, so the list did not move and the tap at the card's place opened… |
<!-- /run-tables:observations -->

<!-- run-tables:time (run-log.ts report-tables: do not edit between the markers) -->
## Time

| Segment | Test time |
|---|---|
| MUI-apk | 0h 09m |
| MUI-CHT-KOR | 1h 06m |
| MUI-DEU-PTB | 0h 23m |
| MUI-NLD-ESM | 0h 30m |
| MUI-ARA-FAR | 0h 22m |
| MUI-HEB-UKR | 0h 24m |
| **Total** (with the time before the first case and after the last) | 3h 04m |

Wall 3h 04m (2026-12-29T01:45Z → 2026-12-29T04:49Z) · idle 0h 00m in 0 gap(s) over 15 min (`run-log.ts time`).
<!-- /run-tables:time -->

<!-- run-tables:usage (run-log.ts report-tables: do not edit between the markers) -->
## AI usage

| Segment | Made with | Model | AI steps | Uncached input | Cache write | Cache read | Output | Raw tokens | Weighted |
|---|---|---|---|---|---|---|---|---|---|
| MUI-apk | Claude | claude-opus-5-6 | 37 | 0.00 M | 0.31 M | 3.77 M | 0.04 M | 4,122,495 | 0.97 M |
| MUI-CHT-KOR | Claude | claude-opus-5-6, claude-fable-5-2 | 162 | 0.00 M | 1.22 M | 38.25 M | 0.22 M | 39,697,326 | 6.47 M |
| MUI-DEU-PTB | Claude | claude-opus-5-6, claude-fable-5-2 | 57 | 0.00 M | 0.30 M | 14.72 M | 0.07 M | 15,090,650 | 2.21 M |
| MUI-NLD-ESM | Claude | claude-opus-5-6, claude-fable-5-2 | 196 | 0.00 M | 1.38 M | 47.35 M | 0.26 M | 48,982,429 | 7.75 M |
| MUI-ARA-FAR | Claude | claude-fable-5-2, claude-opus-5-6 | 50 | 0.00 M | 0.33 M | 15.38 M | 0.05 M | 15,761,975 | 2.19 M |
| MUI-HEB-UKR | Claude | claude-opus-5-6 | 63 | 0.00 M | 0.55 M | 9.85 M | 0.06 M | 10,471,495 | 1.99 M |
| wrap-up | Claude | claude-opus-5-6, claude-fable-5-2 | 139 | 0.00 M | 1.43 M | 36.72 M | 0.23 M | 38,382,662 | 6.63 M |
| **Total** | Claude | claude-opus-5-6, claude-fable-5-2 | 704 | 0.00 M | 5.52 M | 166.04 M | 0.94 M | 172,509,032 | 28.21 M |

Weighted: input-token equivalents by each model's own price ratios (Codex input 1, cache write 1, cache read 0.1, output 8; Claude input 1, cache write 1.25, cache read 0.1, output 5). A message counts for the segment of the next case recorded after it.
<!-- /run-tables:usage -->

<!-- run-tables:wrapup (run-log.ts report-tables: do not edit between the markers) -->
## Wrap-up steps

| Step | State | Note |
|---|---|---|
| logs | done | Last pull with --end at MUI-HEB-UKR (12:33), capture stopped |
| ebug-drafts | done | 37 drafts ISS-AMG-24 to 60 = DRA262612P0308 to P0344 (user: File all 37); second batch ISS-AMG-61 to 65 = DRA262612P0350 to P0354 (user: file all, grouped); every failed case and observation mapped; format check 0 errors |
| ebug-dedupe | done | Whole Android pool read on eCL; 1 duplicate, DRA262611P0375 (dedupe.txt); second batch: none |
| ebug-review-page | done | Built by ebug-review.ts; looked at 600 px wide with every section open, nothing past the right edge |
| questions | done | Q-1 and Q-15 notes updated; Q-27 [PM] prepared, local preview only, not sent |
| coverage | done | screenshots/coverage.html; 0 of 94 controls for this run, language rows are not linked to controls |
| knowledge | done | I-426 to I-428 processed; KP-311, KP-087, KF-006 corrected; KF-018 to KF-021 new; 52 older items of other features left open |
| usage | done | Time and AI usage tables in report.md; the wrap-up's own last steps are not all in them |
| todo | done | Saved library/pdr/summary.android.json: 2 versions (15 steps), 11 AT steps, by Claude. |
| hub | done | Hub: sent 2 files (102 KB) to the hub (ethanhsuqa2@ethans-mac-mini.clt.gocyberlink.com:spec-agent-v2-hub); 1 file is newer on the hub and kept as they are there (library/pdr/ai-music-generator/specs/2026-12-22/extracted/figma/shots.json) |
| recipes | done | The repeats are the five mui-walk-*.steps played one after another, and tools/bubble-pass.sh (one time per app data); no new recipe. open-generator and ai-magic-music-card-any-language corrected, not played yet |
| storage | done | logs: 0 MB to remove; dedupe: up to 194 MB of identical files cloned. R1 and R2 media (7,345 files, 1.55 GB) and app builds older than the two newest (1.8 GB) moved to the Trash under run-media-prune-20261229; R3 and this run keep theirs |
<!-- /run-tables:wrapup -->
