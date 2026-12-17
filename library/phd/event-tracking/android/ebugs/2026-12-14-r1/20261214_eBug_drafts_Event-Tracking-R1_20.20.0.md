# Event tracking (Android) — eBug drafts, round R1 (table v1), PhotoDirector 20.20.0 build 202612161943

**Filed by:** WILLY_WU · 27 eBugs PHA262026P0255 … PHA262026P0281 (IF3 API) · TR261216-0065 · 20.20.0 build 202612161943 · 2026-12-17 · held ISS-EVT-04 (not reachable on 20.20.0), ISS-EVT-08 (reviewer) · `filed_bugcodes.md`

**Source:** spec-agent-v2 run `library/phd/event-tracking/android/runs/2026-12-14-r1/` — phase R1 of draft `drafts/20261214-133334` (table v1, 96 rows), 2026-12-14 14:07 → 2026-12-15 10:42, Samsung Galaxy S23 (SM-S9110) / Android 16, Appium / UiAutomator2, Test Server, qa_log_check (UMA verdict sink, Mixpanel compared). Tally: 20 Pass, 45 Fail (29 defect, 16 question), 31 Blocked.

**Recheck:** moved to 20.20.0.v202612161943 on 2026-12-17 (user): every entry was rechecked on TR261216-0065's build (R2, PhotoDirector Mobile for Android 20.20.0.v202612161943, versionCode 90202000) on a Google Pixel 8a / Android 16, Test Server, run `library/phd/event-tracking/android/runs/2026-12-17-recheck-20.20.0/` (report.md, results.csv, excerpts/): 27 still reproduce, ISS-EVT-04 could not be reached (held), ISS-EVT-08 held by the reviewer and not rechecked. Bodies, evidence (recheck screenshots and UMA excerpts) and values are the 20.20.0 ones; the R1 (20.19.5, S23) text stays in each QA note and 中文 block, and the 20.19.5 drafts are in `_20.19.5/`.

**Status (R1, 2026-12-15):** drafts only — nothing filed, uploaded or commented, no ECL form opened. Target TR: TR261208-0038 (named by the user 2026-12-15; R18, PhotoDirector Mobile for Android 20.19.5.v202612081552, testers BIAGGI_LI, WILLY_WU). The phone reports only 20.19.5 / versionCode 90201950, which every 20.19.5 TR build shares; the build installed 2026-12-10 is taken to be v202612081552 (not readable in the app): confirm before filing. ECL product 「PhotoDirector Mobile for Android」; Creator, source tag and method from the newest filed PHD Android batch.

Rules: reviewer rules 2026-10-21 — one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image per entry, the UMA log excerpt on every entry, no video. Every entry is `[AIAgent]` Functional, owner RD: the tracking sheet 「【2026 NEW】PHDM Event」 states each event and value and the app sends something else. The evidence is the log (UMA lines quoted; the Mixpanel copy was identical on every line, 3420 = 3420); screenshots show the screen the event belongs to, so their red-box list is empty (`boxes.json`). Filed entries come first; the ISS-ID, not the number, identifies an entry.

**What is drafted:** 29 entries (ISS-EVT-01…29) from the 29 Fail (defect) rows: TC-130 splits into two defects (entries 23, 24), TC-102 keeps one of its two, TC-001 (whole-run log-check) is folded into the row entries it repeats. The 16 Fail (question) rows are not drafted in this batch (the orchestrator limited it to defects): their Q-ids are in `report.md` › Open questions. Dedupe per OS: `dedupe.txt`.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-EVT-01 — Launcher_Shortcut_Appear on launch lists shortcuts not shown and misses Batch_Editing  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-010  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-010): ISS-EVT-01 Still reproduces on 20.20.0 (90202000), Pixel 8a: the cold-launch Launcher_Shortcut_Appear burst still names shortcuts not on page 1 and misses Batch_Editing. Page 1 shows Camera, AI Edit Agent, Image to Video, AI Creative Studio, Batch Editing, AI Removal, Swipe Collage, Reel Creator; the 15:57:28.404–.655 burst sends Camera, AI_Edit_Agent, AI_Group_Shot, Image_to_Video, Character_Motion_Swap, AI_Creative_Studio, AI_Removal, Pet_Try-on, then repeats Camera/AI_Edit_Agent/AI_Group_Shot/Image_to_Video and AI_Removal/Swipe_Collage/Cinematic_Reel_Creator twice; no Batch_Editing. Excerpt excerpts/ISS-EVT-01.txt. — R1 on 20.19.5 (S23): R-140 / TC-010. Page 1 shows Camera, AI Edit Agent, Image to Video, AI Creative Studio, Batch Editing, AI Removal, Swipe Collage, Reel Creator. The launch burst (14:18:26.514–.667) lists AI_Group_Shot, Character_Motion_Swap, Pet_Try-on (Pet Try-on is on neither page), repeats Camera / AI_Edit_Agent / AI_Group_Shot / Image_to_Video and sends AI_Removal / Swipe_Collage / Cinematic_Reel_Creator twice; no Batch_Editing. Scrolling back to the grid (14:19:22) and swiping to page 2 (14:19:29) send the right 8 each, so only the launch burst is wrong (stale CMS list before layout?). Mixpanel copies identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Launcher: Tracking: Launcher_Shortcut_Appear on launch lists hidden shortcuts, misses Batch_Editing
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Force-stop PhotoDirector
4. Launch the APP again
5. Close any dialog on the Launcher
6. Look at page 1 of the shortcut grid
7. Check the result

Result:
On launch Launcher_Shortcut_Appear names 3 shortcuts not shown (e.g. Pet_Try-on) and omits Batch_Editing.
摘要：啟動時 Launcher_Shortcut_Appear 回報未顯示的捷徑，且漏掉 Batch_Editing。
{20.20.0_evt01_launcher_shortcut_appear.jpg} {20.20.0_evt01_launcher_shortcut_appear_log.txt}

Expect Result:
Launcher_Shortcut_Appear is sent once for each shortcut actually shown on the visible page of the grid.
摘要：應只對畫面上實際顯示的每個捷徑各送一次 Launcher_Shortcut_Appear。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Launcher tab, row 8 (Launcher_Shortcut_Appear shortcut = $feature_name, the shortcut shown) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/01_ISS-EVT-01/`

**中文（閱讀用，不會送出）：**
> 標題：啟動時 Launcher_Shortcut_Appear 列出未顯示的捷徑，且漏掉 Batch_Editing
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 強制停止 PhotoDirector
> 4. 再次啟動 APP
> 5. 關閉 Launcher 上的任何對話框
> 6. 查看捷徑格第 1 頁
> 7. 檢查結果
>
> 結果：啟動時 Launcher_Shortcut_Appear 列出 3 個未顯示的捷徑（例如 Pet_Try-on），並漏掉 Batch_Editing。見截圖與 log 摘錄。
>
> 預期結果：Launcher_Shortcut_Appear 應只針對捷徑格目前可見頁面上實際顯示的每個捷徑各送一次。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Launcher tab 第 8 列（Launcher_Shortcut_Appear 的 shortcut = $feature_name，即顯示的捷徑）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 冷啟動的 Launcher_Shortcut_Appear（15:57:28）仍列出第 1 頁沒有的 AI_Group_Shot、Character_Motion_Swap、Pet_Try-on，並重複送出，仍沒有 Batch_Editing。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Launcher 冷啟動（強制停止後重開），看第 1 頁捷徑格。
> - 畫面第 1 頁顯示 Camera、AI Edit Agent、Image to Video、AI Creative Studio、Batch Editing、AI Removal、Swipe Collage、Reel Creator 共 8 個。
> - 啟動瞬間的 `Launcher_Shortcut_Appear` 卻列出 `AI_Group_Shot`、`Character_Motion_Swap`、`Pet_Try-on`（兩頁都沒有），有些重複送出，而且沒有 `Batch_Editing`。
> - 表格預期：只對畫面上實際顯示的每個捷徑各送一次。
> - 結論：只有啟動那一波錯；捲回捷徑格、滑到第 2 頁時各送的 8 個都正確（可能是畫面排好前用了舊的 CMS 清單）。Mixpanel 的內容相同。

---

## 2. ISS-EVT-02 — Seasonal banner View all: from = seasonal_banner_view_more, and category_view_all sent on _Tap not _Appear  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-014  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-014): ISS-EVT-02 Still reproduces on 20.20.0: GenAI_Feature_Generate from the Christmas Collection View all page still sends from "seasonal_banner_view_more", and category_view_all still rides on Launcher_SeasonalBanner_Tap (no Launcher_SeasonalBanner_Appear carries it). 15:58:10.740 [setCurFrom] from = seasonal_banner_view_more; 15:58:10.742 Launcher_SeasonalBanner_Tap {category_view_all:"3129"}; 15:59:20.519 GenAI_Feature_Generate {feature:ai_creative_studio, from:seasonal_banner_view_more, style:Style_40286_Dyn-Portrait-Cozy-Holiday-Snap_Gemini}. 8 credits spent (1936 → 1928). Excerpt excerpts/ISS-EVT-02.txt. — R1 on 20.19.5 (S23): R-14x / TC-014. [setCurFrom] from = seasonal_banner_view_more at 14:24:19; Launcher_SeasonalBanner_Tap {category_view_all:"3129"} (param not in the sheet for _Tap); no Launcher_SeasonalBanner_Appear carries category_view_all anywhere in the run (log-check). TrendingContentPage_Appear / _Tap pass. Also seen: is_customize "FALSE" upper case (entry 20). Mixpanel copies identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Launcher: Tracking: Seasonal banner View all sends from seasonal_banner_view_more, not seasonal_banner_view_all
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Scroll the Launcher to the 「Christmas Collection」 seasonal banner
4. Tap 「View all」
5. Tap the 4th template card
6. Tap Generate
7. Check the result

Result:
GenAI_Feature_Generate from the View all page sends from "seasonal_banner_view_more"; category_view_all rides on _Tap.
摘要：View all 頁生成的 from 為 seasonal_banner_view_more。
{20.20.0_evt02_view_all_from_1.jpg} {20.20.0_evt02_view_all_from_2.jpg} {20.20.0_evt02_view_all_from_log.txt}

Expect Result:
from is "seasonal_banner_view_all", and category_view_all is sent on Launcher_SeasonalBanner_Appear as the sheet lists.
摘要：from 應為 seasonal_banner_view_all。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 60 (GenAI_Feature_Generate from = seasonal_banner_view_all) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Launcher tab, row 21 (Launcher_SeasonalBanner_Appear category_view_all = $category_id) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/02_ISS-EVT-02/`

**中文（閱讀用，不會送出）：**
> 標題：季節 banner 的「View all」：from 為 seasonal_banner_view_more，且 category_view_all 送在 _Tap 而非 _Appear
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 捲動 Launcher 到「Christmas Collection」季節 banner
> 4. 點「View all」
> 5. 點第 4 張模板卡片
> 6. 點 Generate
> 7. 檢查結果
>
> 結果：從 View all 頁產生的 GenAI_Feature_Generate，其 from 為 "seasonal_banner_view_more"；category_view_all 被放在 _Tap 上。見截圖與 log 摘錄。
>
> 預期結果：from 應為 "seasonal_banner_view_all"，且 category_view_all 應如試算表所列，送在 Launcher_SeasonalBanner_Appear。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，GenAI tab 第 60 列（GenAI_Feature_Generate from = seasonal_banner_view_all）；Launcher tab 第 21 列（Launcher_SeasonalBanner_Appear category_view_all = $category_id）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 從 Christmas Collection 的 View all 頁生成，GenAI_Feature_Generate 仍送 from "seasonal_banner_view_more"（15:59:20）；category_view_all 仍只在 Launcher_SeasonalBanner_Tap。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Launcher 點季節 banner 的「View all」。
> - app 送出 `from = seasonal_banner_view_more`，且 `Launcher_SeasonalBanner_Tap` 帶了 `category_view_all:"3129"`。
> - 表格上 `_Tap` 沒有這個參數；整輪 log 也沒有任何 `Launcher_SeasonalBanner_Appear` 帶 `category_view_all`。
> - 結論：`category_view_all` 送錯事件（放在 `_Tap`，不是 `_Appear`）。`TrendingContentPage_Appear` / `_Tap` 正常。
> - 另外看到 `is_customize` 是大寫 "FALSE"，已歸在第 20 筆。

---

## 3. ISS-EVT-03 — Tapping a Launcher Trendy item sends no Launcher_Trendy_Tap  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-015  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-015): ISS-EVT-03 Still reproduces on 20.20.0: tapping a Launcher Trendy card sends no Launcher_Trendy_Tap and no setCurFrom Launcher_Trendy. Launcher_Trendy_Appear still sent for launcher_banner_feature_IDphoto and launcher_banner_collage_christmas_202512. Tap 「ID Photo」 16:00:10: no [PHD-A] event at all (camera permission prompt opened); tap 「Christmas Collages」 16:00:35: only Photo_Feature_Appear {feature:collage}. Zero Launcher_Trendy_Tap lines in the capture. Excerpt excerpts/ISS-EVT-03.txt. — R1 on 20.19.5 (S23): R-14x / TC-015. Launcher_Trendy_Appear is sent for both items (launcher_banner_feature_IDphoto, launcher_banner_collage_christmas_202512). Tap 「ID Photo」 14:25:55: no tracking line at all (camera opens); tap 「Christmas Collages 🎄」 14:26:36: only Photo_Feature_Appear {feature:"collage"}. The excerpt is every [PHD-A] line of the window. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Launcher: Tracking: tapping a Trendy item sends no Launcher_Trendy_Tap
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Scroll the Launcher to the Trendy items
4. Tap the 「ID Photo」 card
5. Tap Back
6. Tap the 「Christmas Collages」 card
7. Check the result

Result:
Tapping either Trendy card sends no Launcher_Trendy_Tap and sets no from = Launcher_Trendy.
摘要：點 Trendy 卡片時沒有送出 Launcher_Trendy_Tap，也沒有 setCurFrom。
{20.20.0_evt03_trendy_tap_missing_1.jpg} {20.20.0_evt03_trendy_tap_missing_2.jpg} {20.20.0_evt03_trendy_tap_missing_log.txt}

Expect Result:
Each Trendy tap sends Launcher_Trendy_Tap with the item style, and the feature opened reports from = Launcher_Trendy.
摘要：點 Trendy 應送 Launcher_Trendy_Tap（帶 style）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Launcher tab, row 13 (Launcher_Trendy_Tap style) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/03_ISS-EVT-03/`

**中文（閱讀用，不會送出）：**
> 標題：點 Launcher 的 Trendy 項目沒有送出 Launcher_Trendy_Tap
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 捲動 Launcher 到 Trendy 項目
> 4. 點「ID Photo」卡片
> 5. 點返回
> 6. 點「Christmas Collages」卡片
> 7. 檢查結果
>
> 結果：點任一 Trendy 卡片都沒有送出 Launcher_Trendy_Tap，也沒有設定 from = Launcher_Trendy。見截圖與 log 摘錄。
>
> 預期結果：每次點 Trendy 都應送出帶有項目 style 的 Launcher_Trendy_Tap，且開啟的功能應回報 from = Launcher_Trendy。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Launcher tab 第 13 列（Launcher_Trendy_Tap style）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 點 Trendy 卡片（ID Photo 16:00:10、Christmas Collages 16:00:35）仍沒有 Launcher_Trendy_Tap，也沒有 setCurFrom Launcher_Trendy。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Launcher 點 Trendy 區的項目。
> - `Launcher_Trendy_Appear` 兩個項目都有送（`launcher_banner_feature_IDphoto`、`launcher_banner_collage_christmas_202512`）。
> - 點「ID Photo」：完全沒有任何 tracking log（相機有開）；點「Christmas Collages」：只有 `Photo_Feature_Appear {feature:"collage"}`。
> - 表格預期：點項目要送 `Launcher_Trendy_Tap`。
> - 結論：`Launcher_Trendy_Tap` 完全沒送。附的 log 是該時段所有 [PHD-A] 行。

---

## 4. ISS-EVT-04 — Feature opened from the New Content dialog CTA reports from = "" instead of Launcher_ContentDialog  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-019  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** HELD 2026-12-17 (user): not filed — could not be reached on 20.20.0 (no New Content dialog on 5 cold launches, no Launcher_ContentDialog_* line; CMS-fed), so it is not verified on TR261216-0065's build. Text and evidence below are R1 (20.19.5, S23). R-14x / TC-019. Same in R0 (2026-12-14 11:5x, run 2026-12-14-s23-r0). Launcher_ContentDialog_Appear / _CTAtap pass. Generate 14:11:37: {feature:"ai_creative_studio", from:""}. The sticker room opened from the other tab carries no from param at all. Mixpanel identical.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] Launcher: Tracking: New Content dialog 「Try Now」 leads to GenAI_Feature_Generate with empty from
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Force-stop PhotoDirector
4. Launch the APP again
5. Tap 「Try Now」 on the New Content dialog
6. Tap a Christmas template in AI Creative Studio
7. Tap Generate
8. Check the result

Result:
GenAI_Feature_Generate for the template opened from the dialog CTA sends from "" (empty).
摘要：從新內容對話框 Try Now 進入後生成，GenAI_Feature_Generate 的 from 為空字串。
{20.19.5_evt04_content_dialog_from_empty_1.jpg} {20.19.5_evt04_content_dialog_from_empty_2.jpg} {20.19.5_evt04_content_dialog_from_empty_log.txt}

Expect Result:
GenAI_Feature_Generate sends from = "Launcher_ContentDialog" for a feature entered from the dialog.
摘要：從對話框進入時 from 應為 Launcher_ContentDialog。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 58 (GenAI_Feature_Generate from = Launcher_ContentDialog) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/04_ISS-EVT-04/`

