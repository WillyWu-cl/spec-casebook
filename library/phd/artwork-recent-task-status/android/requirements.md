# Artwork: processing tasks shown in Recent — requirements (android)
Spec: Artwork Recent task status - PM Figma 14763-2196.md (spec set 2026-12-21, Figma only: PM file UX-Issues, page 「27 1M UIUX Revamp」, block 「Artwork Refinement」, requirement 14898:161, mockup 「Photo Recent」 14898:2675)
Read from the Figma text layer (get_metadata) and the mockup screenshot (boards/pm-artwork-recent.md). The control inventory is owed (figma-pending.json: use_figma not available to qa1, Dev / View seats). No Design or MX file was supplied; the mockup is an iPhone frame and its strings are used as the expected UI text.

## Recent shows every task state
- R-001 [PM:pm-artwork-recent] Recent also lists processing tasks (「將 error/ processing tasks 也納入 Recent category」), so the user sees the progress of every task in Recent.
- R-002 [PM:pm-artwork-recent] Recent also lists error (failed) tasks while 「Show Failed Tasks」 is ticked.
- R-003 [PM:pm-artwork-recent] Processing tasks are always shown (「processing 的 task 一率都顯示」): the check box governs error tasks only.
- R-004 [PM:pm-artwork-recent] A processing task listed in Recent shows its progress there until it finishes and becomes a finished work (「在 recent 裡面看到所有狀態的 task 進度」).

## 「Show Failed Tasks」 check box
- R-010 [PM:pm-artwork-recent] Every category (「Recent」 and every feature tab) gets a check box 「Show Failed Tasks」 at the right of the 「Photo」 / 「Video」 row (mockup).
- R-011 [PM:pm-artwork-recent] On every entry to My AI Artwork the box is ticked, so error tasks show (「每次進 artwork 都 default 是 check box selected 的狀態」).
- R-012 [PM:pm-artwork-recent] Unticking it hides the error tasks; ticking it shows them again.
- R-013 [PM:pm-artwork-recent] Within one visit to My AI Artwork the box's state is shared by every category (「一次 artwork session, check box 狀態跨 category 共用」).
- R-014 [PM:pm-artwork-recent] Leaving My AI Artwork and coming back sets the box ticked again (「只要離開 artwork 再回來, check box 又會是 select 狀態」).
- R-015 [PM:pm-artwork-recent] When Recent hides error tasks it fetches more works from the server so its list is filled up (「Recent category 要 handle unselect 同時再 call server 把 artwork 數量補上」).
- R-016 [PM:pm-artwork-recent] In 「Select」 mode the box is disabled and cannot be tapped (「“select” 狀態 check box 會 disable」).
- R-017 [PM:pm-artwork-recent] Recent shows or hides failed tasks by the same rule as each feature's own tab (「Recent fail show or not 的規則跟各 feature 獨立的 tab sync」).

## Open questions
- Q-1 The mockup draws 「Show Failed Tasks」 unticked, while the note says it is ticked on every entry. Assumption: ticked on entry (the note); the mockup only shows the layout. R-010, R-011; TC-001.
- Q-2 The spec does not say what counts as leaving My AI Artwork. Assumption: opening a work in the viewer and closing it, or sending the app to the background and returning, is the same visit (the state is kept); leaving with ‹ or system Back, closing the app or coming in again from another entry is a new visit (ticked). R-013, R-014; TC-012, TC-013.
- Q-3 The spec draws no failed or processing tile for Recent. Assumption: they look and respond in Recent as on their feature tab today. R-002, R-017; TC-023.
- Q-4 The spec does not say under which of 「Photo」 / 「Video」 a processing or failed task is listed. Assumption: by what it makes (a video job under 「Video」). R-001, R-002; TC-005.
- Q-5 The note adds error and processing tasks to Recent only, so feature tabs are taken to list them already (the Image to Video tab does today); the box now also hides failed tasks there. Assumption: as today plus the box. R-010, R-017; TC-006.
- Q-6 The spec does not say what a category shows when the box hides all of its entries. Assumption: the usual empty state 「Nothing yet.」 with the box still shown. R-012; TC-019.

## Added 2026-12-21 — coverage passes and standing inputs
### One-way state (pass 9 of the verdict rules)
None in the UI: the box resets on every visit and tasks stay in My AI Artwork. A processing task (F-1) finishes on its own, so TC-002 runs last among the rows that need F-1 still processing, or each such row starts a new task.

### System back
- My AI Artwork: system Back leaves it like ‹ and starts a new visit (TC-015).

