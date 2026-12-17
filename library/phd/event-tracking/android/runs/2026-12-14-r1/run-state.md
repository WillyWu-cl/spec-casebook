# Run state — R1 Round 1: first run of v1 on the S23

Table: library/phd/event-tracking/android/cases.csv
Started: 2026-12-14T06:06:05.082Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)

## Checkpoints

### 2026-12-14T06:52:46.050Z · next TC-040 (R1-b)
{"Pass":8,"Fail":8,"Blocked":11,"Not run":69}

R1-a done 14:52 (8 Pass / 8 Fail / 11 Blocked). App: Launcher Home, Free tier; debug: Test server ON, Set to subscriber OFF, Support ScreenShot ON, Force show UGC tab OFF again (14:51). Credits 130 (202 at start; ACS 6-8 each, I2V 20). Phone: notifications ON, Appearance System Default (restored after TC-003). Logs pulled to logs/R1-a-20261214-145158 (a duplicate pull 14:52:04 was moved to the Trash), sliced, log-check in log-check/; capture running again → logs/.live/logcat-20261214-145205.txt. Helper tools/uma.sh (mark / print UMA lines since mark) served TC-010..TC-037 readings. scripts/phone-settings.ts fixed for CRLF in adb devices on Windows. Observations O-1..O-3. Next: TC-040 (R1-b).

### 2026-12-14T07:46:31.679Z · next TC-070 (R1-c)
{"Pass":10,"Fail":15,"Blocked":22,"Not run":49}

R1-b done 15:46. Phone: PhotoDirector Launcher, Free tier, Test server ON, Support ScreenShot ON, Force show UGC tab OFF, airplane mode OFF (network back, ping ok). Credits 130 → 5 (R1-b spent 125). Rating dialog was shown once at 15:09 (Not Now). Last log pull R1-b-20261214-154558 (live capture restarted, pid 9048). Next: R1-c from TC-064 (or the plan's first R1-c row); the 12 credit-blocked R1-b rows (TC-045/046/048/050/051/053/055/061/062/063, TC-049 needs Premium) wait for credits (R1-f, user's yes).

### 2026-12-14T08:46:31.065Z · next TC-130 (R1-d)
{"Pass":12,"Fail":28,"Blocked":33,"Not run":23}

R1-c done 16:46 (26 cases: 2 Pass, 13 Fail, 11 Blocked). Phone RFCW2198L7B: tier Free (Set to subscriber OFF), Test server ON, Support ScreenShot ON, credits 5, AI Edit Agent free chats used up; app on My AI Artwork (AI Creative Studio tab). Live logcat capture still running (pid 9048, logs/.live/logcat-20261214-154559.txt). Logs pulled R1-c-20261214-164358 and R1-c-20261214-164552 (sliced); log-check 114 findings. Observations O-7..O-10, inbox I-026..I-028. Next: R1-d (TC-130 onward), Free, paywalls, no purchase.

### 2026-12-14T09:20:39.330Z · next TC-080 (R1-e)
{"Pass":14,"Fail":33,"Blocked":36,"Not run":13}

R1-d done 17:20 (10 cases: 2 Pass, 5 Fail, 3 Blocked). Phone RFCW2198L7B: tier Free (Set to subscriber OFF, Mine 「Upgrade to Premium!」), Test server ON, Support ScreenShot ON; nothing bought (Play sheet opened once for Yearly and cancelled; one accidental 「Restore Purchase」 tap, still Free). Credits 5 → 15 (daily claim +3, YouTube +2, Instagram +2, Share Artwork +1, Invite +2; nothing spent). App on the Mine tab. Logs pulled R1-d-20261214-172012 (sliced); live capture restarted by pull-logs (pid 1868, logs/.live/logcat-20261214-172013.txt). log-check 131 findings (adds from "collage" on Swipe Collage paywalls). Observations O-11..O-14, inbox I-029..I-030. Next: R1-e (Premium: Set to subscriber ON), first row of R1-e.

### 2026-12-14T09:54:07.336Z · next TC-140 (R1-f)
{"Pass":17,"Fail":36,"Blocked":33,"Not run":10}

R1-e done 17:54 (6 cases: TC-080 Pass, TC-150 Fail defect, TC-151 Pass; re-runs over Blocked: TC-049 Fail defect, TC-093 Fail defect, TC-101 Pass). Phone RFCW2198L7B: tier back to Free (「Set to subscriber」 OFF 17:53, relaunched, Mine 「Upgrade to Premium!」), Test server ON, Support ScreenShot ON, Force show UGC tab OFF, nothing else changed in the debug dialog. AI Edit Agent: today's 30 Premium chats used up (dialog seen 17:33). Credits 15 → 1 (Advanced Enhance −6, AI Exposure −8; Edit Agent text chats, Standard Enhance, non-Gen Removal free). Nothing bought. App on the Mine tab. Logs pulled R1-e-20261214-175337 (sliced); live capture restarted by pull-logs (pid 32492, logs/.live/logcat-20261214-175338.txt). log-check 157 findings (adds used_quick_action_image_detection). Observations O-15..O-16, inbox I-031..I-034. Next: R1-f (purchases, user's yes per item).

