# My Favorites & Recent — requirements (mac)
Spec: PDR22_Provide Favorites Recent for Font_0922.pdf · 30 pages · PDR22 Windows PM reference · H203 · FAV-SAV2-1228 · TR261228-0073

Target: PDR Mac 25.1.0.1228_365 on macbook1. English UI only. Windows labels, placement and icons are comparison points. Record Mac presentation differences separately. Revised draft only. V1 has 73 evaluated rows. TC-089 through TC-104 are not run. Original 76-row evidence remains separate.

Use a new disposable project after capturing the original lists. Preserve original favorites. Share one confirmed restart across prepared lists when possible. Each restart requires verified exit and at least 8 seconds before launch. Each audio fixture is one distinct, initially unmarked, usable item per source. Reuse local items first. Total new in-app downloads are capped at 3 CyberLink tracks, 2 Meta tracks, 3 sound effects and 2 fonts. No purchase, generation, credits, resets or other downloads. Missing fixtures or unavailable editors are documented with reasons. No MUI. Other interface languages remain untested.


## Revision 2026-12-30
REQ-008 uses PM-RD-QA.json and matching archive. Only selected fields are decisions. PM version field blank. Apply the Mac 25.1 form to this 365 draft. No inference for Windows. Earlier 1218 observations do not prove 1228 results.
- PM Q04 (REQ-009) includes Preview, 2D, MGT and Subtitle. Exclude 3D, Video Intro, Shape and 360 as not applicable. Mask is deferred. No retired ID is reused.
- PM Q01 supersedes RD 002 for the last row only. PM Q06 supersedes the older stable-position expectation. Preserve the old PDF and 12-21/22 reviews for history.
- QA R01–R09 support style-level history, input, persistence, download and audio checks. R10 is Essential only. RD Q07 supplies the 365 baseline. Its unresolved policy questions are not PM decisions.
- Pass requires all applicable expected outcomes. Fail requires a verified contrary result with valid prerequisites. A required missing feature fails only after verifying the supported entry and edition. Missing fixtures, unavailable history or permission are Blocked. Presentation-only differences are UI differences. Unresolved subchecks are observations, never inferred failures. Preserve evidence separately.
- Use TC-016–018 before final removal in TC-005/010/015. TC-087 can use the same items after removal. Use TC-021 and TC-088 before populating history. Test TC-027 before marking A, add B before TC-029. Do not alter original user marks.

## Resolved questions
- Q-1 · PM Q03 · Only Favorites is required for CyberLink BGM, Meta BGM, SFX and boards. REQ-009 · R-001/006/011/074 · TC-001/006/011/074
- Q-2 · PM Q01 · Hide empty Favorites on reopen. Remove the final row immediately. Hide empty Recent. REQ-009 · R-020/021/027/032/088 · TC-020/021/027/032/088
- Q-3 · PM Q02/Q04 · Language, Local and in-app downloads ship for supported entries. REQ-009 · R-033–051/055–057/067–069 · TC-033–051/055–057/067–069
- Q-4 · QA 12-22 CB-NO-CATEGORY · Use no separate board category per reviewed QA and p18. PM Q06 answers sorting only. REQ-011 · R-074 · TC-074
- Q-5 · RD Q05 + QA R01–R06 · Most recent style first, no duplicates, five maximum. Preserve order across project and normal relaunch under the same user. REQ-010/011 · R-022–026/080–084 · TC-022–026/080–084

