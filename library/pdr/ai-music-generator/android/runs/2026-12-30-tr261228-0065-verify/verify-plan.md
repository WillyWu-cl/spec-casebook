# Verify plan: TR261228-0065 (PDR-A 17.1.0.2612281, R3), 2026-12-30

Asked by the user 2026-12-30 (`/qa-report` on the TR). Scope: the tester's bugs on the TR (Creator ETHAN_HSU), 1 of the 24
attached; the other 23 belong to ALLENCW_CHEN, ANGOL_HUANG, SAM_CHANG and BALLY_HSU and are left alone.
Phone: Samsung Galaxy A53 (SM-A5360) / Android 15, serial R5CTB22S05Y, build 2612281 already installed. Stage. No credits needed.

| Bug | RD root cause → solution | What must be seen |
|---|---|---|
| DRA262612P0257 | a tag matched as any whole word, so 「Drill」 inside 「Sexy Drill」 matched too → longest tag wins for contains, appending, removing and selectedTags; removing deletes the range with its adjacent comma | see the checks below |

Expected today: R-024 (unselecting a tag removes its text), R-026 (case-sensitive, whole word), TC-028.

Checks, in order:
1. Filed steps, twice: Drill, Sexy Drill, Drill again → text 「Sexy Drill」, Sexy Drill still selected, Drill and Mood 「Sexy」 not selected.
2. Only 「Sexy Drill」 in the text → 「Drill」 and Mood 「Sexy」 are not selected.
3. The other way round: unselect 「Sexy Drill」 → 「Drill」 stays, whole and selected, no stray comma.
4. Another pair: 「House」 / 「Tech House」.
5. RD's impact note: type 「K-Pop」 → only K-Pop is selected, not Pop; type 「K-Pop, Pop」 → both.
