# Xmas & NY Sale (iOS) — eBug drafts, round R1 (table v1), PhotoDirector iOS 20.16.7 build 2612161920

**Source:** spec-agent-v2 run `library/phd/xmas-ny-sale/ios/runs/2026-12-17-r1/` — phase R1 of draft `drafts/20261217-150135` (table v1, 59 cases), 2026-12-17 16:00 → 2026-12-18 10:55 (Taipei), iPhone 15 / iOS 17.6.1, Appium / XCUITest (WDA), Demo Server; iPhone clock moved per row (REQ-008), RD's date deeplink in R1-e. Tally: 18 Blocked, 12 Fail, 29 Pass.

**Status:** nothing filed, uploaded or commented yet. **Filing TR: TR261217-0048 (R30, 20.16.7.2612171822)** (REQ-014, 「把bug都發出去R30」). Entries 2–6 and 9–11 were rechecked on R30 in RC2-a (runs/2026-12-18-rc2-r30, 2026-12-18, real date) and reproduce there (entry 3 only in part: its first-banner half is fixed on R30 and dropped); their evidence is the R30 captures (r30_ in the file names). Entries 1, 7 and 8 were not rechecked on R30 and are on hold (⛔): 1 waits for the first cold launch of the real 12/19, 7 for the real clock at 12/25 00:00, 8 for the interstitial to be seen on R30. ECL product 「PhotoDirector Mobile for iOS」. Creator WILLY_WU, [AIAgent], API — from the newest filed PHD iOS batch (tr-verify 2026-12-08-report-button-2): confirm.

Rules: reviewer rules 2026-10-21 — one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image per entry (red box on the wrong element), the log excerpt on the purchase entry, no video. PM decisions are filed to PM (UX → `[AIAgent][UX]`, text `[AIAgent][UI]`, the rest Functional) with a Proposal; text and layout `[AIAgent][UI]`, RD when the spec states it; the rest `[AIAgent]` Functional, RD. Spec basis per entry against the Design page 9627:6 「261117_xmas_NY_sale」 (dated 2026-11-17) and the PM page 14724:43579 「11E Christmas Sale」 (undated); Design first. Android's R1 drafts are for information only (each platform is its own feature).

**What is drafted:** 11 new entries (ISS-XNSI-01…11), of which 5 ask PM for a decision. Dedupe per OS: see dedupe.txt.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-XNSI-01 — Sale interstitial does not show at the cold launch; it shows only after the IAP page is closed  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-002, TC-004, TC-006  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.16.7.2612161920

> **⛔ QA note — do NOT paste into eBug; resolve before filing.** R-040 (PM spec note: 「daily launch 都會跳 Interstitial」; Q-2 answered by the team: the first cold launch of each day, REQ-007). Xmas: 2026/12/11 00:01 two cold launches (12 s, 10 s), 12/15 10:00 one cold launch: Launcher only. On 12/15 the Xmas interstitial (picture A) then appeared over the Launcher right after the IAP page opened from the Santa-hat icon was closed with × (O-3). NY: 12/28 00:01 (TC-004), 12/29 09:00 (TC-044) and 2027/01/05 23:50 (TC-006): no interstitial at the cold launch (15 s), the NY interstitial right after IAP › ×. So in every one of its 4 showings it came on closing the IAP page, never at launch. Caveat: the once-a-day cap did not follow the moved clock (O-5, O-8, O-10, O-11), so a launch that showed nothing may have been capped; but the cap did not stop the same-day showing after IAP close. **Hold until rechecked:** the RC1 recheck with RD's date deeplink (runs/2026-12-18-rc1-deeplink, 2026-12-18 11:12–11:28) could not settle it: the deeplink date is lost at every cold launch (RC1 O-1), so a 「first launch of day X」 cannot be set up with it, and on the real 12/18 (not its first launch) no interstitial showed by any route, not even after IAP close (RC1 O-2). Every showing above came with the iPhone clock moved, which also confuses the daily cap. Recheck on the first cold launch of the real 2026-12-19 before anything else opens the app: no interstitial there → file; it shows → drop this entry. Related closed iOS ticket from 2025: PHI252511-0085 「No Xmas subscription pop up displays after new install and launch」 (20.8.0, Close) — different year's build, named as related only. RC2-a on R30 (O-1 of runs/2026-12-18-rc2-r30): the syslog logged the interstitial's Mixpanel `Monetize_Subscription_Appear { feature = "sale_promo_popup" … room = launcher }` at 17:25:44 when the Launcher came back from Settings, not at the cold launch, which fits this entry; that line is how the 12/19 check can tell it fired. The iOS syslog carries no campaign lines (O-4): no log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent] Xmas_NY_Sale: Sale interstitial not shown at cold launch, only after closing IAP page
```

**Description:**

```
Repro Steps:
1. Open the iPhone Settings app
2. Tap General
3. Tap Date & Time
4. Turn off Set Automatically
5. Set the date and time to 2026/12/15 10:00 (time zone Taipei)
6. Swipe PhotoDirector away in the app switcher
7. Launch the APP
8. Wait 15 seconds on the Launcher
9. Tap the IAP icon at the Launcher's top right
10. Tap × on the IAP page
11. Check the result

