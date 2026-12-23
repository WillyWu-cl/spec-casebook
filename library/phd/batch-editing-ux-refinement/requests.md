# Batch editing UX Refinement — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-21 | user | 「請參考spec來產生Batch editing UX Refinement的test case」 with the PM Figma https://www.figma.com/design/iWlQTjlmfykHfmlNvg9J4p/Batch-Edit?node-id=703-4438 (heading 「UI/UX Optimization」, left half of page 584:2617: sections 703:4440 Spec - Flow and 703:9077 Spec - UI) and 「還有design spec」 https://www.figma.com/design/qZXJfrM5gb5g4tFoCIS1YU/Batch-Edit?node-id=318-5887 (Design page 「20261207」, section 「spec」; the delete-flow frames of the same page's 「Spec - UI」 302:10597 read with it). Asked whether to update phd/batch-editing-phase2 (whose table already holds rows of the 2026-12-02 delete sections) or split, the user chose 「新表，Phase 2 不動」: a new table, phase 2 left as it is (rows may overlap). Android only (Kanban item of PhotoDirector Android). | table | android | done (approved v1, 2026-12-21) |
| REQ-002 | 2026-12-21 | user | 「請把這項直接加進20.20」: the feature is listed under PhotoDirector Android 20.20.0, Kanban item 「Batch editing UX Refinement」 (`release.json`). phd/batch-editing-phase2's `release.json` also names that item and was left unchanged (REQ-001). | run | android | done |
| REQ-003 | 2026-12-22 | user (Questions for the team, review page) | Answers to Q-1 – Q-8: Q-1 「同假設」 (Background Art 「All」 on photos with no subject shows the skipped toast and ! badge); Q-2 「變暗就是停用」; Q-3 「剩下一張會回到正常的Edit Room」, clarified in chat as 「只剩 1 張不能刪」 (with 1 photo left a long press opens no delete mode); Q-4 「是Preset」; Q-5 「會跳一個dialog說明」 (ⓘ opens an explanation dialog); Q-6 「留在該 room，只剩 1 張」; Q-7 「跟按 「Done」 一樣」; Q-8 「跟按 「Stay in Batch Edit」 一樣」. | table | android | done (approved v2, 2026-12-22) |
| REQ-004 | 2026-12-22 | user | 「請用pixel 8a跑Batch editing UX Refinement的測試」: run the approved table v2 on the Pixel 8a (adb 42201JEKB02229), round R1 of `drafts/20261222-104159/phases.json`, run folder `android/runs/2026-12-22-r1-pixel8a/`. | run | android | done (R1 complete 2026-12-22: 47 Pass, 7 Fail) |
| REQ-005 | 2026-12-22 | user (eBug review page, F-1 note) | 「這是設計 點擊空白處應該解除刪除模式」: in delete mode a tap outside the photo strip (on a dimmed control or a blank area) exits delete mode; ISS-BUX-01 held, not filed. Changes Q-2 / R-012 for the dimmed controls and TC-004's Expected Result. | table | android | in review (draft 20261222-145315, TC-004 modified) |
