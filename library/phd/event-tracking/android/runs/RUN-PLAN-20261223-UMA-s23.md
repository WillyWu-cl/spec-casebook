# Event tracking Android — TR261223-0003 UMA round on the S23 (prepared 2026-12-23)

Run folder: runs/2026-12-23-uma-20.19.7-s23
Phone: S23 RFCW2198L7B (write `RFCW2198L7B` to `<run dir>/.serial` first; pass it to every device-android.ts command). Another
agent drives the other phone at the same time: never touch any other serial, never run a bare `adb` without `-s RFCW2198L7B`.
One segment: U1S-a. Time box: stop starting new cases at 11:30 (phone clock), then pull logs with `--end` and reply.

## What this build changes (TR261223-0003, build 20.19.7.v202612221721, versionCode 90201970)
RD changed only UMA: (1) with the stage (「demo」) server on, UMA must connect to the stage server; (2) every UMA event
must carry the Mixpanel device id. The build is meant to remove Mixpanel and keep the UMA log. The user installed the
build and turned the stage (demo) server on already; do not clear the app data.

## How a row is judged
- The verdict rests on the log (qa_log_check, KP-140): the `[PHD-A][UMA]` lines for the events and params named by
  the Expected Result, compared with the sheet (`events.json`). Quote the UMA lines in the result text.
- In this round each UMA event must ALSO show in the tag `UMAAgentHelper` as `[UMA] Send --> recordEvent name=<Event>,
  Parameters is {… event_value={… "mixpanel_device_id":"<id>" …}}`. An event with no recordEvent line, or one whose
  event_value lacks `mixpanel_device_id` or has a different id than the others, is Fail `--as defect` (quote both lines).
- Server: at the segment start and after every relaunch, `UMAAgentHelper: UMA server url = https://igleanervademo.cyberlink.com
  (… isTestServer=true)` is expected. `igleanerva.cyberlink.com` with isTestServer=true, or no such line, is a finding.
- Mixpanel: `[PHD-A][Mixpanel]` lines still present are recorded as an observation (the build was expected to remove
  Mixpanel; the orchestrator rules on it). Never Fail a row only for that. A UMA event missing while the Mixpanel line is
  there is a Fail.
- Pass: every event the row names was sent to UMA with sheet values AND the recordEvent line carries mixpanel_device_id.
  Fail `--as question` where the row names a Q-n and the app differs only on that point. A state that does not show:
  Blocked `--as test-data` with what was tried. Rows that need a purchase: Blocked `--as test-data` "no purchase this round".
- At the segment end run `log-check.ts check … --out <run>/log-check` and add any finding to that row.

## Environment
- Tier Free (Set to subscriber OFF); if a row needs Premium, turn it on in Settings › About debug dialog and OFF after.
- Credits: spend what a row needs; read the balance before and after.
- Git Bash: `MSYS_NO_PATHCONV=1` for every device and adb command.
- Interstitial ads on relaunch: wait for 「Close」, tap it; never tap 「Install」. Close a 「New Content」 dialog unless the row uses it.

## Status
Segment U1S-a done 11:05: 45/45 recorded — Pass 7, Fail 6 (defect 3: TC-014, TC-015, TC-032; question 3: TC-003, TC-011, TC-020), Blocked 32 (test-data: stage balance 0, no purchase; Launcher blocks / floating button / bingo / promo / content dialog not on this server). No next case in this segment; wrap-up is the orchestrator's.

| Segment | Cases | Status |
|---|---|---|
| U1S-a | 45 | done |

## Log
- 2026-12-23 10:39–11:05 U1S-a (S23): 7 Pass / 6 Fail / 32 Blocked; UMA server igleanervademo isTestServer=true at every launch; Launch_PHDA / landing_view carry mixpanel_device_id afd6db6c-…; logs pulled --end, log-check written.