Result:
No sale interstitial at the cold launch; it appears only after the IAP page is closed (Xmas and NY).
摘要：冷啟動時未出現特賣插頁，關閉 IAP 頁後才出現（聖誕與新年皆同）。
{20.16.7_xnsi01_xmas_cold_launch_no_interstitial.jpg} {20.16.7_xnsi01_xmas_interstitial_after_iap_close.jpg} {20.16.7_xnsi01_ny_cold_launch_no_interstitial.jpg} {20.16.7_xnsi01_ny_interstitial_after_iap_close.jpg}

Expect Result:
During the sale the interstitial appears over the Launcher on the first launch of the day.
摘要：特賣期間每日首次啟動 App 時即在 Launcher 上顯示插頁。
Spec string: 「daily launch 都會跳 Interstitial」

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), Interstitial Xmas A frame -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9688-8
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/01_ISS-XNSI-01/`

---

## 2. ISS-XNSI-02 — Xmas splash page shows the regular app icon, not the Christmas icon  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-070  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** R-070 (PM spec note: 「Xmas Sale 期間 / splash page 換 icon … (同去年)」; PM 「Splash page (Xmas only)」 mockup: the logo with a reindeer in a Santa hat). 2026/12/15 10:00, cold launch recorded from WDA's MJPEG stream (tools/mjpeg-grab.sh, frames 016–019): the system launch screen and the app's own logo fade both show the regular orange-ring logo above 「CyberLink PhotoDirector」, while the Launcher that follows has the Santa-hat crown, so the app reads the sale date. Seen again in R1-e (TC-071 setup, real 12/18 with the date deeplink): regular icon. Unlike Android (a Santa-hat logo, filed to PM there as an art question), iOS shows no Christmas icon at all, so it is plainly wrong whatever art PM picks: RD. Caveat for RD: iOS may cache the launch screen; the app's own fade logo is regular too. R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): reproduces: cold launch captured from the MJPEG stream (frame-009 of screenshots/TC-070_r30_splash/), regular icon. No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: Splash shows regular app icon during Xmas Sale
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Swipe PhotoDirector away in the app switcher
3. Launch the APP
4. Look at the splash page
5. Check the result

Result:
During the Xmas Sale the splash page shows the regular PhotoDirector icon.
摘要：聖誕特賣期間啟動頁仍顯示一般 PhotoDirector 圖示。
{20.16.7_xnsi02_r30_splash_regular_icon.jpg} {20.16.7_xnsi02_splash_frames_regular_icon.jpg} {20.16.7_xnsi02_pm_splash_mockup.jpg}

Expect Result:
During the Xmas Sale the splash page shows the Christmas app icon (logo with reindeer in a Santa hat).
摘要：聖誕特賣期間啟動頁應顯示聖誕版 App 圖示（戴聖誕帽的麋鹿）。
Spec string: 「Xmas Sale 期間 / splash page 換 icon」

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Splash page (Xmas only) frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14729-52119
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/02_ISS-XNSI-02/`

---