**中文（閱讀用，不會送出）：**
> 標題：從 New Content 對話框的 CTA 進入的功能，from 回報為 "" 而非 Launcher_ContentDialog
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 強制停止 PhotoDirector
> 4. 再次啟動 APP
> 5. 點 New Content 對話框上的「Try Now」
> 6. 在 AI Creative Studio 點一個 Christmas 模板
> 7. 點 Generate
> 8. 檢查結果
>
> 結果：從對話框 CTA 開啟的模板，其 GenAI_Feature_Generate 的 from 為 ""（空字串）。見截圖與 log 摘錄。
>
> 預期結果：從對話框進入的功能，GenAI_Feature_Generate 應送 from = "Launcher_ContentDialog"。
>
> 備註：裝置 Samsung Galaxy S23 (SM-S9110) / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，GenAI tab 第 58 列（GenAI_Feature_Generate from = Launcher_ContentDialog）（連結見英文原文）。
>
> 實際情況：
> - 從 New Content 對話框的 CTA 進入功能（例如 Generate）。
> - app 送 `{feature:"ai_creative_studio", from:""}`，`from` 是空字串。
> - 表格預期：`from = Launcher_ContentDialog`。
> - 結論：`from` 值遺失。`Launcher_ContentDialog_Appear` / `_CTAtap` 正常；從另一個分頁進貼圖室則完全沒有 `from` 參數。R0 也出現過同樣問題。

---

## 5. ISS-EVT-05 — AI Photos: AIMagicStudio_Feature_Appear misses AI Group Shot, AI Try-On and AI Hair Color  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-032  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-032): ISS-EVT-05 Still reproduces on 20.20.0: AIMagicStudio_Feature_Appear is still never sent for the AI Group Shot, AI Try-On and AI Hair Color tiles, which sit in rows 1–2 of 「AI Portrait Styles」 at open (tc032-top). 16:00:5x onward sent ai_magic_studio_tab, my_artwork, ai_creative_studio, ai_headshot, ai_hairstyle, artistic_avatar, glow_up, then on scroll to the bottom ai_background, hair_volume, image_fusion, ai_replace, ai_expand, ai_scene; nothing for ai_group_shot / ai_try_on / ai_hair_color. Excerpt excerpts/ISS-EVT-05.txt. — R1 on 20.19.5 (S23): R-1xx / TC-032. Sent: ai_magic_studio_tab, my_artwork, ai_creative_studio, ai_headshot, ai_hairstyle, artistic_avatar, glow_up, then on scroll ai_background, hair_volume, image_fusion, ai_replace, ai_expand, ai_scene. The three tiles are rows 1–2 of 「AI Portrait Styles」 (screenshot). Feature_Tap on them was not checked here. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Photos: Tracking: AIMagicStudio_Feature_Appear never sent for AI Group Shot, AI Try-On, AI Hair Color tiles
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Scroll the tab to the bottom
5. Check the result

Result:
AIMagicStudio_Feature_Appear is never sent for the AI Group Shot, AI Try-On and AI Hair Color tiles shown at open.
摘要：AI Group Shot、AI Try-On、AI Hair Color 未送 Feature_Appear。
{20.20.0_evt05_aiphotos_feature_appear_1.jpg} {20.20.0_evt05_aiphotos_feature_appear_2.jpg} {20.20.0_evt05_aiphotos_feature_appear_log.txt}

Expect Result:
AIMagicStudio_Feature_Appear is sent with feature = <feature name> for every tile shown, these three included.
摘要：每個顯示的功能卡片都應送 AIMagicStudio_Feature_Appear（含這三個）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Magic Studio AI Video tab, row 10 (AIMagicStudio_Feature_Appear feature = $feature_name) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/05_ISS-EVT-05/`

**中文（閱讀用，不會送出）：**
> 標題：AI Photos：AI Group Shot、AI Try-On、AI Hair Color 的 AIMagicStudio_Feature_Appear 從未送出
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 將分頁捲到最底
> 5. 檢查結果
>
> 結果：開啟時顯示的 AI Group Shot、AI Try-On、AI Hair Color 卡片，從未送出 AIMagicStudio_Feature_Appear。見截圖與 log 摘錄。
>
> 預期結果：每個顯示的卡片（包含這三個）都應送出 AIMagicStudio_Feature_Appear，且 feature = <功能名稱>。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，AI Magic Studio AI Video tab 第 10 列（AIMagicStudio_Feature_Appear feature = $feature_name）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** AI Photos 分頁仍從未對 ai_group_shot、ai_try_on、ai_hair_color 送出 AIMagicStudio_Feature_Appear（三者在開頁時就在第 1–2 列）。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 進 AI Photos 頁（AIMagicStudio），依序捲動。
> - `AIMagicStudio_Feature_Appear` 送了 `ai_magic_studio_tab`、`my_artwork`、`ai_creative_studio`、`ai_headshot`、`ai_hairstyle`、`artistic_avatar`、`glow_up`，捲動後再送 `ai_background`、`hair_volume`、`image_fusion`、`ai_replace`、`ai_expand`、`ai_scene`。
> - 但畫面上「AI Portrait Styles」第 1–2 列有 AI Group Shot、AI Try-On、AI Hair Color 三個項目，沒有對應的 Appear。
> - 結論：這三個項目漏送 `AIMagicStudio_Feature_Appear`。它們的 `Feature_Tap` 這次沒有檢查。

---

## 6. ISS-EVT-06 — AI Try-On Pet & Doll: GenAI_Feature_Generate sends category "pet", not "pet&doll"  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-042  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-042): ISS-EVT-06 Still reproduces on 20.20.0: a Pet & Doll style still sends GenAI_Feature_Generate category "pet", not "pet&doll". AI Photos › AI Try-On › Import portrait › Pet & Doll › Red Cap › Generate: 16:02:34.191 GenAI_Feature_Generate {feature:ai_try_on, from:AIPhoto, style:Style_3238_Pet-Red-Cap_OutfitGemini, category:"pet"}. 8 credits. Excerpt excerpts/ISS-EVT-06.txt. — R1 on 20.19.5 (S23): R-10x / TC-042. Female / Male pass (category female, male). Pet: Generate 15:04:03 category "pet"; AITryOn_Generate_Status 15:04:25 category "pet & doll" (the sheet's value for the status event). Minor, same family: GenAI_Result_Save of a Custom upload carries no upload_apparel_photo_quantity though the sheet's Save row says Custom uploads return it. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Try-On: Tracking: Pet & Doll style sends GenAI_Feature_Generate category "pet", not "pet&doll"
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Tap 「AI Try-On」
5. Import a portrait photo
6. Tap the 「Pet & Doll」 category
7. Tap the 「Red Cap」 style
8. Tap Generate
9. Check the result

Result:
GenAI_Feature_Generate sends category "pet" for a Pet & Doll style (its Generate_Status sends "pet & doll").
摘要：Pet & Doll 風格的 category 送成 pet，不是 pet&doll。
{20.20.0_evt06_tryon_category_pet_1.jpg} {20.20.0_evt06_tryon_category_pet_2.jpg} {20.20.0_evt06_tryon_category_pet_log.txt}

Expect Result:
GenAI_Feature_Generate sends category = "pet&doll" for a Pet & Doll style.
摘要：Pet & Doll 風格的 GenAI_Feature_Generate category 應為 pet&doll。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 40 (GenAI_Feature_Generate category = pet&doll) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/06_ISS-EVT-06/`

**中文（閱讀用，不會送出）：**
> 標題：AI Try-On Pet & Doll：GenAI_Feature_Generate 的 category 送成 "pet"，而非 "pet&doll"
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「AI Try-On」
> 5. 匯入一張人像照片
> 6. 點「Pet & Doll」分類
> 7. 點「Red Cap」風格
> 8. 點 Generate
> 9. 檢查結果
>
> 結果：Pet & Doll 風格的 GenAI_Feature_Generate 送出 category "pet"（其 Generate_Status 則送 "pet & doll"）。見截圖與 log 摘錄。
>
> 預期結果：Pet & Doll 風格的 GenAI_Feature_Generate 應送出 category = "pet&doll"。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，GenAI tab 第 40 列（GenAI_Feature_Generate category = pet&doll）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Pet & Doll › Red Cap 生成（16:02:34）GenAI_Feature_Generate 仍送 category "pet"。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Try-On 選 Pet & Doll 並按 Generate。
> - `GenAI_Feature_Generate` 的 category 是 `"pet"`；表格預期 `"pet&doll"`。Female / Male 正常（`female`、`male`）。
> - 同一流程的 `AITryOn_Generate_Status` 送 `"pet & doll"`，那是表格對 Status 事件寫的值。
> - 結論：Generate 的 category 值不對（`pet`，不是 `pet&doll`）。
> - 次要同類問題：Custom 上傳的 `GenAI_Result_Save` 沒帶 `upload_apparel_photo_quantity`，但表格說 Custom 上傳要帶。

---

## 7. ISS-EVT-07 — AI Group Shot: GenAI_Feature_Generate carries no style  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-046  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-046): ISS-EVT-07 Still reproduces on 20.20.0: GenAI_Feature_Generate for AI Group Shot still carries no style. AI Photos › AI Group Shot › Try now › princess template (2nd card) › 2 photos › Generate Image: 16:05:29.276 GenAI_Feature_Generate {feature:ai_group_shot, is_customize:FALSE, from:AIPhoto}, no style param. 6 credits. Excerpt excerpts/ISS-EVT-07.txt. — R1 on 20.19.5 (S23): R-10x / TC-046 (re-run in R1-f with bought credits). Generate 09:03:14 {feature:"ai_group_shot", is_customize:"FALSE", from:"AIPhoto"}; Result_Save 09:04:46 has style Style_2051_Groupshot_Halloween_Satin-Flash-Royalty_Gemini, so the id is known. Not reached in the row: AI Glow Up (VIP-only on Free), AI Face Swap (no entry on this build). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Group Shot: Tracking: GenAI_Feature_Generate is sent without style
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Tap 「AI Group Shot」
5. Tap a princess template
6. Import 2 photos
7. Tap 「Generate Image」
8. Check the result

Result:
GenAI_Feature_Generate for ai_group_shot has no style param; the later GenAI_Result_Save does carry the style.
摘要：AI Group Shot 生成時 GenAI_Feature_Generate 沒有 style。
{20.20.0_evt07_groupshot_no_style_1.jpg} {20.20.0_evt07_groupshot_no_style_2.jpg} {20.20.0_evt07_groupshot_no_style_log.txt}

Expect Result:
GenAI_Feature_Generate for AI Group Shot carries style = the template's style id.
摘要：AI Group Shot 的 GenAI_Feature_Generate 應帶所選模板的 style。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 23 (GenAI_Feature_Generate style = $style_id) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/07_ISS-EVT-07/`

**中文（閱讀用，不會送出）：**
> 標題：AI Group Shot：GenAI_Feature_Generate 沒有帶 style
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「AI Group Shot」
> 5. 點一個 princess 模板
> 6. 匯入 2 張照片
> 7. 點「Generate Image」
> 8. 檢查結果
>
> 結果：ai_group_shot 的 GenAI_Feature_Generate 沒有 style 參數；稍後的 GenAI_Result_Save 卻有帶 style。見截圖與 log 摘錄。
>
> 預期結果：AI Group Shot 的 GenAI_Feature_Generate 應帶有 style = 該模板的 style id。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，GenAI tab 第 23 列（GenAI_Feature_Generate style = $style_id）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** AI Group Shot 公主模板、2 張照片生成（16:05:29）GenAI_Feature_Generate 仍沒有 style。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Group Shot 按 Generate。
> - `GenAI_Feature_Generate` 送 `{feature:"ai_group_shot", is_customize:"FALSE", from:"AIPhoto"}`，沒有 `style`。
> - 表格預期：要帶所選的 style。
> - 結論：Generate 缺 `style`；同一流程的 `GenAI_Result_Save` 有帶 `Style_2051_Groupshot_Halloween_Satin-Flash-Royalty_Gemini`，表示 app 其實知道這個 id。
> - 該列另外的 AI Glow Up（Free 帳號僅 VIP 可用）與 AI Face Swap（此版本沒有入口）沒有測到。

---

## 8. ISS-EVT-08 — AI Expand: expand_ratio sent as a JSON array string ["1_1"]  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-047  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** HELD by the reviewer (decisions.md, F-8): not filed, not rechecked on 20.20.0. Text and evidence below are R1 (20.19.5, S23). R-10x / TC-047. The sheet cell is 「[size]」 with the list 「original/ custom/ 1_1/ 2_3/ …」 in its description; the brackets there mean the placeholder, and other single-value params are sent unbracketed. If RD reads 「[size]」 as an array this is a sheet question rather than a bug (reviewer). AI Background / AI Replace in the same row pass. Mixpanel identical.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI Expand: Tracking: GenAI_Feature_Generate expand_ratio is the array string ["1_1"], not 1_1
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Tap 「AI Expand」
5. Import a photo
6. Tap 「Square」
7. Tap Generate
8. Check the result

Result:
GenAI_Feature_Generate sends expand_ratio "[\"1_1\"]" (a JSON array as a string) for Square.
摘要：AI Expand 的 expand_ratio 送成陣列字串 ["1_1"]。
{20.19.5_evt08_expand_ratio_array.jpg} {20.19.5_evt08_expand_ratio_array_log.txt}

Expect Result:
expand_ratio is the plain size value, "1_1" for Square.
摘要：expand_ratio 應為單一值，正方形為 1_1。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 46 (GenAI_Feature_Generate expand_ratio = [size]: original/ custom/ 1_1/ 2_3/ …) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/08_ISS-EVT-08/`

