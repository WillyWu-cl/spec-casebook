# AI Edit Agent Phase 3: Guide users to feature rooms — requirements (android)
Spec: the PM Figma page 3419:161 「27 1M Guide users to feature rooms」 of the 「AI Edit Agent (Edit by Text)」 file
(M4QN0nxq2VNRbg1dp0S3Ha), read through figma-pm (qa1) on 2026-12-21; spec set 2026-12-21 (Figma-only, no PDF, no Design
link). `[PM:<board>; <D-ids>]` = a board of that set (`specs/2026-12-21/extracted/boards/`): `flow` (Spec - Flow),
`ui` (Spec - UI), `room-list` (Spec - Room list), `credit` (Credit & 方案), `competitor`, `header`. The D-ids are the
PM's own rule ids on the page. There is no Design frame yet, so every row is PM-only (pass 7): the PM mockups are
「示意」 and their chip wording is sample AI text.

## Scope
- R-001 [Req: REQ-001; PM:header; D0] This table covers what 27 1M changes in the AI Edit Agent: the further-edit suggestions under an I2I result split into GAI and non-GAI, non-GAI suggestions that open a feature room, and the way back to the chat through the Edit Room. Earlier Agent rules (Inspiration board, GPT Image 2.5) are in phd/ai-edit-agent. — NOT TESTABLE: scope statement.

## Suggestions under an I2I result
- R-002 [PM:flow ①, ui default; D1-01] Under a single-image I2I result the AI Edit Agent shows 4 further-edit suggestions in two sections.
- R-003 [PM:ui default; D1-02, D2-06] The section 「Want to try something more creative?」 holds 2 GAI suggestions (creative ideas), shown first.
- R-004 [PM:ui default, flow alt paths; D1-02] Tapping a GAI suggestion keeps today's behaviour: the request is sent and generated in the chat.
- R-005 [PM:ui default; D1-03] The section 「Continue editing in other rooms」 holds 2 non-GAI suggestions (practical edits); tapping one opens the matching feature room.
- R-006 [PM:ui default, room-list FYI; D2-04] The two sections never offer the same case.
- R-007 [PM:ui default; D2-12] Both kinds of suggestion look the same; only the section titles tell them apart.
- R-008 [PM:ui shortfall_1, flow overview; D2-04, D2-05] When the AI (iris) has only 1 non-GAI idea that can be routed, the non-GAI section shows 1 chip and the GAI section 3, still 4 in all.
- R-009 [PM:ui shortfall_1; D2-08] A non-GAI idea whose room is not on the list is dropped and replaced by a GAI suggestion (server side: observed through the rooms the chips open).
- R-010 [PM:ui shortfall_0; D2-04] With no non-GAI idea all 4 suggestions are GAI and the title 「Continue editing in other rooms」 is not shown.
- R-011 [PM:ui multi_result, flow alt paths; D2-02; Req: REQ-004] When one reply holds several images, no non-GAI suggestion is offered: all 4 are GAI, in one section titled 「Want to try something more creative?」 (Q-3).
- R-012 [PM:flow overview, header; D2-01, D0] Only I2I replies change: video replies and the V2V cross-promotion stay as they are.
- R-013 [PM:flow overview; D2-14; Req: REQ-005] Only the new app version gets the new suggestions; an older app keeps the old ones. The new version is 20.20.0 (Q-10).
- R-014 [PM:flow overview; D2-04, D2-05] Every single-image I2I result shows exactly 4 suggestions: the AI brainstorms further edits, splits them into GAI and non-GAI, aims at 2 + 2 and fills with GAI when non-GAI is short.
- R-015 [PM:flow overview; D2-16] The I2I result images the Agent makes are saved in My AI Artwork as today; edits made after entering a room leave the Agent and are not handled by it.