### Job states
| Job | Processing | Failed | Finished |
|---|---|---|---|
| Photo task in Recent | TC-001, TC-002, TC-003 | TC-001, TC-003, TC-004 | TC-001, TC-002 |
| Video task in Recent | TC-005 | TC-005 | n/a (finished videos under 「Video」 are unchanged by this spec) |
| Task on a feature tab | TC-009 | TC-006, TC-009 | n/a (unchanged by this spec) |

### Error classes
| Job | Any failure |
|---|---|
| Failed task | TC-001, TC-003 (the spec treats every error task alike; no error codes are named) |

### Exit × stage
| Stage | ‹ back | System Back | App closed |
|---|---|---|---|---|
| Box unticked in My AI Artwork | TC-014 | TC-015 | TC-016 |

### Combinations
- Setting Box: ticked, unticked
- Setting Filter: Photo, Video
- Setting Category: Recent, Feature tab

| Combination | Rows |
|---|---|
| Box=ticked · Filter=Photo · Category=Recent | TC-001 |
| Box=unticked · Filter=Photo · Category=Recent | TC-003 |
| Box=ticked · Filter=Video · Category=Recent | TC-005 |
| Box=unticked · Filter=Video · Category=Recent | TC-005 |
| Box=ticked · Filter=Photo · Category=Feature tab | TC-006 |
| Box=unticked · Filter=Photo · Category=Feature tab | TC-009 |
| Box=ticked · Filter=Video · Category=Feature tab | n/a (same rule as 「Photo」 on the feature tab; 「Video」 is checked on Recent) |
| Box=unticked · Filter=Video · Category=Feature tab | n/a (same rule as 「Photo」 on the feature tab; 「Video」 is checked on Recent) |

### Hidden clauses
Pass 9: each clause the screen does not show, how a tester observes it and the rows.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-013 | State held per visit, shared by every category | Switching tabs, the sheet, filters, viewer and background with the box unticked | TC-008 – TC-013 |
| R-014 | State reset when a visit ends | Leaving and re-entering, closing the app, History entry | TC-014 – TC-017 |
| R-015 | Recent fetches more works from the server after hiding failed tasks | First screen stays full and the end of the list is reached with no gaps | TC-018 |

### Variants
Pass 10: one line per variant.

| Requirement | Variant | Rows |
|---|---|---|
| R-012 | 「Photo」 filter | TC-003 |
| R-012 | 「Video」 filter | TC-005 |
| R-012 | Feature tab | TC-009 |
| R-013 | Tab bar | TC-008, TC-009 |
| R-013 | All categories sheet | TC-010 |
| R-013 | Photo / Video switch | TC-011 |
| R-014 | ‹ back | TC-014 |
| R-014 | System Back | TC-015 |
| R-014 | App closed | TC-016 |
| R-014 | History button entry | TC-017 |
| R-016 | Box ticked | TC-020 |
| R-016 | Box unticked | TC-021 |
| R-016 | Feature tab | TC-022 |

### Domain rules
Every applicable spec / team rule of knowledge.md.

