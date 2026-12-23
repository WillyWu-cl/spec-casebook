#!/usr/bin/env python3
"""Build the Xmas & NY Sale iOS eBug draft batch for round R1 (table v1, draft 20261217-150135) on
PhotoDirector iOS 20.16.7 (2612161920), run library/phd/xmas-ny-sale/ios/runs/2026-12-17-r1/.

Writes ../20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7.md, the sibling _images/ folder (one NN_ISS-ID folder per
entry: JPEGs named 20.16.7_xnsiNN_<slug>.jpg, red-boxed where the frame shows the defect, boxes recorded in
../boxes.json as fractions of the frame), logs/ and entries.json. Nothing is filed. Every Fail row of results.csv and
every observation O-n is mapped (entry / not raised); the script stops when one is missing.

The iOS app log is the device syslog (tools/syslog.sh of the run): it carries the app's Mixpanel lines only, no
campaign or interstitial lines (O-4), so only the credit-pack entry has a log excerpt.
Built from the Android R1 generator (android/ebugs/2026-11-20/generators/ebugs.py).
Run: python3 library/phd/xmas-ny-sale/ios/ebugs/2026-12-18-r1/generators/ebugs.py
"""
import csv, json, os, re, shutil, sys
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
ROOT = os.path.abspath(os.path.join(OUT, "..", ".."))           # library/phd/xmas-ny-sale/ios
RUN = f"{ROOT}/runs/2026-12-17-r1"
RC2 = f"{ROOT}/runs/2026-12-18-rc2-r30"
B30 = "2612171822"   # R30, TR261217-0048: RC2-a recheck (REQ-014)
XMAS = "Keep the iPhone date inside the Xmas Sale with Set Automatically on (tested on 2026/12/18)"
R30 = " R30 recheck (RC2-a, runs/2026-12-18-rc2-r30, real date 2026/12/18, 20.16.7 build 2612171822): "
SPEC = os.path.abspath(f"{ROOT}/../specs/2026-11-20/extracted/figma")
NAME = "20261218_eBug_drafts_Xmas-NY-Sale-R1_20.16.7"
V, B = "20.16.7", "2612161920"
PROD = "PHD-i"
FEAT = "Xmas_NY_Sale"
DEV = "Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible)"
DEV29 = "Device: iPhone 15 / iOS 17.6.1, Demo Server, Free account (trial eligible); reproduced on 20.16.7.2612161920 (R29), not rechecked on R30"
DEVP = "Device: iPhone 15 / iOS 17.6.1, Demo Server, Pro+ by Develop Info Debug Subscription Plan"
PM_URL = "https://www.figma.com/design/taJPs6ntbB61LQG0wJ0PiZ/PhD-MX-IAP-Page"
DS_URL = "https://www.figma.com/design/2ogGJ14xElxFo4V8QjteOM/IAP"


def pm(frame, node):
    return f"Spec Link: Xmas & NY Sale PM Figma (PhD MX IAP Page, page 11E Christmas Sale), {frame} -\n{PM_URL}?node-id={node}"


def ds(frame, node):
    return f"Spec Link: Xmas & NY Sale Design Figma (IAP, page 261117_xmas_NY_sale), {frame} -\n{DS_URL}?node-id={node}"


P_NOTE = pm("spec note board", "14724-43580")
P_IAP = pm("IAP Page frame", "14729-50273")
P_CFREE = pm("Credit IAP Page, Free user frame", "14729-52322")
P_SPLASH = pm("Splash page (Xmas only) frame", "14729-52119")
P_MINE = pm("Mine tab (Xmas only) frame", "14729-51975")
P_LAUNCH = pm("Launcher - IAP icon frame", "14724-43681")
P_INT = pm("Interstitial frame", "14737-661")
D_IAPX = ds("IAP page Xmas frame", "9707-7836")
D_IAPNY = ds("IAP page NY frame", "9747-794")
D_INTA = ds("Interstitial Xmas A frame", "9688-8")
D_ASSETS = ds("cut section (IAP thumbnails)", "9747-1167")


def date(t):
    """Set the iPhone date, one action per step."""
    return ["Open the iPhone Settings app", "Tap General", "Tap Date & Time", "Turn off Set Automatically",
            f"Set the date and time to {t} (time zone Taipei)"]


KILL = "Swipe PhotoDirector away in the app switcher"
L = "Launch the APP"
ICON = "Tap the IAP icon at the Launcher's top right"

