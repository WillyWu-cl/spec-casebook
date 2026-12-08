# AI Edit Agent — request ledger

Every request that changes what this feature’s tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-03 | user | Check the [Inspiration] board (screenshot) on the S23, then file a bug for what does not follow it | run, ebug | android | done (2026-12-03): spot check `android/runs/2026-12-03-inspiration/`; drafts and review page `android/ebugs/2026-12-03-r1/` (ISS-AEA-01, ISS-AEA-02), filed PHA26V202P0008, PHA26V202P0009 on TR261202-0071 (spec screenshot attached, no Figma link) |
| REQ-002 | 2026-12-07 | user | Test cases for AI Edit Agent: open a photo, pick an inspiration for an image, check the image is made, adding whatever the flow needs; the S23 may be used. Walk `android/runs/2026-12-07-inspiration-walk` (stopped at a 403 「Fail to verify uuid」, credits 「--」) | table | android | done: draft `android/drafts/20261207-155538`, table v1 |
| REQ-003 | 2026-12-07 | user | Answers on the Cases page: Q-1 「不扣點 只扣次數 只有真正產圖跟影片才會扣點」; Q-3 「會」 (a Free user's image in a free chat is charged credits) | table | android | done: draft `android/drafts/20261207-155538`: R-012, R-017; TC-002, TC-012, TC-013, TC-018 |
