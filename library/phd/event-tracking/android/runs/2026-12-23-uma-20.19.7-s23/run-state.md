# Run state — U1S S23: capture check, Launcher, tabs, UGC, GenAI, Image to Video, video packs

Table: library/phd/event-tracking/android/cases.csv
Phases: library/phd/event-tracking/android/drafts/20261214-133334/phases-20261223-uma.json U1S
Started: 2026-12-23T02:39:02.425Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-23T03:04:44.467Z · all recorded
{"Pass":7,"Fail":6,"Blocked":32}

U1S-a done 11:05 (time box): all 45 rows recorded — Pass 7, Fail 6 (3 defect, 3 question), Blocked 32 (test-data; stage balance 0, no purchase). Build 20.19.7 (90201970); stage/demo server on ('Test server' ON, UMA server url igleanervademo isTestServer=true at every launch); mixpanel_device_id afd6db6c-f2c3-4de7-9747-dfd5fec6a5d0 on every Launch_PHDA / landing_view. Tier Free ('Set to subscriber' OFF again after TC-002 step 2, read back); 'Force show UGC tab' OFF; 'Support ScreenShot for free user' ON (as found). Credits 0 on the stage server (read 11:03 log totalRemain=0). Appearance System Default, app notifications on (restored, read back). Volume 0. App on AI Art page with the Get Credit Refilled dialog. Last log pull logs/U1S-a-20261223-110422 with --end; logcat not running. log-check in log-check/. Helpers tools/uma.sh, tools/home.sh. Observations O-1..O-6; O-2 outcome none (Mixpanel kept to 2027-01-01 per user).