# Boxes in pixels of the source frame (960 x 2078 screenshots unless noted).
LAUNCHER = (10, 130, 950, 1870)
BANNER = (0, 130, 960, 1100)
PLANS = (50, 1150, 910, 1480)
E = [
 dict(iss="ISS-XNSI-01", title="Sale interstitial does not show at the cold launch; it shows only after the IAP page is closed", cls="Functional", sev=2, owner="RD",
      cases=["TC-002", "TC-004", "TC-006"], rep=(5, 5), hold=True,
      note="R-040 (PM spec note: 「daily launch 都會跳 Interstitial」; Q-2 answered by the team: the first cold launch of each day, REQ-007). Xmas: 2026/12/11 00:01 two cold launches (12 s, 10 s), 12/15 10:00 one cold launch: Launcher only. On 12/15 the Xmas interstitial (picture A) then appeared over the Launcher right after the IAP page opened from the Santa-hat icon was closed with × (O-3). NY: 12/28 00:01 (TC-004), 12/29 09:00 (TC-044) and 2027/01/05 23:50 (TC-006): no interstitial at the cold launch (15 s), the NY interstitial right after IAP › ×. So in every one of its 4 showings it came on closing the IAP page, never at launch. Caveat: the once-a-day cap did not follow the moved clock (O-5, O-8, O-10, O-11), so a launch that showed nothing may have been capped; but the cap did not stop the same-day showing after IAP close. **Hold until rechecked:** the RC1 recheck with RD's date deeplink (runs/2026-12-18-rc1-deeplink, 2026-12-18 11:12–11:28) could not settle it: the deeplink date is lost at every cold launch (RC1 O-1), so a 「first launch of day X」 cannot be set up with it, and on the real 12/18 (not its first launch) no interstitial showed by any route, not even after IAP close (RC1 O-2). Every showing above came with the iPhone clock moved, which also confuses the daily cap. Recheck on the first cold launch of the real 2026-12-19 before anything else opens the app: no interstitial there → file; it shows → drop this entry. Related closed iOS ticket from 2025: PHI252511-0085 「No Xmas subscription pop up displays after new install and launch」 (20.8.0, Close) — different year's build, named as related only. RC2-a on R30 (O-1 of runs/2026-12-18-rc2-r30): the syslog logged the interstitial's Mixpanel `Monetize_Subscription_Appear { feature = \"sale_promo_popup\" … room = launcher }` at 17:25:44 when the Launcher came back from Settings, not at the cold launch, which fits this entry; that line is how the 12/19 check can tell it fired. The iOS syslog carries no campaign lines (O-4): no log cause.",
      short="Sale interstitial not shown at cold launch, only after closing IAP page",
      steps=date("2026/12/15 10:00") + [KILL, L, "Wait 15 seconds on the Launcher", ICON, "Tap × on the IAP page"],
      res="No sale interstitial at the cold launch; it appears only after the IAP page is closed (Xmas and NY).",
      res_zh="冷啟動時未出現特賣插頁，關閉 IAP 頁後才出現（聖誕與新年皆同）。",
      exp="During the sale the interstitial appears over the Launcher on the first launch of the day.",
      exp_zh="特賣期間每日首次啟動 App 時即在 Launcher 上顯示插頁。",
      spec="Spec string: 「daily launch 都會跳 Interstitial」",
      links=[P_NOTE, D_INTA], dev=DEV,
      imgs=[("screenshots/TC-002_s1_launch.png", "xmas_cold_launch_no_interstitial", LAUNCHER),
            ("screenshots/interstitial_xmas_1215.jpg", "xmas_interstitial_after_iap_close", None),
            ("screenshots/TC-004_s1_launch.png", "ny_cold_launch_no_interstitial", LAUNCHER),
            ("screenshots/TC-004_afterIAP.png", "ny_interstitial_after_iap_close", None)],
      log=None),
 dict(iss="ISS-XNSI-02", title="Xmas splash page shows the regular app icon, not the Christmas icon", cls="UI", sev=3, owner="RD",
      cases=["TC-070"], rep=(3, 3), vb=B30,
      note="R-070 (PM spec note: 「Xmas Sale 期間 / splash page 換 icon … (同去年)」; PM 「Splash page (Xmas only)」 mockup: the logo with a reindeer in a Santa hat). 2026/12/15 10:00, cold launch recorded from WDA's MJPEG stream (tools/mjpeg-grab.sh, frames 016–019): the system launch screen and the app's own logo fade both show the regular orange-ring logo above 「CyberLink PhotoDirector」, while the Launcher that follows has the Santa-hat crown, so the app reads the sale date. Seen again in R1-e (TC-071 setup, real 12/18 with the date deeplink): regular icon. Unlike Android (a Santa-hat logo, filed to PM there as an art question), iOS shows no Christmas icon at all, so it is plainly wrong whatever art PM picks: RD. Caveat for RD: iOS may cache the launch screen; the app's own fade logo is regular too."+R30+"reproduces: cold launch captured from the MJPEG stream (frame-009 of screenshots/TC-070_r30_splash/), regular icon. No log cause.",
      short="Splash shows regular app icon during Xmas Sale",
      steps=[XMAS, KILL, L, "Look at the splash page"],
      res="During the Xmas Sale the splash page shows the regular PhotoDirector icon.",
      res_zh="聖誕特賣期間啟動頁仍顯示一般 PhotoDirector 圖示。",
      exp="During the Xmas Sale the splash page shows the Christmas app icon (logo with reindeer in a Santa hat).",
      exp_zh="聖誕特賣期間啟動頁應顯示聖誕版 App 圖示（戴聖誕帽的麋鹿）。",
      spec="Spec string: 「Xmas Sale 期間 / splash page 換 icon」",
      links=[P_SPLASH, P_NOTE], dev=DEV,
      imgs=[("rc2:screenshots/TC-070_r30_splash.png", "r30_splash_regular_icon", (345, 690, 615, 945)),
            ("screenshots/TC-070_splash_sheet.jpg", "splash_frames_regular_icon", [(1109, 358, 1445, 560), (1500, 336, 1926, 560)]),
            ("spec:pm-splash.png", "pm_splash_mockup", None)],
      log=None),
 dict(iss="ISS-XNSI-03", title="IAP page: the sale picture is followed by AI Edit Agent and Smart AI Removal, not Object Removal and Body Reshape", cls="UI", sev=3, owner="RD",
      cases=["TC-010", "TC-011", "TC-004"], rep=(2, 2), vb=B30,
      note="R-014 (PM IAP mockup 「火車頭加圖片」; Design 「IAP_thumbnail_xmas」 / 「IAP_thumbnail_NY」 in the cut section, the IAP Xmas and NY frames). Xmas (12/15 10:05, TC-010): first slide is a green 「Merry Christmas」 snow-globe picture (the art of interstitial B), then 「AI Edit Agent」. NY (12/28 00:01 TC-004, 12/30 10:01 TC-011): first slide is the cream 「Happy new year」 balloons picture (the NY interstitial art), then 「AI Edit Agent」, 「Smart AI Removal」, 「Image Enhancer」. Design draws a red Xmas 「Sale」 thumbnail and a gold NY 「Sale」 thumbnail, followed by 「Object Removal」 and 「Body Reshape」. Before the sale (12/10, TC-001) the first slide is 「Smart AI Removal」, so the sale picture replaced it. Carousel captured from the MJPEG stream as the page opened. Related closed iOS tickets from 2025 (20.8.0): PHI252511-0064 / -0081 (sale IAP video in summer style) — other year, other art."+R30+"the first banner is now right (Xmas: the red 「Christmas Sale」 picture; NY by the date deeplink 2026-12-30: the gold 「2027 NEW YEAR SALE」 picture), so the R1 half about the greeting art is fixed and dropped from this entry; the slides after it are still 「AI Edit Agent」, 「Smart AI Removal」, 「Image Enhancer」 (order read from the element titles), so the order half reproduces. No log cause.",
      short="IAP page: Sale banner followed by AI Edit Agent, not Object Removal / Body Reshape",
      steps=[XMAS, KILL, L, ICON, "Look at the first banner slide", "Wait for the carousel to show the second and third slides"],
      res="After the Sale picture the banner shows AI Edit Agent and Smart AI Removal, not Object Removal and Body Reshape.",
      res_zh="特賣圖後輪播為 AI Edit Agent、Smart AI Removal，非指定功能。",
      exp="The Xmas (red) or NY (gold) 「Sale」 thumbnail is followed by Object Removal and then Body Reshape.",
      exp_zh="聖誕（紅）或新年（金）「Sale」縮圖之後應依序為 Object Removal 與 Body Reshape。",
      spec=None,
      links=[D_IAPX, D_IAPNY, D_ASSETS], dev=DEV,
      imgs=[("rc2:screenshots/TC-010_r30_iap.png", "r30_xmas_sale_banner", None),
            ("rc2:screenshots/TC-010_r30_slide2_aieditagent.png", "r30_xmas_slide2_ai_edit_agent", BANNER),
            ("rc2:screenshots/TC-011_r30_slide2_aieditagent.png", "r30_ny_slide2_ai_edit_agent", BANNER),
            ("spec:d-iap-xmas.png", "design_iap_xmas", None),
            ("spec:d-iap-ny.png", "design_iap_ny", None)],
      log=None),
 dict(iss="ISS-XNSI-04", title="No gold sparkle decorations around the plan rows on the sale IAP page", cls="UI", sev=3, owner="RD",
      cases=["TC-010", "TC-011"], rep=(2, 2), vb=B30,
      note="R-015 (Design layer 「NY_deco」 on both the IAP Xmas and IAP NY frames: gold sparkles around the plan rows). Xmas (12/15 10:05) and NY (12/30 10:01): the Yearly row has a gold border and gold 「Save 73%」 tag and the CTA is gold (R-013 pass), but no sparkle is drawn around the rows. Design-only item, PM page silent."+R30+"reproduces for Xmas and for NY (date deeplink 2026-12-30). No log cause.",
      short="IAP page: no gold sparkles around plan rows during sale",
      steps=[XMAS, KILL, L, ICON, "Look around the Yearly and Monthly plan rows"],
      res="No gold sparkle decorations are drawn around the plan rows during the Xmas and NY Sale.",
      res_zh="聖誕與新年特賣期間方案列周圍沒有金色閃光裝飾。",
      exp="During both sales gold sparkle decorations (Design layer NY_deco) are drawn around the plan rows.",
      exp_zh="兩檔特賣期間方案列周圍應有金色閃光裝飾（Design 圖層 NY_deco）。",
      spec=None,
      links=[D_IAPX, D_IAPNY], dev=DEV,
      imgs=[("rc2:screenshots/TC-010_r30_planrows_nosparkles.png", "r30_xmas_plan_rows_no_sparkles", (40, 40, 920, 390)),
            ("rc2:screenshots/TC-011_r30_planrows_nosparkles.png", "r30_ny_plan_rows_no_sparkles", (40, 40, 920, 390)),
            ("spec:d-iap-xmas.png", "design_iap_xmas_sparkles", None)],
      log=None),
 dict(iss="ISS-XNSI-05", title="Credit IAP page: free-user sale pack has a 「Santa's bonus pack」 header bar, not the first-purchase style 「SANTA BONUS OFFER」 tag", cls="UI", sev=3, owner="RD",
      cases=["TC-060"], rep=(3, 3), vb=B30,
      note="R-065 (PM spec note: 「tag 跟 pack 樣式都跟首購一樣即可」, name 「santa bonus pack」; PM Credit IAP Free user mockup: pill tag 「SANTA BONUS OFFER」). Free user, 12/15 10:11 and 10:10: the long card has a full-width teal header bar reading 「Santa’s bonus pack」; the first-purchase card the same account showed on 12/10 has a pill tag 「SPECIAL OFFER」. So the tag is neither the mockup's text nor the first-purchase style. The Christmas decoration at the card's top right is there (R-066 pass). Price: ISS-XNSI-06."+R30+"reproduces (same header bar). No log cause.",
      short="Credit IAP: sale pack has header bar, not SANTA BONUS OFFER tag",
      steps=[XMAS, KILL, L, "Tap Mine", "Tap Buy Now on the My Credits card", "Look at the tag of the 500-credit sale card"],
      res="The 500-credit sale card has a header bar 「Santa’s bonus pack」 instead of the first-purchase style tag.",
      res_zh="500 點特賣卡片為「Santa’s bonus pack」標題列，而非首購樣式的標籤。",
      exp="The sale pack uses the first-purchase pack's tag and style, reading 「SANTA BONUS OFFER」.",
      exp_zh="特賣卡片應沿用首購包的標籤與樣式，顯示「SANTA BONUS OFFER」。",
      spec="Spec string: 「tag 跟 pack 樣式都跟首購一樣即可」",
      links=[P_CFREE, P_NOTE], dev=DEV,
      imgs=[("rc2:screenshots/TC-060_r30_s1_offercard.png", "r30_sale_pack_header_bar", (62, 762, 898, 824)),
            ("spec:pm-credit-free.png", "pm_credit_free_mockup", None)],
      log=None),
 dict(iss="ISS-XNSI-06", title="PM: free-user 500-credit sale pack $54.99 is 21.4% below the regular $69.99, not 20%", cls="Functional", sev=3, owner="PM",
      cases=["TC-060"], rep=(4, 4), vb=B30,
      note="R-062 (PM spec note: 「[Credit] Free user 500/ Paid user 1000 pack 20% off」) and Q-9 (prices of the discount packs: the assumption is that the App Store price is 20% below the regular pack; open). Card $54.99, Apple sheet (Sandbox) $54.99, regular 500 pack on the same page $69.99: 54.99 / 69.99 = 0.786 → 21.4% off; 20% off is $55.99, an App Store price point. TC-066 bought the pack in the sandbox at $54.99 (+500 credits, Pass). No log attached (a price question; the syslog's only lines are a cancelled sheet and the moved-clock 403 of O-12, which would mislead). The difference is $1 and in the user's favour, so whether $54.99 is the intended price is PM's call (open question rule): filed to PM, Functional. Product id phd_500_credit_freeuser_summer_sale (Q-15 / O-13, the spec's own Google Play id)."+R30+"reproduces: card $54.99, regular 500 pack $69.99, Apple's Sandbox sheet $54.99, cancelled, nothing bought."+" Android R1 drafted the same check for its price (ISS-XNS-04, held; other OS, for information only).",
      short="Credit IAP: 500 pack $54.99 is 21.4% off $69.99, not 20% — PM to confirm",
      steps=[XMAS, KILL, L, "Tap Mine", "Tap Buy Now on the My Credits card", "Read the price of the 500-credit sale card", "Read the price of the regular 500 pack", "Tap 「Get 500 Credits for $54.99」", "Read the price on Apple's purchase sheet"],
      res="The 500-credit sale pack costs $54.99 (Apple sheet too), 21.4% below the regular 500 pack's $69.99.",
      res_zh="500 點特賣包為 $54.99，比原價 $69.99 便宜 21.4%，非 20%。",
      exp="Proposal: price the free user's 500-credit sale pack at $55.99, 20% below $69.99 (PM to confirm).",
      exp_zh="建議：500 點特賣包定價 $55.99，即原價 $69.99 的八折（請 PM 確認）。",
      spec="Spec string: 「[Credit] Free user 500/ Paid user 1000 pack 20% off」",
      links=[P_NOTE, P_CFREE], dev=DEV,
      imgs=[("rc2:screenshots/TC-060_r30_s1_offercard.png", "r30_sale_and_regular_500_prices", [(62, 762, 898, 964), (62, 1240, 316, 1442)]),
            ("rc2:screenshots/TC-060_r30_s3_applesheet.png", "r30_apple_sheet_price", None)],
      log=None),
 dict(iss="ISS-XNSI-07", title="Countdown bubble does not appear at 72:00:00 on the open Launcher, only after a relaunch", cls="Functional", sev=4, owner="RD",
      cases=["TC-033", "TC-035"], rep=(2, 2), hold=True,
      note="R-034 (PM spec note: 「從倒數 72:00:00 起設倒數計時 bubble (兩個 sale 都要)」; Q-3 answered by the team: hh:mm:ss on the Launcher IAP icon, REQ-007). Xmas: clock 2026/12/24 23:58, cold launch, Launcher watched every ~15 s to 00:01 (12/25), then Mine › Home: no bubble; relaunch at ~00:01:47 → 「71:58:13」 (end time right). NY: 2027/01/02 23:58:40 → 00:00:50 watched every ~9 s, Mine › Home: none; relaunch at ~00:01:37 → 「71:58:23」. The bubble's end at 12/28 00:00 does update live (TC-038 Pass). Same behaviour as Android R1 (ISS-XNS-06, other OS, for information only). PM-only rule, no Design frame. RC1 (2026-12-18, RD's date deeplink): the bubble ignores the deeplink date (RC1 O-4) and a relaunch drops it (O-1), so the R1 Fail stands; a real-clock check is possible at 2026/12/25 00:00 (Xmas) and 2027/01/03 00:00 (NY). Not rechecked on R30 (needs the real clock at 2026/12/25 00:00): not filed with the R30 batch (user, 2026-12-18: 「先不要」). Severity S4 (was S3): only a Launcher left open across the 72-hour mark misses it, and any relaunch shows the right countdown. No log cause.",
      short="Launcher: countdown bubble not shown at 72:00:00 until relaunch",
      steps=date("2026/12/24 23:58") + [KILL, L, "Stay on the Launcher until the clock passes 2026/12/25 00:00:30", "Look at the IAP icon", KILL, L, "Look at the IAP icon"],
      res="At 72:00:00 before the sale ends no countdown bubble appears on the open Launcher; it shows only after a relaunch.",
      res_zh="剩 72 小時整時開著的 Launcher 未出現倒數泡泡，需重新啟動才顯示。",
      exp="The countdown bubble appears from 72:00:00 before the sale ends, also on a Launcher that is already open.",
      exp_zh="剩 72 小時整時應即出現倒數泡泡，Launcher 已開啟時也要顯示。",
      spec="Spec string: 「從倒數 72:00:00 起設倒數計時 bubble (兩個 sale 都要)」",
      links=[P_NOTE, P_LAUNCH], dev=DEV,
      imgs=[("screenshots/TC-033_w10.png", "xmas_0001_no_bubble", (450, 150, 810, 270)),
            ("screenshots/TC-033_w12_relaunch.png", "xmas_bubble_after_relaunch", (460, 175, 700, 255)),
            ("screenshots/TC-035_w_after0000.png", "ny_0000_no_bubble", (450, 150, 810, 270)),
            ("screenshots/TC-035_w_relaunch.png", "ny_bubble_after_relaunch", (450, 150, 810, 270))],
      log=None),
 dict(iss="ISS-XNSI-08", title="PM: interstitial trial CTA reads 「Start 7-Day Free Trial」, Design 「Get 7-Day Free Trial」", cls="UI", sev=4, owner="PM",
      cases=["TC-046"], rep=(3, 3), hold=True,
      note="Q-5 (open). Design interstitial Xmas A (page dated 2026-11-17) draws 「Get 7-Day Free Trial」; the PM note and mockup say 「Start 7-Day Free Trial」, and the IAP page uses 「Start 7-Day Free Trial」 in both. The app shows 「Start 7-Day Free Trial」 on the Xmas interstitial (12/15 10:02) and the NY one (12/28, 12/29, 01/05). The row expected the Design string (Design first), so the run cannot settle it: filed to PM (UI, text). The text under the CTA names the Apple Account and fills the real price (Q-14: ISS-XNSI-10). Not rechecked on R30: RC2-a could not bring the interstitial up on 12/18 (it fired once unseen when the Launcher came back from Settings, RC2 O-1); not filed with the R30 batch (user, 2026-12-18: 「先不要」). No log cause.",
      short="Interstitial CTA Start vs Design Get 7-Day Free Trial — PM to confirm",
      steps=date("2026/12/15 10:00") + [KILL, L, ICON, "Tap × on the IAP page", "Read the CTA of the sale interstitial"],
      res="The interstitial's trial CTA reads 「Start 7-Day Free Trial」; the Design draws 「Get 7-Day Free Trial」.",
      res_zh="插頁試用 CTA 為 Start 7-Day Free Trial，Design 為 Get。",
      exp="Proposal: keep 「Start 7-Day Free Trial」, as the PM note and the IAP page use (PM to confirm).",
      exp_zh="建議：沿用 PM 與 IAP 頁的「Start 7-Day Free Trial」（請 PM 確認）。",
      spec="Spec string: 「Get 7-Day Free Trial」 (Design) / 「Start 7-Day Free Trial」 (PM)",
      rec=["CTA (trial user): Start 7-Day Free Trial"],
      links=[D_INTA, P_INT], dev=DEV,
      imgs=[("screenshots/interstitial_xmas_1215.jpg", "interstitial_trial_cta", (95, 1645, 865, 1760)),
            ("spec:d-interstitial-xmas-a.png", "design_interstitial_get_cta", None)],
      log=None),
 dict(iss="ISS-XNSI-09", title="PM: paid user's Mine 「My Credits」 card has no Christmas decoration", cls="UX", sev=3, owner="PM",
      cases=["TC-073"], rep=(2, 2), vb=B30,
      note="Q-13 (open; the note lists the splash icon and the Mine card decoration under 「Xmas Sale 期間」 with no user type; the rows assumed every user). Pro+ by Develop Info › Debug Subscription Plan (Mine 「Hello VIP!」), 12/15 10:00: plain teal card, while the free user's card on the same date has the snowman, pine branches and gifts (TC-072 Pass). The paid user's splash (TC-071) could not be seen: the debug plan does not survive the relaunch (Blocked). Android R1 drafted the same question (ISS-XNS-07, held; other OS)."+R30+"reproduces (Pro+ by the debug plan, not relaunched: plain card; the free user's card decorated just before). No log cause.",
      short="Mine: paid user My Credits card has no Xmas decoration — PM to confirm",
      steps=[XMAS, L, "Tap the gear at the Launcher's top right", "Tap About", "Tap just below ‹ ten times to open Develop Info", "Set Debug Subscription Plan to Pro+", "Tap Back", "Tap ‹ twice", "Tap Mine", "Look at the My Credits card"],
      res="For a paid user the My Credits card has no Christmas decoration; a free user's card has it.",
      res_zh="付費用戶 Mine 的 My Credits 卡片沒有聖誕裝飾，免費用戶則有。",
      exp="Proposal: paid users get the same Xmas decoration on the My Credits card as free users (PM to confirm).",
      exp_zh="建議：付費用戶的 My Credits 卡片也顯示與免費用戶相同的聖誕裝飾（請 PM 確認）。",
      spec=None,
      links=[P_MINE, P_NOTE], dev=DEVP,
      basis="Basis: In-product — Mine: the free user's My Credits card carries the Xmas decoration on the same date (TC-072); the spec names no user type (Q-13)",
      imgs=[("rc2:screenshots/TC-073_r30_paid_mine_card.png", "r30_paid_card_plain", (62, 278, 898, 535)),
            ("rc2:screenshots/TC-073_r30_free_mine_card.png", "r30_free_card_decorated", None)],
      log=None),
 dict(iss="ISS-XNSI-10", title="PM: iOS policy text under the subscription CTAs differs from the PM sentences", cls="UI", sev=4, owner="PM",
      cases=[], rep=(5, 5), vb=B30,
      note="Q-14 (open: the PM strings are written for Google Play; the spec gives no iOS wording). No row fails on it (TC-014, TC-046 Pass/Fail on other points; TC-015, TC-016 Blocked as the account is still a trial user), but the run cannot decide it, so it is filed (the filing rule follows the question list). What iOS shows, every price filled and Apple named, never 「Google Play」: trial (IAP page and interstitial) 「7 days free, then $79.99/year. Subscription renews automatically until canceled. Cancel in Apple Account at least 24 hours before the trial ends.」; Monthly 「$20.99/month, charged to your Apple ID account. Auto-renews unless canceled at least 24 hours before the current period ends. Manage or cancel in Apple ID Settings.」 PM: 「7 days free, then {price}/year. Auto-renews yearly until canceled. To avoid being charged, cancel in Google Play > Subscriptions at least 24 hours before the trial ends.」 and 「{price}/month, charged today. Renews monthly until canceled. Manage or cancel in Google Play > Subscriptions.」. The non-trial Yearly text was not reached (no non-trial account, REQ-010). The proposal keeps the app's iOS wording, which follows Apple's usual subscription disclosure."+R30+"both texts word for word as above (TC-014). No log cause.",
      short="IAP page: iOS policy text under CTA vs PM sentences — PM to confirm",
      steps=[XMAS, KILL, L, ICON, "Read the text under the CTA with Yearly chosen", "Tap Monthly", "Read the text under the CTA"],
      res="iOS shows its own policy sentences (Apple Account / Apple ID Settings), not PM's sentences with the Apple place.",
      res_zh="iOS 顯示自有政策文字（Apple Account／Apple ID 設定），與 PM 文案句型不同。",
      exp="Proposal: keep the iOS wording the app shows for the trial and Monthly texts (PM to confirm the iOS strings).",
      exp_zh="建議：試用與月訂閱沿用 App 目前的 iOS 文案（請 PM 確認 iOS 字串）。",
      spec="Spec string: 「7 days free, then <price>/year. Auto-renews yearly until canceled. To avoid being charged, cancel in Google Play > Subscriptions at least 24 hours before the trial ends.」",
      rec=["Under trial CTA (Yearly): 7 days free, then <price>/year. Subscription renews automatically until canceled. Cancel in Apple Account at least 24 hours before the trial ends.",
           "Under CTA (Monthly): <price>/month, charged to your Apple ID account. Auto-renews unless canceled at least 24 hours before the current period ends. Manage or cancel in Apple ID Settings."],
      links=[P_NOTE, P_IAP], dev=DEV,
      imgs=[("rc2:screenshots/TC-014_r30_yearly_trial_policy.png", "r30_trial_policy_text", (85, 1778, 875, 1898)),
            ("rc2:screenshots/TC-014_r30_monthly_policy.png", "r30_monthly_policy_text", (95, 1785, 865, 1890))],
      log=None),
 dict(iss="ISS-XNSI-11", title="PM: a right swipe from the left edge does not close the Credit IAP page", cls="UX", sev=4, owner="PM",
      cases=["TC-065"], rep=(6, 6), vb=B30,
      note="No spec rule: the table's iOS stand-in for Android's system Back (requirements › System back: 「Credit IAP page: TC-065 (‹ and the edge swipe, back to the page it was opened from)」). Mine › Buy Now › Credit IAP page, three right swipes from x 1, 2 and 8 pt to 250–300 pt (300–600 ms): the page stays. ‹ closes it (pass). The page looks presented full-screen, where iOS gives no back swipe; whether it should take the swipe is a UX decision, so it is filed to PM. Reviewer: drop it if a full-screen page with ‹ only is the intended iOS pattern."+R30+"reproduces, three swipes from x 1, 3 and 8 pt; ‹ still closes the page. No log cause.",
      short="Credit IAP: edge swipe does not close page — PM to confirm",
      steps=[XMAS, L, "Tap Mine", "Tap Buy Now on the My Credits card", "Swipe right from the left edge of the screen"],
      res="A right swipe from the left edge does not close the Credit IAP page; only ‹ closes it.",
      res_zh="自左緣右滑無法關閉 Credit IAP 頁，只能按 ‹ 關閉。",
      exp="Proposal: a right swipe from the left edge closes the Credit IAP page, as ‹ does (PM to confirm).",
      exp_zh="建議：自左緣右滑可關閉 Credit IAP 頁，與 ‹ 相同（請 PM 確認）。",
      spec=None,
      links=[P_CFREE], dev=DEV,
      basis="Basis: In-product — Credit IAP page: ‹ at the top left closes it; the edge swipe is the iOS back gesture (table rule, no spec board)",
      imgs=[("rc2:screenshots/TC-065_r30_s3_after_edgeswipe.png", "r30_credit_page_after_edge_swipe", (0, 130, 130, 2000))],
      log=None),
]