## 3. ISS-XNSI-03 — IAP page: the sale picture is followed by AI Edit Agent and Smart AI Removal, not Object Removal and Body Reshape  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-010, TC-011, TC-004  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** R-014 (PM IAP mockup 「火車頭加圖片」; Design 「IAP_thumbnail_xmas」 / 「IAP_thumbnail_NY」 in the cut section, the IAP Xmas and NY frames). Xmas (12/15 10:05, TC-010): first slide is a green 「Merry Christmas」 snow-globe picture (the art of interstitial B), then 「AI Edit Agent」. NY (12/28 00:01 TC-004, 12/30 10:01 TC-011): first slide is the cream 「Happy new year」 balloons picture (the NY interstitial art), then 「AI Edit Agent」, 「Smart AI Removal」, 「Image Enhancer」. Design draws a red Xmas 「Sale」 thumbnail and a gold NY 「Sale」 thumbnail, followed by 「Object Removal」 and 「Body Reshape」. Before the sale (12/10, TC-001) the first slide is 「Smart AI Removal」, so the sale picture replaced it. Carousel captured from the MJPEG stream as the page opened. Related closed iOS tickets from 2025 (20.8.0): PHI252511-0064 / -0081 (sale IAP video in summer style) — other year, other art. R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): the first banner is now right (Xmas: the red 「Christmas Sale」 picture; NY by the date deeplink 2026-12-30: the gold 「2027 NEW YEAR SALE」 picture), so the R1 half about the greeting art is fixed and dropped from this entry; the slides after it are still 「AI Edit Agent」, 「Smart AI Removal」, 「Image Enhancer」 (order read from the element titles), so the order half reproduces. No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: IAP page: Sale banner followed by AI Edit Agent, not Object Removal / Body Reshape
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Swipe PhotoDirector away in the app switcher
3. Launch the APP
4. Tap the IAP icon at the Launcher's top right
5. Look at the first banner slide
6. Wait for the carousel to show the second and third slides
7. Check the result

Result:
After the Sale picture the banner shows AI Edit Agent and Smart AI Removal, not Object Removal and Body Reshape.
摘要：特賣圖後輪播為 AI Edit Agent、Smart AI Removal，非指定功能。
{20.16.7_xnsi03_r30_xmas_sale_banner.jpg} {20.16.7_xnsi03_r30_xmas_slide2_ai_edit_agent.jpg} {20.16.7_xnsi03_r30_ny_slide2_ai_edit_agent.jpg} {20.16.7_xnsi03_design_iap_xmas.jpg} {20.16.7_xnsi03_design_iap_ny.jpg}

Expect Result:
The Xmas (red) or NY (gold) 「Sale」 thumbnail is followed by Object Removal and then Body Reshape.
摘要：聖誕（紅）或新年（金）「Sale」縮圖之後應依序為 Object Removal 與 Body Reshape。

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), IAP page Xmas frame -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9707-7836
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), IAP page NY frame -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9747-794
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), cut section (IAP thumbnails) -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9747-1167
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/03_ISS-XNSI-03/`

---

## 4. ISS-XNSI-04 — No gold sparkle decorations around the plan rows on the sale IAP page  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-010, TC-011  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** R-015 (Design layer 「NY_deco」 on both the IAP Xmas and IAP NY frames: gold sparkles around the plan rows). Xmas (12/15 10:05) and NY (12/30 10:01): the Yearly row has a gold border and gold 「Save 73%」 tag and the CTA is gold (R-013 pass), but no sparkle is drawn around the rows. Design-only item, PM page silent. R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): reproduces for Xmas and for NY (date deeplink 2026-12-30). No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: IAP page: no gold sparkles around plan rows during sale
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Swipe PhotoDirector away in the app switcher
3. Launch the APP
4. Tap the IAP icon at the Launcher's top right
5. Look around the Yearly and Monthly plan rows
6. Check the result

Result:
No gold sparkle decorations are drawn around the plan rows during the Xmas and NY Sale.
摘要：聖誕與新年特賣期間方案列周圍沒有金色閃光裝飾。
{20.16.7_xnsi04_r30_xmas_plan_rows_no_sparkles.jpg} {20.16.7_xnsi04_r30_ny_plan_rows_no_sparkles.jpg} {20.16.7_xnsi04_design_iap_xmas_sparkles.jpg}

Expect Result:
During both sales gold sparkle decorations (Design layer NY_deco) are drawn around the plan rows.
摘要：兩檔特賣期間方案列周圍應有金色閃光裝飾（Design 圖層 NY_deco）。

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), IAP page Xmas frame -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9707-7836
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), IAP page NY frame -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9747-794
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/04_ISS-XNSI-04/`

---

## 5. ISS-XNSI-05 — Credit IAP page: free-user sale pack has a 「Santa's bonus pack」 header bar, not the first-purchase style 「SANTA BONUS OFFER」 tag  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-060  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** R-065 (PM spec note: 「tag 跟 pack 樣式都跟首購一樣即可」, name 「santa bonus pack」; PM Credit IAP Free user mockup: pill tag 「SANTA BONUS OFFER」). Free user, 12/15 10:11 and 10:10: the long card has a full-width teal header bar reading 「Santa’s bonus pack」; the first-purchase card the same account showed on 12/10 has a pill tag 「SPECIAL OFFER」. So the tag is neither the mockup's text nor the first-purchase style. The Christmas decoration at the card's top right is there (R-066 pass). Price: ISS-XNSI-06. R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): reproduces (same header bar). No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: Credit IAP: sale pack has header bar, not SANTA BONUS OFFER tag
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Swipe PhotoDirector away in the app switcher
3. Launch the APP
4. Tap Mine
5. Tap Buy Now on the My Credits card
6. Look at the tag of the 500-credit sale card
7. Check the result

