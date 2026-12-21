# TR261217-0050 verify (Pixel 8a) — 2026-12-18

- TR: TR261217-0050, PHD-A 20.19.7.v202612171817 (R19), testers WILLY_WU, BIAGGI_LI. Verify list: 5 bugs, all created
  by WILLY_WU (none excluded). Note: P0188's resolve record names 20.20.0.v202612161943 as its build; it is on this
  TR's list and was verified on 20.19.7 (RD change log of this TR: 「Launcher: Update the settings icon」).
- Device: Google Pixel 8a (42201JEKB02229), Android 16. Installed APK MD5 3D50F09F1C455B5A6021DFA8E0C90B40 = the TR's
  `Cyberlink.MD5` (NAS `CL_Deluxe.20.19.7.v202612171817_PHA261029-01_R19`); installed 2026-12-18 09:27 (already on
  the phone, not reinstalled). About: 20.19.7 / SR PHA261029-01.
- Server: Test Server (launcher banner). Account: not signed in. Tier at start Free (「Upgrade to Premium!」); debug
  「Set to subscriber」 ON for the run (「Hello VIP!」, `04-mine-premium.png`), OFF again at the end
  (`06-end-state.png`, Mine 「Upgrade to Premium!」).
- Credits 1869 → 1841 (−28 = 4 Advanced enhances × 6 + 2 Glow Up × 2). Batch Advanced charged nothing. No purchase.
- Volume 0. Logs: `logs/verify-20261218-100716/` (capture stopped, `logcat status` = not running).
- Phone restored: automatic date/time on (was set to 2026-12-10 for P0188 only), Appearance System Default,
  subscriber OFF, temporary album `DCIM/00AAVerify` (3 copied photos) deleted and unindexed.
- C2PA: c2patool / clc2pa-cli are not on this computer. Each save was checked two ways: the app's own decision line
  (`s02: Sign … usedGenerativeAi=…` → `Signed …` / `Not signed by policy …`) and `tools/c2pa_check.py` (APP11 JUMBF
  `c2pa` manifest store present, claim generator, action). The script was calibrated on the 12/08 files: it reports
  the c2patool-Valid P0003 file as MANIFEST PRESENT and the 「No claim found」 P0002 file as NO MANIFEST. Signature
  validity itself was not re-validated with c2patool.

## Verdicts (proposed)

| Bug | Verdict | One line |
| --- | --- | --- |
| PHA262026P0188 | OK | Regular IAP crown is #FF9447 with a dark crown and the gear #3F3A38, both equal to the guideline frame 6481-10097; light mode gear matches too |
| PHA262026P0173 | OK | On Advanced Anime and General (both GPT NSFW_ERROR → AIEnhanceFallback) the loading cursor stays up through 「Optimizing clarity…」 until the fallback image shows |
| PHA26V202P0002 | OK | AI Glow Up saved from both entries (AI Photos tile; Edit › Portrait › Beautify) is signed: `usedGenerativeAi=true` → `Signed`, manifest present |
| PHA26V202P0005 | **Fail** (user, 2026-12-18) | AI Enhance Advanced from the Launcher and from the editor is signed; Batch Edit's Advanced AI Enhance is still saved unsigned although RD's Solution says it is now flagged |
| PHA262026P0174 | OK (user, 2026-12-18) | No error or broken result entry in My AI Artwork; GPT-failed runs show only their fallback result, which the creator ruled is not a 「failure image」 |

## PHA262026P0188 — Launcher IAP crown colour → OK

- RD note: Issue reported by PM → 「Confirmed by PM: adjust settings icon per guideline」 (Figma 20240904_launcher
  6481-10097; JANE_LAI comment: adjust settings & IAP button style per that guideline). Changeset PR 2361.
- Today (12/18) is inside the Xmas Sale (R-001: 12/11–12/27), where a free user's icon is the gold crown with a Santa
  hat by design (`phd/xmas-ny-sale` R-030; `p0188-01-launcher.png`, `btnLauncherCampaignPurchase`). The bug (filed
  12/04) is about the regular icon, so the phone clock was set to 2026-12-10 10:00 (auto time off, `cmd alarm
  set-time`) and the app relaunched: `btnLauncherPurchase` shows (`p0188-02-launcher-regular.png`, crop
  `p0188-02-crop.png`).