### 2026-12-15T01:31:05.458Z · next TC-160 (R1-g)
{"Pass":19,"Fail":42,"Blocked":28,"Not run":7}

R1-f done 2026-12-15 09:31 (3 purchases + re-runs). Bought on the Google Play test card, each once: TC-140 "10 Credits" NT$100 (phd_10_credit_freeuser, AI Hair Color refill dialog) — Fail question (only Monetize_Credit_Pay, no IAP_*); TC-141 "50 Credits" NT$340 (phd_50_credit_freeuser, Image to Video credit +) — Fail defect (Credit_Appear has no sku); TC-136 "Annual Subscription" NT$650.00/30 min test subscription (annual_subscription_20261106_100credits, no trial) — Pass. Upsells declined (Not now). Re-runs on Free with credits (1 → 61 → 2): TC-051 Pass; TC-048 Fail question (no Sketch/Cartoon/Anime entries, AI Art sends artistic_avatar); TC-046 Fail defect (ai_group_shot Generate without style; Glow Up VIP-only, no Face Swap entry); TC-053 Fail question (no result page; artwork values pass); TC-062 Fail question (no Headshot pack/_Pack_ events, AITryOn_Generate_Status on Headshot); TC-055 Blocked test-data (no Face Swap entry); TC-063 Blocked (pack 40 credits > 26); TC-045/050/061 stay Blocked credits; TC-073-077/081 stay Blocked (Free cannot chat even with credits: free_user_free_chats_exhausted). Balance spent 26 → 2 on four Hair Color generations to reach the approved Upgrade path. PHONE STATE FOR R1-g: the phone is now PREMIUM by a REAL Google Play test subscription (Mine 「Hello VIP!」, credits 2 right after; 「Set to subscriber」 untouched/OFF, Test server ON, Support ScreenShot ON). It stays Premium: the Free rows of R1-g (rating dialog, Trick or Treat, sign-in, TC-079 credits spent down) run as Premium unless the test subscription lapses (30-min test renewals) or is cancelled in Google Play by the user; R1-g can also re-run the Blocked AI Edit Agent rows (TC-073-077/081) and TC-046 Glow Up on Premium. App on the Mine tab. Logs pulled R1-f-20261215-093015 (sliced); live capture restarted (pid 31432, logs/.live/logcat-20261215-093016.txt). log-check 191 findings (adds ai_headshot not in the GenAI feature list). Observations O-17..O-22, inbox I-035..I-038. Next: R1-g.

### 2026-12-15T02:08:39.348Z · next TC-162 (R1-g)
{"Pass":20,"Fail":43,"Blocked":31,"Not run":2}

R1-g part 1 done 10:08 (5 rows: TC-163 Pass, TC-160 Fail question, TC-079 Blocked test-data, TC-161 Blocked test-data, TC-004 Blocked observability). Test subscription: cancelled by the user in Google Play (page read 09:34: 「Canceled」, ends 09:57 GMT+8; nothing tapped there by the agent); app Free from 09:59 (Mine 「Upgrade to Premium!」). TC-004 ran pm clear at 10:04:12 (logs pulled first, R1-g-20261215-100358): consent 「Get Started」, notifications 「Notify me」 › 「Allow」 (still granted), intro and Premium page closed; then debug dialog 「Test server」 ON + 「Support ScreenShot for free user」 ON again (others OFF), relaunched, [PHD-A] logging back, 「Test Server」 label. pm clear lost local History and debug toggles (restored as above); 「Remove AIGC Watermark」 now ON (fresh default). Credits 2 (kept). Phone: app on Settings, 「User Sign in」 visible, signed out; live capture running (pid 9656, logs/.live/logcat-20261215-100810.txt). Logs R1-g-20261215-100358 and R1-g-20261215-100809 (sliced); log-check 205 findings. Observation O-23, inbox I-039..I-042. Next: TC-162 (the user signs in from Settings › 「User Sign in」), then TC-001 scored from the whole run's log-check and pull-logs R1-g --end.

### 2026-12-15T02:40:34.646Z · all recorded
{"Pass":20,"Fail":45,"Blocked":31}

R1 complete 2026-12-15 10:42 (96 rows: 20 Pass, 45 Fail, 31 Blocked; 0 Not run). R1-g part 2: TC-162 Fail question (user signed in themselves 10:39 from Settings › User Sign in; UMA/Mixpanel Account_Signin_Success {from:setting}, name differs in case from the sheet's Account_SignIn_success, Q-3); TC-001 Fail defect (whole-run log-check: UMA 3420 = Mixpanel 3420, no sink gaps, no name-rule breaks, params readable, but 27 param-not-in-sheet findings). Phone: Free, now SIGNED IN (Settings › Personal shows the account), credits 1740 on the account; Test server ON, Support ScreenShot ON, Remove AIGC Watermark ON (fresh default after pm clear); app on Settings. Live logcat capture stopped (pull-logs R1-g --end, logs/R1-g-20261215-103945, sliced TC-162). log-check final: 206 findings (26 value, 27 param, 1 name case), 41 events-not-in-sheet lines (2 events). Inbox I-043 (sign-in). Next: wrap-up (questions, eBug drafts with the user's yes, knowledge inbox).
