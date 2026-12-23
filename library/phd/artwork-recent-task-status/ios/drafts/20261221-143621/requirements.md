# Artwork: processing tasks shown in Recent — requirements (ios)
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
- Q-2 The spec does not say what counts as leaving My AI Artwork. Assumption: opening a work in the viewer and closing it, or sending the app to the background and returning, is the same visit (the state is kept); leaving with ‹, closing the app or coming in again from another entry is a new visit (ticked). R-013, R-014; TC-012, TC-013.
- Q-3 The spec draws no failed or processing tile for Recent. Assumption: they look and respond in Recent as on their feature tab today. R-002, R-017; TC-022.
- Q-4 The spec does not say under which of 「Photo」 / 「Video」 a processing or failed task is listed. Assumption: by what it makes (a video job under 「Video」). R-001, R-002; TC-005.
- Q-5 The note adds error and processing tasks to Recent only, so feature tabs are taken to list them already (the Image to Video tab does today); the box now also hides failed tasks there. Assumption: as today plus the box. R-010, R-017; TC-006.
- Q-6 The spec does not say what a category shows when the box hides all of its entries. Assumption: the usual empty state 「Nothing yet.」 with the box still shown. R-012; TC-018.

## Added 2026-12-21 — coverage passes and standing inputs
### One-way state (pass 9 of the verdict rules)
None in the UI: the box resets on every visit and tasks stay in My AI Artwork. A processing task (F-1) finishes on its own, so TC-002 runs last among the rows that need F-1 still processing, or each such row starts a new task.

### System back
- n/a (iOS has no system Back; leaving with ‹ is TC-014).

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
| Stage | ‹ back | App closed |
|---|---|---|---|
| Box unticked in My AI Artwork | TC-014 | TC-015 |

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
| R-014 | State reset when a visit ends | Leaving and re-entering, closing the app, History entry | TC-014 – TC-016 |
| R-015 | Recent fetches more works from the server after hiding failed tasks | First screen stays full and the end of the list is reached with no gaps | TC-017 |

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
| R-014 | App closed | TC-015 |
| R-014 | History button entry | TC-016 |
| R-016 | Box ticked | TC-019 |
| R-016 | Box unticked | TC-020 |
| R-016 | Feature tab | TC-021 |

### Domain rules
Every applicable spec / team rule of knowledge.md.

| Entry | Requirements |
|---|---|
| KP-013 iOS has two paid modes: Pro and Pro+ | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-016 A one-time free trial is consumed at once | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-031 Save & Share Next Edit starts a new edit | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-127 Editor guard dialogs | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-128 Pre-checks on portrait tools | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-095 iOS animated-thumbnail cache key | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-122 Does Export write to the Photos library? | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-112 Reading an old ticket | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-023 AI Enhance badge says 5 but VIP is charged 0 | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-022 Credit costs seen on iOS 20.15 | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-123 Bottom navigation has five tabs | n/a (other feature or flow: not part of the Recent task list or its check box) |
| KP-126 Editor has five category tabs | n/a (other feature or flow: not part of the Recent task list or its check box) |

### Request ledger coverage
Every open table entry of requests.md for ios.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-001 – R-017 (the whole table) |