## Opening a feature room
- R-016 [PM:flow ②, ui room; D1-03, D2-10; Req: REQ-004] Tapping a non-GAI suggestion opens the matching feature room through a room-level deeplink; each room opens as it does from its Edit Room tab (Q-2).
- R-017 [PM:ui room; D2-03] The room's input image is the result image of the reply the suggestion belongs to.
- R-018 [PM:ui room, room-list; D2-10] The deeplink goes to the room only: no tool or tab inside the room is preselected.
- R-019 [PM:ui room, flow alt paths; D1-04, D1-06; Req: REQ-004] Inside the room the screen and controls follow the Edit Room rules; 「‹」, 「✕」 and the leave prompt follow the Edit Room rules. With a change, 「‹」 first asks whether to discard the change (Q-4).
- R-052 [Req: REQ-005; PM:flow alt paths; D1-06] In a room opened from the Agent, 「✕」 acts as the back button, like 「‹」: with no change it returns straight to the original chat with its history; with a change it first shows the Edit Room's discard dialog and returns to the chat once the change is discarded. It never goes to the Edit Room (Q-5; PM Meg Chen, knowledge center #30b8d970b911; RD still to confirm it can be built).
- R-020 [PM:flow ③, ui room; D1-04] 「✓」 (Apply, bottom right) leaves the room to the Edit Room.
- R-021 [PM:credit, ui room; D3-01] PRO tools, daily counts and locks inside the room follow the room's own rules.
- R-022 [PM:credit, ui room, room-list; D3-02] The rooms offered are not filtered by the user's plan.
- R-023 [PM:credit, ui edit; D3-01] Going into a room and coming back to the chat use no chat quota and no credits.

## Back to the chat
- R-024 [PM:flow ④, ui edit; D1-05] In the Edit Room the first button of every tab is the Agent (「AI Edit Agent」).
- R-025 [PM:flow ④, ui edit; D1-05, D3-01; Req: REQ-004] Tapping it there returns to the original chat with its history kept; the image edited in the room is not added to the chat (Q-6).
- R-026 [PM:flow alt paths, ui edit; D1-05] Only the path Agent → feature room → Edit Room → Agent returns to the original chat; every other way into the Agent keeps today's behaviour (this changes today's Edit Room → Agent behaviour on that path only).

## Rooms the Agent may open (Spec - Room list)
- R-027 [PM:room-list] Adjustment (Edit Room tab 「Enhance」, iOS / Android): brightness, contrast, exposure, saturation, colour temperature (e.g. 「Brighten it」, 「Soften the yellow wash」).
- R-028 [PM:room-list] Filter (tab 「Enhance」): colour grading, overall tone or mood (e.g. 「Give it a warm film tone」).
- R-029 [PM:room-list] Blur / Focus (tab 「Effects」): background blur, depth of field, focus on the subject (e.g. 「Blur the background」).
- R-030 [PM:room-list] Denoise (tab 「Enhance」): noise and grain in the dark areas (e.g. 「Reduce the noise」).
- R-031 [PM:room-list; D2-08, D2-11] Enhance (tab 「Enhance」): overall quality, blurry or out-of-focus photos (e.g. 「Make it clearer」, 「Sharpen the blurry photo」).
- R-032 [PM:room-list; D2-08, D2-11] Wire Removal (tab 「Edit」): removing power lines (e.g. 「Remove the power lines」), opened in the AI Removal category where Wire Removal sits (Q-1, REQ-004: the note naming the Quick Actions category does not apply).
- R-033 [PM:room-list] Removal (tab 「Edit」): removing passers-by, clutter, unwanted objects (e.g. 「Remove the person in the background」).
- R-034 [PM:room-list] Beautify (Portrait Tools) (tab 「Portrait」): skin smoothing, spot fading, concealing, brightening the eyes (e.g. 「Smooth the skin」).
- R-035 [PM:room-list; Req: REQ-004] Body Tuner (tab 「Portrait」): slimming, longer legs, reshaping (e.g. 「Slim the waist」). Body Reshape, the name in the [FYI] table, has been renamed Body Tuner (Q-11).
- R-036 [PM:room-list] Cutout (tab 「Edit」): removing the background, cutting out the subject (e.g. 「Cut out the subject」).
- R-037 [PM:room-list] Background (tab 「Edit」): a solid-colour or picture background (e.g. 「Use a white background」).
- R-038 [PM:room-list] Text (tab 「Edit」): adding a title or text (e.g. 「Add a caption」).
- R-039 [PM:room-list] Sticker (tab 「Edit」): adding stickers or emoji (e.g. 「Add some stickers」).
- R-040 [PM:room-list] Mosaic (tab 「Edit」): hiding faces or private information (e.g. 「Blur out the license plate」).
- R-041 [PM:room-list; D2-06, D2-07, D2-08] Rooms off the list are never opened; ideas for them, and requests the list does not cover (outfit, pose, hairstyle, style transfer, scene), stay in the chat as GAI suggestions: Crop; Brush, Add Image, InstaFill; Light Hits, Splash, Fisheye, VHS, Glitch, Invert, Live, Overlay Effect, Mirror; ID Photo, Collage, Camera; AI Relight; every GAI room (AI Hairstyle, Hair Volume, AI Glow Up, AI Replace, AI Expand, AI Scene, People Background, AI Face Swap, AI Try-On, AI Art, Style Transfer, AI Headshot, AI Outfit, Image to Video and others); HDR, Vignette, Sky, Dehaze, Makeup, Frame, Quick Actions (Auto).
- R-042 [PM:room-list; D2-13] Both platforms share one list (their intersection): Move and Clone (Android only) and AI Color (iOS only) are never opened.
- R-043 [PM:room-list; D2-11] Removal and Enhance open on their default entry; no GAI / non-GAI mode is chosen for the user.
- R-044 [PM:room-list; D2-08, D2-11] Every Deblur idea goes to Enhance.

