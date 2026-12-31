# Event tracking (Android) — eBug drafts, recheck on 20.19.7 build 202612231145

**Source:** spec-agent-v2 recheck runs of 2026-12-23 on TR261223-0016's build (PhotoDirector Mobile for Android 20.19.7.v202612231145, versionCode 90201970), Test Server, qa_log_check (UMA verdict sink, Mixpanel compared until 2026-12-31): `library/phd/event-tracking/android/runs/2026-12-23-recheck-20.19.7.1145-s23/` (Samsung Galaxy S23, real Premium subscriber, 16 rows) and `…-p8a/` (Google Pixel 8a, Free, 12 rows). The 28 rows are the R1/R2 failures rechecked. Tally after the KC answers, the user's rulings and the TC-096 re-read (2026-12-23): 21 Fail, 6 Pass, 1 Blocked; after the second KC round 19 Fail, 8 Pass, 1 Blocked.

**Filed by:** WILLY_WU · 4 eBugs PHA262026P0320 (ISS-EVT-30), PHA262026P0321 (ISS-EVT-31), PHA262026P0322 (ISS-EVT-32), PHA262026P0323 (ISS-EVT-33) (IF3 API) · TR261223-0016 · 2026-12-23 · `filed_bugcodes.md`

**Status (before filing):** drafts only. Target TR: TR261223-0016 (the build these cards were run on). ECL product 「PhotoDirector Mobile for Android」; Creator, source tag and method from the newest filed PHD Android batch (2026-12-14-r1: WILLY_WU, IF3 API).

**What is drafted:** 2 entries (ISS-EVT-30, ISS-EVT-31), the two failures of this recheck that no filed ticket covers. The user asked for three (TC-032, TC-096, TC-111); TC-096 was re-read before drafting and passes (Animate_Result_Save is in the log at 13:45:53.807, missed by the segment runner), so it is in Not raised and its result is re-recorded Pass. Every other failure is a filed R1 ticket that still reproduces, a question waiting in Knowledge Center (Meg Chen, 2026-12-23) or a row whose expectation is corrected on the next table draft: all in Not raised. Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image and the UMA log excerpt on every entry, no video. Both entries are `[AIAgent]` Functional, owner RD.

