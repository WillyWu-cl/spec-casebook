# Event tracking Android — recheck on TR261223-0016 on the S23 (prepared 2026-12-23)

Run folder: runs/2026-12-23-recheck-20.19.7.1145-s23
Phone: S23 RFCW2198L7B (`.serial` written; pass it to every device-android.ts command). Another agent drives the other phone
at the same time: never touch any other serial, never run a bare `adb` without `-s RFCW2198L7B`.
One segment: RCS-a. Time box: start no new case after 14:30 (phone clock), then pull logs with `--end` and reply.

## What this run is
A recheck: every row that failed on 20.19.7.v202612221721 (TR261223-0003, runs 2026-12-23-uma-20.19.7-*) is run again
on the new build 20.19.7.v202612231145 (TR261223-0016, versionCode 90201970), installed 12:36 with `adb install -r`
over the old one (data, Test server and debug switches kept). Table v2 (saved 11:30). Each row's earlier result is in
that run's results.csv: read it first, re-do the row the same way, and say in Actual "Still reproduces" or "Fixed"
with the new UMA lines. Never carry a row forward without running it.

## How a row is judged
- The verdict rests on the `[PHD-A][UMA]` lines vs the sheet (`events.json`), quoted in Actual. Fail keeps the
  earlier disposition (defect / question) when the same problem shows; Pass when the problem is gone and the row's other
  events are right; a new, different problem is Fail with the right disposition and said so.
- UMA server and Mixpanel device id: after the first relaunch, check `UMAAgentHelper: UMA server url =
  https://igleanervademo.cyberlink.com (… isTestServer=true)` and that `[UMA] Send --> recordEvent` lines
  (Launch_PHDA, landing_view) carry `mixpanel_device_id`; note both in observations.md (O-1). A different server or
  a missing id is a finding to report at once in the reply.
- [PHD-A][Mixpanel] lines are expected until 2027-01-01 (user ruling). Do not Fail a row for a missing recordEvent /
  mixpanel_device_id on sheet events.
- Removed from the app (user ruling): AI Face Swap, the New Content dialog, the 「Wait, don't leave」 dialog; AI Sketch /
  Cartoon / Anime merged into AI Art. Never Fail a row for those.

## Environment
- Git Bash: `MSYS_NO_PATHCONV=1` for every device and adb command.
- Interstitial ads on relaunch: wait for 「Close」, tap it; never tap 「Install」.
- Tier: this S23 is a real Premium subscriber since 11:47 (Google Play test subscription; 「Set to subscriber」 cannot
  turn it off). Run the rows as Premium; a row step that needs Free: Blocked test-data for that step only.
  Never subscribe again; never cancel the subscription. Credits 174 at 12:06: spend what a row needs; if they run
  out, buy a credit pack on the Google Play test card (the sheet must show 「Test card, always approves」 / 「This is a
  test order, you will not be charged」; tap 「1-tap buy」's centre with `adb -s RFCW2198L7B shell input tap`; upsell
  「Not now」); any other payment method: do not buy.

## Status
RCS-a done 13:47: 16/16 recorded, 16 Fail (9 defect, 7 question), none fixed on 20.19.7.1145; logs pulled with --end,
log-check written. Next: wrap-up (orchestrator).

| Segment | Cases | Status |
|---|---|---|
| RCS-a | 16 | done |

## Log
- 2026-12-23 12:37–13:47 RCS-a (S23): 16 Fail (TC-014/015/032/042/046/047/092/093/096 defect; TC-003/011/040/041/044/090/091 question); new in this build: AI Hair Color / AI Try-On / AI Group Shot taps send no AIMagicStudio_Feature_Tap, AI Exposure apply sends no Photo_Feature_Apply; credits 174 → 55.