**中文（閱讀用，不會送出）：**
> 標題：AI Expand：expand_ratio 送成 JSON 陣列字串 ["1_1"]
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「AI Expand」
> 5. 匯入一張照片
> 6. 點「Square」
> 7. 點 Generate
> 8. 檢查結果
>
> 結果：Square 的 GenAI_Feature_Generate 送出 expand_ratio "[\"1_1\"]"（以字串表示的 JSON 陣列）。見截圖與 log 摘錄。
>
> 預期結果：expand_ratio 應為單純的尺寸值，Square 為 "1_1"。
>
> 備註：裝置 Samsung Galaxy S23 (SM-S9110) / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，GenAI tab 第 46 列（GenAI_Feature_Generate expand_ratio = [size]: original/ custom/ 1_1/ 2_3/ …）（連結見英文原文）。
>
> 實際情況：
> - 在 AI Expand 選比例並 Generate。
> - app 把 `expand_ratio` 送成 JSON 陣列字串 `["1_1"]`。
> - 表格該格寫 `[size]`，說明列出 `original/ custom/ 1_1/ 2_3/ …`；方括號應是「佔位符」的意思，其他單一值參數也都不加括號。
> - 結論：若 RD 把 `[size]` 當成陣列才這樣送，就是表格寫法的疑問，不是 bug（由 reviewer 決定）。AI Background / AI Replace 同列正常。

---

## 9. ISS-EVT-09 — AI Enhance Advanced: saving the result sends no GenAI_Result_Save  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-049  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-049): ISS-EVT-09 Still reproduces on 20.20.0 (Premium via 「Set to subscriber」 ON, Mine 「Hello VIP!」): saving an AI Enhance Advanced result still sends no GenAI_Result_Save. AI Enhance shortcut › portrait › Advanced › General › Enhance (6 credits, 1870 → 1864) › ✓ › Save (export, Save & Share page): 16:18:20.914 GenAI_Feature_Generate {feature:ai_enhance_advanced, from:EditRoom}; 16:18:20.917 AIEnhanceAdvanced_Generate_Status succeed; 16:18:45.673 Photo_Result_Save {used_features:[ai_enhance], used_enhance:[advanced_general]}; no GenAI_Result_Save at all. Excerpt excerpts/ISS-EVT-09.txt. — R1 on 20.19.5 (S23): R-10x / TC-049, R1-e on Premium (debug 「Set to subscriber」 ON; Advanced is Pro-only for Free). Generate 17:35:02 ai_enhance_advanced from "EditRoom" (entered from the Launcher shortcut; from noted only). Save 17:37:31 Photo_Result_Save {used_features:["ai_enhance"], used_enhance:["advanced_general"]}. Not tried: download from the Advanced history page. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Enhance: Tracking: saving an Advanced result sends no GenAI_Result_Save ai_enhance_advanced
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Enhance」 shortcut on the Launcher
4. Import a portrait photo
5. Tap 「Advanced」
6. Tap 「General」
7. Tap 「Enhance」
8. Tap ✓
9. Tap Save
10. Check the result

Result:
The save of an AI Enhance Advanced result logs only Photo_Result_Save; no GenAI_Result_Save is sent.
摘要：儲存 Advanced 結果時沒有送 GenAI_Result_Save。
{20.20.0_evt09_enhance_advanced_no_result_save_1.jpg} {20.20.0_evt09_enhance_advanced_no_result_save_2.jpg} {20.20.0_evt09_enhance_advanced_no_result_save_3.jpg} {20.20.0_evt09_enhance_advanced_no_result_save_log.txt}

Expect Result:
Saving the result sends GenAI_Result_Save with feature = "ai_enhance_advanced".
摘要：儲存時應送 GenAI_Result_Save，feature = ai_enhance_advanced。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Premium (Set to subscriber ON)
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 71 (GenAI_Result_Save feature = ai_enhance_advanced) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/09_ISS-EVT-09/`

**中文（閱讀用，不會送出）：**
> 標題：AI Enhance Advanced：儲存結果時沒有送出 GenAI_Result_Save
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「AI Enhance」捷徑
> 4. 匯入一張人像照片
> 5. 點「Advanced」
> 6. 點「General」
> 7. 點「Enhance」
> 8. 點 ✓
> 9. 點 Save
> 10. 檢查結果
>
> 結果：儲存 AI Enhance Advanced 結果時只記錄 Photo_Result_Save，沒有送出 GenAI_Result_Save。見截圖與 log 摘錄。
>
> 預期結果：儲存結果時應送出 GenAI_Result_Save，且 feature = "ai_enhance_advanced"。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Premium 帳號（Set to subscriber 已開啟）。Spec Link：【2026 NEW】PHDM Event 試算表，GenAI tab 第 71 列（GenAI_Result_Save feature = ai_enhance_advanced）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Premium（Set to subscriber 開）下 AI Enhance Advanced › General 生成並儲存（16:18:45）只送 Photo_Result_Save，沒有 GenAI_Result_Save。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 用 Premium 帳號（debug 的 Set to subscriber 開啟；Advanced 對 Free 是 Pro 專屬）做 AI Enhance Advanced，並儲存結果。
> - `Generate` 送 `ai_enhance_advanced`，`from:"EditRoom"`（從 Launcher 捷徑進入，from 僅記錄）。
> - 儲存時只送了 `Photo_Result_Save {used_features:["ai_enhance"], used_enhance:["advanced_general"]}`。
> - 表格預期：儲存結果要送 `GenAI_Result_Save`。
> - 結論：缺 `GenAI_Result_Save`。從 Advanced 歷史頁下載的路徑沒有試。

---

## 10. ISS-EVT-10 — AI Art: free_quantity is on ArtisticAvatar_Generate_Status instead of ArtisticAvatar_Result_Generate  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-054  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-054): ISS-EVT-10 Still reproduces on 20.20.0: ArtisticAvatar_Result_Generate still has no free_quantity (and still adds image_number); free_quantity still rides on ArtisticAvatar_Generate_Status. AI Art › Female › Cine Anime › portrait › Generate (2 credits): ArtisticAvatar_Result_Generate {image_number:"1", used_styles:Style_1001_Cine-Anime_Flux, category:Female, from:AIPhoto}; ArtisticAvatar_Generate_Status {generate_status:succeed, …, free_quantity:"false"}. Excerpt excerpts/ISS-EVT-10.txt. — R1 on 20.19.5 (S23): R-1xx / TC-054. 15:31:12 ArtisticAvatar_Result_Generate {image_number:"1", used_styles, category:"Female", from:"AIPhoto"}; 15:31:24 ArtisticAvatar_Generate_Status {…, free_quantity:"false"} (param not in the sheet for the status event). The free-try step was not reachable (the account's one-time try is used). GenAI_Feature_Generate feature "artistic_avatar" is not in the sheet's list either (log-check). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Art: Tracking: ArtisticAvatar_Result_Generate has no free_quantity (sent on Generate_Status instead)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Tap 「AI Art」
5. Tap 「Female」
6. Tap the 「Cine Anime」 style
7. Import a portrait photo
8. Tap Generate
9. Check the result

Result:
ArtisticAvatar_Result_Generate has no free_quantity (and adds image_number); free_quantity rides on Generate_Status.
摘要：Result_Generate 沒有 free_quantity，改放在 Generate_Status。
{20.20.0_evt10_aiart_free_quantity_1.jpg} {20.20.0_evt10_aiart_free_quantity_2.jpg} {20.20.0_evt10_aiart_free_quantity_log.txt}

Expect Result:
ArtisticAvatar_Result_Generate carries free_quantity true or false, as the sheet lists for that event.
摘要：Result_Generate 應帶 free_quantity（true／false）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Art tab, row 3 (ArtisticAvatar_Result_Generate free_quantity = true / false) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/10_ISS-EVT-10/`

**中文（閱讀用，不會送出）：**
> 標題：AI Art：free_quantity 出現在 ArtisticAvatar_Generate_Status，而非 ArtisticAvatar_Result_Generate
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「AI Art」
> 5. 點「Female」
> 6. 點「Cine Anime」風格
> 7. 匯入一張人像照片
> 8. 點 Generate
> 9. 檢查結果
>
> 結果：ArtisticAvatar_Result_Generate 沒有 free_quantity（且多了 image_number）；free_quantity 改放在 Generate_Status。見截圖與 log 摘錄。
>
> 預期結果：ArtisticAvatar_Result_Generate 應如試算表該事件所列，帶有 free_quantity（true 或 false）。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，AI Art tab 第 3 列（ArtisticAvatar_Result_Generate free_quantity = true / false）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** AI Art › Female › Cine Anime 生成：ArtisticAvatar_Result_Generate（16:06:41）仍沒有 free_quantity（多了 image_number），free_quantity 仍在 Generate_Status。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 做 AI Art（Artistic Avatar）產圖。
> - `ArtisticAvatar_Result_Generate` 送 `{image_number, used_styles, category:"Female", from:"AIPhoto"}`，沒有 `free_quantity`。
> - 12 秒後的 `ArtisticAvatar_Generate_Status` 卻帶 `free_quantity:"false"`；表格上 Status 事件沒有這個參數。
> - 結論：`free_quantity` 放錯事件（應在 `_Result_Generate`，不是 `_Status`）。免費試用那一步無法測（該帳號一次性試用已用掉）。
> - 另外 `GenAI_Feature_Generate` 的 `feature` 值 `"artistic_avatar"` 也不在表格清單內。

---

## 11. ISS-EVT-11 — Image to Video: duration "10s", quality "std", param used_style, no model / bgm  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-060  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-060): ISS-EVT-11 Still reproduces on 20.20.0: ImageToVideo_Result_Generate still sends duration "10s" (not 10), quality "std" (not standard), used_style (not used_styles) and no model or bgm param, though the template's sheet showed Duration 10, Video Quality Standard, Generate Background Sound On. Ghost Step is no longer in the template list on this content, so the Halloween template 「Spooky Night」 was used (Image to Video shortcut › Templates › See all › Halloween › Spooky Night › portrait › Generate, 35 credits): 16:10:1x ImageToVideo_Result_Generate {duration:"10s", mode:1_solo_photo, used_style:Example_414_Friend-Killer_Halloween, from:Launcher_Shortcut, input_mode:single, quality:"std", free_quantity:false}. Excerpt excerpts/ISS-EVT-11.txt (Result_Save added if reached later). — R1 on 20.19.5 (S23): R-1xx / TC-060. Generate 15:12:30 {duration:"5s", mode:"1_solo_photo", used_style:"Example_236_Ghost-Step", from:"Launcher_Shortcut", input_mode:"single", quality:"std", free_quantity:"false"}; Save 15:25:34 same values. Earlier (R1-a 14:39:10) a Custom generation sent model "Model_PixverseV6" and quality "" (log-check). The sheet row 27 notes 「2026/06 發現實作沒對齊」 on model. One entry for the event pair because one serializer builds both. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Image to Video: Tracking: duration "10s", quality "std", used_style instead of used_styles, no model or bgm
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「Image to Video」 shortcut on the Launcher
4. Tap 「Try now」
5. Tap 「Continue」
6. Tap the 「Templates」 tab
7. Tap 「See all」
8. Tap 「Halloween」
9. Tap the 「Spooky Night」 template
10. Tap 「Import a Photo」
11. Tap a portrait photo
12. Tap 「Next」
13. Tap the settings icon
14. Check Duration 10, Video Quality Standard, Generate Background Sound On
15. Tap ✓
16. Tap Generate
17. Check the result

Result:
ImageToVideo_Result_Generate sends duration "10s", quality "std", used_style, and no model or bgm.
摘要：送出 duration 10s、quality std、used_style，缺 model 與 bgm。
{20.20.0_evt11_i2v_values_1.jpg} {20.20.0_evt11_i2v_values_2.jpg} {20.20.0_evt11_i2v_values_log.txt}

Expect Result:
duration "10", quality "standard", used_styles = [style id], plus model = model guid and bgm on/off, as the sheet lists.
摘要：應送 duration 10、quality standard、used_styles，並帶 model 與 bgm。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Image to Video tab, row 2 (ImageToVideo_Result_Generate duration / quality / used_styles / model / bgm) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Image to Video tab, row 32 (ImageToVideo_Result_Save params) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/11_ISS-EVT-11/`

**中文（閱讀用，不會送出）：**
> 標題：Image to Video：duration "10s"、quality "std"、參數名 used_style，且缺 model / bgm
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Image to Video」捷徑
> 4. 點「Try now」
> 5. 點「Continue」
> 6. 點「Templates」分頁
> 7. 點「See all」
> 8. 點「Halloween」
> 9. 點「Spooky Night」模板
> 10. 點「Import a Photo」
> 11. 點一張人像照片
> 12. 點「Next」
> 13. 點設定圖示
> 14. 確認 Duration 10、Video Quality Standard、Generate Background Sound On
> 15. 點 ✓
> 16. 點 Generate
> 17. 檢查結果
>
> 結果：ImageToVideo_Result_Generate 送出 duration "10s"、quality "std"、used_style，且沒有 model 與 bgm。見截圖與 log 摘錄。
>
> 預期結果：應送出 duration "10"、quality "standard"、used_styles = [style id]，並依試算表帶有 model = model guid 與 bgm 開／關。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Image to Video tab 第 2 列（ImageToVideo_Result_Generate duration / quality / used_styles / model / bgm）；Image to Video tab 第 32 列（ImageToVideo_Result_Save 參數）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 「Ghost Step」已不在模板清單，改用 Halloween 的「Spooky Night」（Duration 10、Standard、Background Sound On，35 點）：ImageToVideo_Result_Generate（16:10:18）送 duration "10s"、quality "std"、used_style，沒有 model 與 bgm。這次沒有走到 Result_Save。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Image to Video 產生影片並儲存。
> - `Generate` 送 `{duration:"5s", mode:"1_solo_photo", used_style:"Example_236_Ghost-Step", from:"Launcher_Shortcut", input_mode:"single", quality:"std", free_quantity:"false"}`；`Save` 值相同。
> - 問題：`duration` 是 "5s"、`quality` 是 "std"、參數名是 `used_style`，且沒有 model / bgm。
> - 較早一次 Custom 產生送了 model `Model_PixverseV6` 與 `quality:""`。表格第 27 列已註明「2026/06 發現實作沒對齊」。
> - Generate 與 Save 用同一個序列化，所以合成一筆。

---

## 12. ISS-EVT-12 — AI Edit Agent from the edit room reports from = AIPhoto when the edit room came from My AI Artwork  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-070  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-070): ISS-EVT-12 Still reproduces on 20.20.0: AI Edit Agent opened from the edit room still reports from "AIPhoto" when the edit room came from My AI Artwork. AI Photos › My Artwork › AI Art result › Edit (bottom-left) › AI Edit Agent in the edit room: 16:11:22.852 AIEditAgent_Entry_Appear {from:"AIPhoto"} (expected EditRoom). The Edit Agent then shows 「Your Free Trial is Ready!」 (3 free chats on this Pixel). Excerpt excerpts/ISS-EVT-12.txt. — R1 on 20.19.5 (S23): R-1xx / TC-070. Edit room opened from the Edit shortcut: from "EditRoom" (15:50:26, pass). Via AI Photos › My Artwork › result › Edit: [setCurFrom] from = AIPhoto 15:50:48 and Entry_Appear {from:"AIPhoto"} 15:51:21. Launcher shortcut and Artwork values pass; Top banner not on the Test server. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: edit room entry reports from AIPhoto, not EditRoom, after My AI Artwork › Edit
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Tap 「My Artwork」
5. Tap a result
6. Tap 「Edit」
7. Tap 「AI Edit Agent」 in the edit room
8. Check the result

Result:
AIEditAgent_Entry_Appear from the edit room sends from "AIPhoto" (carried over from the page before).
摘要：從 My AI Artwork 進編輯室再開 AI Edit Agent，from 帶成 AIPhoto。
{20.20.0_evt12_agent_from_carried_1.jpg} {20.20.0_evt12_agent_from_carried_2.jpg} {20.20.0_evt12_agent_from_carried_log.txt}

Expect Result:
AIEditAgent_Entry_Appear opened from the edit room sends from = "EditRoom", whatever page opened the edit room.
摘要：從編輯室開啟 AI Edit Agent 時 from 應為 EditRoom。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Edit Agent tab, row 5 (AIEditAgent_Entry_Appear from = EditRoom) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/12_ISS-EVT-12/`

