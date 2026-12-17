# Not raised (questions, observations, parts of rows and Blocked rows, for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| TC-102 (2nd finding) | A Pexels stock photo is logged as Collage_Result_Save used_stocks ["unsplash"]. | The sheet lists only [getty] / [unsplash] for used_stocks, so "unsplash" may be the intended bucket for the free stock source (Unsplash was replaced by Pexels). A sheet question for PM, not a defect against the sheet. |
| TC-001 (residual) | 27 「param not in the sheet」 findings in the whole-run log-check. | Those not already in an entry are checker artefacts or sheet issues: Photo_User_Import's used_* / user_photo_* params (the sheet defines Photo_User_Import twice and says 「same as Photo_Result_Save」, which `log-check.ts` does not merge, Q-8; user_photo_portrait vs the sheet's user_photo_potrait is TC-090, Q-8); SwipeCollage_Room_Appear from (the sheet lists the values with no ParamName, Q-6); SavePage_Media_Tap social_media (the sheet row has no param, likely 「same as」 _Appear). UMA = Mixpanel 3420 = 3420 and the name rule pass. |
| TC-003, TC-011, TC-020, TC-041, TC-044, TC-048, TC-052, TC-053, TC-062, TC-090, TC-091, TC-112, TC-135, TC-140, TC-160, TC-162 | Fail (question) rows. | Not drafted in this batch (drafts limited to the defect rows by the orchestrator, 2026-12-15). Each row's Q-id and outcome: `runs/2026-12-14-r1/report.md` › Open questions. |
| O-1 | AI Removal 「Remove」 logs nothing (R1-a). | Folded into entry 16 (ISS-EVT-16). |
| O-2, O-3, O-16 | Generate_Status arrives late / reports another job's prompt / is sent with Generate. | Timing of status events; no sheet rule on when a status is sent. Kept for the next run. |
| O-4, O-15, O-17, O-18, O-19, O-20, O-21, O-22 | Rating dialog form, TC-080 row wording, purchase paths and Play sheet behaviour, Hair Color refill dialog, Replace More, Headshot status event, Glow Up / AI Art / packs. | Fixture or table facts, or already in a question row (TC-160 Q-12, TC-062, TC-053, TC-048). |
| O-5 | First Try-On download press may have saved with no event. | Unconfirmed (the viewer was still opening). |
| O-6 | Network Error during AI Creative Studio still charged and finished later. | Generation behaviour, not tracking; TC-052 (question) holds the tracking side. Needs its own check before filing. |
| O-7 | Response_Received succeed with "null" details and no reply shown. | Seen once; noted on entry 14. |
| O-8 | One Collage shortcut tap sent Launcher_Shortcut_Tap twice, 5 ms apart. | Seen once; recheck next run. |
| O-9 | Free user cannot apply AI Removal / AI Enhance / quick actions. | Product rule (Premium-only), not tracking. |
| O-10 | Collage Replace opens 「Discard changes?」 instead of replacing. | Possible picker bug outside tracking; not verified as a defect in this run. |
| O-11 | Share Artwork / Invite Friends tasks pay out on a cancelled share sheet. | Credit-center behaviour, not tracking; needs a PM ruling on what counts as done. |
| O-12 | 「Remove AIGC Watermark」 toggles for Free with no paywall or event. | No sheet row covers it; noted on entry 24. |
| O-13 | 「Restore Purchase」 sends no event and shows no feedback. | No sheet row for Restore. |
| O-14 | is_no_credit false on Hair Color although the balance was below the price. | Seen once; which state is meant is unclear. |
| O-23 | A plain relaunch sends Push_View_Click with no push params. | Seen on relaunches by adb; recheck with a launcher-icon launch before filing. |
| Blocked test-data (29) | TC-005, TC-016, TC-017, TC-018, TC-021, TC-022, TC-023, TC-024, TC-025, TC-026, TC-027, TC-045, TC-050, TC-055, TC-061, TC-063, TC-073, TC-074, TC-075, TC-076, TC-077, TC-079, TC-081, TC-096, TC-100, TC-137, TC-138, TC-142, TC-161 | Content not live on the Test server, credits, chats, no previous APK, no server push: reasons in `report.md` › Blocked. |
| Blocked question (1) | TC-095 | No 「Reuse」 control in My AI Artwork on 20.19.5. |
| Blocked observability (1) | TC-004 | No [PHD-A] line on the first launch after a clear until Test server is on (Q-11, Q-2). |

# Reconciliation against the report

45 Fail (29 defect, 16 question), 31 Blocked, 0 Not run, 23 observations (O-1 … O-23). 29 Fail (defect) rows → 29 entries; the run counts failed rows and this file counts defects, so the two numbers agree here only by the delta below.

### Delta

