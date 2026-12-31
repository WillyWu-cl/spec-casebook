# Batch Editing Phase 2 — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
| REQ-001 | 2026-12-02 | user | 「請先把Batch Editing的test case rollback 回沒有phase 2的時候, 然後把phase 2的test case獨立出來放到PHDA 20.20.0這個版本底下」: phase 2 (27 1M) becomes its own feature, listed under PhotoDirector Android 20.20.0 (Kanban: 「Batch editing: add text, filter, backgound, sticker」, 「Batch editing UX Refinement」). The table starts from phd/batch-editing v14: its phase-2 rows (REQ-027, REQ-028 phase-2 answers, REQ-030 delete sections) and the 1/M wording of the ten 11/E rows phase 2 changed, renumbered TC-001 … (id-map.json in the first draft). Spec set 2026-12-02 copied from phd/batch-editing. Android only. | table | android | open (draft android 20261202-162746) |
| REQ-002 | 2026-12-08 | user | 「Batch Editing Phase 2 就是 Batch Editing Phase 2: support Text, Filter, Backgound, Stickers」: the Kanban item was renamed from 「Batch editing: add text, filter, backgound, sticker」; `release.json` now names it as the sheet does, and the roadmap read moved the feature to PhotoDirector Android 20.22.0, where the sheet lists phase 2 (「Batch editing UX Refinement」 stays in 20.20.0); the user confirmed 20.22.0 (「留在 20.22.0」), replacing REQ-001's 20.20.0. | run | android | done |
| REQ-003 | 2026-12-18 | user | 「請用S23安裝最新的20.20.0之後進行Batch Editing Phase 2的測試 https://ecl.cyberlink.com/IF3/tr/BPM/FormView/TR261216-0065」: first full run (R1) of table v2 on the S23 with 20.20.0.v202612161943 (TR261216-0065 R2), the newest 20.20.0 build; the build is a 1/M build (Filter, Text, Sticker in the Batch Edit bar). Owner on To do: Willy. | run | android | done (runs/2026-12-18-r1: 86 Pass, 14 Fail; 13 eBug drafts, not filed) |
| REQ-004 | 2026-12-29 | user | 「請用Pixel 8a對Batch Editing Phase 2進行探索性測試」 with the changelog and Figma links, then 「準備送單」: exploration on the Pixel 8a with 20.20.0.202612221949 (TR261223-0009 R3); ISS-BEP-14 to 16 drafted with a review page, filed 2026-12-29 after 「照預填送出」. The table is unchanged. | run | android | done (ebugs/2026-12-29: PHA262026P0335, P0336, P0337) |
