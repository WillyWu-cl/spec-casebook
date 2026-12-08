# AI Enhance (Android) — TC-003 Anime recheck, 2026-12-07

Recheck of R1's TC-003 (`../2026-12-07-r1/`) on other images, at the user's request. Table v1 row TC-003 only
(phase RC, segment RC-a). Pixel 8a (42201JEKB02229), PhotoDirector 20.19.5 (90201950), Test Server, Premium
(Mine 「Hello VIP!」). Wall time 9 min (08:36 – 08:45 UTC). Logs `logs/RC-a-20261207-164512/` (by-case/TC-003).

## Result
TC-003 **Fail (defect)**: Anime runs on GPT Image 2.5 for every anime / illustration image tried; only the R1 Olaf
image fails, and it fails on General too. The defect stays: after a GPT NSFW_ERROR the app silently shows the
CyberLink Advanced fallback as 「Enhanced」 and keeps 6 credits.

| # | Image (temporary album DCIM/00AIEnhance_RC) | Scenario | Time | Credits | Outcome | Ledger |
|---|---|---|---|---|---|---|
| A | Anime girl, pink hair, black dress (Download/myedit_ai_image_0618140158.jpg) | Anime | 33 s | 40 → 34 | GPT ok, succeed | −6 GPT |
| B | Chibi girl and kitten, Christmas tree (Download/myedit_ai_image_0618140518.jpg) | Anime | 31 s | 34 → 28 | GPT ok, succeed | −6 GPT |
| C | Anime-style portrait, cherry blossom (DCIM/VividAI/2025-10-22-11-38-38-072_artwork.jpg) | Anime | 35 s | 28 → 22 | GPT ok, succeed | −6 GPT |
| D | Control: R1 Olaf cartoon (Download/d851900.jpg, marked © Disney) | Anime | 33 s | 22 → 16 | NSFW_ERROR → fallback | −6 / +6 / −6 |
| E | Control: same Olaf image | General | 35 s | 16 → 10 | NSFW_ERROR → fallback | −6 / +6 / −6 |

Every attempt: `[advancedActionId] … actionId genimage_1_img_openai_gptimage2.5sunburst`, `[applyEffect]` style_id
`Style_003_Custom_AIImageEnhancement_gpt-image-2.5-sunburst`, mode `anime` (E: `general`). D and E: `E AIEnhanceViewModel:
[AdvancedEnhance] onError, error=NSFW_ERROR` (16:42:23, 16:44:09 local), `generate_status nsfw_failed`, then
`AIEnhanceFallback`; ledger (getCreditHistory, UTC) D 08:41:57 −6 gptimage2.5sunburst, 08:42:20 +6 returned, 08:42:29
−6 PhotoEnhance `genimage_1_img_cyberlink_advanced`; E 08:43:46 / 08:44:08 / 08:44:15 the same. No error and no
fallback on A–C. The button read 「Enhanced」 with no notice in all five.

Refund check: Mine 16 after D, 10 after E; credit page 10; Credits Details shows 「Generation failed, credits returned
+6」 between two 「AI Enhance Advanced −6」 for each failed attempt. 30 credits spent (5 × 6); no purchase.

## What it means
- Image-specific, not Anime-wide: the Olaf image is rejected by GPT's content check in Anime and General (3/3 Anime
  counting R1, 1/1 General); real anime and other illustrations pass. Likely the copyrighted Disney character
  (the image carries © Disney), reported by the server as NSFW_ERROR — an inference, not shown by any log.
- The defect in ISS-AE-01 is the handling of any GPT NSFW failure (silent paid fallback), not the Anime scenario.

## Not done
No non-character illustration exists on the phone; none tried. Nothing filed; the R1 run files and the eBug draft are
unchanged.

## Phone state
Premium ON, Test Server ON, balance 10. Temporary album DCIM/00AIEnhance_RC deleted and rescanned (MediaStore: none).
logcat capture stopped, Appium session ended, app on the Launcher.
