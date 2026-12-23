# Artwork: processing tasks shown in Recent (Android) — eBug drafts, run R1 (table v1), PhotoDirector 20.20.0 build 90202000

**Source:** spec-agent-v2 run `library/phd/artwork-recent-task-status/android/runs/2026-12-22-r1-pixel8a/` — phase R1 of draft `drafts/20261221-143625` (table v1, 23 rows), 2026-12-22 15:55 → 16:27 on Google Pixel 8a (Android 16) through Appium / UiAutomator2, Test Server, Premium through the debug 「Set to subscriber」 switch (KP-131), set back to Free at the end. Build 20.20.0.v202612161943 (versionCode 90202000) (the TR261216-0065 build, already on the phone). Tally: 13 Pass, 7 Fail, 3 Blocked, 0 Not run.

**Status:** nothing filed, uploaded or commented. TR for this build: TR261216-0065. Dedupe: `dedupe.txt` (PhotoDirector Mobile for Android pool only, per OS).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), a red-boxed image on every entry, no video. PhotoDirector tags: Functional untagged, `[AIAgent][UX]` for what other products tag [UI] (any owner); open questions go to PM with a proposal. The ISS-ID, not the number, identifies an entry.

**What is drafted:** 4 entries (ISS-ART-01…04) from 7 Fail rows (and the 2 rows Blocked by them) and 1 observation: 4 to RD, 0 to PM.

Legend — Class: Functional / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-ART-01 — Feature tabs have no 「Show Failed Tasks」 control  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-006, TC-007, TC-009, TC-010, TC-017 (TC-019, TC-022 blocked by it)  ·  **Reproduce:** 21/21 feature tabs  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Recent has the failed-task control (a 「Failed」 switch, see ISS-ART-03), but none of the 21 feature tabs does (AI Anime Video … Style Transfer, swept with tools/tab-sweep.sh): no failed_filter_* element, no Photo/Video row, only 「Select」. Reached by tapping the tab, from ☰ 「All categories」 and from the Image to Video History button: same. The failed Image to Video task (2026/12/18, Kling 4.5 Preview, 「View Detail」 → 「An Error Has Occurred」) stays listed on its tab even after 「Failed」 was turned off on Recent. The account has no failed photo task, so the failed video task stood in. Log: no error tied to it (Glide thumbnail warnings only).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] My_AI_Artwork: Feature tabs have no 「Show Failed Tasks」 control
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Photos」 on the Launcher
3. Tap 「My Artwork」
4. Tap 「Video」
5. Tap 「Failed」 to turn it off
6. Tap the 「Image to Video」 tab
7. Check the top of the list

Result:
No feature tab has the 「Show Failed Tasks」 control; the failed task stays listed on 「Image to Video」.
摘要：21 個功能分頁都沒有此選項，Image to Video 分頁仍顯示失敗任務。
{20.20.0_art01_recent_failed_off.png} {20.20.0_art01_i2v_tab_no_control.png} {20.20.0_art01_headshot_tab_no_control.png} {20.20.0_art01_log.txt}

Expect Result:
Every feature tab shows the 「Show Failed Tasks」 check box; unticked, it hides the tab's failed tasks.
摘要：Recent 與每個功能分頁都要有「Show Failed Tasks」勾選框；取消勾選時該分頁的失敗任務也要隱藏。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162), Artwork Refinement board (14898:161 note: each category gets the 「Show Failed Tasks」 check box; the state is shared by every category within one Artwork session; Recent follows the same show/hide rule as each feature tab) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14898-161
Spec Link: UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162), Artwork Refinement board (14898:2675 mockup 「Photo Recent」: the check box at the right of the 「Photo」 / 「Video」 row) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14898-2675
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Artwork-Recent-Task-Status-R1_20.20.0_images/01_ISS-ART-01/`

---

## 2. ISS-ART-02 — Coming back to Recent from a feature tab turns 「Failed」 back on  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-008 (step 2)  ·  **Reproduce:** 3/3 (TC-008, TC-010 and TC-017 set-ups all found it on again)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Recent › 「Video」, 「Failed」 turned off: the failed Image to Video task is hidden. Tap the 「Image to Video」 tab, then 「Recent」 again (tab bar swiped back): the switch is on again and the failed 「View Detail」 tile is listed again. Opening a work and closing it (TC-012), Home and back (TC-013) and switching 「Photo」 / 「Video」 (TC-011) keep it off, so the reset comes from leaving Recent for another tab. Spec: within one Artwork session the state is shared by every category. Log: no error tied to it.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] My_AI_Artwork: Coming back to Recent from a feature tab turns 「Failed」 back on
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Photos」 on the Launcher
3. Tap 「My Artwork」
4. Tap 「Video」
5. Tap 「Failed」 to turn it off
6. Tap the 「Image to Video」 tab
7. Tap 「Recent」
8. Check 「Failed」

Result:
「Failed」 is on again and the failed task (「View Detail」) is listed again in Recent.
摘要：從功能分頁回到 Recent 後，「Failed」又被打開，失敗任務重新出現。
{20.20.0_art02_recent_failed_off.png} {20.20.0_art02_back_on_recent_failed_on.png} {20.20.0_art02_log.txt}

Expect Result:
The state is kept within one visit: back on Recent it is still off and the failed task stays hidden.
摘要：同一次進入 My AI Artwork 期間，狀態在各分類間共用：回到 Recent 仍為關閉，失敗任務維持隱藏。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162), Artwork Refinement board (14898:161 note: 「一次 artwork session, check box 狀態跨 category 共用」) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14898-161
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Artwork-Recent-Task-Status-R1_20.20.0_images/02_ISS-ART-02/`