| Step | Change | Entries |
|---|---|---|
| Fail (defect) rows | 29 | 29 |
| TC-001 folded into entries 2, 10, 11, 17 (its residual not raised) | −1 | 28 |
| TC-130 split: iap_layout / sku (23) and the Settings paywall (24) | +1 | 29 |
| TC-102: flips drafted (19), Pexels bucket not raised | 0 | 29 |
| O-1 folded into entry 16 | 0 | 29 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-010 | Fail | defect | 1. ISS-EVT-01 |
| TC-014 | Fail | defect | 2. ISS-EVT-02 |
| TC-015 | Fail | defect | 3. ISS-EVT-03 |
| TC-019 | Fail | defect | 4. ISS-EVT-04 |
| TC-032 | Fail | defect | 5. ISS-EVT-05 |
| TC-042 | Fail | defect | 6. ISS-EVT-06 |
| TC-046 | Fail | defect | 7. ISS-EVT-07 |
| TC-047 | Fail | defect | 8. ISS-EVT-08 |
| TC-049 | Fail | defect | 9. ISS-EVT-09 |
| TC-054 | Fail | defect | 10. ISS-EVT-10 |
| TC-060 | Fail | defect | 11. ISS-EVT-11 |
| TC-070 | Fail | defect | 12. ISS-EVT-12 |
| TC-071 | Fail | defect | 13. ISS-EVT-13 |
| TC-072 | Fail | defect | 14. ISS-EVT-14 |
| TC-078 | Fail | defect | 15. ISS-EVT-15 |
| TC-092 | Fail | defect | 16. ISS-EVT-16 |
| TC-093 | Fail | defect | 17. ISS-EVT-17 |
| TC-094 | Fail | defect | 18. ISS-EVT-18 |
| TC-102 | Fail | defect | 19. ISS-EVT-19 (flips); Pexels part not raised |
| TC-103 | Fail | defect | 20. ISS-EVT-20 |
| TC-110 | Fail | defect | 21. ISS-EVT-21 |
| TC-111 | Fail | defect | 22. ISS-EVT-22 |
| TC-130 | Fail | defect | 23. ISS-EVT-23 and 24. ISS-EVT-24 |
| TC-131 | Fail | defect | 25. ISS-EVT-25 |
| TC-133 | Fail | defect | 26. ISS-EVT-26 |
| TC-143 | Fail | defect | 27. ISS-EVT-27 |
| TC-150 | Fail | defect | 28. ISS-EVT-28 |
| TC-141 | Fail | defect | 29. ISS-EVT-29 |
| TC-001 | Fail | defect | folded into 2. ISS-EVT-02, 10. ISS-EVT-10, 11. ISS-EVT-11, 17. ISS-EVT-17; residual not raised |
| TC-003 | Fail | question | not drafted (Q-14) |
| TC-011 | Fail | question | not drafted (Q-7) |
| TC-020 | Fail | question | not drafted |
| TC-041 | Fail | question | not drafted (Q-8) |
| TC-044 | Fail | question | not drafted |
| TC-048 | Fail | question | not drafted |
| TC-052 | Fail | question | not drafted |
| TC-053 | Fail | question | not drafted |
| TC-062 | Fail | question | not drafted |
| TC-090 | Fail | question | not drafted (Q-8) |
| TC-091 | Fail | question | not drafted |
| TC-112 | Fail | question | not drafted |
| TC-135 | Fail | question | not drafted |
| TC-140 | Fail | question | not drafted |
| TC-160 | Fail | question | not drafted (Q-12) |
| TC-162 | Fail | question | not drafted (Q-3) |
| O-1 | observation | — | folded into 16. ISS-EVT-16 |
| O-2 | observation | — | not raised |
| O-3 | observation | — | not raised |
| O-4 | observation | — | not raised |
| O-5 | observation | — | not raised |
| O-6 | observation | — | not raised |
| O-7 | observation | — | not raised (noted on 14. ISS-EVT-14) |
| O-8 | observation | — | not raised |
| O-9 | observation | — | not raised |
| O-10 | observation | — | not raised |
| O-11 | observation | — | not raised |
| O-12 | observation | — | not raised (noted on 24. ISS-EVT-24) |
| O-13 | observation | — | not raised |
| O-14 | observation | — | not raised |
| O-15 | observation | — | not raised (table change) |
| O-16 | observation | — | not raised |
| O-17 | observation | — | not raised |
| O-18 | observation | — | not raised |
| O-19 | observation | — | not raised |
| O-20 | observation | — | not raised |
| O-21 | observation | — | not raised |
| O-22 | observation | — | not raised |
| O-23 | observation | — | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29 |

### Filing order

By severity, then run order: **23**, **27**, **28**, **1**, **2**, **3**, **4**, **5**, **6**, **7**, **8**, **9**, **10**, **11**, **12**, **13**, **14**, **15**, **16**, **17**, **18**, **19**, **21**, **22**, **24**, **25**, **26**, **29**, **20**. Nothing is filed until the review page's decisions come back.
