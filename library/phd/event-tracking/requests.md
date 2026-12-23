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
| REQ-008 | 2026-12-23 | user | TR261223-0003 (20.19.7.v202612221721): UMA-only change (stage server URL, mixpanel_device_id on every UMA event; Mixpanel kept until 2027-01-01, so its lines are expected — user 2026-12-23). Run the table split over Pixel 8a and S23 at once, stage (demo) server already on; report in one hour, partial is fine. Scope asked: all, sheet ticks untouched. | run | android | done (runs -s23, -s23-b, -p8a, 10:37–12:06: stage server and mixpanel_device_id pass on both phones; 104 rows: 17 Pass, 27 Fail, 47 Blocked, 13 Not run) |
| REQ-009 | 2026-12-23 | user | On TR261223-0003 buy credits, IAP packs and the subscription on the Google Play test card without asking when the sheet shows the test card (stop on a real payment method), and test their Monetize_* logs. | run | android | done (200 Credits NT$1,070 11:12 TC-141; Annual Subscription NT$650 11:47 TC-136, both test card; IAP pack not found for a Free user, TC-140 Blocked) |
| REQ-010 | 2026-12-23 | user | Removed from the Android app: the Launcher New Content dialog (TC-019), AI Face Swap (TC-055), the 「Wait, don't leave」 dialog (TC-137, TC-138); AI Sketch / Cartoon / Anime merged into AI Art (TC-048). These rows are not app failures; retire or rewrite them in the table. | table | android | done (table v2 saved 2026-12-23 11:30 from draft 20261223-112730: 92 cases; TC-019, 055, 137, 138 removed; TC-046, 048, 100 modified; Q-15 open) |
| REQ-011 | 2026-12-23 | user | TR261223-0016 (20.19.7.v202612231145, build put on both phones by the user): install it and run every row that failed on TR261223-0003 again, on Pixel 8a and S23. | run | android | done (12:36–13:47: all 28 failed rows rerun on 20.19.7.v202612231145, 28 still Fail (18 defect, 10 question), none fixed; UMA stage server and mixpanel_device_id still pass) |
| REQ-012 | 2026-12-23 | user | Letter case of a param value does not matter (e.g. is_customize "FALSE", apply_to_all "TRUE", from "Artwork"): not a finding. | analysis | android | done (profile qa_log_check.md + value_case_insensitive; recheck TC-040, TC-077 now Pass; TC-041, TC-103 keep their other point) |
