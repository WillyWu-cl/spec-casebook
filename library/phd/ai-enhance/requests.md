# AI Enhance — request ledger

Every request that changes what this feature's tables must cover or how its runs are done, from the user, a
colleague, a reviewer or RD. Add new entries at the bottom with the next ID; never renumber. Mark an entry
`superseded by REQ-…` in Status instead of deleting it.

| ID | Date | From | Request | Kind | Platform | Status |
|---|---|---|---|---|---|---|
| REQ-001 | 2026-12-01 | user | Kanban item 「AI Enhance: all scenarios migrate to GPT Image 2.5 sunburst (medium quality)」: test every AI Enhance scenario on the Pixel 8a (42201JEKB02229), PhotoDirector Android 20.19.5, paid user with credits set up by the user. One generation per scenario (Advanced: General, Portrait, Anime, Product, Scenery, Pets, Concert; Standard: General, Portrait), model checked in logcat (`actionId`, `style_id`). No table yet. Run `android/runs/2026-12-01-gpt-image-2.5-pixel8a`. | run | android | done: 7/7 Advanced on gpt-image-2.5-sunburst (log), 42 credits; Standard not GPT (free, no applyEffect) |
| REQ-002 | 2026-12-07 | user | Turn the AI Enhance GPT Image 2.5 run record (REQ-001, `android/runs/2026-12-01-gpt-image-2.5-pixel8a`) into test cases; spec = the Kanban item only, no PM / Design file | table | android | draft `android/drafts/20261207-155108` |
| REQ-003 | 2026-12-07 | user | Answers on the Cases page: Q-1 「使用GPT Image 2.5 sunburst的只有Advance, 並且advance限定訂閱者用戶, 每一張圖都要扣credit」; Q-2 「6」; Q-3 「預期」 | table | android | draft `android/drafts/20261207-155108`: R-004, R-009 (new), R-010, R-020; TC-012, TC-014 (new) |
| REQ-004 | 2026-12-07 | user | 「請在Pixel 8a上執行20.19.5的AI Enhance」: full run of table v1 (13 rows) on the Pixel 8a, build 20.19.5 (90201950), plan `android/runs/RUN-PLAN-20261207-R1.md` | run | android | done: run `android/runs/2026-12-07-r1`, 12 Pass / 1 Fail (TC-003, ISS-AE-01 drafted, not filed) |
