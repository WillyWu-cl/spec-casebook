# TR261208-0011 — Segment 2: C2PA (PHA26V202P0001–0006)

- Device: Samsung Galaxy S23 (RFCW2198L7B), Android 16. App com.cyberlink.photodirector 20.19.5 (versionCode
  90201950, installed 13:05:48), Test Server, signed out, debug 「Set to subscriber」 ON (left as is).
- Start 14:38 (logcat capture running since 14:32:49), end 15:00:24 (`pull-logs seg2`).
- Logs: `logs/seg2-20261208-150024/logcat-live.txt` (+ `logcat-buffer.txt`). Each pulled file has a `_log.txt` excerpt
  beside it (Photo_Result_Save, Exporter, and the app's C2PA decision line `x02: Sign … usedGenerativeAi=…` followed by
  `Signed …` or `Not signed by policy …`).
- Tools: `c2patool.exe` (full JSON in `*_c2patool.txt`) and `clc2pa-cli verify --summary` (`*_clc2pa.txt`, exit code on
  the last line). Every save was from the editor's top-right Download (Save & Share page); the newest file in
  `/sdcard/DCIM/PhotoDirector/` named with the save second was pulled into `c2pa/<label>/`.
- Photos: the app's own Sample Photos album (PhDM_example_*.jpg, no manifest in the sources per the log).
- Contact sheet of all saved files: `c2pa/contact-sheet.jpg`.

## Credits

Start 2000 (`screenshots/s2-01-mine.png`), end 1962 (`screenshots/s2-99-mine-end.png`) — 38 used. The server credit
history in the log (`getCreditHistory`) lists exactly these consumes:

| Time | Feature (featureId) | Charge |
| --- | --- | --- |
| 14:40:16 | AI Removal PRO (ObjectRemovalV2) | 2 |
| 14:42:25 | AI Glow Up (AIGlowUpV2) | 2 |
| 14:44:34 | AI Background (PeopleBackgroundV3) | 9 |
| 14:46:15 | AI Scene (AIScene) | 1 |
| 14:47:54 | AI Enhance Advanced (PhotoEnhanceV2) | 6 |
| 14:51:27 | AI Exposure (AIExposure) | 8 |
| 14:53:15 | AI Glow Up, editor entry (AIGlowUpV2) | 2 |
| 14:54:52 | AI Enhance Advanced, editor entry (PhotoEnhanceV2) | 6 |
| 14:56:32 | AI Expand, control 2 (AIExtenderV2) | 2 |

No purchase sheet or Google Play dialog appeared. (The log shows the app's own background `doVerifyPurchase` /
`updatePurchasedInfo` checks of existing purchases; nothing was bought.)

## Summary

| Bug | Feature | Saved file | Manifest | Verdict |
| --- | --- | --- | --- | --- |
| PHA26V202P0001 | AI Removal PRO (Box) | 2026-12-08-14-40-50-003.jpg | Yes, Valid, CyberLink, compositeWithTrainedAlgorithmicMedia | **OK** |
| PHA26V202P0002 | AI Glow Up | 2026-12-08-14-43-23-900.jpg (+ editor entry 14-53-58-511) | **No** (both entries) | **Fail** |
| PHA26V202P0003 | AI Background | 2026-12-08-14-45-21-249.jpg | Yes, Valid, CyberLink, compositeWithTrainedAlgorithmicMedia | **OK** |
| PHA26V202P0004 | AI Scene | 2026-12-08-14-46-56-035.jpg | Yes, Valid, CyberLink, compositeWithTrainedAlgorithmicMedia | **OK** |
| PHA26V202P0005 | AI Enhance Advanced | 2026-12-08-14-48-41-749.jpg (+ editor entry 14-55-38-311) | **No** (both entries) | **Fail** |
| PHA26V202P0006 | AI Exposure | 2026-12-08-14-52-24-402.jpg | Yes, Valid, CyberLink, compositeWithTrainedAlgorithmicMedia | **OK** |

