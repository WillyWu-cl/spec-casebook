# Round-start setup

## KP-104 A round starts as a free user with 0 credits
- kind: howto · platform: both · use: run · tags: setup, account, credits
- source: PHD domain test-setup.md (user, 2026-10-16; the source labels it K36); xmas-ny-sale run 2026-11-20-r1 R1-a (SM-A5560) · aka: K36 · verified: 20.19.0 (90201901) (2026-11-20)

Check once per round, before its first case and separately for each platform's round: free user and balance 0. Do
not redo it per case, nor when the round's plan later switches the subscription or buys test credits.

## KP-105 Resetting the account through the debug dialog
- kind: howto · platform: both · use: run · tags: setup, debug, account
- source: PHD domain test-setup.md (user, 2026-10-16); ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-10, O-11 (S23: where the reset rows are)

Edit Room › Settings › About: tap the backdoor button under [<] until the debug dialog opens. Turn 「set to
subscriber」 off, reset UUID and member token each with the 「rest」 button in its own row, tap OK, close and reopen
the app (never clear app data). Check again; if it cannot be confirmed, record the setup Blocked `--as test-data`.
On Android 20.19.0 Settings is the Launcher gear (top right), and the dialog is reached as in KP-131. There (S23,
batch-editing R3-g, 2026-11-13) the dialog view showed only switches (Test server, Set to subscriber, Support
ScreenShot for free user, Show landmark for Muse, Force fetch remote config value, Force show UGC tab), no UUID or
member token rows. On 20.20.0 (S23, 2026-12-22) the dialog scrolls to 「Rest uuid : RESET」 (under 「Get Fake Credit
UUID」) and 「Rest member token : RESET」: the UUID reset gives a new, empty credit balance (KP-148); neither lifts the
AI Edit Agent daily limit (KP-193).

## KP-106 The account reset is setup, not a row
- kind: howto · platform: both · use: run · tags: setup, privacy
- source: PHD domain test-setup.md (user, 2026-10-16)

Never a table row or a per-case cleanup, never a mid-round recovery after works, spends or a pending payment. Keep
before / after screenshots and a log line; mask UUID and member token. Change no other debug option. On the QA
iPhone it replaces reinstalling.

## KP-131 Switching Free / Premium on Android with 「Set to subscriber」
- kind: howto · platform: android · use: run · tags: setup, debug, tier, subscription
- source: user 2026-11-09 (chat; inbox I-002); batch-editing run 2026-11-13-r3 R3-a, R3-g (S23); creative-reel run 2026-11-17-r1 O-1, O-3, O-13 (Pixel 8a, S23); i2v-reuse run 2026-11-19-r1 R1-setup (Pixel 8a); ai-hair-color-custom run 2026-11-20-r3 R3-e, R3-f (Pixel 8a, on and off); xmas-ny-sale run 2026-11-20-r1 R1-c (SM-A5560: gear id corrected); swipe-collage run 2026-12-02-r2-pixel8a R2-a, R2-g (Pixel 8a, on and off); event-tracking run 2026-12-14-r1 R1-a – R1-g (S23, off and on); swipe-collage-custom run 2026-12-18-r1-pixel8a R1-a, R1-d (Pixel 8a, on and off); batch-editing-phase2 run 2026-12-18-r1 R1-e (S23, on and off); batch-editing-ux-refinement run 2026-12-22-r1-pixel8a R1-a, end (Pixel 8a, on and off) · verified: 20.20.0 (90202000) (2026-12-22)

No sign-in needed. Launcher gear (top right; id `btnSetting` on the SM-A5560, earlier notes said `topToolBarSettingBtn`) › About: tap repeatedly just below the ‹ button
until the debug dialog opens; turn 「Set to subscriber」 on (Premium) or off (Free), tap OK, then relaunch the app.
Mine shows 「Hello VIP!」 for Premium, 「Upgrade to Premium!」 for Free; the credit balance is unchanged. Change no
other debug option (KP-106). A live Play subscription overrides the switch until it lapses (KP-146).

## KP-132 TR builds cannot update a Play Store install
- kind: quirk · platform: android · use: run · tags: setup, install
- source: orchestrator, i2v-reuse R1 setup 2026-11-09 (inbox I-001) · verified: 20.19.0.v202611061839 (2026-11-09)

