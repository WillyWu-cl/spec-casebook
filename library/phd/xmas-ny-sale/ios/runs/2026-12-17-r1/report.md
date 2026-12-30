# Xmas & NY Sale (iOS) — round R1 (first full run of v1) — report

Build: PhotoDirector iOS **20.16.7 (2612161920)**, the 20.16.7 R29 build, already installed (REQ-008). No TR was named.
Phone: iPhone 15 (QADM_DST2310049), iOS 17.6.1, Demo Server. Account: As System free user, trial eligible. Paid rows
used Develop Info › Debug Subscription Plan (Pro / Pro+).
Table: approved v1 (59 rows, draft 20261217-150135).
Run: 2026-12-17 16:00 – 2026-12-18 10:55 Taipei, segments R1-a … R1-e (`../RUN-PLAN-20261217-R1.md`).
Dates: rows R1-a to R1-d moved the iPhone clock (Set Automatically off). R1-e used RD's date deeplink on the real date.

## Summary

| Result | Count | Split |
|---|---|---|
| Pass | 29 | |
| Fail | 12 | 9 defects, 3 questions |
| Blocked | 18 | 8 observability, 10 test data |
| Not run | 0 | |

### Tally by segment

| Segment | Rows | Pass | Fail | Blocked |
|---|---|---|---|---|
| R1-a (sale period, IAP page, interstitial, Credit IAP, splash/Mine) | 22 | 15 | 6 | 1 |
| R1-b (interstitial daily / A-B / Japanese) | 6 | 0 | 0 | 6 |
| R1-c (Xmas countdown, NY switch, paid user, credit states) | 10 | 4 | 3 | 3 |
| R1-d (NY icon, NY interstitial, NY countdown, sale end) | 14 | 9 | 3 | 2 |
| R1-e (purchases, paid relaunch rows, non-trial rows) | 7 | 1 | 0 | 6 |

### What works

- **Sale period edges:** nothing changes before 12/11 00:00 (TC-001) or after 01/06 00:00 (TC-005). The sale is live in the last minutes of 01/05 (TC-006, steps 2–3).
- **Launcher icons:**
  - Xmas shows the Santa-hat crown.
  - NY shows the champagne glasses, with a 2.4 s loop and no jump (TC-031, TC-032).
  - Paid users get the regular icon (TC-036, TC-037).
- **Countdown bubble:** it counts down, its end updates live at 12/28 00:00, and its end times are right (TC-034, TC-038).
- **IAP page:**
  - The gold CTA (R-013).
  - Sale Monthly $24.99 → $20.99, with the struck-through price (TC-012).
  - Yearly tag 「Save 73%」 kept.
- **Interstitial:**
  - Picture A and the NY picture.
  - 「SAVE 68%」, which matches the formula (TC-045).
  - Apple's sheet: yearly $79.99 with a 1-week trial. Cancel returns to the interstitial (TC-048).
- **Credit IAP:**
  - Xmas header and decoration.
  - The 500 Santa pack was bought in the sandbox and credited (TC-066).
- **Mine:** the free user's card has the Xmas decoration (TC-072).

## Fails and their cause

| Row | Disposition | What is wrong | eBug draft |
|---|---|---|---|
| TC-002, TC-004 (step 1), TC-006 (step 1) | defect | The sale interstitial never shows at the cold launch. All four of its showings came only after the IAP page was closed. This held for Xmas and for NY. | ISS-XNSI-01 |
| TC-070 | defect | The Xmas splash shows the regular app icon. Both the system launch screen and the app's own logo fade are regular. | ISS-XNSI-02 |
| TC-010, TC-011, TC-004 (step 4) | defect | The first IAP banner is the greeting art, not the Xmas or NY 「Sale」 thumbnail: <br>• Xmas: the green 「Merry Christmas」 snow globe <br>• NY: 「Happy new year」 balloons <br>It is followed by AI Edit Agent, not Object Removal and Body Reshape. There are also no gold sparkles around the plan rows. | ISS-XNSI-03, ISS-XNSI-04 |
| TC-060 | defect | The sale pack has a 「Santa’s bonus pack」 header bar, not the first-purchase style 「SANTA BONUS OFFER」 tag. Its price is $54.99 against the regular $69.99, which is 21.4% off, not 20% (Q-9). | ISS-XNSI-05, ISS-XNSI-06 (PM) |
| TC-033, TC-035 | defect | At 72:00:00 the countdown bubble does not appear on the open Launcher; it shows only after a relaunch. Both sales behave this way. | ISS-XNSI-07 |
| TC-046 | question | The interstitial CTA reads 「Start 7-Day Free Trial」. The Design says 「Get 7-Day Free Trial」 (Q-5). | ISS-XNSI-08 (PM) |
| TC-073 | question | The paid user's My Credits card has no Xmas decoration (Q-13). | ISS-XNSI-09 (PM) |
| TC-065 | question | A right swipe from the left edge does not close the Credit IAP page; only ‹ does. | ISS-XNSI-11 (PM) |