# Observations and rows not raised: (item, what was seen, why not raised)
OBS_NOT = [
 ("O-1", "Pro tab 「Yearly $40 / year」 「Save 87%」: vs Pro Monthly $9.99 × 12 the saving is 66.6% (87% matches Pro+ Monthly $24.99 × 12). Seen before and during the sale.", "Outside this feature (the Pro tab is not on sale, seen on 12/10 too): no spec basis here. Left for the user: an exploration ([AIFound]) ticket on the IAP page if wanted."),
 ("O-2", "Only the Pro+ Monthly plan is discounted ($24.99 → $20.99); Pro Monthly keeps $9.99.", "Spec has one paid plan: new open question for the next draft (which iOS plans are on sale), not a defect."),
 ("O-3", "Interstitial shows after closing the IAP page, not at the cold launch.", "Became entry 1."),
 ("O-4", "app-setup pull-logs fails on PhotoDirector iOS; syslog via tools/syslog.sh carries Mixpanel lines only.", "Run tooling (knowledge inbox)."),
 ("O-5", "Xmas interstitial never came back on moved phone dates after its one showing.", "Daily cap does not follow the moved clock: observability; rows Blocked, recheck with the date deeplink."),
 ("O-6", "Launcher hero banner stays English in Japanese.", "Not this feature."),
 ("O-7", "What's-new popup 「新コンテンツ ✨」 after closing the IAP page in Japanese.", "Not a defect of this feature (another popup in the same slot)."),
 ("O-8", "NY interstitial showed on the same real day as the Xmas one.", "Cap per campaign (knowledge)."),
 ("O-9", "Countdown bubble appears only after a relaunch.", "Became entry 7."),
 ("O-10", "NY interstitial came back on phone 12/29 but not 12/30 / 12/31.", "Cap key unknown: observability (knowledge, ask RD)."),
 ("O-11", "No Xmas interstitial on the first launch of the real 12/18.", "Weakens the real-day theory of O-5; recheck with the deeplink."),
 ("O-12", "Moved iPhone clock: sandbox purchase accepted by Apple, app says 「Server purchase unsuccessful」 (HTTP 403), no credits.", "Test setup (server rejects the skewed clock), not an app defect; purchases now run on the real date with the date deeplink."),
 ("O-13", "Xmas pack SKU is phd_500_credit_freeuser_summer_sale.", "The spec names this id itself (R-062, Q-9 assumption): not a defect."),
]