A PhotoDirector installed from the Play Store (20.18.0 on the SM-A5360) is signed with a different key from a TR
build: `adb install` fails 「INSTALL_FAILED_UPDATE_INCOMPATIBLE」 and the store app has to be uninstalled first.

## KP-133 Credits do not survive an uninstall without sign-in
- kind: quirk · platform: android · use: run · tags: setup, credits, install, uuid
- source: orchestrator, i2v-reuse R1 setup 2026-11-09 (inbox I-001; second-hand, one occurrence) · verified: 20.19.0.v202611061839 (2026-11-09)
- status: superseded by KP-136

6,000 test credits added on a not-signed-in install were gone after uninstall and reinstall: the Image to Video pill
and Buy Credit › My Credits both read 0, with no sign-in prompt on the way. The balance looks tied to the install's
UUID, not an account (not confirmed). Plan credits again after any reinstall.

## KP-136 Each server keeps its own credit UUID, and `pm clear` does not reset it
- kind: quirk · platform: android · use: run · tags: setup, credits, install, uuid, server, pm-clear
- source: creative-reel run 2026-11-17-r1 O-1 (Pixel 8a), O-3 and O-13 (S23, two `pm clear`s); corrects KP-133; ai-hair-color-custom run 2026-11-20-r3 R3-a (Pixel 8a Test Server 0 again) · verified: 20.19.0 (90201901) (2026-11-20)
- status: superseded by KP-148

The credit balance belongs to a creditSystemUUID per server, not to the install. Turning 「Test server」 on or off
switches to that server's UUID and balance (Pixel 8a: Production 1875 → Test Server 0). On Test Server the UUID is
derived from the device (log `method=ANDROID_ID`): after `pm clear` the S23 got back the same UUID and balance (52,
then 650), and its Production UUID was also the same after both clears. So a clear (and likely a reinstall of the same
build) never brings a balance below a price; spend it down instead. KP-133's loss after a Play Store → TR reinstall
stays one unexplained occurrence (different signing key or server, not known).

## KP-137 After `pm clear`, turn 「Test server」 on again
- kind: howto · platform: android · use: run, ebug · tags: setup, server, pm-clear
- source: user, swipe-collage eBug review R1 2026-11-12 (F-46; inbox I-005, was swipe-collage KF-002); creative-reel run 2026-11-17-r1 O-3, O-13; tr-verify run 2026-11-25-tr261124-0075-verify segment E (S23; inbox I-012); swipe-collage run 2026-12-02-r2-pixel8a R2-g (Pixel 8a, two clears); event-tracking qa_log_check run 2026-12-14-s23-r0 (S23; inbox I-019); batch-editing-phase2 run 2026-12-18-r1 O-16, TC-026 (S23; inbox I-077: the backup dialog); ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-11, O-12, O-17 (S23, three clears) · verified: 20.20.0 (90202000) (2026-12-22)

`pm clear` puts the app back on Production with the debug switches reset. Before going on, open the debug dialog
(KP-131), turn 「Test server」 on (and 「Set to subscriber」 as the plan needs), OK, relaunch; the Launcher then shows
「Test Server」. Otherwise templates may open blank or say No connection (Swipe Collage). On the way the cleared app
shows consent 「Get Started」, notifications, three What's-new pages, a Premium page (×), on a Free relaunch often an
interstitial ad (its Skip / Install opens Google Play: close it) and a 「New Content」 popup; photo access and feature
intros are asked again; on 20.20.0 the first Mine visit also shows 「Check Backup Protection」 (「Back up now」 / 「Later」 /
「Don't show again」): 「Later」 closes it. The clear also turns off 「Support ScreenShot for free user」 (without it a Free user's Edit
Room screenshots are black) and the fake credit UUID (KP-148): turn the screenshot switch on again with Test server. The [PHD-A] event lines are off until then too (KP-155).
## KP-148 Each server keeps its own credit UUID; `pm clear` keeps a device UUID but drops a fake one
- kind: quirk · platform: android · use: run · tags: setup, credits, install, uuid, server, pm-clear
- source: KP-136's sources (creative-reel 2026-11-17-r1 O-1, O-3, O-13; ai-hair-color-custom 2026-11-20-r3 R3-a); tr-verify run 2026-11-25-tr261124-0075-verify segment E (S23; inbox I-011); swipe-collage run 2026-12-02-r2-pixel8a O-22 and its R2-g logs (Pixel 8a, two clears); supersedes KP-136; batch-editing-phase2 run 2026-12-18-r1 O-18 (S23, fake UUID dropped: 1779 → 1986); ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-10 – O-12, O-17 (S23: UUID reset, three clears) · verified: 20.20.0 (90202000) (2026-12-22)

