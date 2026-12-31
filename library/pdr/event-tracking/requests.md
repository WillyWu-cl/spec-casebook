# Event tracking — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-31 | user | Read the whole 「PDRM Mixpanel Event」 sheet shared by PowerDirector Android and iOS, analyse it and make the test cases of both platforms (`qa_log_check` skill). | table | android, ios | done (Android v1, 112 cases, and iOS v1, 118 cases, saved 2026-12-31) |
| REQ-002 | 2026-12-31 | user | Scope: 「全部已實作」 on both platforms (scope 2, `--scope all`): new rows, eBug retests, rows QA never ticked and regression; the sheet's ticks are not touched. | table | android, ios | done (Android v1, 112 cases, and iOS v1, 118 cases, saved 2026-12-31) |
| REQ-003 | 2026-12-31 | user | Make the cases only: no test yet (「先不要進行測試」). | run | android, ios | open |
| REQ-004 | 2026-12-31 | user | Review both drafts for the user and save them all (「請幫我審閱 全部儲存」). | table | android, ios | done (agent review: iOS subscription entries of Monetize row 38 restored, stopped events listed in the row, steps limited to the platform's events; saved as v1; Open questions still unanswered) |