Result:
The 500-credit sale card has a header bar 「Santa’s bonus pack」 instead of the first-purchase style tag.
摘要：500 點特賣卡片為「Santa’s bonus pack」標題列，而非首購樣式的標籤。
{20.16.7_xnsi05_r30_sale_pack_header_bar.jpg} {20.16.7_xnsi05_pm_credit_free_mockup.jpg}

Expect Result:
The sale pack uses the first-purchase pack's tag and style, reading 「SANTA BONUS OFFER」.
摘要：特賣卡片應沿用首購包的標籤與樣式，顯示「SANTA BONUS OFFER」。
Spec string: 「tag 跟 pack 樣式都跟首購一樣即可」

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Credit IAP Page, Free user frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14729-52322
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/05_ISS-XNSI-05/`

---

## 6. ISS-XNSI-06 — PM: free-user 500-credit sale pack $54.99 is 21.4% below the regular $69.99, not 20%  ·  Class: Functional  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-060  ·  **Reproduce:** 4/4  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** R-062 (PM spec note: 「[Credit] Free user 500/ Paid user 1000 pack 20% off」) and Q-9 (prices of the discount packs: the assumption is that the App Store price is 20% below the regular pack; open). Card $54.99, Apple sheet (Sandbox) $54.99, regular 500 pack on the same page $69.99: 54.99 / 69.99 = 0.786 → 21.4% off; 20% off is $55.99, an App Store price point. TC-066 bought the pack in the sandbox at $54.99 (+500 credits, Pass). No log attached (a price question; the syslog's only lines are a cancelled sheet and the moved-clock 403 of O-12, which would mislead). The difference is $1 and in the user's favour, so whether $54.99 is the intended price is PM's call (open question rule): filed to PM, Functional. Product id phd_500_credit_freeuser_summer_sale (Q-15 / O-13, the spec's own Google Play id). R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): reproduces: card $54.99, regular 500 pack $69.99, Apple's Sandbox sheet $54.99, cancelled, nothing bought. Android R1 drafted the same check for its price (ISS-XNS-04, held; other OS, for information only).

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent] Xmas_NY_Sale: Credit IAP: 500 pack $54.99 is 21.4% off $69.99, not 20% — PM to confirm
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Swipe PhotoDirector away in the app switcher
3. Launch the APP
4. Tap Mine
5. Tap Buy Now on the My Credits card
6. Read the price of the 500-credit sale card
7. Read the price of the regular 500 pack
8. Tap 「Get 500 Credits for $54.99」
9. Read the price on Apple's purchase sheet
10. Check the result

Result:
The 500-credit sale pack costs $54.99 (Apple sheet too), 21.4% below the regular 500 pack's $69.99.
摘要：500 點特賣包為 $54.99，比原價 $69.99 便宜 21.4%，非 20%。
{20.16.7_xnsi06_r30_sale_and_regular_500_prices.jpg} {20.16.7_xnsi06_r30_apple_sheet_price.jpg}

Expect Result:
Proposal: price the free user's 500-credit sale pack at $55.99, 20% below $69.99 (PM to confirm).
摘要：建議：500 點特賣包定價 $55.99，即原價 $69.99 的八折（請 PM 確認）。
Spec string: 「[Credit] Free user 500/ Paid user 1000 pack 20% off」

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Credit IAP Page, Free user frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14729-52322
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/06_ISS-XNSI-06/`

---

## 7. ISS-XNSI-07 — Countdown bubble does not appear at 72:00:00 on the open Launcher, only after a relaunch  ·  Class: Functional  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-033, TC-035  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.16.7.2612161920