**中文（閱讀用，不會送出）：**
> 標題：從 My AI Artwork 進入編輯室後，編輯室的 AI Edit Agent 回報 from = AIPhoto
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「My Artwork」
> 5. 點一個結果
> 6. 點「Edit」
> 7. 在編輯室點「AI Edit Agent」
> 8. 檢查結果
>
> 結果：從編輯室送出的 AIEditAgent_Entry_Appear，其 from 為 "AIPhoto"（沿用前一頁的值）。見截圖與 log 摘錄。
>
> 預期結果：從編輯室開啟的 AIEditAgent_Entry_Appear 應送 from = "EditRoom"，不論是由哪一頁進入編輯室。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，AI Edit Agent tab 第 5 列（AIEditAgent_Entry_Appear from = EditRoom）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** AI Photos › My Artwork › AI Art 結果 › Edit › 編輯室的 AI Edit Agent：AIEditAgent_Entry_Appear（16:11:22）仍送 from "AIPhoto"。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 先從 Edit 捷徑進編輯室：`from` 為 "EditRoom"，正確。
> - 再走 AI Photos › My Artwork › 結果 › Edit 進編輯室：app 送 `from = AIPhoto`（`[setCurFrom]` 與 `Entry_Appear {from:"AIPhoto"}`）。
> - 表格預期：`from` 要反映編輯室實際來自 My AI Artwork 的入口。
> - 結論：這條路徑的 `from` 值錯誤。Launcher 捷徑與 Artwork 的值正常；Top banner 在 Test server 上沒有，無法測。

---

## 13. ISS-EVT-13 — AI Edit Agent: image_tag_used is "false" for a message with @image1  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-071  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-071): ISS-EVT-13 Still reproduces on 20.20.0: AIEditAgent_Request_Sent still sends image_tag_used "false" for a sent message containing @image1. AI Edit Agent shortcut › upload button › 1 photo › (new 20.20.0 intro 「Now Supports Prompt-Tagged Images!」 › Try Now) › typed 「Make @image1 a watercolor painting」 (the @ from the keyboard's @ key; no tag picker appeared) › Send: 16:13:38.288 Request_Sent {request_text:"Make @image1 a watercolor painting", input_image_count:"1", is_first_chat:"true", trigger_source:"user_input", image_tag_used:"false"}. Caveat for the reviewer: this build advertises @image tags, so a tag inserted by some other control (not found here) might count; a typed @image1 still does not. Free chat 1 of 3 used. Excerpt excerpts/ISS-EVT-13.txt. — R1 on 20.19.5 (S23): R-1xx / TC-071. The text was typed (adb text plus the keyboard @ key); no tag picker appeared, so the app may count only tags inserted through a picker. Reviewer: if a typed @image1 is not meant to count, drop this card. Request_Sent 15:53:38 {request_text:"Make @image1 a watercolor painting", input_image_count:"1", is_first_chat:"true", trigger_source:"user_input", image_tag_used:"false"}. The reply failed on credits (balance 5, image 7). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: AIEditAgent_Request_Sent image_tag_used "false" for a message with @image1
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Edit Agent」 shortcut on the Launcher
4. Tap the upload button
5. Tap one photo
6. Tap 「Next」
7. Tap 「Try Now」 on the 「Now Supports Prompt-Tagged Images!」 intro
8. Type 「Make @image1 a watercolor painting」
9. Tap Send
10. Check the result

Result:
AIEditAgent_Request_Sent sends image_tag_used "false" although the sent text contains @image1.
摘要：訊息含 @image1，但 image_tag_used 為 false。
{20.20.0_evt13_agent_image_tag_1.jpg} {20.20.0_evt13_agent_image_tag_2.jpg} {20.20.0_evt13_agent_image_tag_log.txt}

Expect Result:
image_tag_used is true when the sent message contains at least one @imageN tag.
摘要：訊息含至少一個 @imageN 時 image_tag_used 應為 true。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Edit Agent tab, row 19 (AIEditAgent_Request_Sent image_tag_used: at least one @imageN tag) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/13_ISS-EVT-13/`

**中文（閱讀用，不會送出）：**
> 標題：AI Edit Agent：訊息含 @image1 時 image_tag_used 為 "false"
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「AI Edit Agent」捷徑
> 4. 點上傳按鈕
> 5. 點一張照片
> 6. 點「Next」
> 7. 在「Now Supports Prompt-Tagged Images!」介紹點「Try Now」
> 8. 輸入「Make @image1 a watercolor painting」
> 9. 點 Send
> 10. 檢查結果
>
> 結果：送出的文字含 @image1，但 AIEditAgent_Request_Sent 的 image_tag_used 為 "false"。見截圖與 log 摘錄。
>
> 預期結果：送出的訊息只要含至少一個 @imageN 標籤，image_tag_used 就應為 true。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，AI Edit Agent tab 第 19 列（AIEditAgent_Request_Sent image_tag_used：至少一個 @imageN 標籤）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 20.20.0 上傳照片後多了「Now Supports Prompt-Tagged Images!」介紹（Try Now）；用鍵盤 @ 鍵手打「Make @image1 a watercolor painting」送出（16:13:38），image_tag_used 仍為 "false"（沒有出現標記選單；若標記要用別的控制項插入才算，reviewer 可再判斷）。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Edit Agent 輸入含 `@image1` 的訊息並送出（用 adb 輸入文字加鍵盤的 @ 鍵）。
> - app 送 `Request_Sent {request_text:"Make @image1 a watercolor painting", input_image_count:"1", is_first_chat:"true", trigger_source:"user_input", image_tag_used:"false"}`。
> - 表格預期：訊息含 @image1 時 `image_tag_used` 為 true。
> - 結論：`image_tag_used` 是 "false"。但輸入時沒有跳出標記選單，app 可能只算「用選單插入的標記」；若手打的 @image1 本來就不算，reviewer 可撤掉這張。
> - 回覆因點數不足失敗（餘額 5、圖片需 7），與此問題無關。

---

## 14. ISS-EVT-14 — AI Edit Agent: welcome suggestion sends its hidden prompt as request_text, not the title  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-072  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-072): ISS-EVT-14 Still reproduces on 20.20.0: a welcome suggestion still sends its hidden prompt as request_text, not its title. 「Joyful Twirl」 was not in the pool this time, so 「Fly Through the City」 was used. Change on 20.20.0: tapping the suggestion now only fills the input with the hidden prompt; Send (edit_text_enter_btn) sends it. 16:15:48.334 AIEditAgent_Request_Sent {request_text:"The figure suddenly leapt into the air, striking a superhuman flight pose … forest of skyscrapers.", input_image_count:"0", is_first_chat:"true", trigger_source:"welcome_suggestion_pool", image_tag_used:"false"} (trigger_source pass; request_text expected "Fly Through the City"). Free chat 2 of 3. Excerpt excerpts/ISS-EVT-14.txt. — R1 on 20.19.5 (S23): R-1xx / TC-072. 16:00:09 Request_Sent {request_text:"The character stands at a slight angle, facing the camera … nothing skipped.", trigger_source:"welcome_suggestion_pool"} (trigger_source pass). The Response_Received that follows says succeed with response_details "null" while no reply appeared (O-7, not filed). Step 2 (edited suggestion) hit the free-chat limit. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: welcome suggestion sends its hidden prompt as request_text, not its title
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Edit Agent」 shortcut on the Launcher
4. Tap the welcome suggestion 「Fly Through the City」
5. Tap Send
6. Check the result

Result:
AIEditAgent_Request_Sent request_text is the suggestion's full hidden prompt, not 「Fly Through the City」.
摘要：點歡迎建議時 request_text 是隱藏的完整 prompt，而不是建議標題。
{20.20.0_evt14_agent_request_text_1.jpg} {20.20.0_evt14_agent_request_text_2.jpg} {20.20.0_evt14_agent_request_text_log.txt}

Expect Result:
request_text = the suggestion title ($suggestion_title) when a suggestion is sent unchanged.
摘要：直接送出建議時 request_text 應為建議標題。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Edit Agent tab, row 15 (AIEditAgent_Request_Sent request_text = $suggestion_title) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/14_ISS-EVT-14/`

**中文（閱讀用，不會送出）：**
> 標題：AI Edit Agent：歡迎建議送出的 request_text 是隱藏的 prompt，而非標題
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「AI Edit Agent」捷徑
> 4. 點歡迎建議「Fly Through the City」
> 5. 點 Send
> 6. 檢查結果
>
> 結果：AIEditAgent_Request_Sent 的 request_text 是該建議完整的隱藏 prompt，而不是「Fly Through the City」。見截圖與 log 摘錄。
>
> 預期結果：未修改直接送出建議時，request_text 應為建議標題（$suggestion_title）。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，AI Edit Agent tab 第 15 列（AIEditAgent_Request_Sent request_text = $suggestion_title）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 「Joyful Twirl」不在這次的建議清單，改用「Fly Through the City」。20.20.0 點建議只會把隱藏 prompt 填進輸入框，按 Send 才送出（16:15:48）：request_text 是隱藏 prompt，不是標題；trigger_source welcome_suggestion_pool 正常。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Edit Agent 點 welcome suggestion。
> - `Request_Sent` 的 `request_text` 是長長的隱藏 prompt（"The character stands at a slight angle, facing the camera …"），不是建議的標題。`trigger_source:"welcome_suggestion_pool"` 正常。
> - 表格預期：`request_text` 為標題文字。
> - 結論：`request_text` 送成隱藏 prompt。
> - 補充：接著的 `Response_Received` 顯示成功、`response_details` 為 "null"，但畫面沒有回覆（O-7，未提報）。第 2 步（編輯建議）撞到免費聊天上限，沒測到。

---

## 15. ISS-EVT-15 — AI Edit Agent: 「Upgrade to Premium」 on the Free Chat Limit dialog sends no AIEditAgent_Dialog_Click  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-078  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-078): ISS-EVT-15 Still reproduces on 20.20.0: tapping 「Upgrade to Premium」 (top_button) on the Free Chat Limit Reached dialog still sends no AIEditAgent_Dialog_Click. 3rd free chat 「Brighten the photo」 16:22:38; Send again 16:22:58 AIEditAgent_Dialog_Appear {trigger_source:free_user_free_chats_exhausted}; Upgrade 16:23:20: only Monetize_Subscription_Appear {feature:ai_edit_agent, iap_trigger_by:Paid style applied, room:launcher, from:Launcher_Shortcut}. The dialog's × does send Dialog_Click {cta_type:close} (16:26:21). Excerpt excerpts/ISS-EVT-15.txt. — R1 on 20.19.5 (S23): R-1xx / TC-078. Dialog_Appear {trigger_source:"free_user_free_chats_exhausted"} pass (16:02:51, 16:03:40). Upgrade 16:03:16: only Monetize_Subscription_Appear {feature:"ai_edit_agent", room:"launcher", from:"Launcher_Shortcut"}. The dialog's × does send Dialog_Click {cta_type:"close"} (16:03:44), so the event exists. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: 「Upgrade to Premium」 on Free Chat Limit dialog sends no AIEditAgent_Dialog_Click
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Use up the 3 free chats of a Free account in AI Edit Agent
4. Type 「Brighten the photo」
5. Tap Send
6. Tap 「Upgrade to Premium」 on the 「Free Chat Limit Reached」 dialog
7. Check the result

Result:
Tapping 「Upgrade to Premium」 logs no AIEditAgent_Dialog_Click; only the Premium page's Monetize_Subscription_Appear.
摘要：點 Upgrade to Premium 沒有送 AIEditAgent_Dialog_Click。
{20.20.0_evt15_agent_upgrade_no_click_1.jpg} {20.20.0_evt15_agent_upgrade_no_click_2.jpg} {20.20.0_evt15_agent_upgrade_no_click_log.txt}

Expect Result:
AIEditAgent_Dialog_Click is sent with cta_type = upgrade_premium and trigger_source = free_user_free_chats_exhausted.
摘要：應送 AIEditAgent_Dialog_Click，cta_type = upgrade_premium。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account (3 free chats used)
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Edit Agent tab, row 51 (AIEditAgent_Dialog_Click cta_type = upgrade_premium) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/15_ISS-EVT-15/`

**中文（閱讀用，不會送出）：**
> 標題：AI Edit Agent：Free Chat Limit 對話框的「Upgrade to Premium」沒有送出 AIEditAgent_Dialog_Click
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 在 AI Edit Agent 用完 Free 帳號的 3 次免費聊天
> 4. 輸入「Brighten the photo」
> 5. 點 Send
> 6. 在「Free Chat Limit Reached」對話框點「Upgrade to Premium」
> 7. 檢查結果
>
> 結果：點「Upgrade to Premium」沒有記錄 AIEditAgent_Dialog_Click，只有 Premium 頁的 Monetize_Subscription_Appear。見截圖與 log 摘錄。
>
> 預期結果：應送出 AIEditAgent_Dialog_Click，且 cta_type = upgrade_premium、trigger_source = free_user_free_chats_exhausted。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號（已用完 3 次免費聊天）。Spec Link：【2026 NEW】PHDM Event 試算表，AI Edit Agent tab 第 51 列（AIEditAgent_Dialog_Click cta_type = upgrade_premium）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 第 3 次免費聊天後再送出，出現 Free Chat Limit 對話框（Dialog_Appear 16:22:58）；點「Upgrade to Premium」（16:23:20）只送 Monetize_Subscription_Appear，沒有 AIEditAgent_Dialog_Click。× 有送 cta_type close。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Edit Agent 的 Free Chat Limit 對話框點「Upgrade to Premium」。
> - `Dialog_Appear {trigger_source:"free_user_free_chats_exhausted"}` 正常。
> - 點 Upgrade 後只送 `Monetize_Subscription_Appear {feature:"ai_edit_agent", room:"launcher", from:"Launcher_Shortcut"}`。
> - 表格預期：要送 `AIEditAgent_Dialog_Click`。
> - 結論：Upgrade 按鈕漏送 `Dialog_Click`；同一對話框的 × 有送 `Dialog_Click {cta_type:"close"}`，所以事件本身存在。

---

## 16. ISS-EVT-16 — AI Removal: 「Remove」 sends no Photo_Feature_Click ai_removal  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-092  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-092): ISS-EVT-16 Still reproduces on 20.20.0: 「Remove」 in AI Removal still logs no Photo_Feature_Click ai_removal (no [PHD-A] line at all). Edit › first photo › AI Removal (16:27:26 Photo_Feature_Appear ai_removal) › Continue › wire-removal dialog × › Smart Select › Box drawn around the left background lights › Remove 16:28:00: the object is removed, nothing logged through 16:28:25. Excerpt excerpts/ISS-EVT-16.txt. — R1 on 20.19.5 (S23): R-1xx / TC-092; also O-1 (R1-a, 14:21) and TC-131 (16:54, Remove logs nothing before the paywall): 3 of 3. Excerpt: from Photo_Feature_Appear ai_removal to the next line of the room in both windows (Remove tapped ~14:21:00–14:21:25 and 16:13:2x): nothing in between. Photo_Feature_Click does fire for custom_filter and adjustment_subject_detection in the same room, so the event works. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Removal: Tracking: 「Remove」 sends no Photo_Feature_Click feature ai_removal
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「Edit」 on the Launcher
4. Import a photo
5. Tap 「AI Removal」
6. Tap 「Continue」
7. Tap × on the wire-removal dialog
8. Tap 「Smart Select」
9. Tap 「Box」
10. Draw a box around an object
11. Tap 「Remove」
12. Check the result

Result:
「Remove」 removes the object but logs no tracking line at all (no Photo_Feature_Click ai_removal).
摘要：AI Removal 按 Remove 後沒有任何追蹤紀錄（缺 Photo_Feature_Click）。
{20.20.0_evt16_removal_click_1.jpg} {20.20.0_evt16_removal_click_2.jpg} {20.20.0_evt16_removal_click_log.txt}

Expect Result:
Tapping 「Remove」 sends Photo_Feature_Click with feature = ai_removal.
摘要：按 Remove 應送 Photo_Feature_Click，feature = ai_removal。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Photo (Edit room) tab, row 128 (Photo_Feature_Click feature = ai_removal: 「AI Removal, remove button 的 click」) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/16_ISS-EVT-16/`