- Pixel colours: app crown circle (255,148,71) = Figma (255,148,71); crown glyph (30,16,6) dark; app gear circle
  (63,58,56) = Figma (63,58,56), white gear with a grey ring as drawn. Guideline image `figma/6481-10097.png`, crops
  `figma/crops.png`.
- Light Mode (Settings › Appearance): gear is the light circle with a dark gear as in the guideline's light frame
  (`p0188-05-crop.png`); restored to System Default.
- Side effects: none seen (places checked: crown opens the 「PhotoDirector Premium」 page `p0188-03-iap.png`; gear
  opens Settings; dark and light launcher; sale skin during the sale).

## PHA262026P0173 — AI Enhance loading cursor before the fallback image → OK

- RD note: the waiting cursor was hidden before calling the fallback API → hidden after the fallback flow completes.
  Impact: AI Enhance.
- Fallback trigger: Advanced on a cartoon (`a_olaf.jpg` = Download/d851900.jpg) makes GPT Image 2.5 return
  NSFW_ERROR, then `AIEnhanceFallback` runs (the path known from ISS-AE-01).
- Run 1, Advanced **Anime** (recording `recordings/p0173-anime-olaf.mp4`): NSFW_ERROR 09:42:37.8, fallback export
  09:42:43.6, result shown ~09:42:47. Frames each second (`p0173-tile.png`): cursor + 「Refining textures…」 →
  「Optimizing clarity…」 (fallback stage) with the cursor until the result; 10 fps across the switch
  (`p0173-zoom.png`): dimmed photo with cursor, one fade frame, result — no frame without the cursor.
- Run 2, Advanced **General**, the bug's scenario (`recordings/p0173-general-olaf.mp4`, `p0173-general-tile.png`):
  NSFW_ERROR 09:47:09.4, same sequence, cursor up until the result (~09:47:17.8).
- Side effects: none seen (places checked: the result page after the fallback, 「Enhanced」 state, ✓ to the editor and
  save, 「Your work in Advanced mode will be saved here.」 tip).

## PHA26V202P0002 — AI Glow Up C2PA → OK

- RD note (shared with P0005): leaving Beautify restored the extra data saved on entry over the new result, losing
  the AI flag → `ImageExtraData.copyFaceInfo` so only face data is overwritten. Impact: AI Glow Up room and AI Enhance
  room.
