# Report button (iOS), batch 2 — eBug drafts, iPhone 16 change log check, PhotoDirector 20.16.6 build 2612072005

**Source:** run `library/phd/tr-verify/ios/runs/2026-12-08_TR261207-0041_report-button/` (summary.md findings 1 and placement; results.csv rows A03, A04, A08, A09), 2026-12-08, iPhone 16 / iOS 18.1 driven by Appium, PhotoDirector iOS R25 20.16.6 (2612072005, TR261207-0041). Both re-checked on the phone 2026-12-08 15:58–15:59. RD change-log check of 「My Artwork: Add report button in all GAI results」; not a spec agent v2 table run.

**Status:** filed 2026-12-08 on TR261207-0041 — ISS-RPTI-02 → PHI262612P0011, ISS-RPTI-03 → PHI262612P0012 (Filed by: WILLY_WU, API). ISS-RPTI-02 is a PM request the user relayed (2026-12-08): move the Report button of the My AI Artwork photo preview from the top left to the top right; the user asked for it without the [AIAgent] tag. ISS-RPTI-03 was asked for by the user the same day (video results without a Report button). Dedupe: no duplicate in the iOS pool (dedupe.txt). The first batch (ISS-RPTI-01 → PHI262612P0010) is in `../2026-12-08-report-button/`.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-RPTI-02 — My AI Artwork photo preview: Report button to move from the top left to the top right  ·  Class: UI  ·  Severity: S3  ·  Owner: RD

**Report step:** run rows A03, A09  ·  **Reproduce:** 3/3  ·  **Verified on:** 20.16.6.2612072005

> **QA note — not pasted into eBug.** Basis: PM's request relayed by the user on 2026-12-08 (the Report button on the photo preview opened from My AI Artwork belongs at the top right); the change log also says 「placement adjusted on selected screens」. Today `btnReport` sits at 48,75 pt, right beside Back (12,75); the right side of the top bar is empty. The same preview screen (AIStudioAIArtworkShortTaskPackPreviewViewController) opens from the Recent › Photo and AI Art tabs (A03, A09). The My AI Artwork list already has Report at the top right (353,75), so the request also makes the two screens agree. No [AIAgent] tag, at the user's request (the format check warns that [UI] is not a source tag; expected). Layout finding: no log.

**Short Description:**

```
PHD-i 20.16.6 - [UI] My AI Artwork: Move Report button of photo preview from top left to top right
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Mine
3. Tap My Artwork
4. Tap a photo result

Result:
The Report button is at the top left of the photo preview, next to Back.
摘要：圖片預覽頁的 Report 按鈕在左上角，緊貼返回鍵。
{20.16.6_report_position.jpg}

Expect Result:
The Report button is at the top right of the photo preview, as PM requested.
摘要：依 PM 要求，Report 按鈕應移到圖片預覽頁右上角。

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: PM request 2026-12-08 (Report button at the top right of the My AI Artwork photo preview); TR261207-0041 change log -
https://ecl.cyberlink.com/IF3/tr/BPM/FormView/TR261207-0041
<Claude Reviewed>
```

**Images:** `2026-12-08_eBug_drafts_ReportButton2_20.16.6_images/01_ISS-RPTI-02/`

---

## 2. ISS-RPTI-03 — My AI Artwork video results have no Report button  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** run rows A04, A08  ·  **Reproduce:** 4/4  ·  **Verified on:** 20.16.6.2612072005

> **QA note — not pasted into eBug.** Basis: the change log 「My Artwork: Add report button in all GAI results」 and 「New report entry points: My Artwork …」. Every photo result in My AI Artwork has Report; every video result (Character Motion Swap, Cinematic Reel Creator under Recent › Video; AI Anime Video) opens 「Save & Share」 (VideoExportViewController) whose only top-bar buttons are Back and Home — no Report anywhere on the screen. The change log's list names only photo features, so RD may answer that video is out of scope; then PM decides (review page). A failed AI Anime Video item's capsule 「Report」 shows an error alert instead (A07) — a different screen, not in this card. Re-checked 2026-12-08 15:59 on the Cyber AI Anime Video result. Layout finding: no log.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] My AI Artwork: Video results open Save & Share with no Report button
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap Mine
3. Tap My Artwork
4. Tap AI Anime Video
5. Tap a finished video result

Result:
Save & Share opens with only Back and Home in the top bar; there is no Report button.
摘要：影片結果開在 Save & Share 頁，沒有 Report 按鈕。
{20.16.6_video_no_report.jpg}

Expect Result:
Video results show a Report button that opens Send Feedback, as photo results do.
摘要：影片結果也應有 Report 按鈕，點擊開啟 Send Feedback，與圖片結果一致。

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: TR261207-0041 change log (My Artwork: Add report button in all GAI results) -
https://ecl.cyberlink.com/IF3/tr/BPM/FormView/TR261207-0041
<Claude Reviewed>
```

**Images:** `2026-12-08_eBug_drafts_ReportButton2_20.16.6_images/02_ISS-RPTI-03/`