Every signed file: c2patool `validation_state: Valid`, signature `Es256`, issuer / common_name `CyberLink`,
claim_generator_info PhotoDirector 20.19.5 + com.cyberlink.clc2pa 1.0 + c2pa_rs 0.90.20, one assertion
`c2pa.actions.v2` = `c2pa.created` with digitalSourceType `…/compositeWithTrainedAlgorithmicMedia`; c2patool's
validation_status has one informational entry `signingCredential.untrusted` (CyberLink test certificate not in
c2patool's trust list), all claimSignature / hashedURI / dataHash checks succeed. clc2pa-cli exit 0 with
`validation_state":"Valid"`, `issuer":"CyberLink"`, `generative_ai":true`, `ai":true`. Every unsigned file:
clc2pa-cli exit 3 `clc2pa: sdk: no JUMBF data found`, c2patool `Error: No claim found` (exit 1).

## PHA26V202P0001 — AI Removal (PRO, Box) → OK

- Path: Launcher Home › AI Removal tile › Sample Photos › croissant + coffee cup photo › intro 「Try First」 (PRO on,
  Smart Select › Box already selected) › box drawn around the cup › Generate (2 credits) › ✓ › top-right Download.
- Result before save: cup replaced by generated content (`s2-p1-08-generated.png`, `s2-p1-09-applied.png`); save page
  `s2-p1-10-savepage.png`.
- File: phone `/sdcard/DCIM/PhotoDirector/2026-12-08-14-40-50-003.jpg` (210,820 B, 1236×1600) → `c2pa/PHA26V202P0001/`.
  Pulled image shows the applied result (cup gone).
- c2patool: Valid, CyberLink, `c2pa.created` / compositeWithTrainedAlgorithmicMedia (+ `signingCredential.untrusted`).
- clc2pa-cli: exit 0, Valid, issuer CyberLink, source_type compositeWithTrainedAlgorithmicMedia, generative_ai true.
- Log: `Photo_Result_Save:{used_features=ai_removal_gai}`; `x02: Sign …1000011827: usedGenerativeAi=true` →
  `Signed …`. (libclc2pa.so / libclc2pa_jni.so loaded at this first save, 14:40:50.)
- Verdict OK: the credit-consuming PRO removal result is now saved with valid CyberLink Content Credentials declaring
  trained-algorithmic media.

## PHA26V202P0002 — AI Glow Up → Fail

- Path 1 (bug's flow): Launcher › AI Photos tab › AI Glow Up › 「Try now」 › 「Continue」 › Sample Photos portrait (dark
  hair, brown jacket) › Generate (2 credits) › ✓ (lands in the editor's Beautify panel with AI Glow Up) › panel ✓ ›
  top-right Download. (AI Glow Up is not on the Home tab; it is in the AI Photos tab.)
- Result before save `s2-p2-06-result.png`, after apply `s2-p2-07-applied.png`; save page `s2-p2-09b-savepage.png`
  (a Rate Us dialog appeared first, closed with 「Not Now」).
- File: `/sdcard/DCIM/PhotoDirector/2026-12-08-14-43-23-900.jpg` (372,374 B, 1280×1280) → `c2pa/PHA26V202P0002/`.
  Image shows the retouched portrait.
- c2patool: `Error: No claim found`. clc2pa-cli: exit 3, `no JUMBF data found`.
- Log: `Photo_Result_Save:{used_features=ai_glow_up}`; `x02: Sign …1000011828: usedGenerativeAi=false` →
  `Not signed by policy: …, usedGenerativeAi=false`.
- Second entry (extra check, same result): Launcher › Edit › same portrait › Portrait tab › Beautify › AI Glow Up ›
  Generate (2 credits) › ✓ › ✓ › Download → `2026-12-08-14-53-58-511.jpg` (`c2pa/PHA26V202P0002-editor-entry/`): no
  manifest (exit 3 / No claim found); log `usedGenerativeAi=false` → `Not signed by policy`
  (`s2-x2-03-result.png`, `s2-x2-04-savepage.png`).
- Verdict Fail: the credit-consuming Glow Up result is still saved without Content Credentials from both entries. The
  app's own decision line says the session reaches the signer with `usedGenerativeAi=false`, i.e. Glow Up still does not
  set the AI flag on this build.

## PHA26V202P0003 — AI Background → OK

- Path: Launcher › AI Photos › AI Background › 「Continue」 › Sample Photos full-body photo (man sitting on steps) ›
  Outdoor › Sunset Beach › Generate (9 credits) › ✓ › Download.
- Result `s2-p3-04-result.png` (man on a sunset beach), save page `s2-p3-06-savepage.png`.
- File: `/sdcard/DCIM/PhotoDirector/2026-12-08-14-45-21-249.jpg` (396,526 B, 1536×1024) → `c2pa/PHA26V202P0003/`.
  Image shows the new background.
- c2patool Valid / CyberLink / compositeWithTrainedAlgorithmicMedia; clc2pa-cli exit 0 Valid.
- Log: `used_features=ai_people_bg`, `used_people_bg=Style_7034_Sunset-Beach_PeopleBackground`; `usedGenerativeAi=true`
  → `Signed`.
- Verdict OK.

## PHA26V202P0004 — AI Scene → OK

- Path: Launcher › AI Photos › AI Scene › 「Continue」 › Sample Photos street photo (tram and clock tower) ›
  Scandinavian (a scene tap generates directly; no separate Generate button; 「Cost 1 credit per creation」) › ✓ ›
  Download. The bug's steps say "portrait"; the feature's own tips say to avoid photos with people, so a street scene
  was used.
- Result `s2-p4-03-result.png` (street redrawn in Scandinavian style), save page `s2-p4-05-savepage.png`.
- File: `/sdcard/DCIM/PhotoDirector/2026-12-08-14-46-56-035.jpg` (518,676 B, 1200×1600) → `c2pa/PHA26V202P0004/`.
  Image shows the restyled scene.
- c2patool Valid / CyberLink / compositeWithTrainedAlgorithmicMedia; clc2pa-cli exit 0 Valid.
- Log: `used_features=ai_scene_generative`; `usedGenerativeAi=true` → `Signed`.
- Verdict OK.

## PHA26V202P0005 — AI Enhance (Advanced) → Fail

- Path 1 (bug's flow): Launcher Home › AI Enhance tile › Sample Photos (man with balloons) › 「Got it」 › Advanced ›
  General › Enhance (6 credits; the button is labelled 「Enhance」, not Generate; ~25 s 「Refining textures…」) ›
  「Enhanced」 › ✓ › Download.
- Result `s2-p5-06-result.png`, save page `s2-p5-08b-savepage.png` (Rate Us dialog closed with 「Not Now」 first).
- File: `/sdcard/DCIM/PhotoDirector/2026-12-08-14-48-41-749.jpg` (806,601 B, 2512×1664 — upscaled) →
  `c2pa/PHA26V202P0005/`. Image shows the enhanced photo.
- c2patool: `Error: No claim found`. clc2pa-cli: exit 3, `no JUMBF data found`.
- Log: `used_features=ai_enhance`, `used_enhance=advanced_general`; `x02: Sign …1000011831: usedGenerativeAi=false` →
  `Not signed by policy`.
- Second entry (extra check, same result): Launcher › Edit › same photo › Enhance tab › AI Enhance › Advanced ›
  Enhance (6 credits) › ✓ › Download → `2026-12-08-14-55-38-311.jpg` (2512×1664, `c2pa/PHA26V202P0005-editor-entry/`):
  no manifest; log `usedGenerativeAi=false` → `Not signed by policy`.
- Verdict Fail: the credit-consuming Advanced enhance result is still saved without Content Credentials from both
  entries; the app passes `usedGenerativeAi=false` to the signer.

## PHA26V202P0006 — AI Exposure → OK

- Path: AI Exposure is not a Launcher tile, not in the AI Photos tab and not under Home › View all (that page is a
  template gallery). Real path: Launcher › Edit › Sample Photos (woman with yellow background) › Enhance tab ›
  Adjustments › Light › AI Exposure › intro 「Try it」 › Generate (8 credits, ~4 s 「Understanding the image…」) ›
  ✓ › Adjustments ✓ › Download.
- Result `s2-p6-08-result.png`, save page `s2-p6-11-savepage.png`. The exposure change is subtle on this
  already well-lit photo; the save event and charge confirm it was applied.
- File: `/sdcard/DCIM/PhotoDirector/2026-12-08-14-52-24-402.jpg` (301,372 B, 1067×1600) → `c2pa/PHA26V202P0006/`.
- c2patool Valid / CyberLink / compositeWithTrainedAlgorithmicMedia; clc2pa-cli exit 0 Valid.
- Log: `used_features=adjustment` + `used_features=ai_exposure`; `usedGenerativeAi=true` → `Signed`.
- Verdict OK.

## Side effects (impact: save after applying)

**Control 1a — AI Removal with PRO off (free removal): now signed (changed).** Launcher › AI Removal › croissant photo ›
「Try First」 › PRO switched off › Smart Select › Box around the cup › Remove (no credit cost shown; credits stayed 1962)
› ✓ › Download → `2026-12-08-14-59-00-279.jpg` (1236×1600, `c2pa/control1-removal-pro-off/`; `s2-c1-01-prooff.png`,
`s2-c1-03-removed.png`, `s2-c1-04-savepage.png`). Result: manifest present, c2patool Valid, CyberLink,
compositeWithTrainedAlgorithmicMedia; clc2pa-cli exit 0, `generative_ai":true`. Log `used_features=ai_removal`
(not `ai_removal_gai`), `usedGenerativeAi=true` → `Signed`. On 2026-12-03 (20.19.5, earlier build) the same free removal
(12-47-57-013) was unsigned, which the user then called expected ("only the credit-consuming PRO removal counts as AI").
So the fix changed this: the non-generative removal is now declared as trained-algorithmic / generative AI. Whether that
is right is a ruling for the user / PM (the deck's "any AI feature → signed" could cover it; the earlier ruling did not);
not judged here.

**Control 1b — Edit Room crop only (no AI): unsigned as expected.** Launcher › Edit › street photo › Crop › Square ›
✓ › Download → `2026-12-08-14-59-55-160.jpg` (1200×1200, `c2pa/control1b-crop-only/`): clc2pa-cli exit 3, c2patool
No claim found; log `used_features=crop_rotate`, `usedGenerativeAi=false` → `Not signed by policy`. OK.

**Control 2 — AI Expand (signed before): still signed Valid.** Launcher › AI Photos › AI Expand › 「Try now」 › Sample
Photos (woman in straw hat) › 3:2 › Generate (2 credits) › ✓ › Download → `2026-12-08-14-57-42-884.jpg` (1600×1066,
`c2pa/control2-ai-expand/`; `s2-c2-06-result.png`, `s2-c2-07-savepage.png`): Valid, CyberLink,
compositeWithTrainedAlgorithmicMedia, clc2pa-cli exit 0; log `usedGenerativeAi=true` → `Signed`. OK.

**Saved images look right.** All 11 pulled files open, show the applied result (not the original, not blank), upright,
expected sizes (see table above and `c2pa/contact-sheet.jpg`). The PRO-off removal leaves the cup's shadow on the table
(normal quality of the free removal, out of scope).

## Other observations

- The app now logs its signing decision per save (`x02: Sign <uri>: usedGenerativeAi=<bool>, sources=[…]` then `Signed`
  or `Not signed by policy`); that line is the clearest evidence for RD: Glow Up and AI Enhance Advanced reach the
  signer with `usedGenerativeAi=false`.
- No new clc2pa / Aigc / watermark error lines; the only library lines are the clc2pa .so loads at the first save.
- A Rate Us dialog appeared after Download four times (14:43, 14:48, 14:55, 14:59); each closed with 「Not Now」.
- App left on the Launcher Home tab; Appium server and 「Set to subscriber」 untouched.
