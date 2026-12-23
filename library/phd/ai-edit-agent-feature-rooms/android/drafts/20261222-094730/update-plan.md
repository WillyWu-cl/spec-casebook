# Update plan — phd/ai-edit-agent-feature-rooms / android: answers to the Open questions (draft 20261222-094730)
Based on approved v1 (2026-12-21, 51 cases). Same spec set (specs/2026-12-21); only the Cases page answers of 2026-12-22 (REQ-004) change the table. Rebuild: `apply-answers.ts` in this folder.
## Requirements changed
- R-011 (Q-3): the multi-result section title is 「Want to try something more creative?」.
- R-016 (Q-2): each room opens as from its Edit Room tab.
- R-019 (Q-4): with a change, 「‹」 asks whether to discard the change.
- R-025 (Q-6): the edited image is not added to the chat.
- R-032 (Q-1): Wire Removal opens in the AI Removal category.
- R-035 (Q-11): Body Reshape has been renamed Body Tuner.
- R-051 new (Q-8): after the round trip the chat's 「‹」 / system Back go back to where the chat was first opened (the Launcher).
## Rows
- Modified, expected result changed: TC-006, TC-016, TC-019, TC-030, TC-049, TC-050, TC-051 (TC-010 drops its question mark only).
- Modified, notes only: TC-004, TC-025 – TC-038 (Q-2), TC-033 (Q-11).
- Unchanged: the other 29 rows. Nothing added or removed.
## Questions
- Answered: Q-1, Q-2, Q-3, Q-4, Q-6, Q-8, Q-11 (moved to Answered questions).
- Still open: Q-5 (sent to PM Meg Chen, #30b8d970b911, REQ-003), Q-7, Q-9, Q-10, Q-12, Q-13.
- New Q-14: where leaving the Edit Room after Apply goes; assumed the Launcher from the Q-8 answer (TC-050).
## Not added (value check)
- Same as v1: Competitor Reference (park), MUI rows (Q-13), exact tracking events (Q-7), forced AI states (Q-9).
## Other platform
- The iOS draft 20261221-143927 has the same questions; these answers were given for Android only and are not applied there.
## Round 2 (REQ-005, 2026-12-22)
- Q-5 answered by PM Meg Chen (knowledge center #30b8d970b911): ✕ acts as back. New R-052; TC-007 now expects the discard dialog then the chat; new TC-052 (✕ with no change → straight to the chat). RD still to confirm it can be built.
- Q-10 answered: the new version is 20.20.0. R-013; TC-023 precondition names a build before 20.20.0.
- Totals now: 52 rows (1 new, 24 modified, 27 unchanged). Still open: Q-7, Q-9, Q-12, Q-13, Q-14.