def syslog_lines(seg, prefixes):
    p = f"{RUN}/logs/{seg}-syslog/syslog.txt"
    got = []
    for line in open(p, encoding="utf-8", errors="replace"):
        if not re.search(r"Monetize_Credit|Server purchase|response_status=4", line):
            continue
        phone = re.sub(r"\s+", " ", line[24:40])
        if not any(phone.startswith(x) for x in prefixes):
            continue
        got.append(re.sub(r"\s+", " ", line.strip())[:300])
    return got


def excerpt(n, iss, title, secs):
    Lx = [f"# {iss} {title}", f"# PhotoDirector iOS {V} ({B}), iPhone 15 / iOS 17.6.1, device syslog read by the spec agent v2 run (tools/syslog.sh)",
          "# First stamp = Mac time of the read, second = PHONE time (the run moved the clock in R1-a). Credit purchase lines only.", ""]
    for seg, pre, label in secs:
        got = syslog_lines(seg, pre)
        Lx.append(f"## {seg}: {label}")
        Lx.extend(got if got else ["(no credit purchase line logged in this window)"])
        Lx.append("")
    txt = "\n".join(Lx)
    if re.search(r"eyJ[A-Za-z0-9_-]{10,}|Bearer |receipt-data|transactionReceipt", txt):
        sys.exit(f"token-like text in {iss} log")
    os.makedirs(f"{OUT}/logs", exist_ok=True)
    path = f"{OUT}/logs/{V}_xnsi{n:02d}_log.txt"
    open(path, "w", encoding="utf-8").write(txt)
    return path


