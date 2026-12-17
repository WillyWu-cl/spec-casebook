# Event tracking (Mixpanel / UMA) — Android S23 — round R1 (first full run of table v1) — report

- **What ran:** table v1 (`../../cases.csv`, 96 rows), phase R1 of `drafts/20261214-133334/phases.json`, plan `../RUN-PLAN-20261214-R1.md` (REQ-007).
- **Phone and build:** S23 (SM-S9110) on Android 16, PhotoDirector 20.19.5 (versionCode 90201950), Test Server.
- **Tier:** Free, except two Premium stretches:
  - R1-e, Premium by turning 「Set to subscriber」 on;
  - R1-f through R1-g part 1, Premium by a real test subscription that the user cancelled on 2026-12-15.
- **Dates:** 2026-12-14 14:07 → 2026-12-15 10:42.
- **Verdict sink:** UMA, with Mixpanel compared.
- **Target TR:** TR261208-0038. Nothing filed.

## Summary

- **Tally:** 20 Pass, 45 Fail (29 defect, 16 question), 31 Blocked (29 test-data, 1 question, 1 observability), 0 Not run. Per-row detail is in `results.csv`.
- **Parity:** UMA and Mixpanel both have 3420 events, with no gap in either direction. No event name breaks the naming rule, and all params are readable JSON.
- **Log-check: 206 findings**:
  - 26 values not in the sheet;
  - 27 params not in the sheet;
  - 1 event name that differs only in case;
  - 2 events not in the sheet, for information (Firebase_RemoteConfig_Fetch, AIHairColor_Generate_Status).
  - 84 of the sheet's 136 events fired, and 72 of 179 pending values were seen. Details: `log-check/summary.md`, `coverage.csv`.
- **Purchases** (user-approved, Google Play test card, each bought once):
  - 10 Credits for NT$100 (TC-140);
  - 50 Credits for NT$340 (TC-141);
  - Annual test subscription for NT$650, no trial (TC-136). The user cancelled it on 2026-12-15 (it ended 09:57).
- **Time:** 20 h 34 m wall clock, 4 h 58 m test time. 14 h 41 m of the idle time was overnight, waiting for the purchase go-ahead.
- **Tokens:** 1,883 messages; 3.65 M cache write, 373.9 M cache read, 698 k output.
- **Coverage page:** not applicable, because the spec is a sheet with no `inventory.json`.

| Segment | Rows | Result |
|---|---|---|
| R1-a Launcher, AI tabs, UGC | 27 | 8 Pass / 8 Fail / 11 Blocked |
| R1-b GenAI, Image to Video | 20 | 2 / 7 / 11 |
| R1-c Edit Agent, edit room, collage, camera, video | 26 | 2 / 13 / 11 |
| R1-d Paywalls, credits | 10 | 2 / 5 / 3 |
| R1-e Premium + re-runs | 3+3 | 3 Pass, 3 Fail |
| R1-f Purchases + re-runs | 3+15 | TC-136, TC-051 Pass; 6 Fail |
| R1-g Rating, sign-in, pm clear, TC-001 | 8 | 1 Pass, 3 Fail, 3 Blocked |

## Pass (20)

TC-002, 012, 013, 030, 031, 035–037, 040, 043, 051, 080, 101, 120, 121, 132, 134, 136, 151, 163.

TC-080 passes against the sheet's note (`pro_plus_user_free_chats_exhausted`), but the row's own wording needs correcting (O-15).

## Fail: defect (29) → eBug drafts ISS-EVT-01…29

| Rows | Draft | Defect |
|---|---|---|
| TC-010 | 01 | Shortcut_Appear on launch is wrong |
| TC-014 | 02 | View all sends `from` = view_more |
| TC-015 | 03 | No Trendy_Tap |
| TC-019 | 04 | Content dialog leads to an empty `from` |
| TC-032 | 05 | AI Photos misses 3 tiles |
| TC-042 | 06 | Category sent as "pet" |
| TC-046 | 07 | Group Shot has no style |
| TC-047 | 08 | expand_ratio sent as ["1_1"] |
| TC-049 | 09 | No GenAI_Result_Save for AI Enhance Advanced |
| TC-054 | 10 | AI Art free_quantity on the wrong event |
| TC-060 | 11 | Image to Video values / params wrong |
| TC-070 | 12 | Edit Agent `from` = AIPhoto |
| TC-071 | 13 | image_tag_used is false |
| TC-072 | 14 | request_text is the hidden prompt |
| TC-078 | 15 | No Dialog_Click upgrade_premium |
| TC-092 | 16 | AI Removal Remove sends no click |
| TC-093 | 17 | No used_quick_action_presets |
| TC-094 | 18 | No save_page_2video click |
| TC-102 | 19 | Collage flips not tracked |
| TC-103 | 20 | TRUE / FALSE in upper case |
| TC-110 | 21 | Camera sends Photo_Result_Save twice |
| TC-111 | 22 | video_duration in milliseconds |
| TC-130 | 23 | Subscription_Appear has no iap_layout or sku |
| TC-130 | 24 | Settings paywall has wrong room / feature / `from` |
| TC-131 | 25 | Sends "PaidStyleApplied" |
| TC-133 | 26 | Swipe Collage sends `from` "collage" |
| TC-143 | 27 | No CreditCenter events |
| TC-150 | 28 | VIP Benefit events missing |
| TC-141 | 29 | Credit_Appear has no sku |

