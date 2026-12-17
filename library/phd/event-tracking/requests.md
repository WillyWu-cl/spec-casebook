# Event tracking — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. The spec analysis re-applies every **table** entry on each new or updated draft
(skill: "Standing inputs"), and `check.ts` fails a draft whose `requirements.md` does not cite each open table entry
for its platform. **run** entries are followed by the run rules; **analysis** entries change how the spec is read.
Add new entries at the bottom with the next ID; never renumber. Mark an entry `superseded by REQ-…` in Status instead
of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-14 | user | Plan a test that covers every event, param and value of the 「【2026 NEW】PHDM Event」 sheet (all tabs), with the `qa_log_check` skill. | table | android, ios | open |
| REQ-002 | 2026-12-14 | user | Android has only Pro; iOS has Pro and Pro+: `pro_plus` values are iOS states. | table | android, ios | open |
| REQ-003 | 2026-12-14 | user | Real subscriptions only on Android; on iOS stop at the store sheet. Credits and one-time IAP packs may be bought on both. | run | android, ios | open |
| REQ-004 | 2026-12-14 | user | Every event must also be sent as a UMA tag; Mixpanel ends 2026-12-31. Verdict on UMA, compared with Mixpanel until then. | table | android, ios | open |
| REQ-005 | 2026-12-14 | user | Start on Android with the S23: clear all app data, turn the test (「demo」) server on, then test. | run | android | done (run 2026-12-14-s23-r0) |
| REQ-006 | 2026-12-14 | user | Make the Android journey table (spec-agent-v2 table) from the sheet first, before more runs. | run | android | done (v1 saved 2026-12-14, 96 cases) |
| REQ-007 | 2026-12-14 | user | Run the v1 table on the S23 (「開始跑」); purchases approved 2026-12-14: 10 Credits NT$100 (TC-140), 50 Credits NT$340 (TC-141), Annual Subscription NT$650 test (TC-136). | run | android | done (run 2026-12-14-r1, R1 complete 2026-12-15: 96 rows, 20 Pass, 45 Fail = 29 defect + 16 question, 31 Blocked; 29 eBug drafts; rechecked on 20.20.0.v202612161943 2026-12-17 and 27 filed on TR261216-0065 as WILLY_WU: PHA262026P0255 … PHA262026P0281, ISS-EVT-04 and ISS-EVT-08 held, ebugs/2026-12-14-r1/filed_bugcodes.md) |
