# Update plan — phd/event-tracking / android: new table, draft 20261214-133334

New table from the tracking sheet 「【2026 NEW】PHDM Event」 (all 27 tabs, parsed 2026-12-14). Built by
`build-draft.ts` in this folder from `specs/2026-12-14/extracted/events.json`; the per-event Android plan is `plan.md`.

## How the table is shaped
- One row per user journey, not per value: a row's Expected Result names the events and the values that journey must
  produce; the run scores the whole log with `log-check.ts` (qa_log_check skill), so values a row does not list are
  still checked against the sheet.
- Every one of the 136 events is cited by at least one row (`build-draft.ts` prints any left over).
- Pending-QA values (41 events) are in P1 rows; regression and unticked events in P2 / P3 rows.

## Not added (value check)
- Values RD has not ticked for Android (feature = sale_promo_popup / cinematic_reel_creator / swipe_collage /
  batch_editing_ai_enhance on the subscription events; ai_exposure on the GenAI events): park — listed as R-9xx,
  reported as not implemented.
- iOS-only values (vip_renew_offer and its layouts, ai_enhance_pro_plus, gai_removal_pro_on/off, ar_sticker): drop —
  Android has no Pro+ (REQ-002) or the sheet's Note limits them to iOS.
- Every iap_layout / iap_banner / used_* value of `Monetize_Subscription_Appear`: merge — they depend on the server's
  A/B group and what the user applied; the rows reach the paywall from each room and the log is scored as a whole.
- `Monetize_Trial_Pay`: park — fires only after the 7-day trial (Q-10).
- `Account_SignIn_success` from = launcher_reinstall: park — needs a reinstall while signed in.
- Generate status nsfw_failed: park — cannot be forced; reported when the server returns it.

## Questions for PM
- Q-1 to Q-14 in requirements.md (sheet spellings, missing ParamNames, self references, the display-name tab value,
  user properties on Android, the first-launch log, events not in the sheet).

## Questions for you
- TC-136 (real subscription), TC-140 / TC-141 (IAP pack and credits) spend money on the Google Play test account: the
  run stops before each final tap for your yes, with the SKU and price.
- TC-005 needs the previous release's APK; TC-026 a server push; TC-161 the Halloween event live.