**中文（閱讀用，不會送出）：**
> 標題：AI Removal：「Remove」沒有送出 Photo_Feature_Click ai_removal
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Edit」
> 4. 匯入一張照片
> 5. 點「AI Removal」
> 6. 點「Continue」
> 7. 在電線移除對話框點 ×
> 8. 點「Smart Select」
> 9. 點「Box」
> 10. 在物件周圍畫一個框
> 11. 點「Remove」
> 12. 檢查結果
>
> 結果：「Remove」會移除物件，但完全沒有任何追蹤紀錄（沒有 Photo_Feature_Click ai_removal）。見截圖與 log 摘錄。
>
> 預期結果：點「Remove」應送出 Photo_Feature_Click，且 feature = ai_removal。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Photo (Edit room) tab 第 128 列（Photo_Feature_Click feature = ai_removal：「AI Removal, remove button 的 click」）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** AI Removal › Continue › 關掉電線移除對話框 › Smart Select › Box › Remove（16:28:00）：物件有被移除，但到 16:28:25 都沒有任何 [PHD-A] 紀錄。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Removal 點「Remove」。
> - 從 `Photo_Feature_Appear ai_removal` 到房內下一行 log 之間完全沒有任何事件（共 3 次都一樣，含出現付費牆之前）。
> - 表格預期：送 `Photo_Feature_Click ai_removal`。
> - 結論：Remove 漏送 `Photo_Feature_Click`。同一房間的 `custom_filter`、`adjustment_subject_detection` 有送，所以事件本身正常。

---

## 17. ISS-EVT-17 — Quick Actions: Photo_Result_Save has no used_quick_action_presets; sends used_quick_action_image_detection  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-093  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-093): ISS-EVT-17 Still reproduces on 20.20.0 (Premium via 「Set to subscriber」): Photo_Result_Save after a Presets apply still has no used_quick_action_presets and still sends used_quick_action_image_detection. Edit › photo › Quick Actions › Presets › Outdoor › Outdoor 02 › ✓ › Save: 16:30:56 Photo_Feature_Apply {feature:quick_action_presets}; 16:31:04.803 Photo_Result_Save {used_features:[quick_action_presets], used_quick_action_image_detection:[QuickActionPresetEffectClip]}. Excerpt excerpts/ISS-EVT-17.txt. — R1 on 20.19.5 (S23): R-1xx / TC-093 (R1-e, Premium). Save 17:44:34 {used_quick_action_auto:["basic"], used_features:[…,"quick_action_presets",…], used_quick_action_image_detection:["QuickActionPresetEffectClip"], used_quick_action_background:["blur"], used_quick_action_subject:["pop"], used_quick_action_retouch:["smooth","conceal","eyebags","teeth whiten"]}. used_quick_action_image_detection is not in the sheet: it may be the presets param under another name. Retouch lists four items though only Smooth was tapped (not filed, ask RD). Sky / Wire not offered on this photo. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Quick Actions: Tracking: Photo_Result_Save lacks used_quick_action_presets after a Presets apply
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「Edit」 on the Launcher
4. Import a photo
5. Tap 「Presets」 in Quick Actions
6. Tap 「Outdoor」
7. Tap 「Outdoor 02」
8. Tap ✓
9. Tap Save
10. Check the result

Result:
Photo_Result_Save names quick_action_presets in used_features but has no used_quick_action_presets.
摘要：Photo_Result_Save 缺 used_quick_action_presets。
{20.20.0_evt17_quick_action_presets_1.jpg} {20.20.0_evt17_quick_action_presets_2.jpg} {20.20.0_evt17_quick_action_presets_log.txt}

Expect Result:
Photo_Result_Save carries used_quick_action_presets = [the preset id] when a preset was applied.
摘要：套用 Presets 後 Photo_Result_Save 應帶 used_quick_action_presets。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Premium (Set to subscriber ON)
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Photo (Edit room) tab, row 36 (Photo_Result_Save used_quick_action_presets = [$presets_id]) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/17_ISS-EVT-17/`

**中文（閱讀用，不會送出）：**
> 標題：Quick Actions：Photo_Result_Save 沒有 used_quick_action_presets，卻送出 used_quick_action_image_detection
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Edit」
> 4. 匯入一張照片
> 5. 在 Quick Actions 點「Presets」
> 6. 點「Outdoor」
> 7. 點「Outdoor 02」
> 8. 點 ✓
> 9. 點 Save
> 10. 檢查結果
>
> 結果：Photo_Result_Save 的 used_features 含 quick_action_presets，但沒有 used_quick_action_presets。見截圖與 log 摘錄。
>
> 預期結果：套用 preset 後，Photo_Result_Save 應帶有 used_quick_action_presets = [該 preset 的 id]。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Premium 帳號（Set to subscriber 已開啟）。Spec Link：【2026 NEW】PHDM Event 試算表，Photo (Edit room) tab 第 36 列（Photo_Result_Save used_quick_action_presets = [$presets_id]）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Premium 下 Quick Actions › Presets › Outdoor 02 › ✓ › Save：Photo_Result_Save（16:31:04）仍沒有 used_quick_action_presets，仍送 used_quick_action_image_detection。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 用 Premium 帳號在 Quick Actions 套用多項後儲存。
> - `Photo_Result_Save` 的 `used_features` 含 `quick_action_presets`，但沒有 `used_quick_action_presets`；卻多了 `used_quick_action_image_detection:["QuickActionPresetEffectClip"]`。
> - 表格預期：`used_quick_action_presets`；`used_quick_action_image_detection` 不在表格上。
> - 結論：參數名可能錯（presets 被送成 image_detection）。
> - 另見 `used_quick_action_retouch` 列了 4 項但只點了 Smooth（未提報，請問 RD）。這張照片沒有 Sky / Wire 可測。

---

## 18. ISS-EVT-18 — Save & Share: 「Turn Into Video」 sends no Photo_Feature_Click save_page_2video  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-094  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-094): ISS-EVT-18 Still reproduces on 20.20.0: 「Turn Into Video」 on the Save & Share page still sends no Photo_Feature_Click save_page_2video (no [PHD-A] line at all). Save & Share after the TC-093 save (Premium) › scroll down › Turn Into Video 16:31:26: Image To Video intro opens; the last line before is RatingDialog_Tap 16:31:22, nothing after through 16:31:40. Excerpt excerpts/ISS-EVT-18.txt. — R1 on 20.19.5 (S23): R-1xx / TC-094. Excerpt = every [PHD-A] line from the Pinterest tap (16:07:34, SavePage_Media_Tap pass) to the I2V intro. Also on this page: SavePage_Media_Appear offers "tiktok" though TikTok is not installed, and X / LINE / Threads (installed) are not offered (Q-4 context, not filed); SavePage_Xpromo_Appear pdrm_install "TRUE" upper case (entry 20). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Save & Share: Tracking: 「Turn Into Video」 sends no Photo_Feature_Click save_page_2video
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「Edit」 on the Launcher
4. Import a photo
5. Tap Save
6. Scroll the Save & Share page down
7. Tap 「Turn Into Video」
8. Check the result

Result:
「Turn Into Video」 opens Image to Video but logs no tracking line (no Photo_Feature_Click save_page_2video).
摘要：點 Turn Into Video 沒有送 Photo_Feature_Click。
{20.20.0_evt18_save_page_2video_1.jpg} {20.20.0_evt18_save_page_2video_2.jpg} {20.20.0_evt18_save_page_2video_log.txt}

Expect Result:
Tapping 「Turn Into Video」 sends Photo_Feature_Click with feature = save_page_2video.
摘要：應送 Photo_Feature_Click，feature 為 save_page_2video。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Premium (Set to subscriber ON)
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Photo (Edit room) tab, row 133 (Photo_Feature_Click feature = save_page_2video) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/18_ISS-EVT-18/`

**中文（閱讀用，不會送出）：**
> 標題：Save & Share：「Turn Into Video」沒有送出 Photo_Feature_Click save_page_2video
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Edit」
> 4. 匯入一張照片
> 5. 點 Save
> 6. 將 Save & Share 頁往下捲
> 7. 點「Turn Into Video」
> 8. 檢查結果
>
> 結果：「Turn Into Video」會開啟 Image to Video，但沒有任何追蹤紀錄（沒有 Photo_Feature_Click save_page_2video）。見截圖與 log 摘錄。
>
> 預期結果：點「Turn Into Video」應送出 Photo_Feature_Click，且 feature = save_page_2video。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Premium 帳號（Set to subscriber 已開啟）。Spec Link：【2026 NEW】PHDM Event 試算表，Photo (Edit room) tab 第 133 列（Photo_Feature_Click feature = save_page_2video）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Premium 下儲存後在 Save & Share 點「Turn Into Video」（16:31:26）：開啟 Image to Video 介紹頁，之後沒有任何紀錄。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Save & Share 頁點「Turn Into Video」。
> - 從點 Pinterest（`SavePage_Media_Tap` 正常）到 I2V 介紹頁之間沒有 `Photo_Feature_Click save_page_2video`。
> - 表格預期：點此按鈕要送該事件。
> - 結論：「Turn Into Video」漏送 `Photo_Feature_Click`。
> - 同頁另有：`SavePage_Media_Appear` 列出未安裝的 tiktok，卻沒列已安裝的 X / LINE / Threads（Q-4，未提報）；`pdrm_install:"TRUE"` 大寫（併入第 20 筆）。

---

## 19. ISS-EVT-19 — Collage: Flip Horizontally / Vertically send no Collage_Feature_Appear or _Apply  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-102  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-102): ISS-EVT-19 Still reproduces on 20.20.0: Flip Horizontally / Flip Vertically in Collage still send no Collage_Feature_Appear or Collage_Feature_Apply. Launcher shortcuts page 2 › Collage › Christmas 「happy holidays」 › 2 photos › Next › top cell › Flip Horizontally › Flip Vertically (16:48:06–16:48:15, both flip on screen): no [PHD-A] line between Photo_Feature_Appear collage (16:47:18) and the Adjustments tap, which sends Collage_Feature_Appear {feature:adjust} (16:48:27). Excerpt excerpts/ISS-EVT-19.txt. — R1 on 20.19.5 (S23): R-17x / TC-102. Excerpt = every [PHD-A] line from the stock pick to the Adjustments tap (16:30:42 Collage_Feature_Appear adjust, the first Collage line). Adjust and Filter pass; Replace could not apply (「Discard changes?」 dialog, O-10). Second finding of the row, a Pexels photo logged as used_stocks ["unsplash"], is not drafted: the sheet lists only [getty] / [unsplash] (Not raised). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Collage: Tracking: Flip Horizontally / Flip Vertically send no Collage_Feature_Appear or Apply
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Swipe the Launcher shortcut grid to page 2
4. Tap 「Collage」 on the Launcher
5. Tap the Christmas 「happy holidays」 template
6. Import 2 photos
7. Tap a photo cell
8. Tap 「Flip Horizontally」
9. Tap 「Flip Vertically」
10. Check the result

Result:
Both flips apply on screen but no Collage_Feature_Appear or Collage_Feature_Apply is logged for them.
摘要：Collage 水平／垂直翻轉有作用，但沒有送 Collage_Feature_Appear／Apply。
{20.20.0_evt19_collage_flip_1.jpg} {20.20.0_evt19_collage_flip_2.jpg} {20.20.0_evt19_collage_flip_3.jpg} {20.20.0_evt19_collage_flip_log.txt}

Expect Result:
Each flip sends Collage_Feature_Appear (and Apply) with feature = flip_horizontally / flip_vertically.
摘要：翻轉應送 Collage_Feature_Appear／Apply（flip_*）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Collage tab, row 3 (Collage_Feature_Appear feature = flip_horizontally, flip_vertically (rows 3–4)) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/19_ISS-EVT-19/`

**中文（閱讀用，不會送出）：**
> 標題：Collage：Flip Horizontally / Vertically 沒有送出 Collage_Feature_Appear 或 _Apply
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 將 Launcher 捷徑格滑到第 2 頁
> 4. 點 Launcher 上的「Collage」
> 5. 點 Christmas「happy holidays」模板
> 6. 匯入 2 張照片
> 7. 點一個照片格
> 8. 點「Flip Horizontally」
> 9. 點「Flip Vertically」
> 10. 檢查結果
>
> 結果：兩種翻轉在畫面上都有生效，但都沒有記錄 Collage_Feature_Appear 或 Collage_Feature_Apply。見截圖與 log 摘錄。
>
> 預期結果：每次翻轉都應送出 Collage_Feature_Appear（及 Apply），且 feature = flip_horizontally / flip_vertically。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Collage tab 第 3 列（Collage_Feature_Appear feature = flip_horizontally, flip_vertically（第 3–4 列））（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Launcher 捷徑第 2 頁 › Collage › happy holidays › 2 張照片 › Flip Horizontally／Flip Vertically（16:48:06–16:48:15，畫面有翻轉）：沒有任何 Collage 事件；之後點 Adjustments 才送 Collage_Feature_Appear adjust。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Collage 中做 Flip Horizontally / Flip Vertically。
> - 從選圖到點 Adjustments，第一行 Collage log 是 `Collage_Feature_Appear adjust`；Flip 前後沒有任何 `Collage_Feature_Appear` 或 `_Apply`。
> - 表格預期：Flip 要送 Appear 與 Apply。
> - 結論：兩個 Flip 都漏送。Adjust 與 Filter 正常；Replace 無法套用（出現「Discard changes?」，O-10）。
> - 另一個發現：Pexels 圖被記成 `used_stocks ["unsplash"]`，但表格只列 getty / unsplash，歸為不提報。

---

## 20. ISS-EVT-20 — Booleans sent as upper-case strings: apply_to_all "TRUE"/"FALSE" (also is_customize, pdrm_install)  ·  Class: Functional  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-103  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-103): ISS-EVT-20 Still reproduces on 20.20.0: BatchEdit_Feature_Apply still sends apply_to_all as upper-case TRUE. Batch Editing shortcut › 3 photos › Next › Crop & Rotate › Rotate › All › ✓ 16:44:40: {feature:crop_rotate, apply_to_all:TRUE, apply_to_all_count:1}. The same build's RC-a capture still sends is_customize FALSE (×5 on GenAI_Feature_Generate). Excerpt excerpts/ISS-EVT-20.txt. — R1 on 20.19.5 (S23): R-1xx / TC-103. log-check: apply_to_all "TRUE" ×1 / "FALSE" ×1, is_customize "FALSE" ×38 on GenAI_Feature_Generate and ×4 on GenAI_Result_Save, pdrm_install "TRUE" ×3 on SavePage_Xpromo_Appear: the same serializer habit, one card. S4: analysis tools that compare case-sensitively split the values. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Batch Editing: Tracking: apply_to_all sent as "TRUE" / "FALSE", sheet lists true / false
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「Batch Editing」 on the Launcher
4. Select 3 photos
5. Tap Next
6. Tap 「Crop & Rotate」
7. Tap Rotate
8. Tap 「All」
9. Tap ✓
10. Check the result

Result:
BatchEdit_Feature_Apply sends apply_to_all "TRUE" (and "FALSE" without All); the sheet lists true / false.
摘要：apply_to_all 送成大寫 TRUE／FALSE，試算表為 true／false。
{20.20.0_evt20_upper_case_booleans.jpg} {20.20.0_evt20_upper_case_booleans_log.txt}

Expect Result:
apply_to_all is sent as true / false, lower case as in the sheet (likewise is_customize and pdrm_install).
摘要：apply_to_all 應為小寫 true／false（is_customize、pdrm_install 亦同）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Batch Edit tab, row 8 (BatchEdit_Feature_Apply apply_to_all = true / false) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), GenAI tab, row 2 (GenAI_Feature_Generate is_customize = true / false) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/20_ISS-EVT-20/`

