# Logs

## KP-140 Mixpanel and UMA events are written to logcat
- kind: howto · platform: android · use: analysis, run, ebug · tags: logs, analytics, mixpanel, uma, logcat
- source: i2v-reuse run 2026-11-19-r1 R1-c (TC-037..040; inbox I-008); seen in Image to Video only, filed product-wide because the tag is the app's; UMA tags: S23 (SM-S9110) cold-launch logcat, user 2026-12-04 (chat); event-tracking run 2026-12-14-r1 R1-a – R1-g (S23, every row read from these lines); batch-editing-phase2 run 2026-12-18-r1 O-14 (S23) · verified: 20.20.0 (90202000) (2026-12-18)

PhotoDirector Android logs every Mixpanel event to logcat under the tag 「[PHD-A][Mixpanel]」: an event with
parameters as 「<Event>:{json}」 (e.g. 「ImageToVideo_Result_Generate:{…"model":"Model_Kling-2.6","from":"artwork_reuse",…}」),
one without as 「logEvent name=<Event>」, and the entry source as 「[setCurFrom] from = …」. Each event is logged again,
same name and JSON, under 「[PHD-A][UMA]」; tag 「UMAAgentHelper」 adds UMA-only records (「[UMA] Send --> recordEvent
name=Launch_PHDA」, 「landing_view」, with buildVerName, purchasedMode, SR) and the 「UMA server url = …」 in use. A logcat
capture (`device-android.ts … logcat start` / `pull-logs`, or `adb logcat -s "[PHD-A][Mixpanel]:I" "[PHD-A][UMA]:I"
UMAAgentHelper:D`) is therefore the event log for tracking rows. After `pm clear` they are off until 「Test server」 is on (KP-155).

## KP-155 After `pm clear` the [PHD-A] event lines stay off until 「Test server」 is on
- kind: quirk · platform: android · use: run, ebug · tags: logs, analytics, uma, mixpanel, pm-clear, server
- source: event-tracking qa_log_check run 2026-12-14-s23-r0 (S23; inbox I-019); event-tracking run 2026-12-14-r1 R1-g (S23; inbox I-044) · verified: 20.19.5 (2026-12-15)

A cleared app (Production, debug switches off) writes no 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 lines (KP-140); they
come back once 「Test server」 is on and the app relaunched (KP-137). Tag 「UMAAgentHelper」 still logs the UMA client's
own sends (「[UMA] Send --> recordEvent name=Launch_PHDA」, 「landing_view」), but no sheet event showed there on the
first launch. So first-launch events (consent, What's-new intro, its Premium page) cannot be read right after a clear.

## KP-199 iOS Mixpanel events are in the iPhone system log
- kind: howto · platform: ios · use: analysis, run, ebug · tags: logs, analytics, mixpanel, syslog
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-a, tools/syslog.sh (inbox I-111, O-4) · verified: 20.16.7 (2612161920) (2026-12-18)

PhotoDirector iOS writes each Mixpanel event to the iPhone system log (process photodirector, subsystem Foundation) as
「[Mixpanel] Log: <Event> { … }」, e.g. 「Monetize_Credit_Pay { from = mine_credit; sku = …; status = failed }」. Read it
through Appium's `syslog` log type (`POST /session/<id>/se/log {type: syslog}`): the buffer keeps about 10 000 lines,
each read empties it and it is lost with the session, so read it right after a row. No interstitial or campaign lines
appear there. `app-setup.ts pull-logs` does not work on PhotoDirector (it looks for PowerDirector's Launcher ids), and
`log-slice.ts` finds nothing in a syslog (the feature pattern is logcat).

## KP-200 Every tracked event must also be sent to UMA; Mixpanel ends 2026-12-31
- kind: rule · platform: both · use: analysis, run, ebug · tags: logs, analytics, mixpanel, uma · authority: team
- source: Willy Wu (QA), chat 2026-12-14, PHDM Event sheet planning (inbox I-018)

Event tracking moves from Mixpanel to UMA: every event in the PHDM Event sheet (built for Mixpanel) must also be sent
as a UMA event, and Mixpanel support ends completely on 2026-12-31. After that the UMA line (Android: KP-140's
「[PHD-A][UMA]」) is the one to check, and a sheet event with no matching UMA line is a defect. The iOS UMA log format
is not known yet.