- R-051 [Req: REQ-004] After the round trip (Agent → room → Edit Room → Agent), the chat's 「‹」 goes back to where the chat was first opened (e.g. the Launcher), not to the Edit Room (Q-8). Leaving the Edit Room reached from the room is assumed to do the same (Q-14).

## Tracking
- R-045 [PM:credit; D3-02] Tracking is added to watch the conversion from suggestion to room (event names not given: Q-7).

## Flow arrows
- R-046 [PM:flow flow arrow 3422-615 ; DS: flow arrow 3422-615 https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-615] Chip 「Soften the yellow wash」 → Feature room · Adjustment. Walked by: TC-004.
- R-047 [PM:flow flow arrow 3422-627 ; DS: flow arrow 3422-627 https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3422-627] Room 「‹」 → Agent chat I2I result. Walked by: TC-005.
- R-048 [PM:flow flow arrow 3432-916 ; DS: flow arrow 3432-916 https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3432-916] Room 「✓」 Apply → Edit Room. Walked by: TC-008.
- R-049 [PM:flow flow arrow 3432-920 ; DS: flow arrow 3432-920 https://www.figma.com/design/M4QN0nxq2VNRbg1dp0S3Ha/AI-Edit-Agent--Edit-by-Text-?node-id=3432-920] Edit Room 「AI Edit Agent」 → the original chat with its history. Walked by: TC-010.

## Android
- R-050 [Rule: Android system Back] System Back on the feature room, the Edit Room reached from it and the chat reached again acts as the screen's own way out (‹, the Edit Room's own leave rule).

## Open questions
- Q-7 「加 tracking 觀察轉換」 [D3-02]: which events and params? No row can assert them; TC-043 records what is sent. R-045.
- Q-9 The split (2 + 2, 3 + 1, 4 + 0), dropped rooms and which room a chip names come from the AI. How can QA force each state and each room (a debug switch, fixed test prompts or photos)? Assumption: none; rows record what natural results show and are Inconclusive when a state is not seen. R-008, R-009, R-010, R-027 – R-040; TC-017, TC-018, TC-021, TC-025 – TC-038.
- Q-12 The room list gives each room an 「Edit Room tab」. After 「✓」 does the Edit Room open on that tab, or on its default tab? Assumption: the spec does not say; TC-008 records the tab. R-020.
- Q-13 Languages: the two new section titles are new strings. Which languages ship them (no translation sheet given)? No MUI rows until answered. R-003, R-005. No row: the language list is not known.
- Q-14 Q-8's answer (「回到最初開啟的地方」) settles the chat's 「‹」. Where does leaving the Edit Room reached from the room (system Back after Apply) go: the Launcher where the flow started, the chat, or the Edit Room's own previous screen? Assumption: the Launcher, as for the chat. R-051; TC-050.

