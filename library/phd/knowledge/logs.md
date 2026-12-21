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
