# Verify result — TR261209-0090 C2PA bugs on R28 (iPhone 15), 2026-12-11

- Build: PhotoDirector iOS **20.16.6 build 2612101227 (64)**, SR PHI260730-01 (About page: `screenshots/about-build.png`;
  `devicectl` reports bundle version 2612101227).
- Device: iPhone 15 `00008120-000628103452201E`, iOS 17.6.1, WDA port 8101.
- Account: Not signed in (Settings shows 「Sign in」); real tier Free, run with Develop Info › Debug Subscription Plan
  = **Pro+** (read back; the home 「pro」 button disappeared). No relaunch after setting it. Develop Info shows
  Demo Server on (orange 「Demo Server」 banner on Home).
- Verifier: CLC2PA kit `clc2pa_verify` (Mac). Files pulled raw from DCIM with pymobiledevice3 AFC
  (`dcim-baseline.txt` → `dcim-now.txt`, new files in `dcim-new.txt`, copies in `outputs/<feature>/`).
- Credits: 1405 → 1375 (30 used).

## Verdicts

| Bug | Feature / path | File | Verify | Verdict |
| --- | --- | --- | --- | --- |
| PHI262612P0001 | AI Glow Up › editor ✓ › Save | IMG_0079.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0002 | AI Face Swap › result › download | IMG_0080.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0003 | AI Background › editor ✓ › Save | IMG_0083.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0004 | AI Headshot pack preview › download; pack selection › download 2 | IMG_0090.JPG; IMG_0091.PNG, IMG_0092.PNG | Valid, CyberLink, generative AI (all 3) | OK |
| PHI262612P0005 | Hair Volume › editor ✓ › Save | IMG_0084.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0006 | AI Replace › result › Save | IMG_0085.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0007 | AI Expand › editor ✓ › Save | IMG_0086.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0008 | AI Edit Agent › result › download | IMG_0089.JPG | Valid, CyberLink, generative AI | OK |
| PHI262612P0009 | AI Enhance › editor ✓ › Save, Advanced and Standard | IMG_0087.JPG (Advanced), IMG_0088.JPG (Standard) | Valid, CyberLink, generative AI (both) | OK (was no manifest on R25) |

Every manifest: `validation_state` Valid, issuer / common name CyberLink (Es256), claim generator PhotoDirector 20.16.6
(clc2pa 1.0, c2pa_rs 0.90.20), one action `c2pa.created` with digitalSourceType `trainedAlgorithmicMedia`,
`generative_ai` true. Title `signed.jpg` / `signed.png` / `signed.mp4`. No retries were needed (no failures).

## Side effects (from RD's Solution)

- Save & Share video (Face Swap result, Video tab › Save): IMG_0081.MP4 — Valid, generative AI.
- Save & Share collage (Face Swap result, Collage tab › Save): IMG_0082.JPG — Valid, generative AI.
- Save & Share video (My AI Artwork › AI Anime Video item › Save): IMG_0093.MP4 — Valid, generative AI.
- My AI Artwork photo item (AI Hairstyle › download): IMG_0094.PNG — Valid, generative AI.
- Save & Share Photo tab: the photo is saved on arrival (the download), no separate Save button; covered by P0002's file.
- Avatar / Fashion pack preview and selection: **not reached** — My AI Artwork on this account has no AI Avatar or AI
  Fashion tab (tab ids: Recent, VideoAIAnime, AIArtisticAva, PeopleBackground, AICreativeStudio, PhotoAgent,
  PhotoEnhanceV2, AIExtender, AIFaceSwap, AIGlowUp, AIGroupShot, AIHairstyleV2, AIHeadshot, AIReplacement, AITryOn,
  AIVideoTryOn, AIVideoTransfer, AICinematicShorts, AIHairVolume, ImageToVideo, ImageFusion).

## Other observations

- digitalSourceType is still `trainedAlgorithmicMedia` with `c2pa.created` on every file, including edits of an
  existing photo (Glow Up, Background, Hair Volume, Replace, Expand, Enhance, Edit Agent), as on R25. A photo-input
  edit would usually be `compositeWithTrainedAlgorithmicMedia` with `c2pa.edited`; for RD/PM to confirm, not a fail of
  these bugs.
- Manifest title is the generic `signed.jpg` / `signed.png` / `signed.mp4`, not the saved file's name (as on R25).
- `--full` reports `signingCredential.untrusted` (CyberLink signing certificate not in the verifier's trust list); the
  summary state is still Valid.
- AI Headshot pack preview saves JPEG while pack selection saves PNG.
- In AI Enhance, choosing a photo starts an Advanced run at once; tapping Standard during that run is ignored, so
  Standard needs a tap after the Advanced result and a second Enhance.

## QA Report

Filed QR261211-0024 (https://ecl.cyberlink.com/IF3/qr/BPM/FormView/QR261211-0024), 2026-12-11: PHD-i - Bug verification [OK=9, Fail=0], PHD team template (text only), `qr-receipt.json`.
