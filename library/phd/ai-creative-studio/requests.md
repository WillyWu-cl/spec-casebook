# AI Creative Studio — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. Add new entries at the bottom with the next ID; never renumber.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-11-27 | user | Test on the Pixel 8a and file one eBug: in Custom, images added are lost after switching to any Template category and back; expected to be kept. Reproduced 2/2 on TR261124-0075's build (also with Template tab only; the prompt is kept). Batch `android/ebugs/2026-11-27-custom`. | ebug | android | done: filed PHA262026P0178 (no [AIAgent] tag, user) |
| REQ-002 | 2026-12-17 | user | Run `new_ai_content_testing` for TR261216-0041 (14 new styles: Portrait 11, Creative 3, incl. fill-in New Year Frame) on the Pixel 8a: one output per style, style applied, credits reconciled, order vs the style list sheet. Run `library/phd/tr-verify/android/runs/2026-12-17-tr261216-0041-creative-studio-new-style-pixel8a/`. | run | android | done: 14/14 OK, 112 credits = 14 outputs; 2 content findings (Creative order 1-6 at the end; Golden Gala Booth "Goodbye 2027"), not filed |
| REQ-003 | 2026-12-17 | user | Check whether AI Creative Studio has Style_40282 Rose Gold Holiday and Style_40291 Alpine Gift Run (Christmas Global sheet orders 25-26) on the Pixel 8a. | check | android | done: both present as the last tiles of Christmas (after Santa Whispered and Crimson Chimney), style pages open (Upload 1 Photo, 8 credits); not generated. Evidence `runs/2026-12-17-tr261216-0041-creative-studio-new-style-pixel8a/test_data_20261217_094326/xmas_scan/` |
| REQ-004 | 2026-12-17 | user | Recheck the Creative (Global) display order on the Pixel 8a after the fix (TR261216-0041 finding: sheet orders 1-6 shown at the end). | recheck | android | done: fixed, top tiles follow sheet orders 1-12 after an app restart; evidence `.../test_data_20261217_094326/creative_recheck/` |
| REQ-005 | 2026-12-17 | user | File the QR for TR261216-0041 directly; ignore the Golden Gala Booth "Goodbye 2027" text. | qr | android | done: QR261217-0021 (text-only content-TR Standard Report, New Style *14 - OK) |