---

## 3. ISS-ART-03 — Recent shows a 「Failed」 switch instead of the 「Show Failed Tasks」 check box  ·  Class: UX  ·  Severity: S4  ·  Owner: RD

**Report step:** TC-001  ·  **Reproduce:** 3/3 visits (TC-001, TC-014, TC-016)  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Recent: under the 「Photo」 / 「Video」 row, on its own row at the left, a toggle switch labelled 「Failed」 (failed_filter_switch, on at entry); the right of the 「Photo」 / 「Video」 row holds 「Select」. The PM note and mockup 14898:2675 draw a check box 「Show Failed Tasks」 at the right of the 「Photo」 / 「Video」 row (Q-1: the mockup draws it unticked, the note says ticked on entry; the app is on at entry, so Q-1 is answered). The behaviour of the switch on Recent matches the spec (TC-003, TC-004, TC-005, TC-011 – TC-016, TC-020, TC-021 pass).

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent][UX] My_AI_Artwork: Recent shows a 「Failed」 switch instead of the 「Show Failed Tasks」 check box
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Photos」 on the Launcher
3. Tap 「My Artwork」
4. Check the row under 「Photo」 / 「Video」

Result:
A switch 「Failed」 sits on its own row under 「Photo」 / 「Video」, not a check box beside them.
摘要：Recent 顯示「Failed」開關在下一列，不是 Photo / Video 右側的勾選框。
{20.20.0_art03_recent_failed_switch.png} {20.20.0_art03_log.txt}

Expect Result:
A check box 「Show Failed Tasks」 at the right of the 「Photo」 / 「Video」 row, ticked on entry.
摘要：Photo / Video 那一列的右側顯示「Show Failed Tasks」勾選框，進入時為勾選。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162), Artwork Refinement board (14898:2675 mockup 「Photo Recent」: 「Show Failed Tasks」 check box at the right of the 「Photo」 / 「Video」 row) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14898-2675
Spec Link: UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162), Artwork Refinement board (14898:161 note: the check box is selected on every entry) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14898-161
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Artwork-Recent-Task-Status-R1_20.20.0_images/03_ISS-ART-03/`

---

## 4. ISS-ART-04 — Image to Video tile stays 「Processing…」 after 「Image To Video Ready!」  ·  Class: Functional  ·  Severity: S3  ·  Owner: RD

**Report step:** TC-005 (O-2)  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.20.0.90202000

> **QA note — not pasted into eBug.** Image to Video, Kling 3.0, 5 s, Generate 16:00:43 (30 credits). The FCM push 「Image To Video Ready!」 「Tap to see your results.」 arrived 16:02:10 (log: FcmFirebaseMessagingService, Link phd://navigate/page?name=image_to_video_done). Recent › 「Video」 and the Image to Video tab still showed 「Processing…」 「9 minutes remaining…」, counting down, until the tile turned finished at about 16:12 (732 s after Generate); no second notification. Same symptom as the closed PHA262026-0090 (20.11.0, 「The video is not finished when the notification is sent」), whose fix was to sync the long-task pack with the server when the FCM notification arrives: on 20.20.0 the page does not sync on the push. Seen once; the push came to this phone while the task was its only Image to Video job in progress.

**Short Description:**

```
PHD-A 20.20.0 - [AIAgent] My_AI_Artwork: Image to Video tile stays 「Processing…」 after 「Image To Video Ready!」
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap 「AI Videos」 on the Launcher
3. Tap 「Image to Video」
4. Add a photo
5. Type a prompt
6. Tap 「Generate」
7. Wait for 「Image To Video Ready!」
8. Check the task in Recent

