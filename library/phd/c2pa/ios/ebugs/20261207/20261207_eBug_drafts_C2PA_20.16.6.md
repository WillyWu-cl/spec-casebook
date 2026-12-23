# C2PA Content Credentials (iOS) — eBug drafts, iPhone 16 signing check, PhotoDirector 20.16.6 build 2612041948

**Source:** run `library/phd/c2pa/ios/runs/2026-12-07-c2pa-r24/` (REPORT.md, results.tsv), 2026-12-07, iPhone 16 / iOS 18.1 driven by Appium, PhotoDirector iOS R24 20.16.6 (2612041948, TR261204-0057). Every AI feature listed in My AI Artwork run once and saved; the saved file pulled byte-for-byte from the camera roll over AFC and checked with clc2pa_verify (CLC2PA apple kit 1.0.1127, Mac build). Not a spec agent v2 table run: no cases.csv (the spec is the deck CLC2PA_Verification.pptx).

**Status:** filed 2026-12-07 on TR261204-0057 — ISS-C2PAI-01…09 → PHI262612P0001…0009 (Filed by: WILLY_WU, API). Dedupe: no duplicates in the iOS pool (dedupe.txt). Short prefix `PHD-i` to be confirmed (product.json has no iOS prefix). Spec Link: the CLC2PA kit OneDrive folder (CLC2PA_Verification.pptx slide 8); the Android batch was approved with no Spec Link.

Each entry's image is the saved output beside its verify output, the failing line boxed in red, with a signed control from the same session in green; the `_log.txt` is the raw verify output.

Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.

---

## 1. ISS-C2PAI-01 — AI Glow Up result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3922.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 2. Free tier. A subscription page opened on Save; closing it saved the photo. Android: PHA26V202P0002 (same symptom, other OS). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Glow Up: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap AI Glow Up
4. Select a portrait photo
5. Tap the Natural Cool preset
6. Tap Try First
7. Tap the Apply (✓) button
8. Tap Save
9. Close the subscription page
10. Connect the iPhone to a Mac with USB
11. Copy the saved photo from the camera roll to the Mac
12. Run clc2pa_verify on the saved photo