**中文（閱讀用，不會送出）：**
> 標題：布林值以大寫字串送出：apply_to_all "TRUE"/"FALSE"（is_customize、pdrm_install 亦同）
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Batch Editing」
> 4. 選取 3 張照片
> 5. 點 Next
> 6. 點「Crop & Rotate」
> 7. 點 Rotate
> 8. 點「All」
> 9. 點 ✓
> 10. 檢查結果
>
> 結果：BatchEdit_Feature_Apply 送出 apply_to_all "TRUE"（未選 All 時為 "FALSE"）；試算表所列為 true / false。見截圖與 log 摘錄。
>
> 預期結果：apply_to_all 應如試算表以小寫 true / false 送出（is_customize 與 pdrm_install 亦同）。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Batch Edit tab 第 8 列（BatchEdit_Feature_Apply apply_to_all = true / false）；GenAI tab 第 2 列（GenAI_Feature_Generate is_customize = true / false）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Batch Editing › 3 張 › Crop & Rotate › Rotate › All › ✓（16:44:40）：BatchEdit_Feature_Apply 仍送 apply_to_all "TRUE"；同版 is_customize 仍送 "FALSE"。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 全程 log 檢查：布林值被送成大寫字串。
> - `apply_to_all`："TRUE" 1 次、"FALSE" 1 次。
> - `is_customize`：`GenAI_Feature_Generate` 上 "FALSE" 38 次，`GenAI_Result_Save` 上 4 次。
> - `pdrm_install`："TRUE" 3 次（`SavePage_Xpromo_Appear`）。
> - 結論：同一個序列化習慣，合成一張 S4：用大小寫敏感的分析工具會把值拆成兩種。

---

## 21. ISS-EVT-21 — Camera: one photo sends Photo_Result_Save twice, used_features as a string  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-110  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-110): ISS-EVT-21 Still reproduces on 20.20.0: one camera shot still sends Photo_Result_Save twice in the same ms, each used_features a plain string. Camera › Filter › Vibrant 02 › Makeup › Lipstick Coral 01 › shutter: 16:45:46.037 Camera_Shutter_Tap ×1; .040 Photo_Result_Save {used_features:camera_filter}; .041 Photo_Result_Save {used_features:camera_reshape}; 16:45:50.984 Camera_Result_Save {used_features:[7 items], used_filters and used_makeup_lipstick still strings}. Excerpt excerpts/ISS-EVT-21.txt. — R1 on 20.19.5 (S23): R-1xx / TC-110. 16:36:19 Camera_Shutter_Tap once; Photo_Result_Save {used_features:"camera_filter"} and {used_features:"camera_reshape"} the same ms; 16:36:24 Camera_Result_Save {used_features:[…7 items], used_filters:"ca73…" (string), used_makeup_lipstick:"lipstick_color_coral_01" (string)} — the sheet writes those two as [$id] arrays (minor, same family). Beautify defaults count as used without being touched (not filed). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Camera: Tracking: one shot sends Photo_Result_Save twice, each used_features a single string
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「Camera」 on the Launcher
4. Tap Filter
5. Tap 「Vibrant 02」
6. Tap Makeup
7. Tap Lipstick 「Coral 01」
8. Tap the shutter
9. Check the result

Result:
One shot sends Photo_Result_Save twice (used_features "camera_filter" and "camera_reshape"), each a plain string.
摘要：拍一張照片送出兩次 Photo_Result_Save，used_features 各為單一字串。
{20.20.0_evt21_camera_double_save_1.jpg} {20.20.0_evt21_camera_double_save_2.jpg} {20.20.0_evt21_camera_double_save_log.txt}

Expect Result:
One shot sends one Photo_Result_Save (plus Camera_Result_Save) with used_features as an array of every feature used.
摘要：拍一張只應送一次 Photo_Result_Save，used_features 為陣列。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Camera tab, row 3 (Camera_Result_Save note: Android sends Photo_Result_Save and Camera_Result_Save) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Photo (Edit room) tab, row 22 (Photo_Result_Save used_features = [$feature_name]) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/21_ISS-EVT-21/`

**中文（閱讀用，不會送出）：**
> 標題：Camera：拍一張照片送出兩次 Photo_Result_Save，且 used_features 為字串
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Camera」
> 4. 點 Filter
> 5. 點「Vibrant 02」
> 6. 點 Makeup
> 7. 點 Lipstick「Coral 01」
> 8. 點快門
> 9. 檢查結果
>
> 結果：拍一張照片送出兩次 Photo_Result_Save（used_features 分別為 "camera_filter" 與 "camera_reshape"），且各為單純字串。見截圖與 log 摘錄。
>
> 預期結果：拍一張照片應只送出一次 Photo_Result_Save（外加 Camera_Result_Save），used_features 為包含所有使用功能的陣列。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Camera tab 第 3 列（Camera_Result_Save 備註：Android 會送 Photo_Result_Save 與 Camera_Result_Save）；Photo (Edit room) tab 第 22 列（Photo_Result_Save used_features = [$feature_name]）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Camera › Vibrant 02 › Lipstick Coral 01 › 拍照（16:45:46）：同一毫秒送出 2 次 Photo_Result_Save，used_features 分別是字串 camera_filter 與 camera_reshape。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 用 Camera 拍一張照片。
> - `Camera_Shutter_Tap` 只有 1 次，但 `Photo_Result_Save` 同一毫秒送了兩次（`used_features:"camera_filter"` 與 `"camera_reshape"`，都是字串）。
> - 5 秒後 `Camera_Result_Save` 的 `used_filters:"ca73…"`、`used_makeup_lipstick:"lipstick_color_coral_01"` 也是字串；表格寫成 `[$id]` 陣列（次要，同類）。
> - 結論：一張照片多送一個 `Photo_Result_Save`，且 `used_features` 應為陣列卻是字串。
> - Beautify 預設值被算成「已使用」（沒有動過），未提報。

---

## 22. ISS-EVT-22 — Video room: Video_Result_Save video_duration is in milliseconds  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-111  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-111): ISS-EVT-22 Still reproduces on 20.20.0: Video_Result_Save still sends video_duration in milliseconds. My Artwork › Recent › Video › 「Spooky Night」 (00:10 Image to Video result from RC-a) › Save & Share › Add Sticker › smiley › Export 16:55:25: Video_Result_Save {video_duration:10042, used_features:[sticker], used_animated_stickers:[tw_cartoon_smile], from:Artwork} for a 10-second video (sheet: whole seconds, 10). Excerpt excerpts/ISS-EVT-22.txt. — R1 on 20.19.5 (S23): R-1xx / TC-111. Export 16:40:00 Video_Result_Save {used_features:["text","sticker","music"], …, video_duration:"4767", from:"Artwork"}. Spec string quoted from the sheet note. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Video Editing: Tracking: Video_Result_Save video_duration is milliseconds ("10042"), not seconds
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「AI Photos」 tab
4. Tap 「My Artwork」
5. Tap 「Video」
6. Tap the 10-second 「Spooky Night」 video result
7. Tap 「Add Sticker」 on Save & Share
8. Add a sticker
9. Tap Export
10. Check the result

Result:
Video_Result_Save sends video_duration "10042" for a 10-second video (milliseconds).
摘要：10 秒影片的 video_duration 送成 10042（毫秒）。
{20.20.0_evt22_video_duration_ms_1.jpg} {20.20.0_evt22_video_duration_ms_2.jpg} {20.20.0_evt22_video_duration_ms_3.jpg} {20.20.0_evt22_video_duration_ms_log.txt}

Expect Result:
video_duration is the whole number of seconds ("10" for ten seconds), as the sheet says.
摘要：video_duration 應為整數秒數（10 秒記 10）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Video tab, row 11 (Video_Result_Save video_duration: 「只帶數字, 五秒就記 "5", 整數型別」) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/22_ISS-EVT-22/`

**中文（閱讀用，不會送出）：**
> 標題：影片編輯室：Video_Result_Save 的 video_duration 單位是毫秒
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「My Artwork」
> 5. 點「Video」
> 6. 點 10 秒的「Spooky Night」影片結果
> 7. 在 Save & Share 點「Add Sticker」
> 8. 加入一個貼圖
> 9. 點 Export
> 10. 檢查結果
>
> 結果：10 秒的影片，Video_Result_Save 送出 video_duration "10042"（毫秒）。見截圖與 log 摘錄。
>
> 預期結果：video_duration 應如試算表所述為整數秒數（十秒記 "10"）。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Video tab 第 11 列（Video_Result_Save video_duration：「只帶數字, 五秒就記 "5", 整數型別」）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** My Artwork › Video › 10 秒的「Spooky Night」（RC-a 產生）› Save & Share › Add Sticker › 笑臉 › Export（16:55:25）：Video_Result_Save 送 video_duration "10042"（毫秒），應為 10。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Video room 匯出影片。
> - `Video_Result_Save` 送 `{used_features:["text","sticker","music"], …, video_duration:"4767", from:"Artwork"}`。
> - 表格預期：`video_duration` 依表格備註的單位（非毫秒）。
> - 結論：`video_duration` 是毫秒（4767 ms ≈ 4.8 秒）。

---

## 23. ISS-EVT-23 — Monetize_Subscription_Appear never carries iap_layout, and no sku outside the sale popup  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-130  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-130): ISS-EVT-23 Still reproduces on 20.20.0: Monetize_Subscription_Appear still carries no iap_layout from any entry and no sku from the Launcher crown, Mine, Settings or feature paywalls. Crown 16:34:03 {feature:launcher, room:launcher, from:Launcher_IAPicon}; Mine 「Upgrade Now」 16:36:43 {feature:mine_tab, room:mine_credit, from:mine_tab}; only the new launch sale popup (16:22:10, feature sale_promo_popup) carries sku annual_subscription_20261106_100credits, still no iap_layout. ISS-EVT-24 Still reproduces on 20.20.0: crown › × › Settings › Image Quality Settings › Ultra HD › 「Use Ultra HD」 16:40:07 {feature:hight_quality, room:launcher, from:Launcher_IAPicon} (stale from of the crown tap 16:39:08). Excerpts excerpts/ISS-EVT-23.txt, excerpts/ISS-EVT-24.txt. — R1 on 20.19.5 (S23): R-10x / TC-130; the same on every paywall line of TC-131, TC-133, TC-078 and the R1-f purchase paths (37 Subscription_Appear lines in the run, none with either param). S2: the page layout A/B and SKU cannot be told apart in analytics. sku's sheet description reads 「BF sale」, so sku may be meant only on sale pages: the reviewer may drop the sku half and keep iap_layout. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Premium page: Tracking: Monetize_Subscription_Appear has no iap_layout from any entry, sku only on the sale popup
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the crown icon on the Launcher
4. Check the Monetize_Subscription_Appear line
5. Tap ✕
6. Tap Mine
7. Tap 「Upgrade Now」
8. Check the result

Result:
Monetize_Subscription_Appear has no iap_layout from any entry, and no sku from the crown, Mine or feature paywalls.
摘要：所有入口都沒有 iap_layout；皇冠、Mine 與功能付費牆也沒有 sku。
{20.20.0_evt23_subscription_appear_no_layout_1.jpg} {20.20.0_evt23_subscription_appear_no_layout_2.jpg} {20.20.0_evt23_subscription_appear_no_layout_log.txt}

Expect Result:
Monetize_Subscription_Appear carries iap_layout = the page layout shown, and sku = the plan offered.
摘要：Monetize_Subscription_Appear 應帶 iap_layout 與 sku。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Monetize_Subscription tab, row 69 (Monetize_Subscription_Appear iap_layout values) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Monetize_Subscription tab, row 66 (Monetize_Subscription_Appear sku = $sku_id) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/23_ISS-EVT-23/`

**中文（閱讀用，不會送出）：**
> 標題：Monetize_Subscription_Appear 在任何入口都不帶 iap_layout（特賣彈窗以外也沒有 sku）
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的皇冠圖示
> 4. 檢查 Monetize_Subscription_Appear 那一行
> 5. 點 ✕
> 6. 點 Mine
> 7. 點「Upgrade Now」
> 8. 檢查結果
>
> 結果：所有入口的 Monetize_Subscription_Appear 都沒有 iap_layout；Launcher 皇冠、Mine 與各功能付費牆也沒有 sku（只有新的特賣彈窗帶 sku）。見截圖與 log 摘錄。
>
> 預期結果：Monetize_Subscription_Appear 應帶有 iap_layout = 所顯示的頁面版型，以及 sku = 所提供的方案。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Monetize_Subscription tab 第 69 列（Monetize_Subscription_Appear iap_layout 值）；Monetize_Subscription tab 第 66 列（Monetize_Subscription_Appear sku = $sku_id）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Launcher 皇冠（16:34:03）、Mine「Upgrade Now」（16:36:43）的 Monetize_Subscription_Appear 都沒有 iap_layout，也沒有 sku；20.20.0 新的特賣彈窗（16:22:10，feature sale_promo_popup）帶 sku，但仍沒有 iap_layout。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在各個入口開付費牆（TC-130、131、133、078 以及 R1-f 購買流程）。
> - 整輪共 37 筆 `Monetize_Subscription_Appear`，沒有一筆帶 `iap_layout`，也沒有 `sku`。
> - 表格預期：要帶這兩個參數。
> - 結論：無法在分析上分辨頁面版型 A/B 與 SKU，定為 S2。
> - `sku` 在表格的說明是「BF sale」，可能只該在特賣頁出現；reviewer 可以去掉 `sku`、只留 `iap_layout`。

---

## 24. ISS-EVT-24 — Settings Ultra HD paywall: room "launcher", feature "hight_quality", from left over from the Launcher  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-130  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-130): ISS-EVT-23 Still reproduces on 20.20.0: Monetize_Subscription_Appear still carries no iap_layout from any entry and no sku from the Launcher crown, Mine, Settings or feature paywalls. Crown 16:34:03 {feature:launcher, room:launcher, from:Launcher_IAPicon}; Mine 「Upgrade Now」 16:36:43 {feature:mine_tab, room:mine_credit, from:mine_tab}; only the new launch sale popup (16:22:10, feature sale_promo_popup) carries sku annual_subscription_20261106_100credits, still no iap_layout. ISS-EVT-24 Still reproduces on 20.20.0: crown › × › Settings › Image Quality Settings › Ultra HD › 「Use Ultra HD」 16:40:07 {feature:hight_quality, room:launcher, from:Launcher_IAPicon} (stale from of the crown tap 16:39:08). Excerpts excerpts/ISS-EVT-23.txt, excerpts/ISS-EVT-24.txt. — R1 on 20.19.5 (S23): R-10x / TC-130 step 2. 16:49:17 {"feature":"hight_quality","room":"launcher","from":"Launcher_IAPicon"}; the crown paywall a minute earlier set that from. The feature list has "settings" but no image-quality value, and "hight" is misspelt. The only Settings paywall found: 「Remove AIGC Watermark」 toggles for Free with no paywall and no event (O-12, not filed). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Settings: Tracking: Ultra HD paywall logs room "launcher", feature "hight_quality", stale from Launcher_IAPicon
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the crown icon on the Launcher
4. Tap ✕
5. Tap the Settings gear
6. Tap 「Image Quality Settings」
7. Tap 「Ultra HD」
8. Tap 「Use Ultra HD」
9. Check the result

Result:
The Settings paywall logs room "launcher", feature "hight_quality" and from "Launcher_IAPicon" (from the page before).
摘要：設定頁付費牆記成 room launcher、feature hight_quality。
{20.20.0_evt24_settings_paywall_room_1.jpg} {20.20.0_evt24_settings_paywall_room_2.jpg} {20.20.0_evt24_settings_paywall_room_log.txt}

Expect Result:
The Settings paywall sends room = "settings", feature = "settings" (or the image-quality feature), and no stale from.
摘要：設定頁付費牆 room 應為 settings，feature 正確拼寫，from 不應沿用前頁。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Monetize_Subscription tab, row 11 (Monetize_Subscription_Appear room = settings) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/24_ISS-EVT-24/`