> **⛔ QA note — do NOT paste into eBug; resolve before filing.** R-034 (PM spec note: 「從倒數 72:00:00 起設倒數計時 bubble (兩個 sale 都要)」; Q-3 answered by the team: hh:mm:ss on the Launcher IAP icon, REQ-007). Xmas: clock 2026/12/24 23:58, cold launch, Launcher watched every ~15 s to 00:01 (12/25), then Mine › Home: no bubble; relaunch at ~00:01:47 → 「71:58:13」 (end time right). NY: 2027/01/02 23:58:40 → 00:00:50 watched every ~9 s, Mine › Home: none; relaunch at ~00:01:37 → 「71:58:23」. The bubble's end at 12/28 00:00 does update live (TC-038 Pass). Same behaviour as Android R1 (ISS-XNS-06, other OS, for information only). PM-only rule, no Design frame. RC1 (2026-12-18, RD's date deeplink): the bubble ignores the deeplink date (RC1 O-4) and a relaunch drops it (O-1), so the R1 Fail stands; a real-clock check is possible at 2026/12/25 00:00 (Xmas) and 2027/01/03 00:00 (NY). Not rechecked on R30 (needs the real clock at 2026/12/25 00:00): not filed with the R30 batch (user, 2026-12-18: 「先不要」). Severity S4 (was S3): only a Launcher left open across the 72-hour mark misses it, and any relaunch shows the right countdown. No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent] Xmas_NY_Sale: Launcher: countdown bubble not shown at 72:00:00 until relaunch
```

**Description:**

```
Repro Steps:
1. Open the iPhone Settings app
2. Tap General
3. Tap Date & Time
4. Turn off Set Automatically
5. Set the date and time to 2026/12/24 23:58 (time zone Taipei)
6. Swipe PhotoDirector away in the app switcher
7. Launch the APP
8. Stay on the Launcher until the clock passes 2026/12/25 00:00:30
9. Look at the IAP icon
10. Swipe PhotoDirector away in the app switcher
11. Launch the APP
12. Look at the IAP icon
13. Check the result

Result:
At 72:00:00 before the sale ends no countdown bubble appears on the open Launcher; it shows only after a relaunch.
摘要：剩 72 小時整時開著的 Launcher 未出現倒數泡泡，需重新啟動才顯示。
{20.16.7_xnsi07_xmas_0001_no_bubble.jpg} {20.16.7_xnsi07_xmas_bubble_after_relaunch.jpg} {20.16.7_xnsi07_ny_0000_no_bubble.jpg} {20.16.7_xnsi07_ny_bubble_after_relaunch.jpg}

Expect Result:
The countdown bubble appears from 72:00:00 before the sale ends, also on a Launcher that is already open.
摘要：剩 72 小時整時應即出現倒數泡泡，Launcher 已開啟時也要顯示。
Spec string: 「從倒數 72:00:00 起設倒數計時 bubble (兩個 sale 都要)」

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Launcher - IAP icon frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43681
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/07_ISS-XNSI-07/`

---

## 8. ISS-XNSI-08 — PM: interstitial trial CTA reads 「Start 7-Day Free Trial」, Design 「Get 7-Day Free Trial」  ·  Class: UI  ·  Severity: S4  ·  Owner: PM

**Report step:** TC-046  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.16.7.2612161920

> **⛔ QA note — do NOT paste into eBug; resolve before filing.** Q-5 (open). Design interstitial Xmas A (page dated 2026-11-17) draws 「Get 7-Day Free Trial」; the PM note and mockup say 「Start 7-Day Free Trial」, and the IAP page uses 「Start 7-Day Free Trial」 in both. The app shows 「Start 7-Day Free Trial」 on the Xmas interstitial (12/15 10:02) and the NY one (12/28, 12/29, 01/05). The row expected the Design string (Design first), so the run cannot settle it: filed to PM (UI, text). The text under the CTA names the Apple Account and fills the real price (Q-14: ISS-XNSI-10). Not rechecked on R30: RC2-a could not bring the interstitial up on 12/18 (it fired once unseen when the Launcher came back from Settings, RC2 O-1); not filed with the R30 batch (user, 2026-12-18: 「先不要」). No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: Interstitial CTA Start vs Design Get 7-Day Free Trial — PM to confirm
```

**Description:**

```
Repro Steps:
1. Open the iPhone Settings app
2. Tap General
3. Tap Date & Time
4. Turn off Set Automatically
5. Set the date and time to 2026/12/15 10:00 (time zone Taipei)
6. Swipe PhotoDirector away in the app switcher
7. Launch the APP
8. Tap the IAP icon at the Launcher's top right
9. Tap × on the IAP page
10. Read the CTA of the sale interstitial
11. Check the result

Result:
The interstitial's trial CTA reads 「Start 7-Day Free Trial」; the Design draws 「Get 7-Day Free Trial」.
摘要：插頁試用 CTA 為 Start 7-Day Free Trial，Design 為 Get。
{20.16.7_xnsi08_interstitial_trial_cta.jpg} {20.16.7_xnsi08_design_interstitial_get_cta.jpg}

Expect Result:
Proposal: keep 「Start 7-Day Free Trial」, as the PM note and the IAP page use (PM to confirm).
摘要：建議：沿用 PM 與 IAP 頁的「Start 7-Day Free Trial」（請 PM 確認）。
Spec string: 「Get 7-Day Free Trial」 (Design) / 「Start 7-Day Free Trial」 (PM)

[AI Recommendation]
CTA (trial user): Start 7-Day Free Trial

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), Interstitial Xmas A frame -
https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP?node-id=9688-8
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Interstitial frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14737-661
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/08_ISS-XNSI-08/`