- **TC-001** is folded into entries 02, 10, 11 and 17. The rest of its findings are checker artefacts or sheet issues.
- **TC-102:** its Pexels-as-"unsplash" finding is not raised, because the sheet has no `pexels` value.

## Fail: question (16)

- **Rows with a sheet question (Q-n):** TC-003 (Q-14), TC-011 (Q-7), TC-041 (Q-8), TC-090 (Q-8), TC-160 (Q-12), TC-162 (Q-3).
- **Rows with a question of their own:**
  - TC-020: sale popup opens Play directly
  - TC-044: Hair Color save
  - TC-048: no Sketch / Cartoon entries
  - TC-052: no general_failed
  - TC-053: no Replace result page
  - TC-062: no Headshot packs
  - TC-091: Cutout sends "cutout"
  - TC-112: used_size sent as an array
  - TC-135: Pay failed sent on cancel
  - TC-140: refill dialog sends only Credit_Pay
- None of these are drafted yet.

## Blocked (31)

- **Content not live on the Test server:** TC-016–018, 021–025, 027, 100, 137, 138, 142, 161.
- **No entry on this build:** TC-055, 096.
- **Out of credits or chats:** TC-045, 050, 061, 063, 073–077, 079, 081.
- **Policy:** TC-005 (no previous APK), TC-026 (no server push).
- **Question:** TC-095 (no Reuse control).
- **Observability:** TC-004 (no log before Test server is on).

## Not tested by design (not failures)

- **Not implemented on Android (6 rows):** some Subscription features (sale_promo_popup, cinematic_reel_creator, swipe_collage, batch_editing_ai_enhance), GenAI ai_exposure, and Launcher_CollectionPage. Some of these values fired anyway: sale_promo_popup, cinematic_reel_creator, swipe_collage, ai_exposure.
- **Other platform only (8 rows):** vip_renew_offer, the iOS iap_layout values, error=cancel, ai_enhance_pro_plus, gai_removal_pro_*, ar_sticker.

## Sheet issues (12)

- A param listed twice: is_no_credit, style, model.
- Photo_User_Import is defined twice (Q-8).
- Values with no ParamName: Xpromo_Tap (Q-4), FloatingButton_Drag (Q-5), SwipeCollage_Room_Appear (Q-6).
- Rows that say 「same as」 themselves (Q-7).
- Event names that break the naming rule (Q-1, Q-3).
- Also seen in the run: SavePage_Media_Tap has no param row; there is no `pexels` value; the sheet misspells user_photo_potrait.

**Tool note:** `log-check.ts` does not merge an event defined twice or a 「same as」 reference.

## Open questions (`android/question-status.json`)

| Outcome | Questions |
|---|---|
| Determined | Q-6 (the param is `from`); Q-13 (Firebase_RemoteConfig_Fetch is sent at each launch) |
| Not reached | Q-4, Q-5, Q-10 |
| To-file, eBugs not drafted in this wrap-up | Q-1, 2, 3, 7, 8, 9, 11 (to RD), 12, 14 |

The 10 row questions without a Q-number also wait for PM. TC-044 and TC-135 look like table fixes rather than app questions.

## eBug drafts (`../../ebugs/2026-12-14-r1/`)

- **What:** 29 entries, all RD / Functional.
- **Severity:** 3 × S2 (entries 23, 27, 28), 25 × S3, 1 × S4 (entry 20).
- **Evidence:** a scrubbed UMA log excerpt for each entry, plus local screenshots. The red-box list is empty because the defect is in the log, not on screen.
- **Checks:** the format check has 0 errors, and verify passes after its Spec Link pattern was changed to accept Sheets URLs.
- **Dedupe:** no same-OS duplicate among 582 tickets.
- **Review page:** `20261214_eBug_review_Event-Tracking-R1_20.19.5.html`, TR box set to TR261208-0038.
- **Build match:** the TR names 20.19.5.v202612081552. The phone shows only versionCode 90201950, so confirm the build before filing.

## Observations (O-1 … O-23)

- O-1 is folded into entry 16.
- O-15 is a table change.
- Worth following up: O-6, O-8, O-10, O-11, O-23.

## Table changes for the next draft

- TC-080: change the expected value to `pro_plus_user_free_chats_exhausted`.
- TC-160: the rating dialog has no stars or feedback box (「Not Now」 → star "0", 「Totally!」 → star "5").
- TC-049, 091, 093, 101: AI steps need Premium.
- TC-052, 053, 062, 140: see the knowledge inbox wrap-up proposals.
- TC-135: expect Pay failed.
- TC-044: the save goes through the Edit room.
- TC-073–077, 079, 081: need Premium chats.

## Phone state at the end

- Free, signed in by the user, with 1,740 credits.
- Test server and Support ScreenShot both on.
- Capture stopped.
- Test subscription cancelled.

## Local media

- **Kept:** this run (R1) keeps all its media.
- **Moved:** from the older run `2026-12-14-s23-r0`, 27 files (21.3 MiB) and its `logs/.live` folder went to the Recycle Bin under `run-media-prune-20261215/pdr-spec-agent-v2/`, with the folder layout kept.
