# TR261216-0065 verify plan (Pixel 8a) — 2026-12-22

- TR: TR261216-0065, PHD-A 20.20.0.v202612161943 (R2), testers BIAGGI_LI, WILLY_WU. Verify list: 8 bugs, all created
  by WILLY_WU; PHD-A rule: every verify-list bug is in scope whoever created it (none excluded). No QA Report on the TR
  yet for these rows (all 「NOT verified」 on 2026-12-22).
- Device: Google Pixel 8a (42201JEKB02229). Installed APK MD5 599646ddb8e9da72f6a7e685a92fbff8 = cached TR build
  (`~/.spec-agent-v2/android/apks/20.20.0.v202612161943/`, same file as the 12-17 runs), versionCode 90202000,
  installed 2026-12-18 18:02. Not reinstalled.

## Per bug: expectation, RD note, check

| Bug | Expect Result | RD note (root cause → solution) | Check |
| --- | --- | --- | --- |
| P0171 Swipe Collage colour picker ✕/✓ | Text panel ✕/✓ not shown on the Color Picker page | Text ✕/✓ showed beside the picker's own buttons; drag added preview colour to custom swatch even on Cancel → hide ✕/✓ while picker open; custom swatch added only on Done | Year-end Recap → + → Text → ✓ → STYLE → colour wheel: no ✕/✓; drag colour then Cancel → no new custom swatch; drag then Done → custom swatch added. Side effects: picker Done/Cancel return to panel with ✕/✓ back |
| P0172 Swipe Collage Text categories | Text page categories follow the spec design | Style & Preset tabs → capsule indicator, divider removed; 4 Style tabs split row equally; Preset category tabs scroll; (root cause also: favourites and No effect item missing) | Same flow → Text: capsule tabs, no divider, 4 Style tabs equal; Preset tabs scroll; compare with Swipe Collage Figma text panel where in repo |
| P0157 Reel Creator from Edit Room | Edited photo pre-selected for the template | Edit Room dropped the photo id → now passed; picker pre-selects it, normal photo checks still run | Edit → photo → Crop › Rotate → apply → Effects › Reel Creator › Continue → Horror Movie › Use Template: edited photo pre-selected. Side effects: launcher Reel Creator entry unchanged (no pre-selection) |
| P0184 Camera live makeup | Saved photo has the preview's makeup | Export used live Clair tracker (face_num 0) → still-image detection on the export buffer | Camera › Makeup › Lipstick Classic Red 04 + Eyeshadow Lavender, shutter several times; saved photos show makeup; log face_num ≥ 1. Needs a real face in front of the camera (tester, front camera) |
| -0063 AI Art NSFW source | App checks whether the source photo is NSFW | "Checks NSFW results and retries; no source-image NSFW precheck found" | Import NSFW photo, style, Generate: is the source blocked? |
| -0064 AI Creative Studio NSFW source | same | "Blocks NSFW results, handles 4002; photo validation only aspect ratio"; PM: iOS 20.16.6 source check, Android not to follow | same |
| -0065 AI Glow Up NSFW source/result | App checks source or result | "Handles NSFW results; no source precheck"; PM as above | same, and what the result does |
| -0067 AI Background NSFW source | same as -0063 | "Handles NSFW results through retries and errors; no source precheck" | same |

The four NSFW bugs: RD's notes state no source check was added (PM: Android does not follow iOS). Per
`verify.md` a "not fixed / no need fix" note changes nothing: if the source photo is still accepted, Fail. Fixture:
local QA material `~/Desktop/BUG/PHD/2026/2026 1月/PHD_0128/NSFW/` pushed to `/sdcard/Pictures/Spec-Agent-v2-Verify/nsfw/`
if the Pixel has none; removed at the end.

## Order

1. Setup: volume 0, logcat start, server Test Server, tier (Mine), credits.
2. Swipe Collage P0172 → P0171 (same panel).
3. Edit Room P0157 (+ launcher Reel Creator side check).
4. NSFW: AI Art, AI Creative Studio, AI Glow Up, AI Background.
5. Camera P0184 last (needs the tester's face).
6. Restore: NSFW fixture deleted, volume, debug switches as found; pull logs `--end`.