---

## 9. ISS-XNSI-09 — PM: paid user's Mine 「My Credits」 card has no Christmas decoration  ·  Class: UX  ·  Severity: S3  ·  Owner: PM

**Report step:** TC-073  ·  **Reproduce:** 2/2  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** Q-13 (open; the note lists the splash icon and the Mine card decoration under 「Xmas Sale 期間」 with no user type; the rows assumed every user). Pro+ by Develop Info › Debug Subscription Plan (Mine 「Hello VIP!」), 12/15 10:00: plain teal card, while the free user's card on the same date has the snowman, pine branches and gifts (TC-072 Pass). The paid user's splash (TC-071) could not be seen: the debug plan does not survive the relaunch (Blocked). Android R1 drafted the same question (ISS-XNS-07, held; other OS). R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): reproduces (Pro+ by the debug plan, not relaunched: plain card; the free user's card decorated just before). No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UX] Xmas_NY_Sale: Mine: paid user My Credits card has no Xmas decoration — PM to confirm
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Launch the APP
3. Tap the gear at the Launcher's top right
4. Tap About
5. Tap just below ‹ ten times to open Develop Info
6. Set Debug Subscription Plan to Pro+
7. Tap Back
8. Tap ‹ twice
9. Tap Mine
10. Look at the My Credits card
11. Check the result

Result:
For a paid user the My Credits card has no Christmas decoration; a free user's card has it.
摘要：付費用戶 Mine 的 My Credits 卡片沒有聖誕裝飾，免費用戶則有。
{20.16.7_xnsi09_r30_paid_card_plain.jpg} {20.16.7_xnsi09_r30_free_card_decorated.jpg}

Expect Result:
Proposal: paid users get the same Xmas decoration on the My Credits card as free users (PM to confirm).
摘要：建議：付費用戶的 My Credits 卡片也顯示與免費用戶相同的聖誕裝飾（請 PM 確認）。

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Pro+ by Develop Info Debug Subscription Plan
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Mine tab (Xmas only) frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14729-51975
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
Basis: In-product — Mine: the free user's My Credits card carries the Xmas decoration on the same date (TC-072); the spec names no user type (Q-13)
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/09_ISS-XNSI-09/`

---

## 10. ISS-XNSI-10 — PM: iOS policy text under the subscription CTAs differs from the PM sentences  ·  Class: UI  ·  Severity: S4  ·  Owner: PM

**Report step:** — (Q-14; seen in TC-014, TC-016, TC-046)  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** Q-14 (open: the PM strings are written for Google Play; the spec gives no iOS wording). No row fails on it (TC-014, TC-046 Pass/Fail on other points; TC-015, TC-016 Blocked as the account is still a trial user), but the run cannot decide it, so it is filed (the filing rule follows the question list). What iOS shows, every price filled and Apple named, never 「Google Play」: trial (IAP page and interstitial) 「7 days free, then $79.99/year. Subscription renews automatically until canceled. Cancel in Apple Account at least 24 hours before the trial ends.」; Monthly 「$20.99/month, charged to your Apple ID account. Auto-renews unless canceled at least 24 hours before the current period ends. Manage or cancel in Apple ID Settings.」 PM: 「7 days free, then {price}/year. Auto-renews yearly until canceled. To avoid being charged, cancel in Google Play > Subscriptions at least 24 hours before the trial ends.」 and 「{price}/month, charged today. Renews monthly until canceled. Manage or cancel in Google Play > Subscriptions.」. The non-trial Yearly text was not reached (no non-trial account, REQ-010). The proposal keeps the app's iOS wording, which follows Apple's usual subscription disclosure. R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): both texts word for word as above (TC-014). No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UI] Xmas_NY_Sale: IAP page: iOS policy text under CTA vs PM sentences — PM to confirm
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Swipe PhotoDirector away in the app switcher
3. Launch the APP
4. Tap the IAP icon at the Launcher's top right
5. Read the text under the CTA with Yearly chosen
6. Tap Monthly
7. Read the text under the CTA
8. Check the result

Result:
iOS shows its own policy sentences (Apple Account / Apple ID Settings), not PM's sentences with the Apple place.
摘要：iOS 顯示自有政策文字（Apple Account／Apple ID 設定），與 PM 文案句型不同。
{20.16.7_xnsi10_r30_trial_policy_text.jpg} {20.16.7_xnsi10_r30_monthly_policy_text.jpg}

Expect Result:
Proposal: keep the iOS wording the app shows for the trial and Monthly texts (PM to confirm the iOS strings).
摘要：建議：試用與月訂閱沿用 App 目前的 iOS 文案（請 PM 確認 iOS 字串）。
Spec string: 「7 days free, then <price>/year. Auto-renews yearly until canceled. To avoid being charged, cancel in Google Play > Subscriptions at least 24 hours before the trial ends.」

[AI Recommendation]
Under trial CTA (Yearly): 7 days free, then <price>/year. Subscription renews automatically until canceled. Cancel in Apple Account at least 24 hours before the trial ends.
Under CTA (Monthly): <price>/month, charged to your Apple ID account. Auto-renews unless canceled at least 24 hours before the current period ends. Manage or cancel in Apple ID Settings.

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), spec note board -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14724-43580
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), IAP Page frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14729-50273
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/10_ISS-XNSI-10/`

---

## 11. ISS-XNSI-11 — PM: a right swipe from the left edge does not close the Credit IAP page  ·  Class: UX  ·  Severity: S4  ·  Owner: PM

**Report step:** TC-065  ·  **Reproduce:** 6/6  ·  **Verified on:** 20.16.7.2612171822

> **QA note — not pasted into eBug.** No spec rule: the table's iOS stand-in for Android's system Back (requirements › System back: 「Credit IAP page: TC-065 (‹ and the edge swipe, back to the page it was opened from)」). Mine › Buy Now › Credit IAP page, three right swipes from x 1, 2 and 8 pt to 250–300 pt (300–600 ms): the page stays. ‹ closes it (pass). The page looks presented full-screen, where iOS gives no back swipe; whether it should take the swipe is a UX decision, so it is filed to PM. Reviewer: drop it if a full-screen page with ‹ only is the intended iOS pattern. R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): reproduces, three swipes from x 1, 3 and 8 pt; ‹ still closes the page. No log cause.