## Blocked, by reason (`blocked-reasons.json`)

- **The interstitial cap did not follow the moved clock (observability, 8):** TC-003, TC-040, TC-041, TC-042, TC-043, TC-044, TC-049, TC-050.
  - After a showing, the sale interstitial did not come back on later phone dates (O-5, O-8, O-10). It also did not come back on the first launch of the real 12/18 (O-11).
  - Which clock and key the cap uses is unknown.
- **Still a trial user, no subscription (test data, 4):** TC-015, TC-016, TC-018, TC-047.
  - REQ-010 means no subscription, and Develop Info has no trial switch.
  - The iOS wording and SKUs were still recorded (Q-14, Q-15).
- **Paid user across a relaunch (test data, 2):** TC-054, TC-071. The debug plan reverts on relaunch.
- **Credit account state not available (test data, 3):** TC-062, TC-063, TC-067.
  - The account is first-purchase eligible: as Pro+ it gets 「SPECIAL OFFER」 500 +500 $49.99 (Q-8).
- **Restore asks for the Apple ID password (test data, 1):** TC-053. Steps 1–2 pass.

**TC-016 and TC-018 stay Blocked**, because the precondition (a non-trial user) was not met. Every step they check did match:

- Monthly offers no trial (trial 0).
- The text under 「Continue」 names Apple ID Settings with the sale price $20.99.
- Apple's sheet shows $20.99. SKU: monthly_subscription_pro_plus_user_christmas_sale.

**You may re-rule both as Pass** if a trial-eligible account's Monthly path counts as the non-trial one.

## Recheck with RD's date deeplink

RD's deeplink `clphd://uiTest?date=<ISO time>%2B08:00` (knowledge I-121 / I-122, `device.ts deeplink`) now replaces moving the iPhone clock. Use it with Set Automatically on and the real date:

- A moved clock breaks the server purchase check (O-12).
- WDA cannot restart once the phone date passes the WDA profile expiry.

Rows worth a recheck with it:

- **Interstitial rows Blocked by O-5 / O-10:** TC-003, TC-040, TC-041, TC-042, TC-043, TC-044, TC-047, TC-049, TC-050.
  - Run them on the first launch of a real new day, or after RD says how to reset the daily cap.
  - TC-047 also needs a non-trial account.
  - The same recheck should confirm ISS-XNSI-01 before filing.
- **Countdown rows:** TC-033 and TC-035, to see whether the bubble still needs a relaunch when the date comes from the deeplink.

## Observations (`observations.md`)

- **O-1:** the Pro tab shows 「Save 87%」 for Yearly $40 against Pro Monthly $9.99, which is really 66.6%. 87% matches Pro+ Monthly. It is outside this feature (it shows before the sale too): not drafted; yours to file as an exploration ticket if wanted.
- **O-2:** only Pro+ Monthly is on sale; Pro Monthly keeps $9.99. This becomes a new open question for the next draft.
- **Interstitial (O-3, O-5, O-8, O-10, O-11):** it shows on closing the IAP page, and the cap behaviour is unknown. O-3 is ISS-XNSI-01; the cap is for RD.
- **O-4, run tooling:** `app-setup.ts pull-logs` fails on PhotoDirector iOS. The syslog via `tools/syslog.sh` carries Mixpanel lines only.
- **Not this feature (O-6, O-7):** the hero banner stays English in Japanese, and a what's-new popup appears.
- **O-9:** the bubble appears only after a relaunch. This is ISS-XNSI-07.
- **O-12:** a sandbox purchase with the clock moved was accepted by Apple, but the server answered 403 and no credits were added.
- **O-13:** the Xmas pack reuses the SKU phd_500_credit_freeuser_summer_sale. That is the spec's own id.

## Purchases (REQ-009, REQ-010)

