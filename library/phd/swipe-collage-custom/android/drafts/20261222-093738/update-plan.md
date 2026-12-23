# Update plan — Swipe Collage Custom (android), from v3

Same spec set (2026-12-02). No spec change: the user answered two Open questions on the Cases page (REQ-007).

## Requirements changed
- R-051: 「Cancel」 is the grey button on the left, 「Continue」 the peach button on the right (Q-1 「同假設」).
- R-052: a 「Don't show again today」 tick closed with 「Cancel」 still counts for the rest of the day (Q-2 「算已勾選」).

## Rows
- TC-090 modified: expects grey left 「Cancel」 and peach right 「Continue」; the Q-1 note is replaced by the ruling.
- TC-097 modified: after tick + 「Cancel」, tapping 「Removal」 again opens the room with no dialog. Because it now
  leaves a Removal tick for the day, it runs after TC-096 on the moved phone date (phases.json, fixtures.md).
- TC-096 modified: note only, the date is restored after TC-097.
- 76 rows unchanged.

## Open questions
- Q-1 and Q-2 moved to Answered questions. 10 remain open (Q-4 – Q-11, Q-13, Q-14).

## Not added
- Nothing.