**Short Description:**

```
PHD-i 20.16.7 - [AIAgent][UX] Xmas_NY_Sale: Credit IAP: edge swipe does not close page — PM to confirm
```

**Description:**

```
Repro Steps:
1. Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)
2. Launch the APP
3. Tap Mine
4. Tap Buy Now on the My Credits card
5. Swipe right from the left edge of the screen
6. Check the result

Result:
A right swipe from the left edge does not close the Credit IAP page; only ‹ closes it.
摘要：自左緣右滑無法關閉 Credit IAP 頁，只能按 ‹ 關閉。
{20.16.7_xnsi11_r30_credit_page_after_edge_swipe.jpg}

Expect Result:
Proposal: a right swipe from the left edge closes the Credit IAP page, as ‹ does (PM to confirm).
摘要：建議：自左緣右滑可關閉 Credit IAP 頁，與 ‹ 相同（請 PM 確認）。

Note:
Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)
Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), Credit IAP Page, Free user frame -
https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page?node-id=14729-52322
Basis: In-product — Credit IAP page: ‹ at the top left closes it; the edge swipe is the iOS back gesture (table rule, no spec board)
<Claude Reviewed>
```

**Images:** `20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7_images/11_ISS-XNSI-11/`

---

# Not raised (observations and Blocked rows, for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| O-1 | Pro tab 「Yearly $40 / year」 「Save 87%」: vs Pro Monthly $9.99 × 12 the saving is 66.6% (87% matches Pro+ Monthly $24.99 × 12). Seen before and during the sale. | Outside this feature (the Pro tab is not on sale, seen on 12/10 too): no spec basis here. Left for the user: an exploration ([AIFound]) ticket on the IAP page if wanted. |
| O-2 | Only the Pro+ Monthly plan is discounted ($24.99 → $20.99); Pro Monthly keeps $9.99. | Spec has one paid plan: new open question for the next draft (which iOS plans are on sale), not a defect. |
| O-3 | Interstitial shows after closing the IAP page, not at the cold launch. | Became entry 1. |
| O-4 | app-setup pull-logs fails on PhotoDirector iOS; syslog via tools/syslog.sh carries Mixpanel lines only. | Run tooling (knowledge inbox). |
| O-5 | Xmas interstitial never came back on moved phone dates after its one showing. | Daily cap does not follow the moved clock: observability; rows Blocked, recheck with the date deeplink. |
| O-6 | Launcher hero banner stays English in Japanese. | Not this feature. |
| O-7 | What's-new popup 「新コンテンツ ✨」 after closing the IAP page in Japanese. | Not a defect of this feature (another popup in the same slot). |
| O-8 | NY interstitial showed on the same real day as the Xmas one. | Cap per campaign (knowledge). |
| O-9 | Countdown bubble appears only after a relaunch. | Became entry 7. |
| O-10 | NY interstitial came back on phone 12/29 but not 12/30 / 12/31. | Cap key unknown: observability (knowledge, ask RD). |
| O-11 | No Xmas interstitial on the first launch of the real 12/18. | Weakens the real-day theory of O-5; recheck with the deeplink. |
| O-12 | Moved iPhone clock: sandbox purchase accepted by Apple, app says 「Server purchase unsuccessful」 (HTTP 403), no credits. | Test setup (server rejects the skewed clock), not an app defect; purchases now run on the real date with the date deeplink. |
| O-13 | Xmas pack SKU is phd_500_credit_freeuser_summer_sale. | The spec names this id itself (R-062, Q-9 assumption): not a defect. |
| Blocked observability (8) | TC-040, TC-041, TC-042, TC-043, TC-049, TC-003, TC-044, TC-050 | The sale interstitial's once-a-day cap did not follow the moved iPhone clock (O-5, O-8, O-10, O-11): the rows needing a fresh showing could not be observed. Not filed; recheck with RD's date deeplink clphd://uiTest?date=… on a new real day. |
| Blocked test-data (10) | TC-053, TC-047, TC-062, TC-063, TC-071, TC-054, TC-015, TC-016, TC-018, TC-067 | Account state not available: Restore needs a password (TC-053); no non-trial account and no subscription (REQ-010: TC-015, TC-016, TC-018, TC-047); the debug paid plan does not survive a relaunch (TC-054, TC-071); no Auto Pass / post-first-purchase account (TC-062, TC-063, TC-067). |