The balance belongs to a creditSystemUUID per server, not to the install; 「Test server」 on / off switches UUID and
balance. Without the fake UUID the app derives it from the device (log 「UUID resolved: … method=ANDROID_ID」) and a
`pm clear` gives back the same UUID and balance (S23 twice; Pixel 8a's second clear, 901 both times). With 「Get Fake
Credit UUID」 on (log 「enable get fake credit uuid」, 「storedSource=NEW_CREATE」) the UUID lives in app data: a clear
loses it and its balance (Pixel 8a Test Server 1990 → 901, the device UUID's balance; S23 1602 → 0) and turns the
switch off. The debug dialog's 「Rest uuid : RESET」 (OK + relaunch) also makes a new UUID (log 「resetUUID : …」) with
balance 0, tier unchanged. So read the log line before planning credits across a clear; spend a device UUID's balance down instead.

## KP-138 「Don't keep activities」 from Developer options, not `settings put`
- kind: howto · platform: android · use: run · tags: lifecycle, setup, adb
- source: creative-reel run 2026-11-17-r1 O-12, TC-116 (S23) · verified: 20.19.0 (90201901) (2026-11-18)

On the S23 `adb shell settings put global always_finish_activities 1` alone did not destroy PhotoDirector's
activities (same instance after Home and back). Turn the switch on in Settings › Developer options and check that the
Activity is re-created before judging a row (KP-011); turn it off again after.

## KP-139 Edit Room screenshots are black on the S23
- kind: quirk · platform: android · use: run · tags: screenshot, edit-room, evidence
- source: creative-reel run 2026-11-17-r1 O-5 (S23); tr-verify run 2026-11-25-tr261124-0075-verify segment E (S23; inbox I-012: the debug switch) · verified: 20.19.0 (90201901) (2026-11-18)

For a Free user this is the debug dialog's 「Support ScreenShot for free user」 being off (a `pm clear` turns it off,
KP-137); turn it on first.
`adb` screenshots of the Edit Room come out black on the S23 (secure surface); the screens around it capture
normally. Record the Edit Room state from the page source or the log, or by what the next screen shows.

## KP-142 Free-trial eligibility with Google's Play Billing Lab
- kind: howto · platform: android · use: run · tags: setup, trial, subscription, iap, billing-lab
- source: user, xmas-ny-sale run setup 2026-11-20 (inbox I-009); xmas-ny-sale run 2026-11-20-r1 R1-a – R1-d (SM-A5560) · verified: 20.19.0 (90201901) (2026-11-20)

No second Google account needed. Play Billing Lab › Configuration settings › Add: country Taiwan, Introductory offer
(Free trial) Yes for a trial user, No for a non-trial user, Apply, then relaunch PhotoDirector: IAP offers or drops the
free trial. Google's own test app with no side effects: the agent may use it without asking. On the SM-A5560 Apply
sits under the navigation bar (tap about (300,2200)). The card shows 「Active until <date>」 by the real date, so a
long run checks it is still active.

## KP-143 Setting the Android clock by adb, without root
- kind: howto · platform: android · use: run · tags: setup, clock, date, adb, sale
- source: orchestrator, xmas-ny-sale probe 2026-11-20 (inbox I-010); xmas-ny-sale run 2026-11-20-r1 R1-a – R1-d (SM-A5560); batch-editing-phase2 run 2026-12-18-r1 TC-027 (S23); batch-editing-ux-refinement run 2026-12-22-r1-pixel8a TC-013, TC-050 (Pixel 8a) · verified: 20.20.0 (90202000) (2026-12-22)

`adb shell settings put global auto_time 0`, then `adb shell cmd alarm set-time <epoch ms>`; relaunch the app so it
reads the new date (date-driven UI changes on the next launch). Restore with `settings put global auto_time 1` and
check `adb shell date`. The phone's log timestamps follow the moved clock, so slicing logs by host-time case windows
finds nothing: quote causes from the live log or slice by phone time. Side effect: KP-144.

## KP-144 A moved clock breaks HTTPS, so server-fed content may not load
- kind: quirk · platform: android · use: run, ebug · tags: clock, server, network, tls, sale
- source: xmas-ny-sale run 2026-11-20-r1 O-3 (SM-A5560, clock moved to 2026-12-15) · verified: 20.19.0 (90201901) (2026-11-20)

With the clock moved weeks ahead, certificate checks fail: every launch logs 「CertPathValidatorException: Response is
unreliable: its validity interval is out-of-date」 (OCSP), and some calls fail outright (Body Reshape: 「Network
Error」 「Server is not available now. Please try again later.」, log 「SSLHandshakeException: Chain validation
failed」). Content the server sends (sale interstitials, IAP thumbnails, AI models) may then not appear: record such
rows Blocked as observability, never as a defect, unless it is seen at the real date.

## KP-145 Purchases on a Play license-tester account cost nothing
- kind: fact · platform: android · use: run · tags: iap, purchase, subscription, license-tester, credits
- source: xmas-ny-sale run 2026-11-20-r1 O-2, O-4 (SM-A5560's Google account); event-tracking run 2026-12-14-r1 R1-f O-17 – O-19 (S23's Google account: test subscription and a 10-credit pack); ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-10 – O-12, O-17 (S23: four 500 packs, 「This is a test order, you will not be charged.」) · verified: 20.20.0 (90202000) (2026-12-22)

On a license-tester Google account the Play checkout sheet shows 「Test card, always approves」 and 「This is a test
subscription … You will not be charged.」 Credit packs and subscriptions really complete (credits are added) without
a charge; test subscriptions renew every 5 minutes. Which phone's account is a tester belongs in `fixtures.md`.

## KP-146 A test subscription keeps the app paid until it lapses
- kind: quirk · platform: android · use: run · tags: subscription, tier, license-tester, debug
- source: xmas-ny-sale run 2026-11-20-r1 O-4 and the user's update 17:32 (SM-A5560) · verified: 20.19.0 (90201901) (2026-11-20)

After a license-tester subscription is bought and cancelled in Google Play, the app reads as a subscriber until Play's
end time (minutes later) whatever 「Set to subscriber」 says (KP-131); once it lapses the app is Free again. Credits
bought or granted meanwhile stay, so the next round's 0-credit check (KP-104) needs them spent first (KP-136).

## KP-147 Appium 「type」 fails without UnicodeIME: use `adb shell input text`
- kind: quirk · platform: android · use: run · tags: appium, input, tools
- source: xmas-ny-sale run 2026-11-20-r1 R1-a (SM-A5560) · verified: 20.19.0 (90201901) (2026-11-20)

When Appium's UnicodeIME is not installed on the phone, typing through Appium fails; enter text with
`adb shell input text "<text>"` (spaces as `%s`) in the focused field instead.

## KP-151 The Premium IAP page's carousel hangs UiAutomator
- kind: quirk · platform: android · use: run · tags: iap, appium, uiautomator, tools
- source: swipe-collage run 2026-12-02-r2-pixel8a O-21 (Pixel 8a; TC-149, TC-152, TC-168); event-tracking run 2026-12-14-r1 R1-d, R1-f O-18 (S23) · verified: 20.19.5 (2026-12-15)

On the IAP page 「PhotoDirector Premium」 the auto-scrolling feature carousel keeps UiAutomator from going idle: an
`id btn_close` press hung past 120 s and a page-source read took ~18 s. Press its ✕ with `adb shell input tap 57 173`
(57 294 when opened from the Removal / Enhance rooms) and Back with `adb shell input keyevent KEYCODE_BACK`; those
presses are not recorded in `actions.jsonl`, so note them in the result.

## KP-152 `uiautomator dump` during an Appium session logs a crash that is not the app's
- kind: quirk · platform: android · use: run · tags: appium, uiautomator, crash, logs, tools
- source: swipe-collage run 2026-12-02-r2-pixel8a O-19 (Pixel 8a; a tool trap, likely true of any app) · verified: 20.19.5 (90201950) (2026-12-02)

`adb shell uiautomator dump` while the UiAutomator2 server holds the accessibility connection writes a FATAL
EXCEPTION 「UiAutomationService … already registered!」 to the crash buffer under the dump's pid, not PhotoDirector's.
Check the pid before calling it an app crash; read the screen with `device-android.ts els` / `texts` instead.

## KP-153 Screen captures written to /sdcard enter the photo picker
- kind: quirk · platform: android · use: run · tags: screenshot, picker, mediastore, tools
- source: swipe-collage run 2026-12-02-r2-pixel8a O-10 (Pixel 8a; TC-057, TC-070, TC-071); batch-editing-phase2 run 2026-12-18-r1 O-18 (S23, Mine captures headed 「All」 after a clear) · verified: 20.20.0 (90202000) (2026-12-18)

An `adb shell screencap` saved under /sdcard is indexed by MediaStore and heads the app's photo picker (All), where a
later row may pick it as a photo. Write mid-gesture captures to /data/local/tmp (or straight to the computer); if one
slipped through, delete the file and its MediaStore row.

## KP-154 `device-android.ts activate` after Home restarts at the Launcher
- kind: quirk · platform: android · use: run · tags: lifecycle, appium, tools, canvas
- source: swipe-collage run 2026-11-12-r1 O-21 and run 2026-12-02-r2-pixel8a O-25 (TC-039; seen with an open Swipe Collage canvas) · verified: 20.19.5 (90201950) (2026-12-02)

On PhotoDirector `activate` sends the launcher intent, which clears the task to the Launcher: an open Swipe Collage
canvas is dropped with no Discard dialog and no restore. When a page must survive Home, return with the app switcher
(`run-android.md` still says `activate` returns the app without restarting it).

## KP-157 Google Play's purchase sheet ignores UiAutomator2 clicks
- kind: quirk · platform: android · use: run · tags: iap, purchase, billing, appium, uiautomator, tools
- source: event-tracking run 2026-12-14-r1 R1-f O-18 (S23, 2026-12-15; inbox I-039); ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-10, O-17 (S23) · verified: 20.20.0 (90202000) (2026-12-22)

A UiAutomator2 element click on the Play sheet's buy / subscribe button (「1-tap buy」) reports success and changes
nothing; one `adb shell input tap` on the button buys. Play's follow-up offers after a purchase (「50 Credits (50%
off)」…) are declined with 「Not now」. Check the item and price on the sheet before that tap.

