# Observations — 2026-12-29-mui

## O-1 · tooling · TC-217 · MUI-apk
scripts/mui-strings.ts reads only string resources, not plurals: ai_music_multi_select_songs (「%d songs selected」), used by My AI Music, is missing from mui-strings.json. Read by hand from the aapt2 dump: translated in all 26 languages.
Outcome: none — The one plural string was read by hand and is translated; mui-strings.ts not changed, named in report.md

## O-2 · knowledge · TC-218 · MUI-CHT-KOR
The demo page opens from the AI Magic card on 17.1.0 (2612281), on every entry while 「Don't show again」 is not ticked (also signed out after a clear): DRA262612P0254 no longer happens; contradicts KP-311. Its picture still shows the old Genre / Mood / Theme form.
Evidence: screenshots/setup-gen.png screenshots/setup-demo-2nd.png
Outcome: knowledge — KP-311 corrected (I-426); DRA262612P0254 listed in report.md for information

## O-3 · knowledge · TC-218 · MUI-CHT-KOR
‹ on the generator page opened from AI Magic returns to the AI Magic tab on 2612281, not to an empty editor; contradicts KP-311 (ISS-AMG-02).
Evidence: screenshots/setup-after-back.png
Outcome: knowledge — KP-311 corrected (I-426); DRA262612P0255 listed in report.md for information

## O-4 · finding · TC-218 · MUI-CHT-KOR
The Music page bubble 「Start creating with Lyria 3」 is English in all 26 languages, whole and unclipped; it covers part or all of the 「See All」 link of 「By Theme」 in every language but CHT and CHS, as in English. It shows once per app data (files/bubble.md, tools/bubble-pass.sh).
Evidence: screenshots/bubble-CHT.png screenshots/bubble-DEU.png screenshots/bubble-ENU.png
Outcome: none — Not filed: the Design (Other new entry, 2914:61700) draws the bubble over the same 「See All」; checked after the user's file all of 2026-12-29

## O-5 · environment · TC-218 · MUI-CHT-KOR
The generator hint 「Your generated music is here!」 (once per app data, after the first song) was used up by the setup and captured in English only; changing the language in place closes it. The APK has it missing in the locales checked (English shown), so the walks take it from hint-ENU.
Evidence: screenshots/hint-ENU.png
Outcome: none — One-time hint, English capture kept; fixtures.md says it is used up

## O-6 · knowledge · TC-218 · MUI-CHT-KOR
Wi-Fi turned off about 1 s after Generate leaves both songs of the task Failed with 「View Details」, nothing charged (24656 before and after a relaunch, no ledger line); they stay after a relaunch.
Evidence: screenshots/fail1-b.png screenshots/fix4-generated.png screenshots/setup-ledger.png
Outcome: knowledge — KF-018 (I-427)

## O-7 · tooling · TC-218 · MUI-CHT-KOR
Two bubble-pass.sh batches overlapped once (a call moved to the background); HIN, ESM, ARA, VIT, PLK, TRK, FAR and NOR were captured again one at a time and the script now has a lock. The demo page slides in: wait 2 s before pressing Try It Now.
Outcome: none — Script has a lock; the 2 s wait is in the recipe and fixtures.md

## O-8 · knowledge · TC-218 · MUI-DEU-PTB
The ⋮ sheet of a song shows 「Report」 on 2612281 (after 「Share」, 「Rename」, 「Delete」): the missing 「Report」 of DRA262612P0266 no longer happens; contradicts KP-087 for this build. Not pressed. No comment added.
Evidence: library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-more.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-222-more.png
Outcome: knowledge — KP-087 corrected; DRA262612P0266 listed in report.md for information

## O-9 · knowledge · TC-218 · MUI-DEU-PTB
On 2612281 the ⋮ sheet, the delete dialog and the Sort By panel are in the page source with ids (layout_more_*, btn_message_*, layout_sort_*); the Vocal Gender and Language menus and both hints still are not. Contradicts KF-006 in part. btn_message_positive is 「OK」 in the error dialog and 「Delete」 in the delete dialog.
Evidence: library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-more.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-delete.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-sort.png
Outcome: knowledge — KF-006 corrected

