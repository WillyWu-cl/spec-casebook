# Verify plan — TR261209-0090 C2PA bugs on R28 (iPhone 15), 2026-12-11

- TR: TR261209-0090 (R27, 20.16.6.2612091907). User: verify on iPhone 15 with the newest build → **R28 20.16.6.2612101227**
  (TR261210-0016; newest folder on the Testing share; already installed on the iPhone 15, AdHoc ipa MD5 matches
  `Cyberlink.MD5`).
- Phone: iPhone 15 `00008120-000628103452201E`, iOS 17.6.1, WDA port 8101.
- Scope: the 9 bugs on the verify list, all WILLY_WU: PHI262612P0001–0009 (status TRCreated, resolved in 2612091907).
- Previous check: R25 on this phone (`../2026-12-08-c2pa-r25-iphone15/`): P0001–0008 Valid, P0009 AI Enhance no manifest.

## RD note (same on all 9)

- Root cause: JPEG album save used `addResource(with:data:)`, which drops the APP11 (JUMBF) C2PA segment; AI Headshot
  pack selection / pack preview never marked the result as AI-generated.
- Solution: album saves (single and multi-image) write a temp file and use `addResource(with:fileURL:)`; Headshot,
  Avatar and Fashion pack selection and pack preview pages, and Save & Share photo and video pages, mark the result
  AI-generated before saving. Impact: N/A. No comments on any bug.
- Expect Result (each bug): the saved AI result carries a valid CyberLink C2PA manifest (generative AI).

## Order (one journey, iPhone 15)

0. About page: read the build (2612101227). Settings › About › Develop Info: Debug Subscription Plan → Pro+ (no
   relaunch afterwards). Note the signed-in account / tier from the app menu. DCIM baseline listing.
1. AI Photos › AI Glow Up → editor ✓ › Save (P0001)
2. AI Photos › AI Face Swap → result › download (P0002) — use an AI-generated face (celebrity block seen on R25)
3. AI Photos › AI Background → editor ✓ › Save (P0003)
4. AI Photos › Hair Volume → editor ✓ › Save (P0005)
5. AI Photos › AI Replace → result › Save (P0006)
6. AI Photos › AI Expand → editor ✓ › Save (P0007)
7. Home › AI Enhance → editor ✓ › Save, Standard and Advanced (P0009)
8. Home › AI Edit Agent → result › download (P0008)
9. My AI Artwork › AI Headshot pack → pack preview › download, pack selection › download 2 (P0004)
10. Side effects named by the Solution: an Avatar or Fashion pack preview/selection save if one exists on the
    account; Save & Share photo save, and one video Save & Share save if an item exists.
11. Pull every new DCIM file with pymobiledevice3 AFC, run `clc2pa_verify` on each; record in `results.tsv`.

Verdict per bug: Valid CyberLink manifest with generative AI → OK; no manifest / invalid → Fail (re-try once to rule
out flake); path not reached → Hold.