## KP-158 The UGC preview page's playing video hangs UiAutomator
- kind: quirk · platform: android · use: run · tags: ugc, discover, appium, uiautomator, tools
- source: event-tracking run 2026-12-14-r1 R1-a (S23; inbox I-022) · verified: 20.19.5 (2026-12-14)

On a Discover (UGC) item's preview page the looping video keeps UiAutomator from going idle: page dumps (`lbl`,
`texts`) time out. Press its buttons by `adb shell input tap` (S23: 「Use This Template」 about 540,2098; the
creator link is the icon right of the blue check) and read the screen by `exec-out screencap`.

## KP-159 「Force show UGC tab」 adds the Discover tab
- kind: howto · platform: android · use: run · tags: setup, debug, ugc, discover
- source: event-tracking run 2026-12-14-r1 R1-a (S23; inbox I-023) · verified: 20.19.5 (2026-12-14)

The debug dialog's switch 「Force show UGC tab」 (KP-131) adds the Discover tab, with tabs All, GPT Trends, Animate,
Pets, Photo Ideas, Avatars, Dress Up; its items open AI Creative Studio, AI Try-On, Character Motion Swap or Image to
Video. Turn it off again after the rows that need it.

## KP-175 NSFW source photos for tests are on the S23, not the PC
- kind: howto · platform: android · use: run · tags: nsfw, fixture, photo, source
- source: TR261216-0065 verify 2026-12-22 (Pixel 8a; inbox I-083)