| Entry | Requirements |
|---|---|
| KP-012 Android has one paid mode: VIP = Pro = paid user | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-014 AI Exposure is paid-only | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-015 Mine refreshes entitlement after buying Premium | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-016 A one-time free trial is consumed at once | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-017 Credit Detail lists every AI use with feature name and amounts | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-018 Credit Auto Pass keeps its own name in the Detail | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-019 A burst of Generate taps charges once | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-020 Blue credit button opens Buy Credit | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-021 Premium chat quota is higher, not unlimited | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-024 Finished AI images save to their feature tab | R-001 – R-004 (finished works vs failed / unfinished tasks; failed tasks now listed in Recent) |
| KP-025 AI Exposure results go to Recent and the AI Exposure tab | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-026 History button opens the feature's Artwork tab | R-011, R-014 (TC-017: History entry starts a new visit) |
| KP-027 New features' works reach Recent | R-001 (works reach Recent) |
| KP-028 Empty Artwork filter shows Nothing yet | R-012 (TC-019: empty state, Q-6) |
| KP-029 Long-task tiles and completion notifications | R-001, R-004 (processing tiles in Recent: TC-002) |
| KP-030 Saved output matches the last preview | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-032 Features opened from Edit Room get the edited image | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-033 Banners and deep links preselect the linked style | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-034 Discover tip bubble lifecycle | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-035 AI Replace: reference image or prompt enables Next | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-036 A custom prompt reaches the generator | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-037 AI Try-On: no face check on clothing or pets | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-038 AI Group Shot photo picking | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-039 Agent job finished in background shows on return | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-040 Crop tabs keep one consistent state | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-041 Undo, Redo and Reset | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-042 Restored state restores highlight and transform together | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-043 Video Editing template titles keep their look | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-044 Video Editing panels: X discards, V commits | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-045 Audio Range Select close target | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-046 Try-On / Hairstyle Back keeps the style | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-047 Masks survive returning from Artwork or Store | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-048 Arabic may keep Western digits | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-049 Localised strings keep their placeholders | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-050 RTL mirrors layout, not only text | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-134 Android Adjustment Undo switches the tab | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-051 AI Group Shot accepts pets: no face check | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-052 Character Motion Swap shows plain Generate until ready | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-053 Group Shot Create a Video has no extra confirmation | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-054 AI Enhance Try First result cannot be applied | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-055 Leaving AI Agent needs no warning dialog | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-056 Arabic translation is decided per string | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-057 Interstitial localisation is phased | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-058 Collage search tags are English for now | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-059 AI quality issues are open, not rules | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-060 AI Enhance waiting time is a limit | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-061 Daily Bonus limits are not fixed | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-062 Group Shot result BGM may differ from the preview | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-063 Share targets depend on region and installs | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-064 Prompt length limits are per feature and model | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-065 AI Try-On custom prompt price | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-066 Video length rounds up to whole seconds | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-067 Image to Video no longer has Duo | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-068 1600 px is a repro condition, not a cap | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-069 Undo granularity on 20.17 | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-070 Stage timings are not an SLA | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-135 Photo guide heading is 「Recommendation」 in every AI feature | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-071 PHD regression matrix | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-072 Every entry is its own path | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-073 Photo identity drives picker re-selection | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-074 Tutorials and cold start change init order | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-075 Refactors move navigation | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-076 Selection state leaks across features | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-077 Inspirations obey the model too | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-078 Sub-types keep their own selection | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-079 Video features share Trim and take different media | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-080 Image and mask must align | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-081 Price follows the real mode | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-082 Large photos have two stacks | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-083 Back must find real resources | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-084 Temporary mask is not the output | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-085 IAP visibility needs the whole entitlement | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-086 Agent turns: completion is not success, and once only | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-087 Agent foreground resume | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-088 Work type is not job type | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-089 Taps right after opening a pack | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-090 Display size is not resolution | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-091 Mute state survives template switches | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-092 Generated is not saved | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-093 Built-in and CMS both supply content | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-094 Language and content version | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-096 Collage search indexes must agree | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-097 Background and Activity re-creation are separate tests | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-098 System Back on every screen | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-099 Edge-to-edge and keyboard | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-100 Foldables unfolded | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-101 Long strings | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-102 View reuse and async loads | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-103 Mixpanel by feature and entry | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-113 Create More keeps inputs? | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-114 Open UX proposals with no decision | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-115 Retry CTA after Undo | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-116 RTDN notification conditions | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-117 AI Exposure Artwork tab ticket | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-118 Agent thinking in background | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-119 Language switch refresh | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-120 ID Photo cutout cancel | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-121 Device and emulator sightings | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-112 Reading an old ticket | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-140 Mixpanel and UMA events are written to logcat | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-141 The app follows the phone's theme, and a theme switch drops the open page | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-156 「Remove AIGC Watermark」 is on after install and free to toggle | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-160 Where a Free user meets the Premium page on Android 20.19.5 | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-161 Credit costs seen on Android 20.19.5 | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-162 AI Edit Agent chats and costs on Android | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-163 Cutting the network after Generate does not cancel an AI job | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-164 Credit-center tasks pay when the share sheet opens; the daily bonus is claimed only there | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-166 The photo picker's Stock tab has Getty / iStock and Pexels | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-168 AI Replace results go straight to My AI Artwork | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-170 Android 20.19.5 has no Image Fusion, Face Swap or AI Sketch entry | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-173 The Android rating dialog has two buttons and no stars | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-001 PHD feature areas | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-002 Code names in code and logs | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-003 Image being edited | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-004 Source image vs reference image | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-005 Template / Style | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-006 Inspiration | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-007 Task / Pack | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-008 My AI Artwork | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-009 Credits and subscription states | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-010 Built-in vs CMS content | n/a (other feature or flow: not part of the Recent task list or its check box) |

### Request ledger coverage
Every open table entry of requests.md for android.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-017 (the whole table) |