def jpg(src, dst, box):
    im = Image.open(src).convert("RGB")
    W, H = im.size
    fr = []
    if box:
        d = ImageDraw.Draw(im)
        for b in (box if isinstance(box, list) else [box]):
            d.rectangle(b, outline=(255, 0, 0), width=max(6, W // 160))
            fr.append([round(b[0] / W, 4), round(b[1] / H, 4), round(b[2] / W, 4), round(b[3] / H, 4)])
    im.thumbnail((1400, 1400))
    im.save(dst, "JPEG", quality=82)
    return fr


def main():
    rows = list(csv.DictReader(open(f"{RUN}/results.csv", encoding="utf-8-sig")))
    tally = {}
    for r in rows:
        tally[r["Result"]] = tally.get(r["Result"], 0) + 1
    fails = [r["ID"] for r in rows if r["Result"] == "Fail"]
    disp = {r["ID"]: r["Disposition"] for r in rows}
    blocked = [r for r in rows if r["Result"] == "Blocked"]
    obs = sorted(set(re.findall(r"^- (?:\*\*)?(O-\d+)\b", open(f"{RUN}/observations.md", encoding="utf-8").read(), re.M)), key=lambda x: int(x[2:]))
    MAP = {}
    for n, e in enumerate(E, 1):
        for c in e["cases"]:
            MAP.setdefault(c, []).append(f"{n}. {e['iss']}")
    for k, _, why in OBS_NOT:
        MAP.setdefault(k, ["not raised" if not why.startswith("Became") else why])
    missing = [k for k in fails + obs if k not in MAP]
    extra = [k for k in MAP if k not in fails and k not in obs]
    if missing or extra:
        sys.exit(f"reconciliation incomplete: missing {missing}, extra {extra}")

    img_root = f"{OUT}/{NAME}_images"
    if os.path.isdir(img_root):
        shutil.rmtree(img_root)
    os.makedirs(img_root)
    boxes = {}
    Lx = []
    w = Lx.append
    w(f"# Xmas & NY Sale (iOS) — eBug drafts, round R1 (table v1), PhotoDirector iOS {V} build {B}")
    w("")
    w(f"**Source:** spec-agent-v2 run `library/phd/xmas-ny-sale/ios/runs/2026-12-17-r1/` — phase R1 of draft `drafts/20261217-150135` (table v1, {len(rows)} cases), 2026-12-17 16:00 → 2026-12-18 10:55 (Taipei), iPhone 15 / iOS 17.6.1, Appium / XCUITest (WDA), Demo Server; iPhone clock moved per row (REQ-008), RD's date deeplink in R1-e. Tally: " + ", ".join(f"{v} {k}" for k, v in sorted(tally.items())) + ".")
    w("")
    w("**Status:** nothing filed, uploaded or commented yet. **Filing TR: TR261217-0048 (R30, 20.16.7.2612171822)** (REQ-014, 「把bug都發出去R30」). Entries 2–6 and 9–11 were rechecked on R30 in RC2-a (runs/2026-12-18-rc2-r30, 2026-12-18, real date) and reproduce there (entry 3 only in part: its first-banner half is fixed on R30 and dropped); their evidence is the R30 captures (r30_ in the file names). Entries 1, 7 and 8 were not rechecked on R30 and are on hold (⛔): 1 waits for the first cold launch of the real 12/19, 7 for the real clock at 12/25 00:00, 8 for the interstitial to be seen on R30. ECL product 「PhotoDirector Mobile for iOS」. Creator WILLY_WU, [AIAgent], API — from the newest filed PHD iOS batch (tr-verify 2026-12-08-report-button-2): confirm.")
    w("")
    w("Rules: reviewer rules 2026-10-21 — one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image per entry (red box on the wrong element), the log excerpt on the purchase entry, no video. PM decisions are filed to PM (UX → `[AIAgent][UX]`, text `[AIAgent][UI]`, the rest Functional) with a Proposal; text and layout `[AIAgent][UI]`, RD when the spec states it; the rest `[AIAgent]` Functional, RD. Spec basis per entry against the Design page 9627:6 「261117_xmas_NY_sale」 (dated 2026-11-17) and the PM page 14724:43579 「11E Christmas Sale」 (undated); Design first. Android's R1 drafts are for information only (each platform is its own feature).")
    w("")
    w(f"**What is drafted:** {len(E)} new entries (ISS-XNSI-01…{len(E):02d}), of which {sum(1 for e in E if e['owner'] == 'PM')} ask PM for a decision. Dedupe per OS: see dedupe.txt.")
    w("")
    w("Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.")
    w("")
    for n, e in enumerate(E, 1):
        folder = f"{n:02d}_{e['iss']}"
        os.makedirs(f"{img_root}/{folder}")
        names = []
        for src, slug, box in e["imgs"]:
            path = f"{SPEC}/{src[5:]}" if src.startswith("spec:") else (f"{RC2}/{src[4:]}" if src.startswith("rc2:") else f"{RUN}/{src}")
            if not os.path.exists(path):
                sys.exit(f"missing image {path}")
            name = f"{V}_xnsi{n:02d}_{slug}.jpg"
            boxes[name] = jpg(path, f"{img_root}/{folder}/{name}", box)
            names.append(name)
        if e.get("log"):
            title, secs = e["log"]
            p = excerpt(n, e["iss"], title, secs)
            shutil.copy(p, f"{img_root}/{folder}/")
            names.append(os.path.basename(p))
        tag = "[AIAgent]" + ("" if e["cls"] == "Functional" else f"[{e['cls']}]")
        short = f"{PROD} {V} - {tag} {FEAT}: {e['short']}"
        if len(short) > 140:
            sys.exit(f"{e['iss']} short description {len(short)} > 140")
        w("---"); w("")
        w(f"## {n}. {e['iss']} — {e['title']}  ·  Class: {e['cls']}  ·  Severity: S{e['sev']}  ·  Owner: {e['owner']}")
        w("")
        rs = ", ".join(e["cases"]) if e["cases"] else "— (Q-14; seen in TC-014, TC-016, TC-046)"
        w(f"**Report step:** {rs}  ·  **Reproduce:** {e['rep'][0]}/{e['rep'][1]}  ·  **Verified on:** {V}.{e.get('vb', B)}")
        w("")
        w(f"> **⛔ QA note — do NOT paste into eBug; resolve before filing.** {e['note']}" if e.get("hold") else f"> **QA note — not pasted into eBug.** {e['note']}")
        w("")
        w("**Short Description:**"); w(""); w("```"); w(short); w("```"); w("")
        w("**Description:**"); w(""); w("```"); w("Repro Steps:")
        for i, s in enumerate(e["steps"], 1):
            w(f"{i}. {s}")
        w(f"{len(e['steps']) + 1}. Check the result")
        w(""); w("Result:"); w(e["res"]); w(f"摘要：{e['res_zh']}"); w(" ".join("{" + x + "}" for x in names))
        w(""); w("Expect Result:"); w(e["exp"]); w(f"摘要：{e['exp_zh']}")
        if e.get("spec"):
            w(e["spec"])
        if e.get("rec"):
            w(""); w("[AI Recommendation]")
            for r in e["rec"]:
                w(r)
        w(""); w("Note:"); w(e["dev"])
        for l in e["links"]:
            w(l)
        if e.get("basis"):
            w(e["basis"])
        w("<Claude Reviewed>"); w("```"); w("")
        w(f"**Images:** `{NAME}_images/{folder}/`"); w("")

    w("---"); w("")
    w("# Not raised (observations and Blocked rows, for the record)")
    w("")
    w("| Item | What was seen | Why not raised |")
    w("|---|---|---|")
    for k, a, b in OBS_NOT:
        w(f"| {k} | {a} | {b} |")
    bd = {}
    for r in blocked:
        bd.setdefault(r["Disposition"], []).append(r["ID"])
    for k, ids in sorted(bd.items()):
        why = {"observability": "The sale interstitial's once-a-day cap did not follow the moved iPhone clock (O-5, O-8, O-10, O-11): the rows needing a fresh showing could not be observed. Not filed; recheck with RD's date deeplink clphd://uiTest?date=… on a new real day.",
               "test-data": "Account state not available: Restore needs a password (TC-053); no non-trial account and no subscription (REQ-010: TC-015, TC-016, TC-018, TC-047); the debug paid plan does not survive a relaunch (TC-054, TC-071); no Auto Pass / post-first-purchase account (TC-062, TC-063, TC-067)."}.get(k, "")
        w(f"| Blocked {k} ({len(ids)}) | " + ", ".join(ids) + f" | {why} |")
    w("")
    w("# Reconciliation against the run")
    w("")
    nq = sum(1 for f in fails if disp[f] == "question")
    w(f"{len(fails)} Fail ({len(fails) - nq} defect, {nq} question), {len(blocked)} Blocked, {tally.get('Not run', 0)} Not run, {len(obs)} observations (O-1 … O-{len(obs)}). {len(fails)} Fail rows → {len(E)} entries: TC-002 / TC-004 / TC-006 merged into entry 1; TC-010 / TC-011 / TC-004 into entry 3 and TC-010 / TC-011 into entry 4 (two defects on the same screens); TC-060 split into entries 5 (tag) and 6 (price); TC-033 / TC-035 into entry 7; entry 10 is open question Q-14, which no row fails on but the run could not settle.")
    w("")
    w("### Row-by-row map")
    w("")
    w("| Item | Result | Disposition | Became |")
    w("|---|---|---|---|")
    for k in fails:
        w(f"| {k} | Fail | {disp[k]} | {'; '.join(MAP[k])} |")
    for k in obs:
        w(f"| {k} | observation | — | {'; '.join(MAP[k])} |")
    w("| Q-14 | open question | — | 10. ISS-XNSI-10 |")
    w("")
    w("### Owner split")
    w("")
    w("| Owner | Entries |")
    w("|---|---|")
    for o in ("RD", "PM"):
        w(f"| {o} | " + ", ".join(str(i) for i, e in enumerate(E, 1) if e["owner"] == o) + " |")
    w("")
    w("### Filing order")
    w("")
    w("By severity: " + ", ".join(f"**{i}**" for s in (1, 2, 3, 4) for i, e in enumerate(E, 1) if e["sev"] == s) + ". Nothing is filed until the review page's decisions come back; entry 1 is on hold until the first cold launch of the real 2026-12-19 (the RC1 deeplink recheck could not settle it).")
    w("")
    open(f"{OUT}/{NAME}.md", "w", encoding="utf-8").write("\n".join(Lx))
    json.dump({e["iss"]: {"cases": e["cases"], "why": e["title"]} for e in E}, open(f"{OUT}/entries.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(boxes, open(f"{OUT}/boxes.json", "w", encoding="utf-8"), indent=1)
    print(f"wrote {len(E)} entries → {OUT}/{NAME}.md")


if __name__ == "__main__":
    main()
