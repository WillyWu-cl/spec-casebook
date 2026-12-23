# Run state — U2S S23 with credits: credit purchase, GenAI rows blocked in U1S, IAP pack, then the real subscription (test card)

Table: library/phd/event-tracking/android/cases.csv
Phases: library/phd/event-tracking/android/drafts/20261214-133334/phases-20261223-uma.json U2S
Started: 2026-12-23T03:12:38.122Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-23T04:06:12.778Z · next TC-045 (U2S-a)
{"Fail":7,"Pass":4,"Not run":10,"Blocked":2}

U2S-a stopped at the 12:10 time box (12:06). Build 20.19.7 (90201970), stage/demo server ('Test Server' on Launcher; UMA server url igleanervademo, isTestServer=true at 11:45:45 relaunch; mixpanel_device_id afd6db6c-f2c3-4de7-9747-dfd5fec6a5d0). Tier: PREMIUM for real since 11:47 (TC-136 test Annual Subscription annual_subscription_20261106_100credits on the Play test card; renews every 5 min; overrides 'Set to subscriber'), so no Free row can run on this phone until it lapses/cancelled in Play. Credits 174 (log getMemberCreditRemain 12:05:21). Debug toggles unchanged (Test server ON). App on AI Photos › Style Transfer result area. Last log pull U2S-a-20261223-120545 with --end (logcat not running). Not run: TC-045, TC-050, TC-052, TC-053, TC-060–063, TC-031, TC-036 (all Free-precondition rows; time box).