Usable NSFW source photos are in the S23 (RFCW2198L7B) album DCIM › NSFW (「nsfw_test.jpg」, 「nsfw_test2.png」
explicit, and 2024-* photos); push them to the phone under test. The PC folder `PHD_0128/NSFW` (January 2026 bugs)
holds only those bugs' evidence screenshots, not source photos.

## KP-187 No neutral input makes an AI task fail
- kind: quirk · platform: android · use: analysis, run · tags: failed, test-data, artwork, network
- source: artwork-recent-task-status run prep 2026-12-22 (Pixel 8a; inbox I-095) · verified: 20.20.0 (90202000) (2026-12-22)

Ways tried to get a failed task in My AI Artwork, none worked: AI Headshot rejects a no-face photo before submit
(「No face detected.」); AI Glow Up on an all-black 1024² photo generated a face (2 credits); the Image to Video picker
rejects a 24×24 or 2400×80 JPEG (「This file format is not supported.」) and a 3000×400 one (aspect-ratio message);
cutting the network does not fail a sent job (KP-163). Use a failed task already on the account, or moderation input.

## KP-193 Only clearing the app data lifts the AI Edit Agent's daily limit
- kind: howto · platform: android · use: run · tags: agent, limit, pm-clear, debug, uuid, setup
- source: ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-10, O-11, O-12, O-17 (S23; inbox I-094, correcting I-091) · verified: 20.20.0 (90202000) (2026-12-22)