**中文（閱讀用，不會送出）：**
> 標題：設定頁 Ultra HD 付費牆：room 為 "launcher"、feature 為 "hight_quality"，from 沿用 Launcher 的值
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的皇冠圖示
> 4. 點 ✕
> 5. 點設定齒輪
> 6. 點「Image Quality Settings」
> 7. 點「Ultra HD」
> 8. 點「Use Ultra HD」
> 9. 檢查結果
>
> 結果：設定頁付費牆記錄 room "launcher"、feature "hight_quality"，from 為 "Launcher_IAPicon"（沿用前一頁）。見截圖與 log 摘錄。
>
> 預期結果：設定頁付費牆應送 room = "settings"、feature = "settings"（或畫質對應的功能名稱），且不應沿用舊的 from。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Monetize_Subscription tab 第 11 列（Monetize_Subscription_Appear room = settings）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 皇冠 › × › Settings › Image Quality Settings › Ultra HD ›「Use Ultra HD」（16:40:07）：仍送 feature "hight_quality"、room "launcher"、from "Launcher_IAPicon"（沿用 16:39:08 點皇冠的 from）。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Settings 開 Ultra HD 的付費牆（TC-130 步驟 2）。
> - app 送 `{"feature":"hight_quality","room":"launcher","from":"Launcher_IAPicon"}`。
> - `from` 是一分鐘前點皇冠付費牆留下的舊值；`feature` 的值 `hight_quality` 拼錯（hight），表格的 feature 清單只有 `settings`，沒有畫質值。
> - 結論：`room`、`feature`、`from` 都不對。
> - 另：Settings 唯一找到的付費牆只有這個；「Remove AIGC Watermark」對 Free 直接切換、沒有付費牆也沒有事件（O-12，未提報）。

---

## 25. ISS-EVT-25 — AI Enhance paywall: iap_trigger_by "PaidStyleApplied", not "Paid style applied"  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-131  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-131): ISS-EVT-25 Still reproduces on 20.20.0: the AI Enhance paywall still sends iap_trigger_by PaidStyleApplied, not Paid style applied. Edit › portrait › Enhance › AI Enhance › Got it › Standard › Enhance › ✓ 16:42:38: Monetize_Subscription_Appear {feature:ai_enhance_editing_room, iap_trigger_by:PaidStyleApplied, room:photo, from:EditRoom}; the Edit Agent paywall in the same capture sends Paid style applied. No credits spent (paywall closed with ×). Excerpt excerpts/ISS-EVT-25.txt. — R1 on 20.19.5 (S23): R-10x / TC-131. 16:56:03 {"feature":"ai_enhance_editing_room","iap_trigger_by":"PaidStyleApplied","room":"photo","from":"EditRoom"}; AI Removal (16:54:13), AI Exposure, Filter and Sticker paywalls send "Paid style applied". Also at 16:10:07 (R1-c). Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] AI Enhance: Tracking: paywall sends iap_trigger_by "PaidStyleApplied", not "Paid style applied"
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap 「Edit」 on the Launcher
4. Import a portrait photo
5. Tap 「Enhance」
6. Tap 「AI Enhance」
7. Tap 「Got it」
8. Tap 「Standard」
9. Tap 「Enhance」
10. Tap ✓
11. Check the result

Result:
The AI Enhance paywall sends iap_trigger_by "PaidStyleApplied" (feature ai_enhance_editing_room).
摘要：AI Enhance 付費牆的 iap_trigger_by 為 PaidStyleApplied。
{20.20.0_evt25_iap_trigger_paidstyleapplied_1.jpg} {20.20.0_evt25_iap_trigger_paidstyleapplied_2.jpg} {20.20.0_evt25_iap_trigger_paidstyleapplied_log.txt}

Expect Result:
iap_trigger_by = "Paid style applied", as every other paywall in the edit room sends.
摘要：iap_trigger_by 應為 Paid style applied。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Monetize_Subscription tab, row 141 (Monetize_Subscription_Appear iap_trigger_by = Paid style applied) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/25_ISS-EVT-25/`

**中文（閱讀用，不會送出）：**
> 標題：AI Enhance 付費牆：iap_trigger_by 為 "PaidStyleApplied"，而非 "Paid style applied"
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Edit」
> 4. 匯入一張人像照片
> 5. 點「Enhance」
> 6. 點「AI Enhance」
> 7. 點「Got it」
> 8. 點「Standard」
> 9. 點「Enhance」
> 10. 點 ✓
> 11. 檢查結果
>
> 結果：AI Enhance 付費牆送出 iap_trigger_by "PaidStyleApplied"（feature 為 ai_enhance_editing_room）。見截圖與 log 摘錄。
>
> 預期結果：iap_trigger_by 應為 "Paid style applied"，與編輯室其他所有付費牆一致。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Monetize_Subscription tab 第 141 列（Monetize_Subscription_Appear iap_trigger_by = Paid style applied）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Edit › 人像 › Enhance › AI Enhance › Standard › Enhance › ✓（16:42:38）：付費牆仍送 iap_trigger_by "PaidStyleApplied"；同一份 log 裡 Edit Agent 付費牆送 "Paid style applied"。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 AI Enhance 套用付費風格，出現付費牆。
> - app 送 `{"feature":"ai_enhance_editing_room","iap_trigger_by":"PaidStyleApplied","room":"photo","from":"EditRoom"}`。
> - 表格預期：`iap_trigger_by` 為 "Paid style applied"（有空格）。
> - 結論：只有 AI Enhance 的值寫成 `PaidStyleApplied`；AI Removal、AI Exposure、Filter、Sticker 的付費牆都正確送 "Paid style applied"。R1-c 也出現過。

---

## 26. ISS-EVT-26 — Swipe Collage paywalls send from "collage"  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-133  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-133): ISS-EVT-26 Still reproduces on 20.20.0: the Swipe Collage paywall still sends from collage instead of the room's entry. Launcher top banner 「Swipe Collages」 (16:48:53 Launcher_TopBanner_Tap, SwipeCollage_Room_Appear {from:Launcher_TopBanner}) › Year-end Recap › premium 10-photo template › Use Template › Background › Texture › crown texture 16:49:48: Monetize_Subscription_Appear {feature:swipe_collage, from:collage, used_swipe_collage:background, iap_trigger_by:Paid style applied, room:collage}. Paywall closed with ×. Excerpt excerpts/ISS-EVT-26.txt. — R1 on 20.19.5 (S23): R-10x / TC-133. Room entered from the top banner (SwipeCollage_Room_Appear from "Launcher_TopBanner"). Paywalls 17:04:43 background, 17:06:30 stickers, 17:07:38 frame, 17:08:10 template: all from "collage" (×4 in log-check); used_swipe_collage values pass. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Swipe Collage: Tracking: every paywall sends from "collage", not the room's entry (Launcher_TopBanner)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「Swipe Collages」 top banner on the Launcher
4. Tap 「Year-end Recap」
5. Tap a premium 10-photo template
6. Tap 「Use Template」
7. Tap 「Background」
8. Tap 「Texture」
9. Tap a crown texture
10. Check the result

Result:
Monetize_Subscription_Appear from Swipe Collage sends from "collage", not one of the sheet's from values.
摘要：Swipe Collage 付費牆的 from 為 collage，不在試算表清單中。
{20.20.0_evt26_swipe_collage_from_1.jpg} {20.20.0_evt26_swipe_collage_from_2.jpg} {20.20.0_evt26_swipe_collage_from_3.jpg} {20.20.0_evt26_swipe_collage_from_log.txt}

Expect Result:
from = the entry of the Swipe Collage room (here Launcher_TopBanner), a value from the sheet's list.
摘要：from 應為進入 Swipe Collage 的入口（此例 Launcher_TopBanner）。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Monetize_Subscription tab, row 16 (Monetize_Subscription_Appear from values (rows 16–33)) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/26_ISS-EVT-26/`

**中文（閱讀用，不會送出）：**
> 標題：Swipe Collage 付費牆的 from 都送成 "collage"
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Swipe Collages」top banner
> 4. 點「Year-end Recap」
> 5. 點一個付費的 10 張照片模板
> 6. 點「Use Template」
> 7. 點「Background」
> 8. 點「Texture」
> 9. 點一個皇冠材質
> 10. 檢查結果
>
> 結果：Swipe Collage 的 Monetize_Subscription_Appear 送出 from "collage"，不是試算表所列的 from 值之一。見截圖與 log 摘錄。
>
> 預期結果：from 應為進入 Swipe Collage 房間的入口（此例為 Launcher_TopBanner），且為試算表清單中的值。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Monetize_Subscription tab 第 16 列（Monetize_Subscription_Appear from 值（第 16–33 列））（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** 從 Launcher 頂部 banner「Swipe Collages」進入（SwipeCollage_Room_Appear from Launcher_TopBanner）› Year-end Recap › 付費模板 › Background › Texture › 皇冠材質（16:49:48）：付費牆仍送 from "collage"。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 從上方 banner 進 Swipe Collage（`SwipeCollage_Room_Appear` 的 from 是 `Launcher_TopBanner`，正常），依序觸發背景、貼圖、邊框、模板的付費牆。
> - 四個付費牆的 `from` 全部是 "collage"。
> - 表格預期：from 應反映 Swipe Collage 自己的入口，不是 "collage"。
> - 結論：Swipe Collage 付費牆的 `from` 錯誤。`used_swipe_collage` 的值正常。

---

## 27. ISS-EVT-27 — Credit center sends no CreditCenter_View_Appear and no CreditCenter_Task_Claim  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-143  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-143): ISS-EVT-27 Still reproduces on 20.20.0: opening the credit center and earning a task still log no CreditCenter line (0 CreditCenter_* in the capture). Mine › credit-center icon (go_task_center_btn) 16:52:39: no CreditCenter_View_Appear; daily Claim (+3, 1864 → 1867) sends only Credit_Free_Claim {from:credit_center} 16:53:06 (as on R1); 「Earn」 on 「Visit our YouTube」 › YouTube opened › Back: +2 credited (1867 → 1869), no CreditCenter_Task_Claim. Excerpt excerpts/ISS-EVT-27.txt. — R1 on 20.19.5 (S23): R-1xx / TC-143. Opened twice (17:16:40, 17:17:45, TaskCenterActivity resumed). Tasks: YouTube 8 → 10, Instagram 10 → 12, Share Artwork 12 → 13, Invite Friends 13 → 15. Excerpt = every [PHD-A] line of the window except the Launcher shortcut burst. The daily Claim on the same page sends Credit_Free_Claim from "credit_center" (TC-142). Share Artwork / Invite Friends pay out on a cancelled share sheet (O-11, not filed). S2: the whole credit-center funnel is missing. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Credit Center: Tracking: no CreditCenter_View_Appear on open and no CreditCenter_Task_Claim for credited tasks
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap Mine
4. Tap the credit-center icon
5. Tap 「Earn」 on 「Visit our YouTube」
6. Tap Back to return to PhotoDirector
7. Check the result

Result:
Opening the credit center and earning the YouTube task (+2 credited) log no CreditCenter line at all.
摘要：開啟任務中心與領取任務點數都沒有任何 CreditCenter 事件。
{20.20.0_evt27_credit_center_no_events_1.jpg} {20.20.0_evt27_credit_center_no_events_2.jpg} {20.20.0_evt27_credit_center_no_events_3.jpg} {20.20.0_evt27_credit_center_no_events_log.txt}

Expect Result:
Opening sends CreditCenter_View_Appear; each credited task sends CreditCenter_Task_Claim with its task_type.
摘要：開啟應送 View_Appear，每個任務應送 Task_Claim。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Credit tab, row 6 (CreditCenter_View_Appear) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Credit tab, row 7 (CreditCenter_Task_Claim task_type = invite_friend / share_artwork / follow_ig / follow_yt) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/27_ISS-EVT-27/`

**中文（閱讀用，不會送出）：**
> 標題：Credit center 沒有送出 CreditCenter_View_Appear，也沒有 CreditCenter_Task_Claim
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Mine
> 4. 點 credit-center 圖示
> 5. 點「Visit our YouTube」的「Earn」
> 6. 點返回回到 PhotoDirector
> 7. 檢查結果
>
> 結果：開啟 credit center 並完成 YouTube 任務（入帳 +2）時，完全沒有任何 CreditCenter 紀錄。見截圖與 log 摘錄。
>
> 預期結果：開啟時應送出 CreditCenter_View_Appear；每個入帳的任務應送出帶有 task_type 的 CreditCenter_Task_Claim。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Credit tab 第 6 列（CreditCenter_View_Appear）；Credit tab 第 7 列（CreditCenter_Task_Claim task_type = invite_friend / share_artwork / follow_ig / follow_yt）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Mine › credit-center 圖示（16:52:39）沒有 CreditCenter_View_Appear；每日 Claim（+3）只送 Credit_Free_Claim；「Visit our YouTube」Earn › 返回後入帳 +2，沒有 CreditCenter_Task_Claim。整份 log 沒有任何 CreditCenter_*。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 在 Launcher 開 Credit center（共兩次），完成 YouTube、Instagram、Share Artwork、Invite Friends 任務領點數。
> - 點數 8 → 10、10 → 12、12 → 13、13 → 15，但 log 裡沒有 `CreditCenter_View_Appear`，也沒有 `CreditCenter_Task_Claim`。
> - 同頁每日 Claim 有送 `Credit_Free_Claim`（from "credit_center"，TC-142 正常）。
> - 結論：Credit center 整個漏斗缺事件，定為 S2。
> - 補充：Share Artwork / Invite Friends 在分享視窗取消後仍給點數（O-11，未提報）。

---

## 28. ISS-EVT-28 — VIP Benefit page sends only VIPBenefit_View (once per launch): no Item_Appear, Scroll or Item_Tap  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-150  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-150): ISS-EVT-28 Still reproduces on 20.20.0 (Premium via 「Set to subscriber」, Mine 「Hello VIP!」): the VIP Benefit page still sends only VIPBenefit_View, once per app launch (16:29:51, 16:32:06 after relaunches; the second Mine open at 16:32:4x sent none); no VIPBenefit_Item_Appear, VIPBenefit_Scroll or VIPBenefit_Item_Tap in the whole capture. Scrolled to the bottom, tapped the 「AI Creative Studio」 banner (only [setCurFrom] vip_benefit_page 16:32:32), Back, 「View more features」: nothing. Excerpt excerpts/ISS-EVT-28.txt. — R1 on 20.19.5 (S23): R-1xx / TC-150 (R1-e, Premium by the debug switch). 17:22:43 VIPBenefit_View; second open 17:23:18 sends only Credit_View_Appear; scroll ×2, AI Creative Studio banner (only [setCurFrom] vip_benefit_page), 「View more features」 (only a Launcher_Shortcut_Appear burst). No VIPBenefit_Item_* line in any PHD log on this computer. S2: the benefit page funnel is missing. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Mine: Tracking: VIP Benefit page sends no VIPBenefit_Item_Appear, VIPBenefit_Scroll or VIPBenefit_Item_Tap
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Turn 「Set to subscriber」 on in the About debug dialog
4. Tap Mine
5. Scroll the VIP Benefit page to the bottom
6. Tap the 「AI Creative Studio」 banner
7. Tap Back
8. Tap 「View more features」
9. Check the result

Result:
Only VIPBenefit_View is sent (once per app launch); no Item_Appear, Scroll or Item_Tap at any step.
摘要：VIP 頁只送 View（每次啟動一次），沒有 Item_Appear、Scroll、Item_Tap。
{20.20.0_evt28_vip_benefit_events_1.jpg} {20.20.0_evt28_vip_benefit_events_2.jpg} {20.20.0_evt28_vip_benefit_events_3.jpg} {20.20.0_evt28_vip_benefit_events_4.jpg} {20.20.0_evt28_vip_benefit_events_log.txt}

Expect Result:
VIPBenefit_View on each open, VIPBenefit_Item_Appear per item shown, VIPBenefit_Scroll, and VIPBenefit_Item_Tap per tap.
摘要：應送 View、Item_Appear、Scroll 與 Item_Tap。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Premium (Set to subscriber ON)
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Others(MX) tab, row 11 (VIPBenefit_View / _Scroll / _Item_Appear / _Item_Tap (rows 11–15)) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/28_ISS-EVT-28/`