## O-10 · spec · TC-219 · MUI-DEU-PTB
In Simplified Chinese the 「Language」 menu has no Simplified Chinese and 「Vocal」 on picks 「繁体中文」 (Traditional Chinese), not English; the menu lists 19 languages (English, Japanese, Traditional Chinese, German, Spanish, Persian, French, Hebrew, Hindi, Indonesian, Italian, Korean, Malay, Dutch, Polish, Thai, Ukrainian, Vietnamese, Portuguese). Bears on Q-1: TC-219 is a Fail as question.
Evidence: library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-219-vocal.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-219-menu-language.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-219-menu-language-4.png
Outcome: table — Q-27 for PM prepared, not sent; Q-1 note extended; cases.csv not changed; KF-021

## O-11 · knowledge · TC-218 · MUI-DEU-PTB
「You can add up to 10 reference photos.」 cannot be reached: Add Media stops an 11th photo with its own translated message and the form has no add button at 10 images. It stays an unseen string of TC-217.
Evidence: library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-218-addmedia-11.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-images-end.png
Outcome: knowledge — KF-019

## O-12 · finding · TC-218 · MUI-DEU-PTB
Same in English, so not language findings: song titles end in 「…」 in portrait, the Search Music notice covers the 「Mood」 keywords, the last tag of a row is cut at the edge of its scrolling list in landscape, and the landscape 「Manage」 bar covers the list.
Evidence: library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-generated.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-search.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-land-genre.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/ENU-land-manage.png
Outcome: none — Not filed: the Design draws or describes each cut (titles with 「…」, sliding tag row, Manage bar and notice over the list); 2026-12-29

## O-13 · finding · TC-218 · MUI-DEU-PTB
The My AI Music task header keeps the English month-day pattern in other languages (「12月 29」, 「12월 29」, 「dic 29」): TD-87.
Evidence: library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-218-generated.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-222-generated.png library/pdr/ai-music-generator/android/runs/2026-12-29-mui/screenshots/TC-221-generated.png
Outcome: ebug — ISS-AMG-25 = DRA262612P0309; filed 2026-12-29

## O-14 · tooling · TC-218 · MUI-DEU-PTB
The walk is five recipes (mui-walk-1-form, -2-images, -3-my-music, -4-landscape, -4-search-notice) played by tools/mui-walk.sh PREFIX code, about 4 min a language. CHT was driven part by part with the recipes drafted from the English walk, each part looked at before the next, not press by press. The recipe's fourth language-menu capture was added after the walks and taken in a second short pass.
Outcome: none — How the walk was scripted; recipes kept in recipes/mui-walk-*

## O-15 · finding · TC-226 · MUI-NLD-ESM
Truncation in Russian only (of DEU, FRA, ITA, RUS, PTB): 「Китайский (традиционный)」 ends in 「…」 in the Language menu, whose width is fixed, and the Add Media panel text 「Выгрузите не более 10 фотографий (10/10)」 runs under the 「Далее」 button. Both spots depend on label length; the Language menu is not in the page source, so later languages need a look at -menu-language and -addmedia-10.
Evidence: screenshots/TC-226-menu-language.png screenshots/TC-226-addmedia-10.png
Outcome: ebug — ISS-AMG-26 = DRA262612P0310; filed 2026-12-29

## O-16 · finding · TC-226 · MUI-NLD-ESM
Rows that slide sideways are cut at the screen edge when labels are long, and are whole after a drag or in the page source: the Music page tabs (ESP, FRA, ITA, RUS, PTB) and the AI Magic tab's 「Мое творчество」 (RUS, dragged into view). Not counted as truncation. In Russian the Music page tiles 「Расслабляющая」 and 「Ностальгическая」 put their last letter alone on a second line.
Evidence: screenshots/TC-226-music.png screenshots/TC-226-ai-magic-tab-dragged.png screenshots/TC-226-card.png
Outcome: none — Whole after a drag; the two Russian tiles are S4, on the review page

