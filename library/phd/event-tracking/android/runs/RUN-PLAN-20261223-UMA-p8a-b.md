# Event tracking Android — TR261223-0003 UMA round on the Pixel-8a (prepared 2026-12-23)

Run folder: runs/2026-12-23-uma-20.19.7-p8a-b
Phone: Pixel-8a 42201JEKB02229 (write `42201JEKB02229` to `<run dir>/.serial` first; pass it to every device-android.ts command). Another
agent drives the other phone at the same time: never touch any other serial, never run a bare `adb` without `-s 42201JEKB02229`.
One segment: U2P-a (rows not reached yet; table v2). Time box: stop starting new cases at 13:40 (phone clock), then pull logs with `--end` and reply.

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
U1P-a second pass stopped at the 12:10 time box: 6 Pass, 14 Fail, 13 Blocked, 3 Not run (TC-075, TC-081, TC-093). Next case if continued: TC-075 (Premium agent video; TC-081 needs PowerDirector uninstalled, ask first).

## Log
- 2026-12-23 10:40-11:15 U1P-a (Pixel 8a): 22 rows recorded (4 Pass / 9 Fail / 9 Blocked), 14 Not run at the time box; UMA server igleanervademo isTestServer=true; recordEvent (Launch_PHDA, landing_view) carry mixpanel_device_id b8412ce9-…; UMA and Mixpanel counts equal (374/374); logs pulled --end, log-check done.
- 2026-12-23 11:16-12:04 U1P-a second pass (Pixel 8a): 14 rows run -> TC-112 Pass, TC-132 Pass; Fail TC-102 (no flip events, no used_stocks), TC-096 (no Animate_Result_Save), TC-072 (request_text = full prompt, not chip title), TC-111 (video_duration in ms), TC-103 (question: TRUE/FALSE case, used_adjustment exposure); Blocked TC-100, TC-101, TC-133, TC-134 (test-data); 3 Not run. UMA server igleanervademo isTestServer=true; credits 653 -> 563 (Reel Creator 90); tier Free (Premium 11:56-11:58 for TC-072). Logs U1P-a-20261223-120402 (--end), log-check rewritten.

## Second pass (2026-12-23 11:16)
- [PHD-A][Mixpanel] lines are expected until 2027-01-01 (user ruling); do not Fail a row for a missing recordEvent /
  mixpanel_device_id on sheet events.
- The Free AI Edit Agent chats are used up: for TC-072 / 075 / 081 turn 「Set to subscriber」 ON (Settings › About debug
  dialog), run them, then OFF again; if Premium still gives no chat, Blocked test-data.
- No purchases on this phone (the S23 does them).

## This run (2026-12-23 12:15)
- Table v2 (saved 11:30): AI Face Swap, the New Content dialog and the 「Wait, don't leave」 dialog are removed from the app;
  AI Sketch / Cartoon / Anime are merged into AI Art. Never Fail a row for those.
- Credits 563 at the start. Purchases replace the "no purchases" line above: if credits run out, buy a credit pack on
  the Google Play **test card** without asking (the sheet must show 「Test card, always approves」 / 「This is a test
  order, you will not be charged」; tap 「1-tap buy」's centre with `adb -s 42201JEKB02229 shell input tap`; decline the
  upsell with 「Not now」). Any other payment method: do not buy, Back, and say so. Never subscribe on this phone.
- TC-054 needs the one-time AI Art free try: if it is already used on this phone, Blocked test-data.
- Order: TC-075, TC-093 first (TC-075 may need 「Set to subscriber」 ON for Edit Agent chats, OFF after), then the
  GenAI / I2V / UGC rows as Free.