- Entry 1 (bug's flow): AI Photos › AI Glow Up › Try now › Continue › `c_portrait.jpg` › Generate (2 credits) › ✓ ›
  ✓ › Download → `c2pa/PHA26V202P0002/2026-12-18-09-55-12-185.jpg`: MANIFEST PRESENT (PhotoDirector 20.19.7,
  `c2pa.created`, compositeWithTrainedAlgorithmicMedia); log `Photo_Result_Save used_features=ai_glow_up`,
  `Sign …6271: usedGenerativeAi=true` → `Signed`. Screens `p0002-01-room.png` … `p0002-04-savepage.png`.
- Entry 2 (editor, the changed code path): Edit › `c_portrait.jpg` › Portrait › Beautify › AI Glow Up › Generate (2) ›
  ✓ › Eye › Eye Brighten 25 ✓ › Beautify ✓ › Download → `c2pa/PHA26V202P0002-editor-entry/2026-12-18-09-57-27-701.jpg`:
  MANIFEST PRESENT; log `used_features=ai_glow_up` + `eye_brighten`, `usedGenerativeAi=true` → `Signed`.
- Side effects: none seen (places checked: after Glow Up the face is still detected in Eye Brighten's face selector,
  `p0002-08-eye-brighten.png`; Beautify tools after Glow Up; result look `p0002-06`, `p0002-09`).

## PHA26V202P0005 — AI Enhance (Advanced) C2PA → Fail (user ruling 2026-12-18)

- RD note: AI Enhance (Advanced) never set the AI-generated flag → 「Set needAigcWatermark for Advanced results in AI
  Enhance **and Batch Edit**; Standard and fallback results keep the previous value」.
- Entry 1 (bug's flow): Launcher › AI Enhance › `b_person.jpg` › Advanced › General › Enhance (6) — GPT succeeded ›
  ✓ › Download → `c2pa/PHA26V202P0005/2026-12-18-09-50-36-475.jpg`: MANIFEST PRESENT; log `used_enhance=advanced_general`,
  `usedGenerativeAi=true` → `Signed`.
- Entry 2: Edit › `c_portrait.jpg` › Enhance › AI Enhance › Advanced › Portrait (6) › ✓ › Download →
  `c2pa/PHA26V202P0005-editor-entry/2026-12-18-09-52-13-687.jpg`: MANIFEST PRESENT; `advanced_portrait`,
  `usedGenerativeAi=true` → `Signed`.
- Solution's other branches:
  - Standard General (no credit): `c2pa/side-standard/…09-58-33-327.jpg` NO MANIFEST, `std_general`,
    `usedGenerativeAi=false` → `Not signed by policy` — as the Solution says (keeps the previous value).
  - Fallback (GPT NSFW_ERROR → AIEnhanceFallback, charged 6): `c2pa/fallback-anime/…09-44-59-309.jpg` NO MANIFEST,
    `advanced_anime`, `usedGenerativeAi=false` → `Not signed by policy` — as the Solution says (fallback keeps the
    previous value).
  - **Batch Edit › AI Enhance (Advanced)**, 2 photos (`b_person`, `c_portrait`), CyberLink engine (`GAIEnhance`,
    no credit charged) › ✓ › Save: `c2pa/side-batch-advanced/2026-12-18-10-04-56-226.jpg` and `…-578.jpg` both NO
    MANIFEST; log `Sign …6274/6275: usedGenerativeAi=false` → `Not signed by policy`. Screens `se-02` … `se-05`.
    **The Solution says Batch Edit Advanced results are now flagged; this build does not sign them.**
- By the 2026-12-17 rule (*Not as expected = Fail*: a result that does not follow what a comment in the bug says, RD's
  Solution included, is Fail) the Batch Edit branch makes this bug Fail. Against it: the bug's own Expect Result is
  about credit-consuming AI features, and Batch Advanced charged nothing. **User ruling 2026-12-18: Fail** (the Batch Edit branch RD's Solution names is not met).

## PHA262026P0174 — AI Enhance failure images in My AI Artwork → OK (user ruling 2026-12-18)

- RD note: 「Issue in previous build」 → 「Skip error result in Artwork」. Impact: AI Enhance + Artwork. Changeset
  (PR 2231 commit 120463c) is not readable with this account (`gh` 404).
- Both GPT-failed runs of today (Anime and General on the cartoon, `generate_status: nsfw_failed`) are in My AI
  Artwork › Recent as 「AI Enhance」 2026/12/18 entries showing the **fallback result** image
  (`p0174-01-artwork.png`). The two GPT-successful runs (person, portrait) and both Glow Up results are there too
  (`p0174-03-artwork-recent.png`). No blank, broken or error-placeholder entry was seen.
- Open: does 「failure images」 in the bug mean these fallback results of a failed GPT generation (then still Fail) or
  an error/broken result entry (then OK)? The bug has no attachment and the 11/25 run records do not describe it.
- **User ruling 2026-12-18 (bug creator): the bug meant error / broken result entries, not fallback results → OK.**

## Other observations

- O-1 The fallback result of a GPT-failed Advanced enhance is charged 6 credits and saved without C2PA, by RD's
  design (Solution: fallback keeps the previous value). Related: ISS-AE-01 (fallback shown and charged with no notice).
- O-2 Batch Edit's AI Enhance shows only the Advanced description and an Enhance button with no credit cost; it ran on
  the CyberLink engine (`GAIEnhance`) and charged nothing on this Premium (debug) tier.
- O-3 During the Xmas Sale the launcher shows the Santa-hat crown (`btnLauncherCampaignPurchase`); the regular
  `btnLauncherPurchase` returns when the phone date is outside the sale.

## QA Report

- Filed **QR261218-0013** (https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261218-0013), 2026-12-18 11:15, after the
  user approved the review page: PHD-A text only, `PHD-A - Bug verification [OK=4, Fail=1]`; read back equal to
  `qa-report.ts text`. Receipt `qr-receipt.json`. After saving, P0173, P0174, V202P0002 and P0188 went to Close and V202P0005 to Fail.