# Reconciliation against the run

12 Fail (9 defect, 3 question), 18 Blocked, 0 Not run, 13 observations (O-1 … O-13). 12 Fail rows → 11 entries: TC-002 / TC-004 / TC-006 merged into entry 1; TC-010 / TC-011 / TC-004 into entry 3 and TC-010 / TC-011 into entry 4 (two defects on the same screens); TC-060 split into entries 5 (tag) and 6 (price); TC-033 / TC-035 into entry 7; entry 10 is open question Q-14, which no row fails on but the run could not settle.

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-002 | Fail | defect | 1. ISS-XNSI-01 |
| TC-070 | Fail | defect | 2. ISS-XNSI-02 |
| TC-010 | Fail | defect | 3. ISS-XNSI-03; 4. ISS-XNSI-04 |
| TC-046 | Fail | question | 8. ISS-XNSI-08 |
| TC-060 | Fail | defect | 5. ISS-XNSI-05; 6. ISS-XNSI-06 |
| TC-065 | Fail | question | 11. ISS-XNSI-11 |
| TC-033 | Fail | defect | 7. ISS-XNSI-07 |
| TC-004 | Fail | defect | 1. ISS-XNSI-01; 3. ISS-XNSI-03 |
| TC-073 | Fail | question | 9. ISS-XNSI-09 |
| TC-011 | Fail | defect | 3. ISS-XNSI-03; 4. ISS-XNSI-04 |
| TC-035 | Fail | defect | 7. ISS-XNSI-07 |
| TC-006 | Fail | defect | 1. ISS-XNSI-01 |
| O-1 | observation | — | not raised |
| O-2 | observation | — | not raised |
| O-3 | observation | — | Became entry 1. |
| O-4 | observation | — | not raised |
| O-5 | observation | — | not raised |
| O-6 | observation | — | not raised |
| O-7 | observation | — | not raised |
| O-8 | observation | — | not raised |
| O-9 | observation | — | Became entry 7. |
| O-10 | observation | — | not raised |
| O-11 | observation | — | not raised |
| O-12 | observation | — | not raised |
| O-13 | observation | — | not raised |
| Q-14 | open question | — | 10. ISS-XNSI-10 |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 7 |
| PM | 6, 8, 9, 10, 11 |

### Filing order

By severity: **1**, **2**, **3**, **4**, **5**, **6**, **9**, **7**, **8**, **10**, **11**. Nothing is filed until the review page's decisions come back; entry 1 is on hold until the first cold launch of the real 2026-12-19 (the RC1 deeplink recheck could not settle it).
