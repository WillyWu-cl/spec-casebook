# Event tracking Android — recheck on TR261223-0016 on the Pixel-8a (prepared 2026-12-23)

Run folder: runs/2026-12-23-recheck-20.19.7.1145-p8a
Phone: Pixel-8a 42201JEKB02229 (`.serial` written; pass it to every device-android.ts command). Another agent drives the other phone
at the same time: never touch any other serial, never run a bare `adb` without `-s 42201JEKB02229`.
One segment: RCP-a. Time box: start no new case after 14:30 (phone clock), then pull logs with `--end` and reply.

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
- Tier Free (「Set to subscriber」 OFF); TC-072 / TC-078 may need it ON for Edit Agent chats: ON only for those steps,
  OFF after, and read Mine back. Never subscribe on this phone.
- TC-141: buy a credit pack again on the Google Play test card (user-approved: the sheet must show 「Test card, always
  approves」 / 「This is a test order, you will not be charged」; tap 「1-tap buy」's centre with
  `adb -s 42201JEKB02229 shell input tap`; upsell 「Not now」); any other payment method: do not buy. Same for any
  credits a row needs. TC-135 cancels the Play sheet (no purchase).

## Status
RCP-a done 13:20: 12 of 12 run, 12 Fail (9 defect, 3 question), all "Still reproduces" on 20.19.7.1145; no fix seen.
Phase wrap-up not started (logs pulled with --end, log-check run). No next case.

| Segment | Cases | Status |
|---|---|---|
| RCP-a | 12 | done |

## Log
- 2026-12-23 12:37–13:20 RCP-a (Pixel 8a): 12 Fail, all still reproduce; TC-020 reached by moving the clock +1 day (restored); TC-141 bought 50 credits NT$340 on the test card (528 → 578); new: stale from 'Launcher_Shortcut' on Video_Room_Appear (O-2); logs RCP-a-20261223-132004 (--end), log-check written.