**中文（閱讀用，不會送出）：**
> 標題：VIP Benefit 頁只送出 VIPBenefit_View（每次啟動一次）：沒有 Item_Appear、Scroll 或 Item_Tap
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 在 About debug 對話框開啟「Set to subscriber」
> 4. 點 Mine
> 5. 將 VIP Benefit 頁捲到最底
> 6. 點「AI Creative Studio」banner
> 7. 點返回
> 8. 點「View more features」
> 9. 檢查結果
>
> 結果：只送出 VIPBenefit_View（每次啟動 app 一次）；任何步驟都沒有 Item_Appear、Scroll 或 Item_Tap。見截圖與 log 摘錄。
>
> 預期結果：每次開啟都應送 VIPBenefit_View、每個顯示的項目送 VIPBenefit_Item_Appear、捲動送 VIPBenefit_Scroll、每次點擊送 VIPBenefit_Item_Tap。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Premium 帳號（Set to subscriber 已開啟）。Spec Link：【2026 NEW】PHDM Event 試算表，Others(MX) tab 第 11 列（VIPBenefit_View / _Scroll / _Item_Appear / _Item_Tap（第 11–15 列））（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Premium 下 VIP Benefit 頁只送 VIPBenefit_View，20.20.0 變成每次啟動送一次（16:29:51、16:32:06）；捲到底、點 AI Creative Studio banner、返回、「View more features」都沒有 Item_Appear／Scroll／Item_Tap。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 用 Premium 帳號（debug 開關）開 VIP Benefit 頁。
> - 只有第一次開頁送 `VIPBenefit_View`；第二次開頁只送 `Credit_View_Appear`。
> - 捲動 2 次、點 AI Creative Studio banner（只有 `[setCurFrom] vip_benefit_page`）、點「View more features」（只有 Launcher_Shortcut_Appear 那一波），都沒有 `VIPBenefit_Item_Appear` / `Scroll` / `Item_Tap`。
> - 這台電腦所有 PHD log 都沒有任何 `VIPBenefit_Item_*`。
> - 結論：VIP Benefit 頁的漏斗事件缺失，定為 S2。

---

## 29. ISS-EVT-29 — Credit page: Monetize_Credit_Appear carries no sku  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-141  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.202612161943 (recheck 2026-12-17, Pixel 8a)

> **QA note — not pasted into eBug.** Recheck 2026-12-17 on 20.20.0.v202612161943 (TR261216-0065 R2, Pixel 8a, runs/2026-12-17-recheck-20.20.0, TC-141): ISS-EVT-29 Still reproduces on 20.20.0: Monetize_Credit_Appear still carries no sku while Buy and Pay do. Image to Video shortcut › Continue › credit (+) 16:51:20 Monetize_Credit_Appear {from:image_to_video} (no sku); 50 credits › 「Get 50 Credits for NT$340」 16:51:40 Monetize_Credit_Buy {sku:phd_50_credit_freeuser}; Play test sheet cancelled (Back, 「No thanks」 on a Play promo) 16:52:06 Monetize_Credit_Pay {sku:phd_50_credit_freeuser, status:failed}. Nothing bought, balance 1864. Excerpt excerpts/ISS-EVT-29.txt. — R1 on 20.19.5 (S23): R-1xx / TC-141 (R1-f). Bought "50 Credits" NT$340.00 on the Google Play test card (user-approved), credits 11 → 61. Appear 08:49:24 {from:"image_to_video"}; Buy 08:49:43 and Pay 08:50:16 {sku:"phd_50_credit_freeuser"}. Which sku an Appear of a page with several packs should carry (the selected / default pack?) is for RD to confirm. Mixpanel identical.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] Credit page: Tracking: Monetize_Credit_Appear has no sku (Buy and Pay carry it)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「Image to Video」 shortcut on the Launcher
4. Tap the credit (+) icon
5. Check the Monetize_Credit_Appear line
6. Tap the 50 credits pack
7. Tap 「Get 50 Credits for NT$340」
8. Check the result

Result:
Monetize_Credit_Appear from image_to_video has no sku; Monetize_Credit_Buy and _Pay carry phd_50_credit_freeuser.
摘要：Monetize_Credit_Appear 沒有 sku，Buy 與 Pay 則有。
{20.20.0_evt29_credit_appear_no_sku_1.jpg} {20.20.0_evt29_credit_appear_no_sku_2.jpg} {20.20.0_evt29_credit_appear_no_sku_3.jpg} {20.20.0_evt29_credit_appear_no_sku_log.txt}

Expect Result:
Monetize_Credit_Appear carries sku = $sku_id, as the sheet lists.
摘要：Monetize_Credit_Appear 應帶 sku。

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Monetize_Credit tab, row 5 (Monetize_Credit_Appear sku = $sku_id) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261214_eBug_drafts_Event-Tracking-R1_20.20.0_images/29_ISS-EVT-29/`

**中文（閱讀用，不會送出）：**
> 標題：Credit 頁：Monetize_Credit_Appear 沒有帶 sku
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Image to Video」捷徑
> 4. 點 credit (+) 圖示
> 5. 檢查 Monetize_Credit_Appear 那一行
> 6. 點 50 credits 方案
> 7. 點「Get 50 Credits for NT$340」
> 8. 檢查結果
>
> 結果：來自 image_to_video 的 Monetize_Credit_Appear 沒有 sku；Monetize_Credit_Buy 與 _Pay 則帶有 phd_50_credit_freeuser。見截圖與 log 摘錄。
>
> 預期結果：Monetize_Credit_Appear 應如試算表所列，帶有 sku = $sku_id。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、已開 debug log（[PHD-A] 標籤）、Free 帳號。Spec Link：【2026 NEW】PHDM Event 試算表，Monetize_Credit tab 第 5 列（Monetize_Credit_Appear sku = $sku_id）（連結見英文原文）。
>
> 實際情況：
> - **20.20.0 重測（2026-12-17，Pixel 8a，仍重現）：** Image to Video › credit (+)（16:51:20）：Monetize_Credit_Appear 仍沒有 sku；Buy（16:51:40）與 Pay（取消 Play 測試付款，status failed）都帶 phd_50_credit_freeuser。沒有購買。
> - 以下為 R1（20.19.5，S23）紀錄：
> - 用 Google Play 測試卡（user 核准）買「50 Credits」NT$340，點數 11 → 61。
> - `Monetize_Credit_Appear` 只送 `{from:"image_to_video"}`，沒有 `sku`；之後的 Buy 與 Pay 有帶 `sku:"phd_50_credit_freeuser"`。
> - 表格預期：Appear 要帶 `sku`。
> - 結論：Appear 缺 `sku`。頁面有多個點數包時 Appear 該帶哪一個（選中或預設）需 RD 確認。

---

# Not raised (questions, observations, parts of rows and Blocked rows, for the record)

| Item | What was seen | Why not raised |
|---|---|---|
| TC-102 (2nd finding) | A Pexels stock photo is logged as Collage_Result_Save used_stocks ["unsplash"]. | The sheet lists only [getty] / [unsplash] for used_stocks, so "unsplash" may be the intended bucket for the free stock source (Unsplash was replaced by Pexels). A sheet question for PM, not a defect against the sheet. |
| TC-001 (residual) | 27 「param not in the sheet」 findings in the whole-run log-check. | Those not already in an entry are checker artefacts or sheet issues: Photo_User_Import's used_* / user_photo_* params (the sheet defines Photo_User_Import twice and says 「same as Photo_Result_Save」, which `log-check.ts` does not merge, Q-8; user_photo_portrait vs the sheet's user_photo_potrait is TC-090, Q-8); SwipeCollage_Room_Appear from (the sheet lists the values with no ParamName, Q-6); SavePage_Media_Tap social_media (the sheet row has no param, likely 「same as」 _Appear). UMA = Mixpanel 3420 = 3420 and the name rule pass. |
| TC-003, TC-011, TC-020, TC-041, TC-044, TC-048, TC-052, TC-053, TC-062, TC-090, TC-091, TC-112, TC-135, TC-140, TC-160, TC-162 | Fail (question) rows. | Not drafted in this batch (drafts limited to the defect rows by the orchestrator, 2026-12-15). Each row's Q-id and outcome: `runs/2026-12-14-r1/report.md` › Open questions. |
| O-1 | AI Removal 「Remove」 logs nothing (R1-a). | Folded into entry 16 (ISS-EVT-16). |
| O-2, O-3, O-16 | Generate_Status arrives late / reports another job's prompt / is sent with Generate. | Timing of status events; no sheet rule on when a status is sent. Kept for the next run. |
| O-4, O-15, O-17, O-18, O-19, O-20, O-21, O-22 | Rating dialog form, TC-080 row wording, purchase paths and Play sheet behaviour, Hair Color refill dialog, Replace More, Headshot status event, Glow Up / AI Art / packs. | Fixture or table facts, or already in a question row (TC-160 Q-12, TC-062, TC-053, TC-048). |
| O-5 | First Try-On download press may have saved with no event. | Unconfirmed (the viewer was still opening). |
| O-6 | Network Error during AI Creative Studio still charged and finished later. | Generation behaviour, not tracking; TC-052 (question) holds the tracking side. Needs its own check before filing. |
| O-7 | Response_Received succeed with "null" details and no reply shown. | Seen once; noted on entry 14. |
| O-8 | One Collage shortcut tap sent Launcher_Shortcut_Tap twice, 5 ms apart. | Seen once; recheck next run. |
| O-9 | Free user cannot apply AI Removal / AI Enhance / quick actions. | Product rule (Premium-only), not tracking. |
| O-10 | Collage Replace opens 「Discard changes?」 instead of replacing. | Possible picker bug outside tracking; not verified as a defect in this run. |
| O-11 | Share Artwork / Invite Friends tasks pay out on a cancelled share sheet. | Credit-center behaviour, not tracking; needs a PM ruling on what counts as done. |
| O-12 | 「Remove AIGC Watermark」 toggles for Free with no paywall or event. | No sheet row covers it; noted on entry 24. |
| O-13 | 「Restore Purchase」 sends no event and shows no feedback. | No sheet row for Restore. |
| O-14 | is_no_credit false on Hair Color although the balance was below the price. | Seen once; which state is meant is unclear. |
| O-23 | A plain relaunch sends Push_View_Click with no push params. | Seen on relaunches by adb; recheck with a launcher-icon launch before filing. |
| Blocked test-data (29) | TC-005, TC-016, TC-017, TC-018, TC-021, TC-022, TC-023, TC-024, TC-025, TC-026, TC-027, TC-045, TC-050, TC-055, TC-061, TC-063, TC-073, TC-074, TC-075, TC-076, TC-077, TC-079, TC-081, TC-096, TC-100, TC-137, TC-138, TC-142, TC-161 | Content not live on the Test server, credits, chats, no previous APK, no server push: reasons in `report.md` › Blocked. |
| Blocked question (1) | TC-095 | No 「Reuse」 control in My AI Artwork on 20.19.5. |
| Blocked observability (1) | TC-004 | No [PHD-A] line on the first launch after a clear until Test server is on (Q-11, Q-2). |

# Reconciliation against the report

45 Fail (29 defect, 16 question), 31 Blocked, 0 Not run, 23 observations (O-1 … O-23). 29 Fail (defect) rows → 29 entries; the run counts failed rows and this file counts defects, so the two numbers agree here only by the delta below.

### Delta

| Step | Change | Entries |
|---|---|---|
| Fail (defect) rows | 29 | 29 |
| TC-001 folded into entries 2, 10, 11, 17 (its residual not raised) | −1 | 28 |
| TC-130 split: iap_layout / sku (23) and the Settings paywall (24) | +1 | 29 |
| TC-102: flips drafted (19), Pexels bucket not raised | 0 | 29 |
| O-1 folded into entry 16 | 0 | 29 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-010 | Fail | defect | 1. ISS-EVT-01 |
| TC-014 | Fail | defect | 2. ISS-EVT-02 |
| TC-015 | Fail | defect | 3. ISS-EVT-03 |
| TC-019 | Fail | defect | 4. ISS-EVT-04 |
| TC-032 | Fail | defect | 5. ISS-EVT-05 |
| TC-042 | Fail | defect | 6. ISS-EVT-06 |
| TC-046 | Fail | defect | 7. ISS-EVT-07 |
| TC-047 | Fail | defect | 8. ISS-EVT-08 |
| TC-049 | Fail | defect | 9. ISS-EVT-09 |
| TC-054 | Fail | defect | 10. ISS-EVT-10 |
| TC-060 | Fail | defect | 11. ISS-EVT-11 |
| TC-070 | Fail | defect | 12. ISS-EVT-12 |
| TC-071 | Fail | defect | 13. ISS-EVT-13 |
| TC-072 | Fail | defect | 14. ISS-EVT-14 |
| TC-078 | Fail | defect | 15. ISS-EVT-15 |
| TC-092 | Fail | defect | 16. ISS-EVT-16 |
| TC-093 | Fail | defect | 17. ISS-EVT-17 |
| TC-094 | Fail | defect | 18. ISS-EVT-18 |
| TC-102 | Fail | defect | 19. ISS-EVT-19 (flips); Pexels part not raised |
| TC-103 | Fail | defect | 20. ISS-EVT-20 |
| TC-110 | Fail | defect | 21. ISS-EVT-21 |
| TC-111 | Fail | defect | 22. ISS-EVT-22 |
| TC-130 | Fail | defect | 23. ISS-EVT-23 and 24. ISS-EVT-24 |
| TC-131 | Fail | defect | 25. ISS-EVT-25 |
| TC-133 | Fail | defect | 26. ISS-EVT-26 |
| TC-143 | Fail | defect | 27. ISS-EVT-27 |
| TC-150 | Fail | defect | 28. ISS-EVT-28 |
| TC-141 | Fail | defect | 29. ISS-EVT-29 |
| TC-001 | Fail | defect | folded into 2. ISS-EVT-02, 10. ISS-EVT-10, 11. ISS-EVT-11, 17. ISS-EVT-17; residual not raised |
| TC-003 | Fail | question | not drafted (Q-14) |
| TC-011 | Fail | question | not drafted (Q-7) |
| TC-020 | Fail | question | not drafted |
| TC-041 | Fail | question | not drafted (Q-8) |
| TC-044 | Fail | question | not drafted |
| TC-048 | Fail | question | not drafted |
| TC-052 | Fail | question | not drafted |
| TC-053 | Fail | question | not drafted |
| TC-062 | Fail | question | not drafted |
| TC-090 | Fail | question | not drafted (Q-8) |
| TC-091 | Fail | question | not drafted |
| TC-112 | Fail | question | not drafted |
| TC-135 | Fail | question | not drafted |
| TC-140 | Fail | question | not drafted |
| TC-160 | Fail | question | not drafted (Q-12) |
| TC-162 | Fail | question | not drafted (Q-3) |
| O-1 | observation | — | folded into 16. ISS-EVT-16 |
| O-2 | observation | — | not raised |
| O-3 | observation | — | not raised |
| O-4 | observation | — | not raised |
| O-5 | observation | — | not raised |
| O-6 | observation | — | not raised |
| O-7 | observation | — | not raised (noted on 14. ISS-EVT-14) |
| O-8 | observation | — | not raised |
| O-9 | observation | — | not raised |
| O-10 | observation | — | not raised |
| O-11 | observation | — | not raised |
| O-12 | observation | — | not raised (noted on 24. ISS-EVT-24) |
| O-13 | observation | — | not raised |
| O-14 | observation | — | not raised |
| O-15 | observation | — | not raised (table change) |
| O-16 | observation | — | not raised |
| O-17 | observation | — | not raised |
| O-18 | observation | — | not raised |
| O-19 | observation | — | not raised |
| O-20 | observation | — | not raised |
| O-21 | observation | — | not raised |
| O-22 | observation | — | not raised |
| O-23 | observation | — | not raised |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29 |

### Filing order

By severity, then run order: **23**, **27**, **28**, **1**, **2**, **3**, **4**, **5**, **6**, **7**, **8**, **9**, **10**, **11**, **12**, **13**, **14**, **15**, **16**, **17**, **18**, **19**, **21**, **22**, **24**, **25**, **26**, **29**, **20**. Nothing is filed until the review page's decisions come back.
