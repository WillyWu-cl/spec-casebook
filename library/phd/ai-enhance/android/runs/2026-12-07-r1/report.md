# AI Enhance (Android) — R1 report, 2026-12-07

Table v1 (13 rows, draft 20261207-155108), Pixel 8a (42201JEKB02229, Android 16), PhotoDirector 20.19.5 (90201950),
Test Server, Premium by the debug dialog 「Set to subscriber」 ON (Mine 「Hello VIP!」). No TR. Wall time 25 min
(08:03 – 08:28 UTC), one segment R1-a, no idle gap (`run-log.ts time --cases`).

## Tally
12 Pass · 1 Fail (defect) · 0 Blocked · 0 Not run.

| Case | Result | What was seen |
|---|---|---|
| TC-001 | Pass | General on 1 .jpg (person + city): GPT Image 2.5 (actionId genimage_1_img_openai_gptimage2.5sunburst, style Style_003_…_gpt-image-2.5-sunburst, mode general), 35 s, 100 → 94 |
| TC-002 | Pass | Portrait on 4.jpg (close-up, no jewellery on the phone): mode portrait, 26 s, 94 → 88 |
| TC-012 | Pass | After Portrait: General / Anime show 「Enhanced」 disabled, a tap starts nothing; Standard tab keeps 「Enhance」; 0 credits (Q-3) |
| TC-013 | Pass | ✕ then Edit room › AI Enhance on the same photo: scenarios tappable again; General on GPT, 26 s, 88 → 82 |
| TC-003 | Fail | Anime on an Olaf cartoon: GPT returns NSFW_ERROR, the app shows a fallback result as 「Enhanced」 with no notice and keeps 6 credits (−6, +6 returned, −6 fallback). 2/2. ISS-AE-01 |
| TC-004 | Pass | Product on the guitar PNG: mode product, 33 s, 76 → 70; transparent background returned black (O-2) |
| TC-005 | Pass | Scenery on Tokyo Tower at night (no daytime landscape on the phone): mode scene, 56 s, 70 → 64 |
| TC-006 | Pass | Pets on a tabby cat: mode pets, 37 s, 64 → 58 |
| TC-007 | Pass | Concert on a stage photo: mode concerts, 33 s, 58 → 52 |
| TC-008 | Pass | Three quick taps: one applyEffect, one generation (30 s), 52 → 46 |
| TC-009 | Pass | Mine 46; Buy Now › Detail lists each as 「AI Enhance Advanced −6」; 100 − 9 × 6 = 46 (TC-003's −6 / +6 / −6 visible) |
| TC-010 | Pass | Standard General: 「Creating Your AI Image」 ≈ 2.5 s (recorded), no GPT request, 40 → 40 |
| TC-011 | Pass | Standard Portrait: same, 5 s, 40 → 40 |

Every Advanced journey finished its generation (9 in the rows + 1 repro of TC-003); 26–56 s each.

## Credits
Balance was 0 at the start (fake credit UUID, KP-148): one 100-credit pack bought on the Google Play test sheet
(「Test card, always approves」, 「This is a test order, you will not be charged.」; sku phd_100_credit_paiduser),
upsell 「Not now」. 100 → 40: nine Advanced enhances in the rows plus one TC-003 repro, 6 each. Ledger
(getCreditHistory): every GPT enhance is PhotoEnhanceV2 / genimage_1_img_openai_gptimage2.5sunburst −6; each TC-003
attempt is −6 GPT, +6 returned, −6 PhotoEnhance / genimage_1_img_cyberlink_advanced (the fallback). Refund check done
on TC-003 (balance before, after, after leaving and reopening; Credits Details).

## Open questions (`android/question-status.json`)
- Q-1 determined: Standard stays non-GAI and free (TC-010, TC-011).
- Q-2 determined: 6 credits per Advanced enhance, charged once (TC-001 … TC-009).
- Q-3 determined: one Advanced enhance locks every Advanced scenario until AI Enhance is reopened; Standard is not
  locked (TC-012, TC-013), as the table assumes.

## eBug drafts (`android/ebugs/2026-12-07-r1/`, nothing filed)
- ISS-AE-01 [AIAgent] Functional, S2, RD — Advanced Anime on a cartoon fails with NSFW_ERROR, yet a fallback result
  is shown and charged (TC-003, 2/2). Dedupe: no same-OS duplicate; related PHA262026P0173 (fallback cursor, 20.19.0).
  Review page `20261207_eBug_review_AI-Enhance_20.19.5.html` (format check 0 errors). Filing waits for the user.

## Observations (`observations.md`)
- O-1 Buy Credit page kept 「My Credits 0」 right after the purchase until left.
- O-2 Product on a transparent PNG returns a black background.
- O-3 GenAI_Feature_Generate says from 「EditRoom」 for the Launcher entry.
- O-4 Standard is now 2.5–5 s (13–18 s on 2026-12-01) under 「Waiting time: about 1 minute」.
- O-5 – O-7 the fallback charge (ISS-AE-01), one image tried for NSFW, the temporary photo album.

## Fixtures and phone state
Photos: 1 .jpg, 4.jpg, 8.png from 00PHDa_Testing_Material; Olaf (Download/d851900.jpg), Tokyo Tower at night
(2592x1944.JPG), tabby cat (Cat_November_2010-1a.jpg), stage (IMG_5905_12m.jpg), copied into a temporary album
DCIM/00AIEnhance_R1 and removed at the end. The phone has no true anime image, no daytime landscape without people and
no close-up with jewellery: the closest were used. Left: Premium ON, Test Server ON, balance 40.

## Coverage
No control counts: no Figma inventory for this feature (Kanban-only spec).

## Tool notes
- Recipes added: `android/recipes/relaunch-from-launcher.steps`, `android/recipes/advanced-enhance.steps`.
- `log-slice.ts` windows are UTC against the Pixel's local-time logcat (+8), and TC-003 was re-recorded after its
  repro, so `by-case/` excerpts are offset; causes were quoted from `logcat-live.txt`.
- `device-android.ts ledger` does not exist on Android; the ledger was read from Credits Details and getCreditHistory.