Result:
The saved AI Glow Up photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Glow Up 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_glowup.jpg} {20.16.6_glowup_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/01_ISS-C2PAI-01/`

---

## 2. ISS-C2PAI-02 — AI Face Swap result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3923.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 2. Saved with the result page's Download button, which opens Save & Share. No Android ticket (not in the Android run). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Face Swap: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap AI Face Swap
4. Tap Feminine
5. Tap a template
6. Select a face photo
7. Tap Generate
8. Tap the Download button
9. Connect the iPhone to a Mac with USB
10. Copy the saved photo from the camera roll to the Mac
11. Run clc2pa_verify on the saved photo

Result:
The saved AI Face Swap photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Face Swap 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_faceswap.jpg} {20.16.6_faceswap_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/02_ISS-C2PAI-02/`

---

## 3. ISS-C2PAI-03 — AI Background result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3924.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 2. Android: PHA26V202P0003 (same symptom, other OS). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Background: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap AI Background
4. Select a portrait photo
5. Tap Custom
6. Tap Style 1
7. Tap Generate
8. Tap the Apply (✓) button
9. Tap Save
10. Connect the iPhone to a Mac with USB
11. Copy the saved photo from the camera roll to the Mac
12. Run clc2pa_verify on the saved photo

Result:
The saved AI Background photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Background 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_background.jpg} {20.16.6_background_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/03_ISS-C2PAI-03/`

---

## 4. ISS-C2PAI-04 — AI Headshot result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3925.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 0. A new headshot set needs an in-app purchase, which this run does not make, so an existing set (made 2026-09-30) was saved from My AI Artwork today on this build: the save path is what signs. PNG saves from the same page for other features are signed (AI Creative Studio IMG_3929.PNG), so this JPG save does not sign. Android: signed (trainedAlgorithmicMedia, PHA ISS-07 held). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Headshot: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap My Artwork
4. Tap the AI Headshot tab
5. Tap a headshot set
6. Tap a photo
7. Tap Save
8. Connect the iPhone to a Mac with USB
9. Copy the saved photo from the camera roll to the Mac
10. Run clc2pa_verify on the saved photo

Result:
The saved AI Headshot photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Headshot 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_headshot.jpg} {20.16.6_headshot_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/04_ISS-C2PAI-04/`

---

## 5. ISS-C2PAI-05 — Hair Volume result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3926.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 2. Android signs Hair Volume correctly (Valid, compositeWithTrainedAlgorithmicMedia, 2026-12-03 run). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] Hair Volume: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap Hair Volume
4. Select a portrait photo
5. Tap Medium
6. Tap Generate
7. Tap the Apply (✓) button
8. Tap Save
9. Connect the iPhone to a Mac with USB
10. Copy the saved photo from the camera roll to the Mac
11. Run clc2pa_verify on the saved photo

Result:
The saved Hair Volume photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：Hair Volume 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_hairvolume.jpg} {20.16.6_hairvolume_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/05_ISS-C2PAI-05/`

---

## 6. ISS-C2PAI-06 — AI Replace result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3927.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 2. Run as Pro+ (Develop Info › Debug Subscription Plan), so the plan is not the cause. Android: signed (trainedAlgorithmicMedia). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Replace: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap AI Replace
4. Select a photo with an object
5. Draw a box around the object
6. Tap Describe with Text
7. Type 「a bouquet of flowers」
8. Tap Replace
9. Tap the Save button at the top right
10. Connect the iPhone to a Mac with USB
11. Copy the saved photo from the camera roll to the Mac
12. Run clc2pa_verify on the saved photo

Result:
The saved AI Replace photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Replace 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_replace.jpg} {20.16.6_replace_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/06_ISS-C2PAI-06/`

---

## 7. ISS-C2PAI-07 — AI Expand result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3928.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 2. Run as Pro+, so the plan is not the cause. Android signs AI Expand correctly (Valid, composite). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Expand: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Photos
3. Tap AI Expand
4. Select a photo
5. Tap 3:2
6. Tap Generate
7. Tap the Apply (✓) button
8. Tap Save
9. Connect the iPhone to a Mac with USB
10. Copy the saved photo from the camera roll to the Mac
11. Run clc2pa_verify on the saved photo

Result:
The saved AI Expand photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Expand 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_expand.jpg} {20.16.6_expand_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/07_ISS-C2PAI-07/`

---

## 8. ISS-C2PAI-08 — AI Edit Agent result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3931.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 6. Saved with the download button on Result 1. Android: signed (trainedAlgorithmicMedia). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Edit Agent: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Edit Agent on Home
3. Tap the Add Image button
4. Select a photo
5. Tap Next
6. Tap 「Transform into watercolor painting」
7. Tap Send
8. Wait for Result 1
9. Tap the Download button on Result 1
10. Connect the iPhone to a Mac with USB
11. Copy the saved photo from the camera roll to the Mac
12. Run clc2pa_verify on the saved photo

Result:
The saved AI Edit Agent photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Edit Agent 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_editagent.jpg} {20.16.6_editagent_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/08_ISS-C2PAI-08/`

---

## 9. ISS-C2PAI-09 — AI Enhance result saved without C2PA Content Credentials  ·  Class: Functional  ·  Severity: S2  ·  Owner: RD

**Report step:** iOS run 2026-12-07, IMG_3932.JPG  ·  **Reproduce:** 1/1  ·  **Verified on:** 20.16.6.2612041948

> **QA note — not pasted into eBug.** Basis: deck `CLC2PA_Verification.pptx` slide 8 (「範圍內用到任何 AI 功能 → 是」). Credits charged: 6. Android: PHA26V202P0005 (same symptom, other OS). The verifier reads other files of this session as signed (AI Creative Studio IMG_3929.PNG, Image to Video IMG_3933.MP4), so the check works; every JPG saved from an editor, Save & Share or a download button in this run is unsigned. Repro steps are the path QA used.

**Short Description:**

```
PHD-i 20.16.6 - [AIAgent] AI Enhance: Saved AI result has no C2PA Content Credentials (no manifest)
```

**Description:**

```
Repro Steps:
1. Launch the APP
2. Tap AI Enhance on Home
3. Select a photo
4. Tap Enhance in the intro dialog
5. Tap Advanced
6. Tap Enhance
7. Tap the Apply (✓) button
8. Tap Save
9. Connect the iPhone to a Mac with USB
10. Copy the saved photo from the camera roll to the Mac
11. Run clc2pa_verify on the saved photo

Result:
The saved AI Enhance photo has no C2PA manifest; clc2pa_verify reports 「no JUMBF data found」.
摘要：AI Enhance 產出的照片存檔後沒有 C2PA 簽章（驗證顯示無 manifest）。
{20.16.6_enhance.jpg} {20.16.6_enhance_log.txt}

Expect Result:
A photo made with an AI feature is saved with valid CyberLink C2PA Content Credentials.
摘要：使用 AI 功能產出的照片，存檔時應附上有效的 CyberLink C2PA 簽章。
Spec string: 「範圍內用到任何 AI 功能 → 是」

Note:
Device: iPhone 16 / iOS 18.1
Spec Link: CLC2PA kit folder, CLC2PA_Verification.pptx slide 8 (AI feature → signed) -
https://cyberlinkcorp-my.sharepoint.com/shared?id=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments%2FRD%5FInternal%2FRD%2DCT%2FShared%5Ffolder%2Fpike%2F%5F2607%5FC2PA%2Fkit&listurl=%2Fpersonal%2Fdept%5Fonedrive%5Fcyberlink%5Fcom%2FDocuments
<Claude Reviewed>
```

**Images:** `20261207_eBug_drafts_C2PA_20.16.6_images/09_ISS-C2PAI-09/`

---

# Not raised

| Finding | Why not raised |
|---|---|
| AI Hairstyle, AI Art, AI Creative Studio, AI Try-On, AI Video Try-On: signed trainedAlgorithmicMedia, not composite | Not in this request (user asked for the 9 unsigned); same problem as Android ISS-C2PA-07, held there |
| Character Motion Swap, AI Anime Video: every library video rejected by the aspect-ratio check | Not a C2PA finding; being rechecked with the user's own videos |
| AI Group Shot | No entry point found on R24; not tested |
| Image to Video, Reel Creator | Pass: Valid, compositeWithTrainedAlgorithmicMedia |

## Owner split

| Owner | Entries |
|---|---|
| RD | 1–9 |

### Filing order

**1**–**9**. Nothing is filed until the review page's decisions come back.
