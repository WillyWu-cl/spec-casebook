# Swipe Collage Custom — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-02 | user | New PhotoDirector Mobile feature: Swipe Collage Custom (27'1/M, 「Swipe Collage supports Custom & Cutout」). Generate the test cases from the PM Figma page https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/Collage?node-id=2864-2 (no PDF, no Design link). Both platforms (no platform named). | analysis | both | in review (drafts ios/android 20261202-092716) |
| REQ-002 | 2026-12-02 | user | Answers on the Cases page: Q-3 「分開」 (Removal and Enhance keep separate 「Don't show again today」 ticks); Q-12 「畫布不變，相框維持空的。」 (closing the picker leaves the canvas unchanged and the frame empty). | table | both | applied (iOS draft 20261202-092716; Android update draft from v1) |
| REQ-003 | 2026-12-02 | user | 「figma上面有更新 請把最新版拉下來做比對 並更新test case」: re-read the PM page; only pm-1-custom-entry changed (the 「NEW」 badge on the Custom my canvas bar was removed). | table | both | applied (iOS draft 20261202-092716; Android draft 20261202-160121 from v2) |
| REQ-004 | 2026-12-02 | user | 「請把這份放進PHDA 20.20.0」: list the feature under PhotoDirector Android 20.20.0 on the Dashboard (`release.json`). | run | android | done |
| REQ-005 | 2026-12-08 | user | 「Swipe Collage Custom 請合併進 Swipe Collage: support Custom & Cutout when adding image 裡面」: `release.json` names that Kanban item (PhotoDirector Android 20.20.0) in place of the PM Figma page name, so the Dashboard counts the item as covered by this table. | run | android | done |
| REQ-006 | 2026-12-18 | user | 「請用Pixel 8a安裝最新的20.20.0之後進行Swipe Collage Custom的測試」 TR261216-0065: install 20.20.0.v202612161943 on the Pixel 8a and run the approved table v3 (round R1, `runs/2026-12-18-r1-pixel8a/`). | run | android | done (R1 2026-12-18: 41 Pass, 21 Fail, 17 Blocked; 17 eBug drafts, nothing filed) |
| REQ-007 | 2026-12-22 | user | Answers on the Cases page: Q-1 「同假設」 (alpha dialog: grey left 「Cancel」, peach right 「Continue」); Q-2 「算已勾選」 (a 「Don't show again today」 tick closed with 「Cancel」 still counts for the rest of the day). | table | android | superseded by REQ-009 (applied in v4; the dialog it answered was cancelled by PM on 12/04) |
| REQ-008 | 2026-12-29 | user | 「請用S23對Swipe Collage: Custom Canvas & Cutout進行探索性測試」, then the review page's decisions for the eBugs with 「把F1加上標註」: exploration on 20.20.0.202612221949 (TR261223-0009); red boxes on the frames, F-1 captioned. | run | android | done (11 eBugs filed 2026-12-29: PHA262026P0324 – P0334, `android/ebugs/2026-12-29-explore-s23/`) |
| REQ-009 | 2026-12-29 | user (via the exploration session) | Update the approved Android table (v4) to the live PM Figma page https://www.figma.com/design/zrl1BBEyqTvdLfjtaT8g6I/?node-id=2864-2 and the Design page https://www.figma.com/design/iUy5kOrVNG7IjcyxGGnp9t/?node-id=644-9460: new spec set `specs/2026-12-29`, a new draft for review, Design and PM differences raised as questions. The approved table is not edited directly. | table | android | done (approved v5, 119 rows, saved 2026-12-29 from draft 20261229-151112) |