## Answered questions
- Q-1 Wire Removal: the room list says it opens 「the AI Removal category where Wire Removal sits」, the note under the list says 「Wire Removal 導去 Quick Actions 分類」 [D2-08, D2-11], and Quick Actions (Auto) is listed as not offered. Which category opens? Assumption: the AI Removal category (the table row). R-032; TC-030. Answer (2026-12-22, REQ-004, review page): 「去AI Removal」: the AI Removal category. R-032 (TC-030).
- Q-2 The room list has 「iOS deeplink」 and 「Android deeplink」 columns but no values. Which deeplink does each room use? Assumption: each room opens as it does from its Edit Room tab; the rows record the room's title. R-016; TC-004, TC-025 – TC-038. Answer (2026-12-22, REQ-004, review page): 「同假設」: each room opens as it does from its Edit Room tab. R-016 (TC-004, TC-025 – TC-038).
- Q-3 A reply with several images shows 4 GAI suggestions 「in one section」 [D2-02]: what is that section's title? Assumption: 「Want to try something more creative?」, as the mockup draws. R-011; TC-019. Answer (2026-12-22, REQ-004, review page): 「同假設」: the section is titled 「Want to try something more creative?」. R-011 (TC-019).
- Q-4 The flow arrow takes the room's 「‹」 straight back to the chat, while the notes say 「‹ / ✕ and the leave prompt follow the Edit Room rules」. After a change in the room, does 「‹」 ask first, and with which dialog? Assumption: the Edit Room's leave dialog, then the chat. R-019; TC-006, TC-049. Answer (2026-12-22, REQ-004, review page): 「會詢問 discard change」: with a change, 「‹」 asks whether to discard the change. R-019 (TC-006, TC-049).
- Q-5 Where does the room's 「✕」 lead when the room was opened from the Agent: the Edit Room (as for a room opened there) or the chat? No assumption: TC-007 records it. Sent to PM (Meg Chen) on 2026-12-22, knowledge center question #30b8d970b911 (REQ-003). Answer (2026-12-22, REQ-005, Meg Chen): ✕ returns to the original chat with its history, like 「‹」 (the back button); with a change it first shows the discard dialog, without one it returns at once. RD still to confirm it can be built. R-052 (TC-007, TC-052).
- Q-6 After 「AI Edit Agent」 in the Edit Room brings the user back, is the image edited in the room added to the chat? D2-16 says room edits are not the Agent's. Assumption: no, the chat is as it was. R-025; TC-010. Answer (2026-12-22, REQ-004, review page): 「不會」: the edited image is not added to the chat. R-025 (TC-010).
- Q-8 Once the round trip has brought the user back to the original chat, where does the chat's 「‹」 (and Android system Back) lead: the Edit Room, or where the chat was first opened (the Launcher)? And where does the Edit Room lead when left? No assumption: TC-016, TC-050, TC-051 record it. Answer (2026-12-22, REQ-004, review page): 「回到最初開啟的地方」: the chat's 「‹」 and system Back go back to where the chat was first opened (the Launcher in these rows). Where the Edit Room itself leads is not stated: Q-14. R-051 (TC-016, TC-051).
- Q-10 「僅新版 App 套用」 [D2-14]: from which app version, and does an older app really keep the 4 GAI suggestions (same server)? Assumption: builds before 27 1M keep the old suggestions. R-013; TC-023. Answer (2026-12-22, REQ-005, review page): 「新版就是20.20.0」: the new suggestions start in 20.20.0; builds before it keep the old ones. R-013 (TC-023).
- Q-11 Room list vs the [FYI] category table: the list names 「Body Tuner」, the FYI table 「Body Reshape」. Assumption: the same room, shown as Body Tuner in the app. R-035; TC-033. Answer (2026-12-22, REQ-004, review page): 「Body Reshape已經改名成Body Tuner了」: the same room, now named Body Tuner. R-035 (TC-033).

## Coverage passes and standing inputs
### Job states

| Job | Start / loading | Success | Failure | Retry | Second failure | Partial success | Stop | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|---|---|---|
| I2I request with its 2 + 2 suggestions | TC-001 | TC-001 | n/a (spec silent: today's Agent rules) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-044 | TC-001 | n/a (spec silent) |
| Opening a room from a chip | TC-004 | TC-004 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no Stop) | TC-045 | TC-004 | n/a (no notice) |

### Error classes

| Job | Error classes |
|---|---|
| All jobs | n/a (the spec names no error classes) |

### Exit × stage

| Stage | ‹ | ✕ | ✓ / AI Edit Agent | System Back |
|---|---|---|---|---|
| Feature room, unchanged | TC-005 | TC-052 | TC-008 | TC-048 |
| Feature room, changed | TC-006 | TC-007 | TC-008 | TC-049 |
| Edit Room after Apply | n/a (no ‹ on the Edit Room; Home not in this spec) | n/a (not drawn) | TC-010 | TC-050 |
| Original chat reached again | TC-016 | n/a (not drawn) | n/a | TC-051 |

### System back