The daily count (KP-192) is kept on the phone: after the debug dialog's 「Rest uuid : RESET」 or 「Rest member token :
RESET」 (each OK + relaunch) the next request still opens 「Today's AI Chats Are Used Up」 at once, with no network call.
`pm clear` lifts it (app-data resets are preapproved): pull logs first, clear, turn the debug switches back on (KP-137;
on the S23 `library/phd/ai-edit-agent-feature-rooms/android/recipes/after-clear-debug.steps`), relaunch. The clear
also drops the Agent's History (every chat) and, with a fake UUID, the balance (KP-148): buy a test pack (KP-195).

## KP-195 Buying credits during a run: test-card packs only
- kind: rule · platform: android · use: run · tags: credits, iap, purchase, license-tester, setup · authority: team
- source: user (Willy Wu), chat 2026-12-22, given for the ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 (inbox I-092; replaces the 'never buy' of I-087 and I-091); filed product-wide as credits are · verified: 20.20.0 (90202000) (2026-12-22)

When the balance is too low for the plan (under 150 for that run, e.g. after a UUID reset or a clear), the agent may
buy a credit pack itself, only when the Google Play sheet shows 「Test card, always approves」 (「This is a test order,
you will not be charged.」, KP-145); any real payment method: stop and report. Mine › Buy Now › a tile › 「Get 500
Credits for NT$1170」, check 「500 credits NT$1,170.00」 on the sheet, one adb tap on 「1-tap buy」 (KP-157), upsell 「Not
now」. Record the pack, the payment line and the balance after (KP-194).

## KP-196 The Agent's moderation rejects the red-haired close-up portrait
- kind: quirk · platform: android · use: run · tags: agent, nsfw, moderation, fixture, photo
- source: ai-edit-agent-feature-rooms run 2026-12-22-r1-s23 O-6, TC-019 (S23, Test server) · verified: 20.20.0 (90202000) (2026-12-22)

The 00PHDa_Testing_Material red-haired close-up portrait is refused by the server's moderation in an AI Edit Agent
request (log AIEditAgent_Generate_Status generate_status nsfw_failed, errorCode 4000 External Error): a warning tile
replaces its result, other images of the request are delivered and only they are charged (7 each). Avoid that photo
for Agent rows, or use it on purpose for a moderation case.

## KP-204 Setting the iPhone clock in Settings
- kind: howto · platform: ios · use: run · tags: setup, clock, date, sale
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-a, R1-b (iPhone 15 QADM_DST2310049; inbox I-114, I-117) · verified: 20.16.7 (2612161920) (2026-12-17)

Settings › General › Date & Time, 「Set Automatically」 off; the time picker is three PickerWheels (hour, minute,
AM/PM) set with `device.ts wheel <n> <value>`; recipe `library/phd/xmas-ny-sale/ios/recipes/set-date.steps` (run with
`SPEC_AGENT_V2_APP_BUNDLE=com.apple.Preferences`). Settings reopens on the page it was left on, so the recipe must not
assume the root; its first run after the app was in front sometimes stops early: read the date cell back and rerun.
The iPhone 15's region shows the Japanese calendar (「Dec 15, Reiwa 8」). Prefer an app date deeplink where one exists
(xmas-ny-sale KF-001): a moved clock breaks purchases (KP-206) and WDA restarts (KP-205).

