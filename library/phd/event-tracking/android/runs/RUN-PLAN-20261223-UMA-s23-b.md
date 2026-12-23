# Event tracking Android — TR261223-0003 UMA round on the S23 (prepared 2026-12-23)

Run folder: runs/2026-12-23-uma-20.19.7-s23-b
Phone: S23 RFCW2198L7B (write `RFCW2198L7B` to `<run dir>/.serial` first; pass it to every device-android.ts command). Another
agent drives the other phone at the same time: never touch any other serial, never run a bare `adb` without `-s RFCW2198L7B`.
One segment: U2S-a (second S23 run: credits bought). Time box: stop starting new cases at 12:10 (phone clock), then pull logs with `--end` and reply.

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
- Tier Free (Set to subscriber OFF) until TC-136. Credits: 200 bought 11:12 (TC-141 recorded already). Spend what a row needs; when they run out, buy another pack the same way.
- Credits: spend what a row needs; read the balance before and after.
- Git Bash: `MSYS_NO_PATHCONV=1` for every device and adb command.
- Interstitial ads on relaunch: wait for 「Close」, tap it; never tap 「Install」. Close a 「New Content」 dialog unless the row uses it.

## Status
Segment U2S-a stopped at the 12:10 time box (12:06): 13/23 recorded — Pass 4 (TC-043, TC-049, TC-051, TC-136), Fail 7 (defect 4: TC-042, TC-046, TC-047, TC-141; question 3: TC-040, TC-041, TC-044), Blocked 2 (test-data: TC-054 free try used, TC-140 no IAP pack page for Free); Not run 10 (TC-045, 050, 052, 053, 060–063, 031, 036). Phone now Premium for real (TC-136 test subscription), so the Free rows left need the subscription cancelled/lapsed first.
Segment U1S-a done 11:05: 45/45 recorded — Pass 7, Fail 6 (defect 3: TC-014, TC-015, TC-032; question 3: TC-003, TC-011, TC-020), Blocked 32 (test-data: stage balance 0, no purchase; Launcher blocks / floating button / bingo / promo / content dialog not on this server). No next case in this segment; wrap-up is the orchestrator's.

| Segment | Cases | Status |
|---|---|---|
| U1S-a | 45 | done |
| U2S-a | 23 | stopped at time box 12:06: 13/23 recorded, 10 Not run |

## Log
- 2026-12-23 10:39–11:05 U1S-a (S23): 7 Pass / 6 Fail / 32 Blocked; UMA server igleanervademo isTestServer=true at every launch; Launch_PHDA / landing_view carry mixpanel_device_id afd6db6c-…; logs pulled --end, log-check written.
- 2026-12-23 11:13–12:06 U2S-a (S23): 4 Pass / 7 Fail / 2 Blocked / 10 Not run; subscribed Annual (test card) 11:47 → Premium; relaunch 11:45 UMA server igleanervademo isTestServer=true, mixpanel_device_id afd6db6c-… unchanged; logs pulled --end, log-check written.

## Purchases (user, 2026-12-23, this run)
- Credits, IAP packs and the subscription may be bought on the Google Play **test card**: when the Play sheet shows
  「Test card, always approves」 / 「This is a test order, you will not be charged」, tap 「1-tap buy」 (tap the button's
  centre with `adb -s RFCW2198L7B shell input tap`; `lbl` did not press it) without asking anyone. Decline Play's upsell
  (「Not now」). If the sheet shows any other payment method: do not buy; Back, record the row Blocked `--as test-data`
  "Play sheet shows a real payment method", and say so in the reply.
- Record the item, SKU and price bought in the row's Actual.
- Order: GenAI / I2V / UGC rows first (Free), then TC-140 (IAP pack: cancel the sheet once for status=failed, then
  buy), then TC-136 (real subscription) LAST: after it the phone is Premium for real, so nothing Free runs after it.
- UMA log rules as in *How a row is judged*; [PHD-A][Mixpanel] lines are expected until 2027-01-01 (user ruling);
  do not Fail a row for a missing recordEvent / mixpanel_device_id on sheet events.
- Known open eBug: Monetize_Credit_Appear has no sku (PHA262026P0281).