- **TC-066:** the 「Santa’s bonus pack」 of 500 credits, **$54.99**, App Store sandbox (phd0001@clt.com).
  - Bought on the real date 12/18 with the date deeplink. Balance 3160 → 3660, and Detail lists 「Credit Pack (500 credits) +500」.
- **An earlier sandbox try** with the iPhone clock moved to 12/15:
  - Apple accepted it and charged the sandbox $54.99.
  - The app showed 「Server purchase unsuccessful」: the purchase check answered HTTP 403 and Monetize_Credit_Pay reported status=failed.
  - **No credits were added** and nothing appeared in Detail (O-12).
- **No subscription was made** (REQ-010). Subscription sheets (yearly with trial, sale Monthly) were opened, the SKU and price were read, and the sheets were closed.

## Open questions (`../../question-status.json`)

| Q | Outcome |
|---|---|
| Q-1, Q-2, Q-3, Q-10, Q-11, Q-16 | Answered by the team (REQ-007, 「跟假設一樣」). The run adds: <br>• Q-1: the moved clock serves sale content but breaks purchases and the interstitial cap, so the RD deeplink replaces it. <br>• Q-2: not observable (cap). <br>• Q-3: hh:mm:ss bubble confirmed (TC-034). <br>• Q-11: confirmed (TC-048). |
| Q-4 | **Determined.** iOS shows the PM policy text under the IAP CTA (TC-014). |
| Q-5 | **Filed (draft)** ISS-XNSI-08 to PM. |
| Q-6 | **Determined.** The formula holds: 68.2 → 68 (TC-045). |
| Q-7 | **Determined.** The Yearly tag is kept at 73% (TC-012). |
| Q-8 | **Not reached.** Only the first-purchase branch was seen; Auto Pass and the post-first-purchase states are needed. |
| Q-9 | **Filed (draft)** ISS-XNSI-06 to PM: $54.99 is 21.4% off. |
| Q-12 | **Determined.** The NY icon loops as annotated (TC-032). |
| Q-13 | **Filed (draft)** ISS-XNSI-09 to PM. |
| Q-14 | **Filed (draft)** ISS-XNSI-10 to PM, with the iOS strings recorded. |
| Q-15 | **Determined.** iOS ids recorded: <br>• monthly_subscription_pro_plus_user_christmas_sale <br>• annual_subscription_pro_plus_user_202503_credit_300_credit <br>• phd_500_credit_freeuser_summer_sale <br>The 1000-pack id was not reached. |

## eBug drafts (`../../ebugs/2026-12-18-r1/`)

These are drafts only: nothing is filed and nothing is commented on.

- **Format check:** 0 errors (`check.txt`), and `verify_ebug_drafts.py` passes.
- **Dedupe:** the iOS pool has no duplicate (`dedupe.txt`). Earlier years' sale tickets are named as related only.
- **Review page:** `20261218_eBug_review_Xmas-NY-Sale-R1_20.16.7.html`.
- **TR box:** empty. No TR was named for build 2612161920; give it, or recheck on R30 (TR261217-0048) first.

| Draft | Owner | Sev | Finding |
|---|---|---|---|
| ISS-XNSI-01 | RD | S2 | The sale interstitial is not shown at the cold launch, only after closing the IAP page (recheck with the deeplink first) |
| ISS-XNSI-02 | RD | S3 | [UI] The Xmas splash shows the regular app icon |
| ISS-XNSI-03 | RD | S3 | [UI] The IAP first banner is the greeting art, not the Xmas/NY Sale thumbnail |
| ISS-XNSI-04 | RD | S3 | [UI] No gold sparkles around the plan rows |
| ISS-XNSI-05 | RD | S3 | [UI] The Credit IAP sale pack has a header bar, not the 「SANTA BONUS OFFER」 tag |
| ISS-XNSI-06 | PM | S3 | The 500-credit pack at $54.99 is 21.4% off $69.99, not 20% (Q-9) |
| ISS-XNSI-07 | RD | S3 | The countdown bubble is not shown at 72:00:00 until a relaunch |
| ISS-XNSI-08 | PM | S4 | [UI] The interstitial CTA reads 「Start」, the Design 「Get」 7-Day Free Trial (Q-5) |
| ISS-XNSI-09 | PM | S3 | [UX] The paid user's My Credits card has no Xmas decoration (Q-13) |
| ISS-XNSI-10 | PM | S4 | [UI] The iOS policy text under the CTA differs from PM's sentences (Q-14) |
| ISS-XNSI-11 | PM | S4 | [UX] An edge swipe does not close the Credit IAP page |

