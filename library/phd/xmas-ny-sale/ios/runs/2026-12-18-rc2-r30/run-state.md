# Run state — RC2 Recheck of the R1 eBug drafts on R30 before filing

Table: library/phd/xmas-ny-sale/ios/cases.csv
Started: 2026-12-18T09:23:24.200Z

## Environment
(build, server, device, tier, credit balance, Pink toggles, Log stage timings, Write Log)
- Build: PhotoDirector iOS 20.16.7, SR PHI260730-01, Build number 2612171822 (64) = R30 (TR261217-0048), read in Settings › About 2026-12-18 17:26 (screenshots/setup_r30_about_build.png). Installed by the orchestrator over R28 with devicectl, app data kept.
- Device: iPhone 15 00008120-000628103452201E, WDA 8101 (com.jyfpl57saz), session started in this folder; Set Automatically ON, real date 2026-12-18 (Xmas sale live), Demo Server on the Launcher.
- Account: As System free trial user (no debug plan), no purchase.

## Checkpoints

### 2026-12-18T09:36:55.050Z · all recorded
{"Fail":6,"Pass":1,"Blocked":1}

RC2-a done (8/8: 1 Pass, 6 Fail, 1 Blocked) on R30 20.16.7 build 2612171822 (About screenshot setup_r30_about_build.png). Per draft: ISS-XNSI-02 reproduces (TC-070, splash frame-009 regular icon); ISS-XNSI-03 partly fixed — first banner is now the Xmas 「Christmas Sale」 / NY 「2027 NEW YEAR SALE」 picture, but it is still followed by AI Edit Agent, Smart AI Removal (no Object Removal / Body Reshape) (TC-010, TC-011); ISS-XNSI-04 reproduces Xmas and NY (no sparkles); ISS-XNSI-10 unchanged (TC-014 Pass per table, iOS texts word for word as R1); ISS-XNSI-08 not rechecked (TC-046 Blocked observability: the interstitial fired unseen at 17:25:44 on the Launcher return after the build check and the app was terminated 1.3 s later, O-1; none after IAP close or cold launch); ISS-XNSI-05 and -06 reproduce (TC-060, Apple sheet $54.99 cancelled, sku phd_500_credit_freeuser_summer_sale); ISS-XNSI-11 reproduces (TC-065); ISS-XNSI-09 reproduces (TC-073, Pro+ debug plan, set back to Free). Inbox I-138 (interstitial fires on Launcher return, Mixpanel sale_promo_popup line), I-139 (carousel titles readable). Phone: iPhone 15, Set Automatically ON, real date 12/18; app relaunched at the end (no deeplink date), Launcher with the Santa-hat crown, Develop Info Debug Subscription Plan Free, As System trial user, balance 3660, nothing bought. Logs: tools/syslog.sh → logs/RC2-a-syslog/syslog.txt (local). WDA 8101 session c4cfa648 alive; nothing left running.