- Feature room, unchanged → as ‹ (back to the chat): TC-048
- Feature room, changed → as ‹ with a change (Q-4): TC-049
- Edit Room after Apply → the Edit Room's own rule, then where the flow was first opened (Q-14): TC-050
- Original chat reached again → as the chat's ‹: where the chat was first opened (R-051): TC-051

### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-004 | the GAI suggestion's request is sent and generated in the chat, and charged as any image request | the chat and the credit balance | TC-002, TC-021 |
| R-009 | a room off the list is dropped on the server and replaced by GAI | the rooms every non-GAI chip opens over the run | TC-020 |
| R-017 | the room is given the result image, not the original photo | the image shown in the room | TC-004, TC-011 |
| R-023 | no chat quota and no credits are used by the round trip | the free chats left, the balance and the credit detail page | TC-039, TC-041, TC-042 |
| R-013 | only the new app version gets the new suggestions | an older build on the same server | TC-023 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-022 | Premium user | TC-004 |
| R-022 | Free user | TC-039, TC-040 |
| R-023 | Premium user | TC-004, TC-010, TC-042 |
| R-023 | Free user | TC-039, TC-041 |
| R-002 | single result, 2 + 2 | TC-001 |
| R-014 | 3 + 1 (shortfall_1) | TC-017 |
| R-014 | 4 + 0 (shortfall_0) | TC-018 |
| R-011 | several result images | TC-019 |
| R-026 | Agent → room → Edit Room → Agent | TC-010, TC-015 |
| R-026 | Launcher › Edit › Edit Room → Agent | TC-013 |
| R-026 | after a round trip, a new Edit Room → Agent | TC-014 |

### Repeated screens

| Board | Screen | What differs | Rows |
|---|---|---|---|
| ui | * | the 2 + 2 chat drawn per state (default, shortfall_1, shortfall_0, multi_result) and the room and Edit Room drawn again with notes | same: one screen per state, each its own row (TC-001, TC-017, TC-018, TC-019); the room and Edit Room repeat flow screens (TC-004, TC-008) |
| flow | * | the chat drawn before the room and again after the return | same: the same chat at two flow steps (TC-001, TC-010) |

### Entry points

- `primary` Launcher › 「AI Edit Agent」 shortcut with a photo › an I2I result (PM flow 「Entry: I2I response (single result)」): every section above
- Launcher › 「Edit」 › Edit Room › 「AI Edit Agent」 › an I2I result (knowledge KP-032, the Agent's own entries): Section 「Entry › Edit Room › AI Edit Agent」, TC-047
- A chat reopened from the Agent's History: TC-046

### Domain rules

| Entry | Requirements |
|---|---|
| KP-017 | R-023 (TC-042: the credit detail lists every AI use) |
| KP-026 | R-015 (TC-024: the History button opens My AI Artwork) |
| KP-032 | R-017 (the room is given the result image) |
| KP-039 | R-002 (TC-044: a result finished in the background shows on return) |
| KP-012 | n/a (the tier switch is in the Preconditions; no paid-mode rule of this spec) |
| KP-014 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-015 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-016 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-018 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-019 | n/a (no new Generate action: GAI chips keep today's sending, covered in phd/ai-edit-agent) |
| KP-020 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-021 | n/a (no chat-quota number asserted; R-023 checks the quota is unchanged) |
| KP-024 | n/a (the Agent's results are covered by KP-026 / R-015) |
| KP-025 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-027 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-028 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-029 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-030 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-033 | n/a (the Agent's room deeplink preselects nothing: R-018 is the spec rule here) |
| KP-034 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-035 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-036 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-037 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-038 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-040 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-041 | n/a (room editing follows the Edit Room rules, not re-tested here) |
| KP-042 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-043 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-044 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-045 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-046 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-047 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-048 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-049 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-050 | n/a (another feature's rule; this spec adds no screen it governs) |
| KP-134 | n/a (Adjustment's own Undo is not part of this spec) |

### Request ledger coverage

| Request | Requirements |
|---|---|
| REQ-001 | R-001 – R-050 (new table from the PM Figma page 3419:161) |
| REQ-004 | R-011, R-016, R-019, R-025, R-032, R-035, R-051 (review-page answers to Q-1, Q-2, Q-3, Q-4, Q-6, Q-8, Q-11) |
| REQ-005 | R-013, R-052 (PM answer to Q-5, Cases page answer to Q-10) |