## Coverage (`../../coverage.html`, local only)

From 478 taps:

- **Controls:** 8 with proof, 3 ran, 31 n/a.
- **Notes:** 58/58 (39 ran, 6 blocked, 13 n/a).
- **Arrows:** none in this table.

## Time, AI usage, credits

- **Time:** wall 18h 55m. Test time 2h 28m: R1-a 27m, R1-b 19m, R1-c 27m, R1-d 35m, R1-e 38m. Idle 16h 27m: overnight, plus the 5-hour usage limit and the WDA blocker before R1-d's last row.
- **Tokens** (9 transcripts naming the run folder, 2026-12-17 08:00Z – 2026-12-18 02:56Z): 744 messages, 1.6 K input, 1.65 M cache-write, 112.8 M cache-read, 312 K output. That is about 12.6 messages per case. The wrap-up itself is not included.
- **Usage (6.25× seat, `../usage.jsonl`):**
  - Weekly: 27% → 42% at the end of R1-e, and 44% after the wrap-up.
  - 5-hour window: 56% → 85% over R1-a – R1-c, then the limit stopped R1-d; 2% → 40% over R1-d – R1-e.
- **Credits:** 3160 → 3660 (+500 purchased). No generation was charged.

## Incidents

- **R1-d, 5-hour usage limit:** the segment stopped and resumed after the reset.
- **R1-d, WDA would not restart (xcodebuild 65):** the phone date (2027/01) was past the WDA profile expiry (2026-12-24). You turned Set Automatically back on. Rule: never restart WDA while the date is moved.
- **R1-e:** you paused it at the sandbox password. Then REQ-010 withdrew the subscription.

## Knowledge

Quoted from the domain-knowledge subagent (fresh context):

> 知識收件匣已處理完：18 項（I-017 到 I-126）全部歸檔並標為完成，r1 的 observations 也都處理了。`knowledge.ts --check` 的結果是 171 筆條目全部 OK，iOS run brief 約 11.5 KB。這次沒有接觸裝置。
> - **產品層 KP-199 到 KP-210（iOS）**：iOS 的 Mixpanel 事件在 iPhone syslog（KP-199）；所有追蹤事件也要送 UMA，Mixpanel 到 2026-12-31 結束（KP-200）；IAP、點數與促銷畫面的 id，以及如何離開購買頁（KP-201、KP-202）；Develop Info 裡的 Show Interstitial 和 Share logs（KP-203）；如何調 iPhone 時鐘及兩個陷阱：日期超過 WDA 描述檔到期日就無法啟動 WDA（KP-205），iOS 點數購買會在伺服器回 403（KP-206）（KP-204 到 KP-206）；XCTest 錄影可能讓 WDA 斷線，改用 MJPEG（KP-207）；長按點數圖示可開點數 debug 頁變成新的免費用戶；Clear ALL 不等於首次安裝；先裝舊版再升級可測 content dialog（KP-208 到 KP-210）。
> - **補充既有條目**：I-017 的 Pro / Pro+ 依平台而異，併入 KP-012 和 KP-013。KP-013 已在 20.16.7 驗證過。
> - **新建功能層** `library/phd/xmas-ny-sale/knowledge/`：KF-001 `clphd://uiTest?date=…` deeplink 可設定促銷日期；KF-002 iOS 促銷價格與 SKU；KF-003（disputed）spec 寫每天啟動都會跳 interstitial，但實測只在關掉 IAP 頁後才出現，每日上限算哪個時鐘也還不清楚，要問 RD；KF-004 Xmas 點數包沿用夏季促銷的 SKU，要問 RD 是否刻意；KF-005 只有 Pro+ 月費有打折，需要負責人確認。
> - O-1（Save 87% 算錯）、O-6（英文 hero banner）、O-9（倒數 bubble 要重啟才出現）是缺陷，沒有寫進 knowledge。
> - 沒有條目被取代。這個 run 沒有引用任何既有條目，所以沒有重新驗證舊條目。改動都還沒 commit。

## Phone state at the end

- Set Automatically is on, Taipei, and the real date 2026/12/18 was read back.
- Debug Subscription Plan is Free; the account is the As System trial user. Balance 3660.
- The app is on the Launcher. Nothing is left running.
- The WDA profile expires 2026-12-24 08:59.