## O-17 · tooling · TC-223 · MUI-NLD-ESM
mui-walk-1-form drags the Language menu by a fling whose length varies: in German the captures jumped over 「Koreanisch」, taken again as TC-223-menu-language-korean. The five recipes played without a stop in DEU, FRA, ITA, RUS and PTB; no recipe was changed. TC-223-card and TC-226-card were retaken by a second open.
Evidence: screenshots/TC-223-menu-language-korean.png
Outcome: none — Captures retaken; no recipe change needed

## O-18 · finding · TC-228 · MUI-ARA-FAR
Dutch only: the generator page title in landscape shows 「AI-muziek」 and drops 「generator」. The translation holds a forced line break (「AI-muziek⏎generator」, menu_ai_music) and the landscape title is one line; no other of the 26 translations of this string has a line break (mui-strings.json). Portrait shows it on two lines. Fix: remove the break from the translation (TD-37) or let the title drop it.
Evidence: screenshots/TC-228-land-top.png screenshots/ENU-land-top.png
Outcome: ebug — ISS-AMG-27 = DRA262612P0311; filed 2026-12-29

## O-19 · finding · TC-229 · MUI-ARA-FAR
The Language menu cuts long names for Traditional Chinese in Indonesian (「Bahasa Tionghoa Tr…」) and Malay (「Bahasa Cina Tradisi…」), as in Russian (O-15): same cause, fixed menu width. The Add Media count is whole in NLD, IND, THA, MAY, HIN and ESM. Long names still to come in the APK: 「Tiếng Trung Phồn Thể」 (VIT), 「Chiński (tradycyjny)」 (PLK), 「Tradisjonell kinesisk」 (NOR), 「Traditionell kinesiska」 (SVE), 「Традиційна китайська」 (UKR).
Evidence: screenshots/TC-229-menu-language.png screenshots/TC-231-menu-language.png screenshots/ENU-menu-language.png
Outcome: ebug — ISS-AMG-28 = DRA262612P0312 (IND), ISS-AMG-30 = DRA262612P0314 (MAY); filed 2026-12-29

## O-20 · tooling · TC-233 · MUI-ARA-FAR
The five recipes played without a stop in NLD, IND, THA, MAY, HIN and ESM; none was changed. tools/walk-check.py was added: it reads the bounds in mui/walk-<TC>.log and lists texts past the edge, overlaps and ellipses that TC-218 and TC-222 do not have (it finds the Russian Add Media overlap); the Language menu and hidden second lines still need the eye. After locale reset the app came back on the Music page with CMS names still Spanish (KP-109); a plain launch cleared it.
Evidence: tools/walk-check.py
Outcome: none — Tool note; KP-109 already says it

## O-21 · finding · TC-238 · MUI-HEB-UKR
Arabic and Persian only (Hebrew still to come): the Music page's section titles 「By Theme」 and 「By Mood」 (first_title, second_title) are cut at the bottom; their box is 56 px high whatever the script. The page source holds the whole text, so tools/walk-check.py cannot see it: tools/clip-sheet.py (added) puts enlarged cuts of every right-to-left text on one sheet. Use it for TC-239.
Evidence: screenshots/TC-238-music.png screenshots/TC-234-music.png screenshots/ENU-music.png
Outcome: ebug — ISS-AMG-32 = DRA262612P0316 (ARA), ISS-AMG-34 = DRA262612P0318 (FAR); HEB is whole (O-28); filed 2026-12-29

## O-22 · finding · TC-234 · MUI-HEB-UKR
In Arabic and Persian the length label is right-aligned in its box, so it runs up to the value (「01:30المدة المقدرة للأغنية」, about 4 px apart, portrait and landscape) and reads as one text; the Music page search text likewise ends at the box's edge with no margin. Nothing overlaps or is cut, so not counted as a failure in TC-234 and TC-238.
Evidence: screenshots/TC-234-form.png screenshots/TC-238-form.png screenshots/TC-234-music.png
Outcome: ebug — ISS-AMG-65 = DRA262612P0354 (ARA, FAR, HEB); S4 named by the user; filed 2026-12-29

