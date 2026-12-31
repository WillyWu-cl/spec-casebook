# Report button (iOS) — eBug drafts, iPhone 16 change log check, PhotoDirector 20.16.6 build 2612072005

**Source:** run `library/phd/tr-verify/ios/runs/2026-12-08_TR261207-0041_report-button/` (summary.md, results.csv rows B04, R01, R02), 2026-12-08, iPhone 16 / iOS 18.1 driven by Appium, PhotoDirector iOS R25 20.16.6 (2612072005, TR261207-0041). RD change-log check of 「My Artwork: Add report button in all GAI results」; not a spec agent v2 table run (no cases.csv, no spec in the repo).

**Status:** filed 2026-12-08 on TR261207-0041 — ISS-RPTI-01 → PHI262612P0010 (Filed by: WILLY_WU, API). Dedupe: no duplicate in the iOS pool (dedupe.txt). The user asked to file this one finding only (2026-12-08); the other run findings (video results without a report button, icon shape, nothing prefilled, Select mode lost) are not raised in this batch.

The image shows Send Feedback three times: after a fresh launch in Light (correct, green box), after switching iOS from Dark to Light while the app runs, and after switching from Light to Dark while it runs (red boxes).

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-RPTI-01 — Send Feedback attach heading and + keep the old theme colour after a Light/Dark switch  ·  Class: UI  ·  Severity: S2  ·  Owner: RD

**Report step:** run rows B04, R01, R02  ·  **Reproduce:** 5/5  ·  **Verified on:** 20.16.6.2612072005

> **QA note — not pasted into eBug.** Basis: the change log's 「Shared feedback screen creation: Standardized feedback screen creation」 and 「colors for different themes」; a screen must stay readable in the theme it shows. App Settings › Appearance = System Default (the default). Seen 3× in segment B (from AI Glow Up twice, a My Artwork preview once) and twice more after a relaunch at the user's request (R01 Dark → Light, R02 Light → Dark). A fresh launch in either theme, and the app's own Light Mode setting, show the screen correctly — which is why it looked fine on the tester's phone. Dark → Light: heading white on light grey, the + of the add-image box is missing (dashed circle only). Light → Dark: heading dark on dark, + faint, Submit text invisible. Related, closed, other screens: PHI252508-0008 (Mine [go] button), PHI252508-0019 (IAP text colour) — same class "colour not updated after switching mode without re-launch". Layout finding: no log.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent][UI] Send Feedback: Attach Screenshots title and + keep old theme color after Light/Dark switch
```

**Description:**

```
Repro Steps:
1. Launch the APP with the iPhone in Dark mode
2. Tap Mine
3. Tap My Artwork
4. Tap a photo result
5. Open the iOS Settings app
6. Tap Display & Brightness
7. Tap Light
8. Switch back to the APP
9. Tap the Report button

Result:
The 「Attach Screenshots (Images)」 title is white on the light page and the + in the add-image box is missing.
摘要：App 開著時切換深淺色，回饋頁的附圖標題和「+」仍是舊主題顏色，看不見。
{20.16.6_feedback_theme.jpg}

Expect Result:
After a Light/Dark switch, every text and icon on Send Feedback uses the new theme's colours and stays readable.
摘要：切換深淺色後，回饋頁所有文字與圖示都應套用新主題顏色並清楚可見。

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: TR261207-0041 change log (My Artwork: Add report button in all GAI results; shared feedback screen) -
https://ecl.cyberlink.com/IF3/tr/BPM/FormView/TR261207-0041
<Claude Reviewed>
```

**Images:** `2026-12-08_eBug_drafts_ReportButton_20.16.6_images/01_ISS-RPTI-01/`