Result:
The notification came at 16:02, but the task stayed 「Processing…」 until about 16:12.
摘要：收到「Image To Video Ready!」通知後，任務仍顯示 Processing 約 10 分鐘。
{20.20.0_art04_ready_notification_processing.png} {20.20.0_art04_still_processing.png} {20.20.0_art04_log.txt}

Expect Result:
When the ready notification arrives, the task shows as finished in Recent and its tab.
摘要：收到完成通知時，Recent 與分頁中的任務即顯示為完成。

Note:
Device: Google Pixel 8a / Android 16
Spec Link: UX-Issues PM Figma (page 「27 1M UIUX Revamp」, block 「Artwork Refinement」 14898:162), Artwork Refinement board (14898:161 note: Recent shows the progress of every task (「在 recent 裡面看到所有狀態的 task 進度」); related closed ticket PHA262026-0090) -
https://www.figma.com/design/NacadNfWFAGglU880DupER/UX-Issues?node-id=14898-161
<Claude Reviewed>
```

**Images:** `20261222_eBug_drafts_Artwork-Recent-Task-Status-R1_20.20.0_images/04_ISS-ART-04/`

---

## Not raised

| Item | Result | Why |
|---|---|---|
| TC-018 | Blocked (test-data) | needs several failed tasks on the first screen (F-3); one failed video task refilled correctly |
| TC-019 | Blocked (defect) | depends on the control missing from feature tabs: 1. ISS-ART-01 |
| TC-022 | Blocked (defect) | depends on the control missing from feature tabs: 1. ISS-ART-01 |
| O-1 | environment | the failed Image to Video task found on the account; used as F-2v |
| O-3 | tooling | recipes and helpers fixed |

## Reconciliation against the report

Run counts: 7 Fail (all defect), 3 Blocked (2 defect, 1 test-data), 3 observations. The run counts failed cases and this file counts defects: 4 entries.

### Delta

| Step | Change | Running total |
|---|---|---|
| 7 Fail (defect) rows | +7 | 7 |
| TC-006, TC-007, TC-009, TC-010, TC-017 merged: feature tabs have no control | −4 | 3 |
| TC-008 split: step 1 in entry 1, step 2 its own entry | +0 | 3 |
| O-2 (finding): the ready notification before the tile updates | +1 | 4 |
| 3 Blocked rows and 2 observations folded in or not raised | +0 | 4 |

### Row-by-row map

| Item | Result | Disposition | Became |
|---|---|---|---|
| TC-001 | Fail | defect | 3. ISS-ART-03 |
| TC-006 | Fail | defect | 1. ISS-ART-01 |
| TC-007 | Fail | defect | 1. ISS-ART-01 |
| TC-008 | Fail | defect | 2. ISS-ART-02 (step 2); step 1 is 1. ISS-ART-01 |
| TC-009 | Fail | defect | 1. ISS-ART-01 |
| TC-010 | Fail | defect | 1. ISS-ART-01 |
| TC-017 | Fail | defect | 1. ISS-ART-01 |
| TC-018 | Blocked | test-data | not raised (F-3 missing) |
| TC-019 | Blocked | defect | covered by 1. ISS-ART-01 |
| TC-022 | Blocked | defect | covered by 1. ISS-ART-01 |
| O-1 | observation | environment | not raised |
| O-2 | observation | finding | 4. ISS-ART-04 (related closed PHA262026-0090) |
| O-3 | observation | tooling | not raised (fixed) |

### Owner split

| Owner | Entries |
|---|---|
| RD | 1, 2, 3, 4 |
| PM |  |

### Filing order

**1**, **2**, **3**, **4**. Nothing is filed until the review page's decisions come back.

## Held by the reviewer

| ISS | Finding | Reason |
|---|---|---|
| ISS-ART-04 | Image to Video tile stays 「Processing…」 after 「Image To Video Ready!」 | Held by the reviewer on 2026-12-22 (decisions.md): not filed for now; the entry above is kept as drafted |
