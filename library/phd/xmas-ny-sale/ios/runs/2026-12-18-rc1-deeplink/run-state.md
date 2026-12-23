# Run state — RC1 Recheck with RD's date deeplink (interstitial and countdown rows of R1)

Table: library/phd/xmas-ny-sale/ios/cases.csv
Started: 2026-12-18T03:11:07.952Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-18T03:29:15.433Z · next TC-044 (RC1-b)
{"Blocked":8,"Not run":3}

RC1-a done (8/8: 0 Pass, 0 Fail, 8 Blocked). Blocked observability: TC-040, TC-041, TC-042, TC-043, TC-049, TC-003 (steps 3-4 pass), TC-033; Blocked test-data: TC-047 (still a trial user: IAP offers 「Start 7-Day Free Trial」). Deeplink findings: the uiTest date does NOT survive a cold launch (O-1: NY icon from a 2027-01-01 deeplink, back to the Xmas Santa-hat crown after terminate + launch), so a first launch on a chosen day cannot be set up; no sale interstitial appeared at any cold launch on the real 12/18 (5 launches, not the first of the day) nor after deeplink + background/foreground nor after IAP open/close (O-2); the 72-h countdown bubble ignores the deeplink date (O-4), so TC-033 neither confirms nor clears R1's Fail. O-3: 「New Content ✨」 dialog at one cold launch (contradicts KP-210). Inbox I-127 (O-1), I-128 (O-4), I-129 (O-3). Next for these rows: the first cold launch of a real new day (12/19, before anything opens the app) for the interstitial rows, the real clock at 2026/12/25 00:00 for TC-033, or RD switches. Phone: iPhone 15, Set Automatically ON (real date, never changed), Taipei; app 20.16.7, Demo Server, device language (English, restored after TC-049 ja), As System free trial user, no debug plan set, nothing bought, no Apple sheet opened, app relaunched at the end so no deeplink date is active, on the Launcher. Logs: tools/syslog.sh (copied from R1) into logs/RC1-a-syslog/ — the 10 000-line buffer only reaches back to 11:28:39 (end of segment): Launcher Mixpanel lines only, no interstitial/campaign lines. WDA 8101 session alive (this folder's session 906ef322), nothing left running.