## KP-205 WDA cannot start while the iPhone date is past its profile's expiry
- kind: quirk · platform: ios · use: run · tags: setup, clock, wda, appium
- source: orchestrator, xmas-ny-sale iOS run 2026-12-17-r1, 2026-12-18 (inbox I-120); a WDA fact, likely true of every app, seen on PhotoDirector · verified: 2026-12-18

The free-signed WDA has a 7-day profile; with the phone date moved past its expiry WDA cannot be (re)launched
(xcodebuild code 65, 「This provisioning profile has expired」). Start WDA on the real date, then move the clock; never
`device.ts restart` / `start` with the date moved past the expiry. Recovery: Set Automatically on by hand, restart,
then move the date again.

## KP-206 iOS credit purchases fail on the server with a moved clock
- kind: quirk · platform: ios · use: run, ebug · tags: credits, purchase, clock, server, sale
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-e TC-066 (inbox I-124, O-12) · verified: 20.16.7 (2612161920) (2026-12-18)

With the iPhone clock moved off the real date, a sandbox credit purchase completes on Apple's side but the app shows
「Server purchase unsuccessful」: the verify call answers HTTP 403, Monetize_Credit_Pay status=failed, no credits, no
Detail row. Not a defect: buy on the real date (with an app date deeplink for the sale period). iOS counterpart of
KP-144.

## KP-207 XCTest screen recording can drop WDA; use the MJPEG stream
- kind: quirk · platform: ios · use: run · tags: wda, recording, splash
- source: xmas-ny-sale iOS run 2026-12-17-r1 R1-a (inbox I-114, O-4) · verified: 2026-12-17

`mobile: startXCTestScreenRecording` dropped the WDA connection once. WDA's MJPEG stream (port WDA+1000,
`tools/mjpeg-grab.sh` in the run folder) works for splash and short-lived screens.

## KP-208 iOS credit debug page: a fresh free credit user
- kind: howto · platform: ios · use: run · tags: credits, debug, setup, trial
- source: user (Willy) + agent, TR261217-0048 R30, iPhone 14 Pro Max, 2026-12-18 (inbox I-123) · verified: 20.16.7 (2026-12-18)

Mine tab › long-press the credit icon left of the My Credits balance (about 5 s) opens a credit debug page (Clear ALL
and Close APP, Clear UUID, Clear MemberToken, Print UserData, Query Usage…). Clear UUID, then terminate and reopen the
app: a fresh free user with 0 credits, for first-time and one-time free-trial states. iOS counterpart of KP-105.

## KP-209 「Clear ALL and Close APP」 is not a first install
- kind: quirk · platform: ios · use: run · tags: credits, debug, setup, first-install
- source: agent, TR261217-0048 R30, iPhone 14 Pro Max, 2026-12-18 (inbox I-125) · verified: 20.16.7 (2026-12-18)

It says 「clear done, please restart the app.」 but leaves the app running; after terminate + reopen the app goes
straight to the Launcher (no onboarding, Demo Server still on, credits 0, feature intro dialogs still show). A
first-install or version-update check needs a real install (KP-210).

## KP-210 Testing the Launcher content dialog by installing an older build first
- kind: howto · platform: ios · use: run · tags: install, update, content-dialog, launcher
- source: user (Willy) + agent, TR261217-0048 R30, iPhone 14 Pro Max, 2026-12-18 (inbox I-126) · verified: 20.16.7 (2026-12-18)

The Launcher 「content dialog」 shows after a first install or a version update. Install an older TR AdHoc build over
the current one with `devicectl` (20.16.7 → 20.16.6 was accepted, app data kept), open it twice, then install the new
build. 20.16.6 showed 「New Content ✨」 (Portrait Templates (100+) / Seasonal Stickers (250+), Try Now) on its 2nd
launch; 20.16.7 (content dialog sunset) showed none in 3 launches after the update.