**Second round (2026-12-23, after Meg Chen's KC answers):** entries 3 (ISS-EVT-32, TC-011 Appear value, #446fbc9af5cf) and 4 (ISS-EVT-33, TC-103 used_adjustment, #9ae50eeea4e0) were drafted and filed as PHA262026P0322, PHA262026P0323. TC-091 (Android cutout is right, #762cb24496bc) and TC-020 (event page no longer tracked, #ece05a864a80) are re-recorded Pass. Still open: Q-9 (#5deda74d16c2).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 the spec states it, S3 inferred · Owner: RD / PM.

---

## 1. ISS-EVT-30 — AI Photos: tapping AI Hair Color, AI Try-On or AI Group Shot sends no AIMagicStudio_Feature_Tap  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-032  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.19.7.202612231145

> **QA note — not pasted into eBug.** S23 recheck 2026-12-23 (runs/2026-12-23-recheck-20.19.7.1145-s23, TC-032, and TC-046 for AI Group Shot). Tap AI Hair Color 12:49:38 → no Tap line; the feature opens and generates (12:50:38 GenAI_Feature_Generate {feature:'ai_hair_color', from:'AIPhoto'}). Tap AI Try-On 12:53:29 → no Tap; 12:54:27 GenAI_Feature_Generate {feature:'ai_try_on'}. Tap AI Group Shot 13:08:24 → only `[setCurFrom] from = AIPhoto`, no Tap; 13:09:18 GenAI_Feature_Generate {feature:'ai_group_shot'}. On the same page AI Creative Studio (12:53:03), My Artwork (12:53:16 and 13:24:41), AI Glow Up (13:06:37 'glow_up'), AI Background (13:10:51), AI Expand (13:12:25), Image Fusion (13:15:25) and AI Replace (13:18:36) all send AIMagicStudio_Feature_Tap. Mixpanel and Analytics show the same gap. Severity S2: the sheet's Tap row is 「same as AIMagicStudio_Feature_Appear」 (feature = $feature_name / my_artwork). The same three tiles also miss AIMagicStudio_Feature_Appear — that part is PHA262026P0258 (ISS-EVT-05), not repeated here; the Tap gap is new on this build (R1 on 20.19.5 tapped only My Artwork).

**Short Description:**

```
PHD-A 20.19.7 - [AIAgent] AI Photos: Tracking: AI Hair Color / Try-On / Group Shot taps send no AIMagicStudio_Feature_Tap
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「AI Photos」 tab
4. Tap 「AI Hair Color」
5. Tap Back
6. Tap 「AI Try-On」
7. Tap Back
8. Tap 「AI Group Shot」
9. Check the result

Result:
Tapping AI Hair Color, AI Try-On or AI Group Shot sends no AIMagicStudio_Feature_Tap; the other tiles send it.
摘要：點 AI Hair Color、AI Try-On、AI Group Shot 都沒送 Tap 事件，其他功能有送。
{20.19.7_evt30_aiphotos_tap_missing.jpg} {20.19.7_evt30_aiphotos_tap_missing_log.txt}

Expect Result:
Each tile tap sends AIMagicStudio_Feature_Tap with that tile's feature name, as AI Glow Up or AI Background do.
摘要：每個功能被點時都應送 AIMagicStudio_Feature_Tap，feature 帶該功能名稱。
Spec string: 「AIMagicStudio_Feature_Tap — feature: same as AIMagicStudio_Feature_Appear ($feature_name)」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server, debug log on ([PHD-A] tags), Premium account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), AI Magic Studio AI Video tab, rows 10-13 (AIMagicStudio_Feature_Tap feature, same as _Appear) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_Event-Tracking-Recheck_20.19.7_images/01_ISS-EVT-30/`

**中文（閱讀用，不會送出）：**
> 標題：AI Photos 點 AI Hair Color／AI Try-On／AI Group Shot 沒有送 AIMagicStudio_Feature_Tap
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點「AI Photos」分頁
> 4. 點「AI Hair Color」
> 5. 點返回
> 6. 點「AI Try-On」
> 7. 點返回
> 8. 點「AI Group Shot」
> 9. 檢查結果
>
> 結果：點這三個功能都沒有 AIMagicStudio_Feature_Tap（功能有正常開啟並能生成）；同頁的 AI Creative Studio、My Artwork、AI Glow Up、AI Background、AI Expand、Image Fusion、AI Replace 都有送。見截圖（紅框為三個功能）與 log 摘錄。
>
> 預期結果：每個功能被點時都送 AIMagicStudio_Feature_Tap，feature 帶該功能名稱（sheet：Tap 的 feature 同 Appear，$feature_name）。
>
> 備註：裝置 Samsung Galaxy S23 / Android 16、Test Server、Premium。這三個功能缺 Appear 的部分已開 PHA262026P0258，這張只報 Tap。

---

## 2. ISS-EVT-31 — Video room opened from My AI Artwork reports from "Launcher_Shortcut" left over from an earlier shortcut  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-111 (and O-2)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.7.202612231145

> **QA note — not pasted into eBug.** Pixel 8a recheck 2026-12-23 (runs/2026-12-23-recheck-20.19.7.1145-p8a, TC-111, O-2). The last Launcher shortcut used before this was Batch Editing (12:53:51 BatchEdit_Room_Appear {from:'Launcher_Shortcut', photo_count:'3'}). Then Mine › My Artwork › Recent › Video › the 5 s Pixverse V6 video › Save & Share › Add Sticker: 12:57:20.940 Video_Room_Appear {from:'Launcher_Shortcut'}; sticker, text and music added; export 12:59:17.321 Video_Result_Save {…, from:'Launcher_Shortcut'}. The same route logged from 'Artwork' on 20.19.7.v202612221721 (the previous recheck), so this is new on 1145. The same run also saw the collage Getty paywall log from 'Launcher_Shortcut' after entering from a Home banner (12:50:02) — same carry-over pattern as PHA262026P0276 (Settings Ultra HD paywall, stale from Launcher_IAPicon). video_duration '5042' (milliseconds) is PHA262026P0274 (ISS-EVT-22), not repeated here. Severity S2: the sheet states Video_Room_Appear from = $feature name (the feature the room was opened from).

**Short Description:**

```
PHD-A 20.19.7 - [AIAgent] Video: Tracking: Video_Room_Appear from My AI Artwork reports stale from "Launcher_Shortcut"
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「Batch Editing」 shortcut on the Launcher
4. Select 3 photos
5. Tap Back until the Launcher shows
6. Tap the 「Mine」 tab
7. Tap 「My Artwork」
8. Tap 「Video」 under Recent
9. Tap a 5-second video
10. Tap 「Add Sticker」 on the Save & Share page
11. Tap a sticker
12. Tap the export button
13. Check the result

Result:
Video_Room_Appear and Video_Result_Save send from "Launcher_Shortcut" for a video opened from My AI Artwork.
摘要：從 My AI Artwork 開影片編輯，from 卻是之前用過的 Launcher_Shortcut。
{20.19.7_evt31_video_from_stale_1.jpg} {20.19.7_evt31_video_from_stale_2.jpg} {20.19.7_evt31_video_from_stale_log.txt}

Expect Result:
from names where the video room was opened (Artwork, as the previous build sent), not an earlier Launcher shortcut.
摘要：from 應帶實際進入的來源（如上一版的 Artwork），不沿用舊捷徑。
Spec string: 「Video_Room_Appear — from: $feature name」

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), Video tab, row 2 (Video_Room_Appear from = $feature name) -
https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_Event-Tracking-Recheck_20.19.7_images/02_ISS-EVT-31/`

**中文（閱讀用，不會送出）：**
> 標題：從 My AI Artwork 開影片編輯，from 沿用之前的 Launcher_Shortcut
>
> 重現步驟：
> 1. 啟動 APP
> 2. 監看 adb logcat，過濾 [PHD-A][UMA]
> 3. 點 Launcher 上的「Batch Editing」捷徑
> 4. 選 3 張照片
> 5. 點返回直到回到 Launcher
> 6. 點「Mine」分頁
> 7. 點「My Artwork」
> 8. 點 Recent 下的「Video」
> 9. 點一段 5 秒影片
> 10. 在 Save & Share 頁點「Add Sticker」
> 11. 點一個貼圖
> 12. 點匯出
> 13. 檢查結果
>
> 結果：Video_Room_Appear（12:57:20）與 Video_Result_Save（12:59:17）的 from 都是 "Launcher_Shortcut"，是先前 Batch Editing 捷徑留下的值。上一版（20.19.7.v202612221721）同路徑送的是 'Artwork'。見截圖（紅框：My AI Artwork 的影片、Add Sticker）與 log 摘錄。
>
> 預期結果：from 帶實際進入的來源（Artwork），不沿用之前的捷徑。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、Free。video_duration 為毫秒的問題已開 PHA262026P0274，這張只報 from。

---

## 3. ISS-EVT-32 — Launcher_Shortcut_Appear sends PHDM_Launcher_Shortcut_* instead of the feature name Tap sends  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-011  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.7.202612231145

> **QA note — not pasted into eBug.** S23 recheck 2026-12-23 (runs/2026-12-23-recheck-20.19.7.1145-s23, TC-011). PM answer KC #446fbc9af5cf (Meg Chen, 2026-12-23, promoted into features/phdm-mixpanel-track.md): Appear and Tap both send the feature name; Tap object_removal is right, Appear must change. Launcher page 1 at 12:40:39.744–.747 sends Launcher_Shortcut_Appear PHDM_Launcher_Shortcut_Camera / _AI_Edit_Agent / _Image_to_Video / _AI_Creative_Studio / _Batch_Editing / _AI_Removal / _Swipe_Collage / _Cinematic_Reel_Creator; tap AI Removal 12:40:41.494 Launcher_Shortcut_Tap {shortcut:'object_removal'}. Every Appear in the whole session (11 distinct values, 414 lines) is PHDM_Launcher_Shortcut_*; Tap values seen: object_removal, ai_creative_studio, edit_tile. Not a duplicate of PHA262026P0255 (which shortcuts the launch burst lists, not the value format). The screenshot is the Launcher of the same session (TC-014-0, 12:4x); TC-011's own frames show the AI Removal room. PM also said event definitions are kept in KC from now on, not the Google Sheet, so the Spec Link is the KC spec.

**Short Description:**

```
PHD-A 20.19.7 - [AIAgent] Launcher: Tracking: Launcher_Shortcut_Appear sends PHDM_Launcher_Shortcut_* instead of the feature name
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Wait for the Launcher shortcuts to show
4. Tap the 「AI Removal」 shortcut
5. Check the result

Result:
Launcher_Shortcut_Appear sends PHDM_Launcher_Shortcut_AI_Removal while Tap sends object_removal for the same shortcut.
摘要：同一顆捷徑 Appear 送 PHDM_Launcher_Shortcut_*，Tap 送功能名稱。
{20.19.7_evt32_shortcut_appear_value.jpg} {20.19.7_evt32_shortcut_appear_value_log.txt}

Expect Result:
Launcher_Shortcut_Appear sends the feature name, the same value as Tap (AI Removal → object_removal).
摘要：Appear 應和 Tap 一樣送功能名稱，例如 AI Removal 送 object_removal。
Spec string: 「Launcher_Shortcut_Appear 與 Launcher_Shortcut_Tap 的 shortcut 都送功能名稱（Feature name）」

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server, debug log on ([PHD-A] tags), Premium account
Spec Link: Knowledge Center, PhDM Mixpanel Track spec, Launcher section (Appear and Tap send the feature name; PM answer #446fbc9af5cf) -
https://rddf-app-kc.clt.gocyberlink.com/doc/photodirector_mobile/features/phdm-mixpanel-track.md
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_Event-Tracking-Recheck_20.19.7_images/03_ISS-EVT-32/`

**中文（閱讀用，不會送出）：**
> 標題：Launcher_Shortcut_Appear 送 PHDM_Launcher_Shortcut_*，不是 Tap 送的功能名稱
>
> 重現步驟：1. 啟動 APP 2. 監看 adb logcat，過濾 [PHD-A][UMA] 3. 等首頁捷徑出現 4. 點「AI Removal」捷徑 5. 檢查結果
>
> 結果：首頁捷徑的 Appear 全部送 PHDM_Launcher_Shortcut_*（如 PHDM_Launcher_Shortcut_AI_Removal），Tap 送功能名稱（object_removal）。見截圖（紅框：捷徑區）與 log 摘錄。
>
> 預期結果：依 PM 答案（KC #446fbc9af5cf），Appear 與 Tap 都送功能名稱，同一顆捷徑送同一個值。
>
> 備註：裝置 Samsung Galaxy S23 / Android 16、Test Server、Premium。Spec Link 是 KC 的 PhDM Mixpanel Track（PM 說之後以 KC 為準）。

---

## 4. ISS-EVT-33 — Batch Edit: used_adjustment sends slider names (exposure) the event definition does not list  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-103  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.19.7.202612231145

> **QA note — not pasted into eBug.** Pixel 8a recheck 2026-12-23 (runs/2026-12-23-recheck-20.19.7.1145-p8a, TC-103). Batch Editing from the Launcher shortcut, 3 photos: 12:55:22 BatchEdit_Feature_Apply crop_rotate (apply to all), Adjustment › Light › Exposure 1.7 on one photo 12:55:34 Apply adjustment, Save 12:55:44 BatchEdit_Result_Save {used_features:[crop_rotate,adjustment], used_adjustment:[exposure], photo_count:'3'}. The sheet lists used_adjustment = auto_lighting / auto_color / subject_detection only. Asked PM in KC #9ae50eeea4e0 whether to send the adjusted items or only the listed ones; Meg Chen's comment (2026-12-23 17:03): 「開 bug 請 RD 都補」 — read here as: RD completes used_adjustment for every Adjustment item and adds them all to the event definition (the reviewer confirmed the drafting, 2026-12-23). Severity S2: the sheet states the value list and the app sends a value outside it. apply_to_all 'TRUE'/'FALSE' is not part of this (letter case does not matter, REQ-012; PHA262026P0272).

**Short Description:**

```
PHD-A 20.19.7 - [AIAgent] Batch_Editing: Tracking: used_adjustment sends exposure, not in the event definition
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Watch adb logcat filtered on [PHD-A][UMA]
3. Tap the 「Batch Editing」 shortcut on the Launcher
4. Select 3 photos
5. Tap Next
6. Tap 「Adjustment」
7. Tap 「Exposure」
8. Drag the slider to 1.7
9. Tap ✓
10. Tap Save
11. Check the result

Result:
BatchEdit_Result_Save sends used_adjustment ["exposure"], a value the event definition does not list.
摘要：Batch Edit 存檔時 used_adjustment 送 exposure，event 定義裡沒有這個值。
{20.19.7_evt33_batch_used_adjustment_1.jpg} {20.19.7_evt33_batch_used_adjustment_2.jpg} {20.19.7_evt33_batch_used_adjustment_log.txt}

Expect Result:
used_adjustment lists every Adjustment item used, and the event definition names all of them (PM: RD to complete).
摘要：used_adjustment 記所有用過的調整項目，並由 RD 把所有值補進定義。
Spec string: 「BatchEdit_Result_Save — used_adjustment: auto_lighting / auto_color / subject_detection」

Note:
Device: Google Pixel 8a / Android 16, Test Server, debug log on ([PHD-A] tags), Free account
Spec Link: Knowledge Center, PM answer #9ae50eeea4e0 (used_adjustment: file a bug, RD to complete all values) -
https://rddf-app-kc.clt.gocyberlink.com/doc/photodirector_mobile/questions/2026/2026-12-23-batch-edit-%E5%AD%98%E6%AA%94%E6%99%82-batchedit-result-save-%E7%9A%84-u-9ae50eeea4e0.md
<Claude Reviewed>
```

**Images:** `20261223_eBug_drafts_Event-Tracking-Recheck_20.19.7_images/04_ISS-EVT-33/`

**中文（閱讀用，不會送出）：**
> 標題：Batch Edit 的 used_adjustment 送 exposure 等滑桿名稱，event 定義沒有列
>
> 重現步驟：1. 啟動 APP 2. 監看 adb logcat 3. 點首頁「Batch Editing」捷徑 4. 選 3 張照片 5. 點 Next 6. 點「Adjustment」 7. 點「Exposure」 8. 拉到 1.7 9. 點 ✓ 10. 點 Save 11. 檢查結果
>
> 結果：BatchEdit_Result_Save 送 used_adjustment ["exposure"]；sheet 只列 auto_lighting、auto_color、subject_detection。見截圖（紅框：Exposure）與 log 摘錄。
>
> 預期結果：依 PM（KC #9ae50eeea4e0「開 bug 請 RD 都補」），used_adjustment 記所有用過的調整項目，並把所有值補進定義。
>
> 備註：裝置 Google Pixel 8a / Android 16、Test Server、Free。

---

## Not raised

| Item | Run | Why not raised |
|---|---|---|
| TC-096 | S23 | Passed on re-read: Animate_Result_Save {used_features:['light_ray']} at 13:45:53.807 after the Live › Light Rays export; Cutout_Result_Save at 13:43:08.946. The segment runner had missed it; result re-recorded Pass (2026-12-23). |
| TC-014 | S23 | Still reproduces; filed: PHA262026P0256 (ISS-EVT-02). |
| TC-015 | S23 | Still reproduces; filed: PHA262026P0257 (ISS-EVT-03). |
| TC-032 (Appear part) | S23 | Still reproduces; filed: PHA262026P0258 (ISS-EVT-05). The Tap part is entry 1. |
| TC-042 | S23 | category 'pet' part filed: PHA262026P0259 (ISS-EVT-06). The model value is not a defect: the sheet's note limits it to wan 2.2 and Kling motion control (REQ-015); the row is corrected on the next table draft. |
| TC-046 | S23 | Still reproduces; filed: PHA262026P0260 (ISS-EVT-07). |
| TC-047 | S23 | Not a defect: the sheet's note limits custom_add_image to ai_creative_studio (REQ-015); the row is corrected on the next table draft. The R1 expand_ratio finding stays held (ISS-EVT-08). |
| TC-092 | S23 | Still reproduces; filed: PHA262026P0268 (ISS-EVT-16). |
| TC-093 | S23 | Still reproduces; filed: PHA262026P0269 (ISS-EVT-17). |
| TC-072 | P8a | Still reproduces; filed: PHA262026P0266 (ISS-EVT-14). |
| TC-078 | P8a | Still reproduces; filed: PHA262026P0267 (ISS-EVT-15). |
| TC-102 | P8a | Still reproduces; filed: PHA262026P0271 (ISS-EVT-19). |
| TC-111 (video_duration) | P8a | Still reproduces; filed: PHA262026P0274 (ISS-EVT-22). The from part is entry 2. |
| TC-130 | P8a | Still reproduces; filed: PHA262026P0275, PHA262026P0276 (ISS-EVT-23, 24). |
| TC-131 | P8a | Still reproduces; filed: PHA262026P0277 (ISS-EVT-25). |
| TC-141 | P8a | Still reproduces; filed: PHA262026P0281 (ISS-EVT-29). |
| TC-143 | P8a | Still reproduces; filed: PHA262026P0279 (ISS-EVT-27). |
| TC-041 | S23 | PM (KC #cb1553424801) asked RD to log Custom mode/model separately; RD proposes the format; verify after RD changes it. Not filed by QA. |
| TC-091 | S23 | Pass after PM answer KC #762cb24496bc: Android 'cutout' is right. |
| TC-020 | P8a | Pass after PM answer KC #ece05a864a80: the event page is no longer tracked. |
| TC-003 | S23 | Blocked, not a bug: UMA has no user-property setting (user ruling 2026-12-23, REQ-013). |
| O-2 (P8a, collage Getty paywall from 'Launcher_Shortcut') | P8a | Folded into entry 2's QA note as the same carry-over; not verified on its own case. |
| O-1 (both runs) | — | Environment: UMA stage server and mixpanel_device_id as expected. |
| O-2 (S23, Check Backup Protection dialog) | S23 | Knowledge, not a defect. |

No S4 was left out.

## Reconciliation against the report

Recheck of 28 rows on 20.19.7.v202612231145, after the second KC round: 19 Fail (18 defect, 1 question), 8 Pass, 1 Blocked; observations O-1, O-2 per run. 4 entries, all filed. The first three delta rows are the first round (16 defect rows then).

### Delta

| Step | Change | Running total |
|---|---|---|
| Fail (defect) rows | 16 | 16 |
| Already filed, still reproduce (TC-014, 015, 046, 072, 078, 092, 093, 102, 130, 131, 141, 143) | −12 | 4 |
| Not a defect after the sheet note (TC-042, TC-047) | −2 | 2 |
| TC-032 new Tap part, TC-111 new from part (their filed parts counted above as not raised) | 0 | 2 |
| Questions turned defects by PM (TC-011, TC-103), second round | +2 | 4 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-032 | Fail | defect | 1. ISS-EVT-30 (Tap); Appear part filed P0258 |
| TC-111 | Fail | defect | 2. ISS-EVT-31 (from); duration part filed P0274 |
| TC-096 | Pass | — | not raised (passed on re-read) |
| TC-014 | Fail | defect | not raised (filed P0256) |
| TC-015 | Fail | defect | not raised (filed P0257) |
| TC-042 | Fail | defect | not raised (P0259; model per sheet note) |
| TC-046 | Fail | defect | not raised (filed P0260) |
| TC-047 | Fail | defect | not raised (sheet note) |
| TC-092 | Fail | defect | not raised (filed P0268) |
| TC-093 | Fail | defect | not raised (filed P0269) |
| TC-072 | Fail | defect | not raised (filed P0266) |
| TC-078 | Fail | defect | not raised (filed P0267) |
| TC-102 | Fail | defect | not raised (filed P0271) |
| TC-130 | Fail | defect | not raised (filed P0275, P0276) |
| TC-131 | Fail | defect | not raised (filed P0277) |
| TC-141 | Fail | defect | not raised (filed P0281) |
| TC-143 | Fail | defect | not raised (filed P0279) |
| TC-011 | Fail | defect | 3. ISS-EVT-32 (after KC #446fbc9af5cf) |
| TC-041 | Fail | question | not raised (RD change asked by PM) |
| TC-091 | Pass | — | not raised (PM: correct) |
| TC-020 | Pass | — | not raised (PM: not tracked) |
| TC-103 | Fail | defect | 4. ISS-EVT-33 (after KC #9ae50eeea4e0) |
| TC-003 | Blocked | observability | not raised (ruling) |
| O-1 | observation | — | not raised (environment) |
| O-2 | observation | — | folded into 2. ISS-EVT-31 (P8a); not raised (S23, knowledge) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4 |

### Filing order

**1**, **2** (filed: PHA262026P0320, PHA262026P0321), then **3**, **4** (filed: PHA262026P0322, PHA262026P0323).