## O-23 · finding · TC-235 · MUI-HEB-UKR
The Language menu cuts Traditional Chinese in Vietnamese too (「Tiếng Trung Phồn T…」), as in Russian, Indonesian and Malay (O-15, O-19); Arabic, Polish (「Chiński (tradycyjny)」), Turkish and Persian are whole. The Add Media count and the landscape title are whole in all five.
Evidence: screenshots/TC-235-menu-language.png screenshots/TC-236-menu-language.png
Outcome: ebug — ISS-AMG-33 = DRA262612P0317; filed 2026-12-29

## O-24 · finding · TC-236 · MUI-HEB-UKR
CMS tag names show the raw code 「&amp;」 instead of 「&」: Polish Theme 「Reklamy &amp; Zwiastuny」 and Arabic Mood 「مشغول &amp; محموم」; not in Vietnamese, Turkish or Persian. CMS data, no verdict in the walk (TD-119).
Evidence: screenshots/TC-236-theme.png screenshots/TC-234-mood.png
Outcome: ebug — ISS-AMG-51 = DRA262612P0335 (ARA), ISS-AMG-53 = DRA262612P0337 (PLK), ISS-AMG-56 = DRA262612P0340 (HEB); KF-020; filed 2026-12-29

## O-25 · knowledge · TC-234 · MUI-HEB-UKR
The Music page tiles and Search Music keywords (CMS) are English in Arabic, Polish, Turkish and Persian, and translated in Vietnamese; the generator's tag names (CMS) are translated in all five. Stage, 2026-12-29.
Evidence: screenshots/TC-234-music.png screenshots/TC-236-music.png screenshots/TC-235-music.png
Outcome: knowledge — KF-020

## O-26 · tooling · TC-234 · MUI-HEB-UKR
The five recipes played without a stop in ARA, VIT, PLK, TRK and FAR; none was changed. walk-check.py lists the length and song count labels under the Generate button in ARA and FAR: the form is scrolled there, not a fault.
Evidence: tools/walk-check.py tools/clip-sheet.py
Outcome: none — Tool note, no fault in the app

## O-27 · finding · TC-243 · wrap-up
The Language menu cuts Traditional Chinese in Ukrainian too (「Традиційна китайс…」), so in five languages of the run: RUS, IND, MAY, VIT, UKR (O-15, O-19, O-23); Hebrew, Swedish, Danish and Norwegian are whole. The Add Media count and the landscape title are whole in all five of this segment.
Evidence: screenshots/TC-243-menu-language.png screenshots/TC-242-menu-language.png
Outcome: ebug — ISS-AMG-35 = DRA262612P0319; filed 2026-12-29

## O-28 · finding · TC-239 · wrap-up
Hebrew's Music page titles 「לפי נושא」 and 「לפי מצב רוח」 are whole in the same 56 px box that cuts Arabic and Persian (O-21): the cut stays with ARA and FAR. As in those two (O-22), the Hebrew length label runs up to its value (「01:30אורך שיר משוער」, about 2 px apart); nothing overlaps, not counted as a failure.
Evidence: screenshots/TC-239-music.png screenshots/TC-239-form.png
Outcome: ebug — Label spacing: ISS-AMG-65 = DRA262612P0354; Hebrew titles whole; filed 2026-12-29

## O-29 · knowledge · TC-239 · wrap-up
CMS texts on Stage, 2026-12-29: the generator's tag names are translated in HEB, SVE, DAN, NOR and UKR, the Music page tiles and Search Music keywords are English in all five; the Hebrew Mood tag 「עמוס &amp; תזזיתי」 shows the raw code 「&amp;」 (O-24, TD-136).
Evidence: screenshots/TC-239-mood.png screenshots/TC-240-music.png
Outcome: knowledge — KF-020

## O-30 · tooling · TC-241 · wrap-up
The first Danish walk stopped by itself: the AI Magic tab was still loading (credits 「--」) when the recipe dragged, so the list did not move and the tap at the card's place opened Reel Creator (its intro sheet; nothing generated). Played again from the start it ran whole. ai-magic-music-card-any-language.steps waits a fixed 6 s: waiting for the credit figure or a card would avoid it. The other four walks ran without a stop; no recipe was changed.
Evidence: screenshots/TC-241-stop.png
Outcome: fixed — Recipe now waits for a card; not played on a phone yet