## CyberLink BGM
- R-001 [PM:p13, PM:p14, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given Media Room › CyberLink BGM open — Open Audio and locate 「My Favorites」 for CyberLink BGM — A favorites list for this source is accessible. A shared list is acceptable. No Recent requirement. Record layout separately.
- R-077 [PM:p14, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given An undownloaded CyberLink BGM item in the source list — Hover over the item without downloading it — No favorite heart is displayed.
- R-002 [PM:p13, PM:p14, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given 1. Audio › CyberLink BGM open · 2. An unmarked, downloaded track selected by name — 1. Click its empty heart · 2. Open 「My Favorites」 — The heart fills. · The marked track appears under its original name. Match source and item identity in the shared or source list.
- R-003 [PM:p13, PM:p14, Req: REQ-001, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given A CyberLink BGM track marked during this test — Drag the track from Audio › 「My Favorites」 to an empty audio track — The timeline contains the selected track under the same name. Match source and item identity in the shared or source list.
- R-004 [PM:p13, PM:p14, Req: REQ-001, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given 1. A CyberLink BGM track marked during this test still marked · 2. Original and test favorites recorded — 1. Quit PDR after protecting user work · 2. Confirm the process has exited · 3. Wait at least 8 seconds · 4. Relaunch PDR · 5. Open Audio › 「My Favorites」 — The marked track is still listed with a filled heart. Match source and item identity in the shared or source list.
- R-005 [PM:p13, PM:p14, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given A downloaded CyberLink BGM item marked by this test after the sync check — 1. Click the test heart in Audio › 「My Favorites」 · 2. Leave the category · 3. Reopen Audio › 「My Favorites」 · 4. Check the original source list — The test track is absent from favorites. · Its source heart is empty. · Original favorites are intact. Match source and item identity in the shared or source list.

## Meta BGM
- R-006 [PM:p13, PM:p15, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given Media Room › Meta BGM open — Open Audio and locate 「My Favorites」 for Meta BGM — A favorites list for this source is accessible. A shared list is acceptable. No Recent requirement. Record layout separately.
- R-078 [PM:p15, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given An undownloaded Meta BGM item in the source list — Hover over the item without downloading it — No favorite heart is displayed.
- R-007 [PM:p13, PM:p15, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given 1. Audio › Meta BGM open · 2. An unmarked, downloaded track selected by name — 1. Click its empty heart · 2. Open 「My Favorites」 — The heart fills. · The marked track appears under its original name. Match source and item identity in the shared or source list.
- R-008 [PM:p13, PM:p15, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given 365 entitlement confirmed and a test Meta favorite available — Drag the track from Audio › 「My Favorites」 to an empty audio track — The same track appears on the timeline without a trial prompt. Stop before accepting any trial or purchase. Essential R10 is outside this run.
- R-009 [PM:p13, PM:p15, Req: REQ-001, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given 1. A Meta BGM track marked during this test still marked · 2. Original and test favorites recorded — 1. Quit PDR after protecting user work · 2. Confirm the process has exited · 3. Wait at least 8 seconds · 4. Relaunch PDR · 5. Open Audio › 「My Favorites」 — The marked track is still listed with a filled heart. Match source and item identity in the shared or source list.
- R-010 [PM:p13, PM:p15, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given A downloaded Meta BGM item marked by this test after the sync check — 1. Click the test heart in Audio › 「My Favorites」 · 2. Leave the category · 3. Reopen Audio › 「My Favorites」 · 4. Check the original source list — The test track is absent from favorites. · Its source heart is empty. · Original favorites are intact. Match source and item identity in the shared or source list.

## Sound Effects
- R-011 [PM:p13, PM:p16, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given Media Room › Sound Effects open — Open Audio and locate 「My Favorites」 for Sound Effects — A favorites list for this source is accessible. A shared list is acceptable. No Recent requirement. Record layout separately.
- R-079 [PM:p16, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given An undownloaded Sound Effects item in the source list — Hover over the item without downloading it — No favorite heart is displayed.
- R-012 [PM:p13, PM:p16, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given 1. Audio › Sound Effects open · 2. An unmarked, downloaded effect selected by name — 1. Click its empty heart · 2. Open 「My Favorites」 — The heart fills. · The marked effect appears under its original name. Match source and item identity in the shared or source list.
- R-013 [PM:p13, PM:p16, Req: REQ-001, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given A Sound Effects effect marked during this test — Drag the effect from Audio › 「My Favorites」 to an empty audio track — The timeline contains the selected effect under the same name. Match source and item identity in the shared or source list.
- R-014 [PM:p13, PM:p16, Req: REQ-001, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given 1. A Sound Effects effect marked during this test still marked · 2. Original and test favorites recorded — 1. Quit PDR after protecting user work · 2. Confirm the process has exited · 3. Wait at least 8 seconds · 4. Relaunch PDR · 5. Open Audio › 「My Favorites」 — The marked effect is still listed with a filled heart. Match source and item identity in the shared or source list.
- R-015 [PM:p13, PM:p16, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given A downloaded Sound Effects item marked by this test after the sync check — 1. Click the test heart in Audio › 「My Favorites」 · 2. Leave the category · 3. Reopen Audio › 「My Favorites」 · 4. Check the original source list — The test effect is absent from favorites. · Its source heart is empty. · Original favorites are intact. Match source and item identity in the shared or source list.

## Downloads
- R-016 [PM:p17, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Downloads in icon view with a downloaded CyberLink BGM item marked by this test at the source — 1. Check its heart in 「Downloads」 · 2. Clear it there · 3. Check the source · 4. Mark it at the source · 5. Return to 「Downloads」 — The initial heart is filled. · Clearing it empties the source heart. · Marking at the source restores the filled heart in Downloads for the same item. Coordinate removal with the source case and reuse the same item.
- R-017 [PM:p17, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Downloads in icon view with a downloaded Meta BGM item marked by this test at the source — 1. Check its heart in 「Downloads」 · 2. Clear it there · 3. Check the source · 4. Mark it at the source · 5. Return to 「Downloads」 — The initial heart is filled. · Clearing it empties the source heart. · Marking at the source restores the filled heart in Downloads for the same item. Coordinate removal with the source case and reuse the same item.
- R-018 [PM:p17, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Downloads in icon view with a downloaded Sound Effects item marked by this test at the source — 1. Check its heart in 「Downloads」 · 2. Clear it there · 3. Check the source · 4. Mark it at the source · 5. Return to 「Downloads」 — The initial heart is filled. · Clearing it empties the source heart. · Marking at the source restores the filled heart in Downloads for the same item. Coordinate removal with the source case and reuse the same item.
- R-019 [PM:p17, Req: REQ-008, Req: REQ-010] Given 365 entitlement confirmed and one downloaded Meta track — Inspect the same track at the source and in Downloads details and icon views — No Premium badge appears in any of the three views. 365 implementation check only. Unknown entitlement is blocked. Do not apply Essential badge rules.
- R-087 [PM:p17, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given A downloaded audio item is unmarked at the source and in Downloads icon view — 1. Mark it in Downloads · 2. Inspect the source and My Favorites · 3. Clear the test mark at the source · 4. Return to Downloads — The source heart fills and one matching favorite appears. · Clearing at the source empties the Downloads heart. Repeat with the same three authorized source fixtures. Q-7: details view is observation only.

## Font Recent
- R-020 [PM:p4, PM:p5, PM:p6, Req: REQ-008, Req: REQ-009] Given Title selected with at least one recorded style — Open the font list — 「Recent」 appears above the main font list. · There is no collapse switch or separate filter on 「Recent」.
- R-021 [PM:p4, PM:p6, Req: REQ-008, Req: REQ-009] Given 1. No prior font history naturally available · 2. No reset allowed — Open the font list — The empty 「Recent」 heading is hidden. Blocked if prior history exists. Never reset.
- R-088 [PM:p6, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given Title selected with naturally empty Recent — 1. Apply a local style from the list · 2. Reopen it — Recent appears with the selected style first. Do not reset to obtain empty history.
- R-022 [PM:p4, PM:p6, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Title selected with six available local styles A–F absent from Recent — 1. Apply A, B, C and D in sequence, reopening the list for each · 2. Reopen the list — The first four recent entries read D, C, B, A. · There are at most five entries. Use available local styles and the same user throughout.
- R-023 [PM:p6, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Recent starts with D, C, B, A — 1. Apply E · 2. Reopen the list — Exactly five entries read E, D, C, B, A. Use available local styles and the same user throughout.
- R-024 [PM:p6, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Recent reads E, D, C, B, A — 1. Apply F · 2. Reopen the list — Exactly five entries read F, E, D, C, B. · A is no longer in 「Recent」. Use available local styles and the same user throughout.
- R-025 [PM:p6, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Recent reads F, E, D, C, B — 1. Select D again from 「Recent」 · 2. Reopen the list — D appears once. · The order is D, F, E, C, B. Use available local styles and the same user throughout.
- R-026 [PM:p4, PM:p6, Req: REQ-001, Req: REQ-008, Req: REQ-010, Req: REQ-011] Given Five recent names and order captured — 1. Quit PDR after protecting user work · 2. Confirm the process has exited · 3. Wait at least 8 seconds · 4. Relaunch PDR · 5. Open a title font list — The five names and their order match the capture. Use available local styles and the same user throughout.
- R-080 [PM:p6, Req: REQ-008, Req: REQ-011] Given Two local styles A and B of one family with distinct PostScript names under default behavior — 1. Apply A · 2. Apply B · 3. Reopen the list — Recent starts with B then A as separate entries.
- R-081 [PM:p6, Req: REQ-008, Req: REQ-011] Given Recent captured with available style C absent — 1. Open the list with automatic selection · 2. Hover over C · 3. Move the highlight with arrow keys · 4. Dismiss without confirming · 5. Reopen — Recent membership and order are unchanged.
- R-082 [PM:p6, Req: REQ-008, Req: REQ-011] Given Style C absent from Recent — 1. Highlight C with the arrow keys · 2. Press Enter · 3. Reopen the list — C applies and appears once at the front of Recent.
- R-083 [PM:p6, Req: REQ-008, Req: REQ-011] Given Editable 2D title and subtitle with different current fonts — 1. Apply A in the title · 2. Capture Recent · 3. Open the subtitle font list without applying a font · 4. Apply B in the subtitle · 5. Return to the title list — The subtitle initially shows the captured order. · The title then shows B first and A second. · Switching objects adds nothing.
- R-084 [PM:p6, Req: REQ-008, Req: REQ-011] Given No unsaved work and the same user and installed styles available — 1. Capture Recent · 2. Create a new project · 3. Open a title list without applying any font — Recent matches the captured entries and order.

## Font Favorites
- R-027 [PM:p4, PM:p6, Req: REQ-001, Req: REQ-008, Req: REQ-009] Given No original font favorites — Open the font list — There is no 「Favorites」 section. Never clear original favorites.
- R-028 [PM:p4, PM:p6, Req: REQ-008, Req: REQ-009] Given Recent populated and unmarked installed A visible in All — 1. Click the heart for A in 「All」 · 2. Reopen the list — 「Favorites」 appears between 「Recent」 and 「All」. · A has a filled heart. · There is no collapse switch or independent filter.
- R-029 [PM:p6, PM:p7, Req: REQ-008, Req: REQ-010] Given A and B marked by this test in Favorites — Click its filled heart without closing the font list — A remains in its original row with an empty heart. · B stays marked. · No blank row appears.
- R-030 [PM:p7, Req: REQ-008, Req: REQ-010] Given A still visible with an empty heart and B still marked in the open list — 1. Click its heart again before closing · 2. Close the font list · 3. Reopen it — A appears exactly once with a filled heart before and after reopening. · B stays marked.
- R-031 [PM:p6, PM:p7, Req: REQ-008, Req: REQ-010] Given A and B marked by this test — 1. Clear A in 「Favorites」 · 2. Close the font list · 3. Reopen it — A stays hollow until closure. · After reopening A is absent from Favorites and B is still marked.
- R-032 [PM:p6, PM:p7, Req: REQ-008, Req: REQ-009] Given B is the sole favorite and belongs to this test — 1. Clear B in 「Favorites」 · 2. Inspect before closing · 3. Close and reopen the list — B disappears immediately. · After reopening the empty Favorites heading is hidden. A lingering hollow row fails. Do not require immediate heading removal. Block if original marks exist.
- R-033 [PM:p6, Req: REQ-008, Req: REQ-009] Given Undownloaded font visible in 「All」 — Hover over the uninstalled row without pressing download — There is no enabled heart for this font. Required in this release.
- R-034 [PM:p6, Req: REQ-008, Req: REQ-009, Req: REQ-011] Given An approved free CMS font absent from Recent within the original two-font allowance — 1. Select the font in the list · 2. Wait for successful download · 3. Reopen the list before any further selection · 4. Mark the downloaded font · 5. Reopen the list — The downloaded style applies and heads Recent on the first reopen. · It appears in Favorites after marking. No further download if allowance is exhausted.
- R-085 [PM:p6, Req: REQ-008, Req: REQ-011] Given An authorized CMS font absent from Recent fails to download naturally on selection — Reopen Recent without retrying — The failed style has no entry. Blocked without a natural failure. Do not force an error or repeat downloads.

## Language Filter
- R-035 [PM:p4, PM:p6, PM:p8, Req: REQ-008, Req: REQ-009] Given 1. English application UI · 2. Installed and server fonts available · 3. Local off if available — 1. Open the font list with no explicit language selected · 2. Inspect the unfiltered list — Installed and server fonts are listed in All. Q-6: observe default language priority and alphabetical order only.
- R-036 [PM:p7, PM:p8, Req: REQ-008, Req: REQ-009] Given Title font list open — Click the language control — The menu offers an unfiltered choice plus English, Traditional Chinese, Simplified Chinese, Japanese and Korean. Accept All or Default for the unfiltered choice. Q-6: observe the mask separately.
- R-037 [PM:p4, PM:p8, PM:p9, PM:p10, Req: REQ-008, Req: REQ-009] Given 1. Language menu open over 「All」 · 2. A different priority language selected · 3. Recent and favorite names recorded — 1. Click 「English」 · 2. Inspect the list before dismissal · 3. Dismiss the menu and inspect the language icon · 4. Reopen the list if needed — English fonts move to the front of 「All」. · 「Recent」 and 「Favorites」 retain their names and order. Q-6: record refresh timing and icon text without grading either.
- R-038 [PM:p4, PM:p8, PM:p9, PM:p10, Req: REQ-008, Req: REQ-009] Given 1. Language menu open over 「All」 · 2. A different priority language selected · 3. Recent and favorite names recorded — 1. Click 「Traditional Chinese」 · 2. Inspect the list before dismissal · 3. Dismiss the menu and inspect the language icon · 4. Reopen the list if needed — Traditional Chinese fonts move to the front of 「All」. · 「Recent」 and 「Favorites」 retain their names and order. Q-6: record refresh timing and icon text without grading either.
- R-039 [PM:p4, PM:p8, PM:p9, PM:p10, Req: REQ-008, Req: REQ-009] Given 1. Language menu open over 「All」 · 2. A different priority language selected · 3. Recent and favorite names recorded — 1. Click 「Simplified Chinese」 · 2. Inspect the list before dismissal · 3. Dismiss the menu and inspect the language icon · 4. Reopen the list if needed — Simplified Chinese fonts move to the front of 「All」. · 「Recent」 and 「Favorites」 retain their names and order. Q-6: record refresh timing and icon text without grading either.
- R-040 [PM:p4, PM:p8, PM:p9, PM:p10, Req: REQ-008, Req: REQ-009] Given 1. Language menu open over 「All」 · 2. A different priority language selected · 3. Recent and favorite names recorded — 1. Click 「Japanese」 · 2. Inspect the list before dismissal · 3. Dismiss the menu and inspect the language icon · 4. Reopen the list if needed — Japanese fonts move to the front of 「All」. · 「Recent」 and 「Favorites」 retain their names and order. Q-6: record refresh timing and icon text without grading either.
- R-041 [PM:p4, PM:p8, PM:p9, PM:p10, Req: REQ-008, Req: REQ-009] Given 1. Language menu open over 「All」 · 2. A different priority language selected · 3. Recent and favorite names recorded — 1. Click 「Korean」 · 2. Inspect the list before dismissal · 3. Dismiss the menu and inspect the language icon · 4. Reopen the list if needed — Korean fonts move to the front of 「All」. · 「Recent」 and 「Favorites」 retain their names and order. Q-6: record refresh timing and icon text without grading either.
- R-042 [PM:p9, Req: REQ-008, Req: REQ-009] Given Language menu open — Inspect the close control and click 「X」 if present — If present, 「X」 closes the menu. Q-6: absence of 「X」 is observation only.
- R-043 [PM:p9, Req: REQ-008, Req: REQ-009] Given Language menu open — Click outside the language menu within the panel — The menu closes and the list is usable. Required on Mac. Missing functionality fails with verified prerequisites.
- R-044 [PM:p4, PM:p10, PM:p11, Req: REQ-008, Req: REQ-009] Given 1. English filter active · 2. A server-only font and local families identified — Click 「Local」 — 「Local」 replaces 「All」. · Only installed families appear, with English first. · 「Recent」 and 「Favorites」 stay unchanged. Required by PM Q02. Fail if Local is absent in the supported picker. Observe label differences separately.
- R-045 [PM:p4, PM:p6, PM:p11, Req: REQ-008, Req: REQ-009] Given 「Local」 enabled with English selected — Turn off 「Local」 — 「All」 again contains installed and server fonts with English first. Required on Mac. Missing functionality fails with verified prerequisites.

## Font Entry · Preview Window
- R-046 [PM:p6, PM:p22, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in Preview Window › floating text toolbar · 2. A local font previously used here — 1. Open the font list · 2. Choose a different family from 「Recent」 — 「Recent」 lists the previously used family. · The chosen recent family applies to the text. Required in this release.
- R-047 [PM:p6, PM:p7, PM:p22, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in Preview Window › floating text toolbar · 2. Unmarked installed font available — 1. Mark its heart in the font list · 2. Reopen the list · 3. Select the family from 「Favorites」 — The marked family appears in 「Favorites」. · The text uses that family. Remove only this test mark after checking. Required in this release.
- R-048 [PM:p6, PM:p22, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in Preview Window › floating text toolbar · 2. Server font not installed — 1. Open 「All」 · 2. Inspect an undownloaded family — An in-app download control is available for the family. · The font cannot yet be marked. Check availability only. Share the two-font budget across all entries. Required in this release.

## Font Entry · 2D Title Designer
- R-049 [PM:p6, PM:p23, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in 2D Title Designer › left text panel · 2. A local font previously used here — 1. Open the font list · 2. Choose a different family from 「Recent」 — 「Recent」 lists the previously used family. · The chosen recent family applies to the text. Required in this release.
- R-050 [PM:p6, PM:p7, PM:p23, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in 2D Title Designer › left text panel · 2. Unmarked installed font available — 1. Mark its heart in the font list · 2. Reopen the list · 3. Select the family from 「Favorites」 — The marked family appears in 「Favorites」. · The text uses that family. Remove only this test mark after checking. Required in this release.
- R-051 [PM:p6, PM:p23, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in 2D Title Designer › left text panel · 2. Server font not installed — 1. Open 「All」 · 2. Inspect an undownloaded family — An in-app download control is available for the family. · The font cannot yet be marked. Check availability only. Share the two-font budget across all entries. Required in this release.

## Font Entry · MGT Title Designer
- R-055 [PM:p6, PM:p24, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in MGT Title Designer › left text panel · 2. A local font previously used here — 1. Open the font list · 2. Choose a different family from 「Recent」 — 「Recent」 lists the previously used family. · The chosen recent family applies to the text. Required in this release.
- R-056 [PM:p6, PM:p7, PM:p24, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in MGT Title Designer › left text panel · 2. Unmarked installed font available — 1. Mark its heart in the font list · 2. Reopen the list · 3. Select the family from 「Favorites」 — The marked family appears in 「Favorites」. · The text uses that family. Remove only this test mark after checking. Required in this release.
- R-057 [PM:p6, PM:p24, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in MGT Title Designer › left text panel · 2. Server font not installed — 1. Open 「All」 · 2. Inspect an undownloaded family — An in-app download control is available for the family. · The font cannot yet be marked. Check availability only. Share the two-font budget across all entries. Required in this release.

## Font Entry · Subtitle Room
- R-067 [PM:p6, PM:p28, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in Subtitle Room › Character dialog · 2. A local font previously used here — 1. Open the font list · 2. Choose a different family from 「Recent」 — 「Recent」 lists the previously used family. · The chosen recent family applies to the text. Required in this release.
- R-068 [PM:p6, PM:p7, PM:p28, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in Subtitle Room › Character dialog · 2. Unmarked installed font available — 1. Mark its heart in the font list · 2. Reopen the list · 3. Select the family from 「Favorites」 — The marked family appears in 「Favorites」. · The text uses that family. Remove only this test mark after checking. Required in this release.
- R-069 [PM:p6, PM:p28, Req: REQ-008, Req: REQ-009] Given 1. Editable text selected in Subtitle Room › Character dialog · 2. Server font not installed — 1. Open 「All」 · 2. Inspect an undownloaded family — An in-app download control is available for the family. · The font cannot yet be marked. Check availability only. Share the two-font budget across all entries. Required in this release.

## Color Boards
- R-073 [PM:p13, PM:p18, Req: REQ-008, Req: REQ-009] Given No original favorites and an independent baseline for the same build and palette — Open 「Color Boards」 › 「Solid Color」 — The existing board count and order match the baseline. No fixed gray count. Do not restore defaults. Block without a baseline.
- R-074 [PM:p12, PM:p13, PM:p18, Req: REQ-001, Req: REQ-008, Req: REQ-011] Given Media Room open — Expand 「Color Boards」 — No separate 「My Favorites」 category appears. QA-approved Mac coverage. PM Q06 addresses sorting only.
- R-075 [PM:p18, PM:p19, Req: REQ-008, Req: REQ-009] Given Two distinct unmarked solid boards A and B outside the leading group with baseline order captured — 1. Mark A · 2. Inspect immediately · 3. Mark B without leaving the category · 4. Inspect immediately — A moves to the front at once with a filled heart. · B then leads A immediately. · Both are marked.
- R-076 [PM:p19, PM:p20, Req: REQ-008, Req: REQ-009] Given B is the newest test favorite and A is the next newest — 1. Switch to a different media category · 2. Return to the same board category — B and A still lead in that order ahead of unmarked boards. Compare against the order before leaving.
- R-086 [PM:p20, Req: REQ-008, Req: REQ-009] Given Test marks B and A lead the same palette with the original order recorded — 1. Clear B without leaving · 2. Inspect the grid · 3. Clear A · 4. Compare with the baseline immediately — A immediately leads after B is cleared. · Removing both restores the original order and count immediately.

## REQ-014 · Mac 365 additions from Favorites-Recent-AI-Verification.zip

Use the current PM rulings. Historical runs are references only. No new download allowance. Never remove original favorites. Clear only test marks and preserve user work.
- R-089 [PM:p6, Req: REQ-014] Given Recent reads E, D, C, B, A with local F absent — 1. Select C again and reopen · 2. Apply F and reopen — Recent reads C, E, D, B, A then F, C, E, D, B. · C appears once and A is evicted.
- R-090 [PM:p6, Req: REQ-014] Given Regular and Bold of one family have distinct PostScript names and are selectable separately — 1. Apply Regular, Bold and Regular in turn · 2. Reopen after each selection — Regular leads first. · Bold then leads Regular. · Finally Regular leads Bold with one entry per style.
- R-091 [PM:p6, Req: REQ-014] Given Disposable project copy, same user and installed styles, no unsaved user work — 1. Apply A · 2. Apply B and capture Recent · 3. Read Recent in a blank project · 4. Quit normally and confirm exit · 5. Wait at least 8 seconds · 6. Relaunch and reopen the copy · 7. Read Recent without applying another font — Both reads match the full captured order, starting with B then A.
- R-092 [PM:p6, Req: REQ-014] Given A natural download failure for authorized free font C left C unavailable and absent from Recent — 1. Capture the failed state and Recent · 2. After natural recovery retry the same C once within authorization · 3. Confirm application and reopen — C is absent after failure. · After successful download C applies and appears exactly once at the front of Recent.
- R-093 [PM:p14, Req: REQ-014] Given One authorized, undownloaded free CyberLink BGM item with remaining allowance — 1. Record name and hover before download · 2. Download that exact item if authorized · 3. Hover again and mark it · 4. Find it in My Favorites — No favorite heart before download. · Once downloaded the heart is usable and the same marked item appears once in My Favorites.
- R-094 [PM:p15, Req: REQ-014] Given One authorized, undownloaded free Meta BGM item with remaining allowance — 1. Record name and hover before download · 2. Download that exact item if authorized · 3. Hover again and mark it · 4. Find it in My Favorites — No favorite heart before download. · Once downloaded the heart is usable and the same marked item appears once in My Favorites.
- R-095 [PM:p16, Req: REQ-014] Given One authorized, undownloaded free Sound Effects item with remaining allowance — 1. Record name and hover before download · 2. Download that exact item if authorized · 3. Hover again and mark it · 4. Find it in My Favorites — No favorite heart before download. · Once downloaded the heart is usable and the same marked item appears once in My Favorites.
- R-096 [PM:p17, Req: REQ-014] Given One downloaded unmarked CyberLink BGM item visible in Downloads icon view — 1. Mark at source and inspect Downloads · 2. Clear there and inspect My Favorites · 3. Mark again in Downloads and inspect My Favorites · 4. Clear at source and check Downloads — Downloads shows a filled heart first. · My Favorites loses the item then restores it once. · The Downloads heart ends empty.
- R-097 [PM:p17, Req: REQ-014] Given One downloaded unmarked Meta BGM item visible in Downloads icon view — 1. Mark at source and inspect Downloads · 2. Clear there and inspect My Favorites · 3. Mark again in Downloads and inspect My Favorites · 4. Clear at source and check Downloads — Downloads shows a filled heart first. · My Favorites loses the item then restores it once. · The Downloads heart ends empty.
- R-098 [PM:p17, Req: REQ-014] Given One downloaded unmarked Sound Effects item visible in Downloads icon view — 1. Mark at source and inspect Downloads · 2. Clear there and inspect My Favorites · 3. Mark again in Downloads and inspect My Favorites · 4. Clear at source and check Downloads — Downloads shows a filled heart first. · My Favorites loses the item then restores it once. · The Downloads heart ends empty.
- R-099 [PM:p6, Req: REQ-014] Given Two English UI title objects A and B with different fonts and Recent captured — 1. Select title A, open the list and dismiss without applying · 2. Repeat on B · 3. Repeat on A — Each list opens with the current title font selected. · Recent stays unchanged across all three reads.
- R-100 [PM:p7, Req: REQ-014] Given Only test font A is marked and visible in Favorites — 1. Clear A and inspect without closing · 2. Mark A again from All in the same panel · 3. Reopen and check Favorites — The last row disappears immediately. · A returns once with a filled heart and remains after reopen. · Record heading timing separately.
- R-101 [PM:p20, Req: REQ-014] Given Unmarked solid colors A and B identified by RGB with baseline order and count captured — 1. Mark A · 2. Mark B · 3. Clear B · 4. Mark B again · 5. Leave and return to Solid Color · 6. Inspect after every action by color — A leads, then B leads A, then A leads, then B leads A immediately and after return. · Count and relative order of untouched colors stay unchanged.
- R-102 [PM:p10, Req: REQ-014] Given Traditional Chinese selected with local and server-only fonts identified and both history lists recorded — 1. Turn Local on and inspect the list · 2. Turn it off and compare both history lists — Only installed fonts remain while enabled. · Server fonts return when disabled. · Traditional Chinese stays first and Recent and Favorites are unchanged.
- R-103 [PM:p8, Req: REQ-014] Given English UI with a non-English priority, Local off and installed and server-only fonts identified — 1. Clear the language choice and reopen All · 2. Check both sample fonts and record leading names and the group boundary — All includes both installed and server-only fonts after clearing the selection.
- R-104 [PM:p7, Req: REQ-014] Given Two installed unmarked fonts A and B, baseline captured and no unsaved user work — 1. Mark A and B in sequence · 2. Reopen Favorites and record names and order · 3. Quit normally and confirm exit · 4. Wait at least 8 seconds · 5. Relaunch and inspect Favorites for the same user · 6. Remove only the two test marks — Both marked fonts are present once each on reopening the list. · Record membership and order after relaunch as observations.

## Open questions
- Q-6 [PM] Which default order, refresh timing, mask, close button and language icon text are mandatory for the Mac language menu (010)?
- Q-7 [PM] Must Downloads details view show and allow toggling the favorite heart on Mac (p17, RD Q07)?

## Coverage
### Hidden clauses
| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | The marked track is still listed with a filled heart. | Compare saved list captures before and after relaunch. | TC-004 |
| R-005 | The test track is absent from favorites. | Compare the refreshed list with the baseline. | TC-005 |
| R-009 | The marked track is still listed with a filled heart. | Compare saved list captures before and after relaunch. | TC-009 |
| R-010 | The test track is absent from favorites. | Compare the refreshed list with the baseline. | TC-010 |
| R-014 | The marked effect is still listed with a filled heart. | Compare saved list captures before and after relaunch. | TC-014 |
| R-015 | The test effect is absent from favorites. | Compare the refreshed list with the baseline. | TC-015 |
| R-026 | The five names and their order match the capture. | Compare ordered names across launches. | TC-026 |
| R-030 | A remains a favorite with a filled heart. | Reopen after re-marking. | TC-030 |
| R-031 | A leaves 「Favorites」. | Compare membership before and after closure. | TC-031 |
| R-032 | The empty 「Favorites」 section disappears. | Compare headings after closure. | TC-032 |
| R-076 | B then A remain first on return. | Compare the same colors and hearts across category visits. | TC-076 |

### Variants
| Requirement | Variant | Rows |
|---|---|---|
| R-001 | CyberLink BGM | TC-001 |
| R-006 | Meta BGM | TC-006 |
| R-011 | Sound Effects | TC-011 |
| R-016 | CyberLink BGM | TC-016 |
| R-017 | Meta BGM | TC-017 |
| R-018 | Sound Effects | TC-018 |
| R-021 | Empty | TC-021 |
| R-022 | Four selections | TC-022 |
| R-023 | At capacity | TC-023 |
| R-024 | Overflow | TC-024 |
| R-025 | Repeat | TC-025 |
| R-026 | Relaunch | TC-026 |
| R-027 | Empty | TC-027 |
| R-028 | Populated | TC-028 |
| R-029 | Pending removal | TC-029 |
| R-030 | Undo pending removal | TC-030 |
| R-031 | Partial removal | TC-031 |
| R-032 | Last removal | TC-032 |
| R-033 | Server | TC-033 |
| R-034 | Installed | TC-034 |
| R-035 | Default | TC-035 |
| R-037 | EN | TC-037 |
| R-038 | TC | TC-038 |
| R-039 | SC | TC-039 |
| R-040 | JP | TC-040 |
| R-041 | KR | TC-041 |
| R-042 | 「X」 | TC-042 |
| R-043 | outside the language menu within the panel | TC-043 |
| R-044 | Local on | TC-044 |
| R-045 | Local off | TC-045 |
| R-046 | Preview Window | TC-046 |
| R-047 | Preview Window | TC-047 |
| R-048 | Preview Window | TC-048 |
| R-049 | 2D Title Designer | TC-049 |
| R-050 | 2D Title Designer | TC-050 |
| R-051 | 2D Title Designer | TC-051 |
| R-055 | MGT Title Designer | TC-055 |
| R-056 | MGT Title Designer | TC-056 |
| R-057 | MGT Title Designer | TC-057 |
| R-067 | Subtitle Room | TC-067 |
| R-068 | Subtitle Room | TC-068 |
| R-069 | Subtitle Room | TC-069 |
| R-073 | Default | TC-073 |
| R-075 | Before exit | TC-075 |
| R-076 | After return | TC-076 |
| R-089 | ZIP 014 | TC-089 |
| R-090 | ZIP 016 | TC-090 |
| R-091 | ZIP 018 | TC-091 |
| R-092 | ZIP 019 | TC-092 |
| R-093 | ZIP 009, 021 | TC-093 |
| R-094 | ZIP 021 | TC-094 |
| R-095 | ZIP 021 | TC-095 |
| R-096 | ZIP 020 | TC-096 |
| R-097 | ZIP 020 | TC-097 |
| R-098 | ZIP 020 | TC-098 |
| R-099 | ZIP 023 EN | TC-099 |
| R-100 | ZIP 024 | TC-100 |
| R-101 | ZIP 025 | TC-101 |
| R-102 | ZIP 011 | TC-102 |
| R-103 | ZIP 010 | TC-103 |
| R-104 | ZIP RD 002 | TC-104 |

### Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001, R-002, R-003, R-004, R-005, R-006, R-007, R-008, R-009, R-010, R-011, R-012, R-013, R-014, R-015, R-016, R-017, R-018, R-019, R-020, R-021, R-022, R-023, R-024, R-025, R-026, R-027, R-028, R-029, R-030, R-031, R-032, R-033, R-034, R-035, R-036, R-037, R-038, R-039, R-040, R-041, R-042, R-043, R-044, R-045, R-046, R-047, R-048, R-049, R-050, R-051, R-055, R-056, R-057, R-067, R-068, R-069, R-073, R-074, R-075, R-076 |
| REQ-008 | R-001, R-077, R-002, R-003, R-004, R-005, R-006, R-078, R-007, R-008, R-009, R-010, R-011, R-079, R-012, R-013, R-014, R-015, R-016, R-017, R-018, R-019, R-087, R-020, R-021, R-088, R-022, R-023, R-024, R-025, R-026, R-080, R-081, R-082, R-083, R-084, R-027, R-028, R-029, R-030, R-031, R-032, R-033, R-034, R-085, R-035, R-036, R-037, R-038, R-039, R-040, R-041, R-042, R-043, R-044, R-045, R-046, R-047, R-048, R-049, R-050, R-051, R-055, R-056, R-057, R-067, R-068, R-069, R-073, R-074, R-075, R-076, R-086 |
| REQ-009 | R-001, R-002, R-003, R-004, R-006, R-007, R-009, R-011, R-012, R-013, R-014, R-020, R-021, R-088, R-027, R-028, R-032, R-033, R-034, R-035, R-036, R-037, R-038, R-039, R-040, R-041, R-042, R-043, R-044, R-045, R-046, R-047, R-048, R-049, R-050, R-051, R-055, R-056, R-057, R-067, R-068, R-069, R-073, R-075, R-076, R-086 |
| REQ-010 | R-077, R-005, R-078, R-008, R-010, R-079, R-015, R-016, R-017, R-018, R-019, R-087, R-022, R-023, R-024, R-025, R-026, R-029, R-030, R-031 |
| REQ-011 | R-001, R-077, R-002, R-003, R-004, R-005, R-006, R-078, R-007, R-008, R-009, R-010, R-011, R-079, R-012, R-013, R-014, R-015, R-016, R-017, R-018, R-087, R-088, R-022, R-023, R-024, R-025, R-026, R-080, R-081, R-082, R-083, R-084, R-034, R-085, R-074 |
| REQ-014 | R-089, R-090, R-091, R-092, R-093, R-094, R-095, R-096, R-097, R-098, R-099, R-100, R-101, R-102, R-103, R-104 |

### Scope limits
No generation job, error code, price or configurable output combination is specified. Local plus English is the explicit example. Pages 1–3, 12 and 21 provide context. Exclude Create Disc (p. 30), AI Images, Stock Media and other unrelated libraries. Optional exploration is separate. Q-6 and Q-7 are observation only.

### Job states
PDF scope is limited to user-visible download and favorite states.
| Operation | Before | Completed |
|---|---|---|
| Font download | TC-033 | TC-034 |
| Audio favorite | TC-002, TC-007, TC-012 | TC-004, TC-009, TC-014 |
| Color favorite | TC-075 | TC-076 |

### Exit × stage
Visible exits specified in the deck.
| Stage | Close or leave | Return |
|---|---|---|
| Font removal | TC-029 | TC-030, TC-031, TC-032 |
| Language menu | TC-042, TC-043 | TC-037 |
| Color Boards | TC-075 | TC-076 |

### Error classes
The PDF specifies eligibility but no server error codes.
| Operation | Ineligible | Server errors |
|---|---|---|
| Mark font | TC-033 | n/a (no error contract) |
| Download font | n/a (no tier rules given) | TC-085 (natural failure only) |
