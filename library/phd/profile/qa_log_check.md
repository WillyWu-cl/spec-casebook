# PhotoDirector: qa_log_check

PhotoDirector's own rules for the `qa_log_check` skill (user, 2026-12-14). Settings the script reads are in
`qa_log_check.json` beside this file.

- **The sheet.** 「【2026 NEW】PHDM Event」,
  https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w (27 tabs, one hidden 「Credit」;
  the older sheet it links to in 「📢 Notice」 is not used). Feature folder: `library/phd/event-tracking/`.
- **Naming rule** (Notice tab): an event name is three parts, each `_?[A-Z][a-zA-Z0-9]+`, at most two underscores
  (`event_name_re` in the JSON).
- **Mixpanel to UMA (user, 2026-12-14).** The sheet was written for Mixpanel; every event must also be sent as a UMA
  tag, and Mixpanel support ends at the end of 2026-12. The verdict rests on UMA (`primary: uma`); until Mixpanel is
  removed, each event is compared between the two, and one that reaches Mixpanel but not UMA is a failure. After
  2026-12-31 drop the Mixpanel sink from the JSON; a Mixpanel line still logged then is a finding.
- **Android log** (KP-140): every event is logged under 「[PHD-A][UMA]」 and 「[PHD-A][Mixpanel]」 with the same
  name and JSON; 「[setCurFrom] from = …」 shows the entry source the next events should carry.
- **iOS log:** not known yet (no sink set). Find it the first time as the skill's `capture-ios.md` says.
- **Paid tiers differ by platform (user, 2026-12-14).** Android has only Pro; iOS has Pro and Pro+. On Android every
  `pro_plus` value of the sheet (`subscription_paid_plan=pro_plus`, `iap_layout` `free_pro_pro_plus` /
  `pro_upgrade_pro_plus`, `ai_enhance_pro_plus`) is not tested there; an Android Pro user who uses up the AI Edit Agent
  chats is expected to send `pro_plus_user_free_chats_exhausted` (the sheet's note).
- **States.** Android Pro: Settings › About debug dialog, 「Set to subscriber」 (preferences.md). iOS Pro / Pro+:
  the app's Debug Subscription Plan.
- **Purchases (preferences.md, 2026-12-14).** A real subscription only on Android, with the Google Play test account;
  on iOS stop at the App Store sheet and cancel (so iOS checks `Monetize_Subscription_Pay status=failed` /
  `error=cancel`, and records `status=succeed` and `Monetize_Trial_Pay` as not tested by rule). Credits
  (`Monetize_Credit_*`) and one-time IAP packs (`Monetize_IAP_*`) may be bought on both. Item and price are told to
  the user before every final tap.
- **Tabs with no RD / QA ticks** (Image to Video, Photo, AI Replace, AI Art, Face Swap, Generate Status, Animate,
  Cutout, Collage, Camera, Other(PM)) are tested like pending under scope 2 only; scope 1 (user, 2026-12-23) tests
  only rows RD ticked, so it skips them. 「Grouping event」 is not events: it maps each feature
  to its Edit room tab, used to check `Photo_Tab_*` and `used_features`.
- **Seen on 20.19.5 Android (2026-12-07 / 12-10 logs):** `Photo_Tab_Appear tab=Quick Action` (not in the sheet's
  list), `GenAI_Feature_Generate is_customize="FALSE"` (upper case, the sheet says `False`), and
  `Firebase_RemoteConfig_Fetch` (not in the sheet). Ask before filing.
- **Letter case of a value does not matter (user, 2026-12-23).** A param value that differs from the sheet only in
  upper / lower case (`is_customize="FALSE"`, `apply_to_all="TRUE"`, `from="Artwork"` for `artwork`) is not a finding
  (`value_case_insensitive` in the JSON). Event and param names are still checked as before.
