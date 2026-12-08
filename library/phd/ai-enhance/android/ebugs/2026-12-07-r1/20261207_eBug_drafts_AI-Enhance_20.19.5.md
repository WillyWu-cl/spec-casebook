# AI Enhance (Android) — eBug drafts, run R1 (table v1), PhotoDirector 20.19.5 build 90201950

**Source:** spec-agent-v2 run `library/phd/ai-enhance/android/runs/2026-12-07-r1/` and its recheck `runs/2026-12-07-r1-anime-recheck/` (TC-003 on other images) — phase R1 of draft `drafts/20261207-155108` (table v1, 13 rows), 2026-12-07 16:03 → 16:28 on Google Pixel 8a / Android 16 through Appium / UiAutomator2, Test Server, Premium by the debug 「Set to subscriber」 switch (KP-131). Credits: one 100-credit test-card pack bought for the run (balance was 0), 100 → 40. Tally: 12 Pass, 1 Fail, 0 Blocked.

**Status:** nothing filed, uploaded or commented. No TR was named for this build (20.19.5); the review page offers the newest filed batch's account and TR to confirm. Dedupe: `dedupe.txt` (Android pool only, per OS).

Rules: one action per Repro step, a Spec Link on every entry (URL on its own line), an image on every entry, the logcat excerpt on the behaviour entry, no video. RD findings are `[AIAgent]` / `[AIAgent][UI]`.

**What is drafted:** 1 new entry (ISS-AE-01).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-AE-01 — When GPT Image 2.5 returns NSFW_ERROR, AI Enhance silently shows a charged fallback result  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** TC-003  ·  **Reproduce:** 4/4 on the one image (Anime 3/3, General 1/1)  ·  **Verified on:** 20.19.5.90201950

> **QA note — not pasted into eBug.** Result details: the ledger shows −6, +6 returned, −6 again; also reproduced with General on the same image; other anime images enhance on GPT normally. Spec: the Kanban item 「AI Enhance: all scenarios migrate to GPT Image 2.5 sunburst (medium quality)」 (R-001, R-002) and the run rule that a failed generation costs nothing net (run step 8). Recheck 2026-12-07 (`runs/2026-12-07-r1-anime-recheck/`): Anime on three other anime / illustration images (pink-haired anime girl, chibi girl with a kitten, anime portrait with cherry blossoms) all ran on GPT with one −6 each, so the rejection is specific to this image (a Disney Olaf cartoon; the copyrighted character is a guess, the log gives no reason) and is not Anime-wide; the same image also fails under General. The defect is the app's handling of any GPT NSFW failure: it runs the older CyberLink Advanced engine (log `AIEnhanceFallback`, ledger actionId `genimage_1_img_cyberlink_advanced`) and charges 6 again right after returning the GPT charge, with no message: the user pays 6 for a non-GPT result and never learns the GPT enhance failed. The fallback path itself is known (PHA262026P0173, 20.19.0: loading cursor before the fallback image). If charging the fallback is intended, PM should confirm the charge and whether the user is told; then this becomes a PM decision (flip the owner). Tracking: Generate_Status nsfw_failed is logged, GenAI_Feature_Generate is not.

**Short Description:**

```
PHD-A 20.19.5 - [AIAgent] AI_Enhance: After GPT returns NSFW_ERROR, a fallback result is silently shown and charged
```

**Description:**

```
Repro Steps:
1. Launch the APP with 「Set to subscriber」 ON and at least 6 credits
2. Tap AI Enhance on the Launcher
3. Tap the attached image 20.19.5_ae01_source_d851900.jpg (Olaf cartoon)
4. Tap Got it on the AI Enhance intro
5. Tap the Advanced tab
6. Tap Anime
7. Tap Enhance (6 credits)
8. Wait for the result
9. Tap the ✕ of AI Enhance
10. Tap Back on the Edit room
11. Tap Back on the photo picker
12. Tap Mine
13. Tap Buy Now
14. Tap Detail
15. Check the result

Result:
GPT fails (NSFW_ERROR), yet a fallback result shows as 「Enhanced」 with no notice and 6 credits are charged.
摘要：GPT 回 NSFW_ERROR 後，靜默顯示備援結果並扣 6 點(General 也會)。
{20.19.5_ae01_enhanced_shown.png} {20.19.5_ae01_credits_charged_returned_charged.png} {20.19.5_ae01_log.txt} {20.19.5_ae01_source_d851900.jpg}

Expect Result:
When the GPT Image 2.5 enhance fails, the user is told, and no extra credits are charged for a fallback result.
摘要：GPT 失敗時應提示使用者，且不另收備援結果的點數。

Note:
Device: Google Pixel 8a / Android 16, Test Server, Premium (debug 「Set to subscriber」)
Related: PHA262026P0173 (20.19.0, loading cursor before the fallback image: the fallback path itself is known)
Spec Link: PhotoDirector Kanban roadmap, PhDM Roadmap board (20.19.5: 「AI Enhance: all scenarios migrate to GPT Image 2.5 sunburst (medium quality)」) -
https://docs.google.com/spreadsheets/d/17ohWkcbvz9qhg-ZoYImtGWFcAxti4myKib4ePd1b74Q/edit#gid=337027165
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_AI-Enhance_20.19.5_images/01_ISS-AE-01/`

---

## Not raised — determined or ruled

| Cases | Finding | Why |
|---|---|---|
| TC-012 | Every Advanced scenario stays 「Enhanced」 (disabled) after one Advanced enhance until AI Enhance is reopened; the Standard tab is not locked | Q-3: recorded as the table expects (assumption: intended); not a defect on its own, PM to confirm in the question list |
| TC-001 – TC-008 | 6 credits per Advanced enhance | Q-2 determined on the device: 6 credits, charged once (ledger) |
| TC-010, TC-011 | Standard General / Portrait make no GPT request and cost nothing | Q-1 determined on the device: Standard stays non-GAI and free |

## Observations

- O-1: Not raised: right after a credit pack purchase the Buy Credit page still showed 「My Credits 0」; Mine showed 100 after leaving the page.
- O-2: Not raised: Advanced Product on a PNG with a see-through background returns the background solid black (TC-004); the spec says nothing about transparency.
- O-3: Not raised: GenAI_Feature_Generate logs 「from":"EditRoom"」 for AI Enhance opened from the Launcher's AI Enhance button (the panel itself logs mFromLauncherAIEnhanceButton = true); tracking is not in this table.
- O-4: Not raised: Standard General / Portrait now take 2.5–5 s under 「Creating Your AI Image」 / 「Waiting time: about 1 minute」 (13–18 s on 2026-12-01).

## Reconciliation against the run

| Case | Result | Where |
|---|---|---|
| TC-001 | Pass | — |
| TC-002 | Pass | — |
| TC-012 | Pass | — (Q-3) |
| TC-013 | Pass | — |
| TC-003 | Fail defect | ISS-AE-01 |
| TC-004 | Pass | — (O-2) |
| TC-005 | Pass | — |
| TC-006 | Pass | — |
| TC-007 | Pass | — |
| TC-008 | Pass | — |
| TC-009 | Pass | — (the −6 / +6 / −6 of TC-003 shown in the ledger: ISS-AE-01) |
| TC-010 | Pass | — (O-4) |
| TC-011 | Pass | — (O-4) |
