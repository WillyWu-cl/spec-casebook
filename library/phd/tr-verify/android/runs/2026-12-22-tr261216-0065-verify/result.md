# TR261216-0065 verify (Pixel 8a) — 2026-12-22

- TR: TR261216-0065, PHD-A 20.20.0.v202612161943 (R2), testers BIAGGI_LI, WILLY_WU. Verify list: 8 bugs, all created
  by WILLY_WU (PHD-A: every verify-list bug in scope; none excluded).
- Device: Google Pixel 8a (42201JEKB02229). Installed APK MD5 599646ddb8e9da72f6a7e685a92fbff8 = the TR build
  (cached `~/.spec-agent-v2/android/apks/20.20.0.v202612161943/`), versionCode 90202000, installed 2026-12-18 18:02,
  not reinstalled. About: 20.20.0.
- Server: Test Server (launcher banner). Account: not signed in. Tier at start Free (Mine 「Upgrade to Premium!」);
  debug 「Set to subscriber」 ON from 09:53 for AI Glow Up / AI Background (Mine 「Hello VIP!」,
  `setup-mine-premium.png`).
- Credits (log `getMemberCreditRemain`): 786 → 784 (AI Art, ordinary photo) → 782 (AI Art NSFW, dialog says refunded
  but no refund seen) → 774 (Creative Studio 8) → 772 (Glow Up 2) → 763 (AI Background 9) → 772 (AI Background refund).
- Volume 0. Logs: `logs/verify-20261222-101247/` (capture stopped, `logcat status` = not running).
- Phone restored 10:12: 「Set to subscriber」 OFF (Mine 「Upgrade to Premium!」, `end-mine-free.png`), Test server and
  screenshot switches unchanged, NSFW folder deleted. Left on the phone: the two camera photos and the two Reel Creator
  saves in `DCIM/PhotoDirector`, and this run's NSFW-source results in My AI Artwork. Credits at the end 772.
- NSFW fixture: three NSFW photos copied from the S23's `DCIM/NSFW` album (`nsfw_test.jpg`, `nsfw_test2.png`,
  `2024-04-26-16-15-55-211.jpg`) to the Pixel's `Pictures/00Verify_NSFW/`; `nsfw_test2.png` (explicit nudity) used
  in all four features; folder deleted and unindexed 09:59. (The first push from the PC folder `PHD_0128/NSFW/` was
  the original bugs' evidence screenshots, not source photos; its one AI Art run at 09:40 is not evidence.)

## Verdicts (proposed)

| Bug | Verdict | One line |
| --- | --- | --- |
| PHA262026P0172 | OK | Swipe Collage Text panel: Preset categories and the four Style tabs use capsule tabs, no divider; Preset has Favorites and the No-effect item; Preset tabs scroll |
| PHA262026P0171 | OK | Text panel ✕/✓ hidden while the Color Picker is open (Color and Border); Cancel adds no custom swatch, Done adds it |
| PHA262026P0157 | OK | Edit Room › Reel Creator › Continue › template › Use Template: the rotated (edited) photo is pre-selected in the picker tray |
| PHA262026-0063 | Fail | AI Art accepts the NSFW photo, charges and generates; only the result is caught (`nsfw_failed` after `succeed`) |
| PHA262026-0064 | Fail | AI Creative Studio accepts the NSFW photo and generates a result (charged 8); no check |
| PHA262026-0065 | Fail | AI Glow Up accepts the NSFW photo and returns a nude result that can be saved (charged 2) |
| PHA262026-0067 | Fail | AI Background accepts the NSFW photo; the provider's moderation (4002) ends it in a generic Error with refund; no app check |
| PHA262026P0184 | OK | Front camera on the tester, Lipstick Classic Red 04 + Eyeshadow Lavender: the saved photos keep the makeup (`is_face_detected... 1` at capture) |

## PHA262026P0172 — Swipe Collage Text categories → OK
- RD note: Style and Preset category tabs should use the capsule design; AddPhoto presets have Favorites and No
  effect → both TabLayouts capsule, divider removed, 4 Style tabs equal, Preset categories scroll. Only affects the
  Swipe Collage text panel.
- Year-end Recap 「3 photos · 1 page」 (the bug's 「4 photos · 3 pages」 card is no longer in the catalog) › Use
  Template › Add Layer › Text: PRESET shows capsule categories Favorites / Trending (selected) / Background /
  Colorful / Simple / Basic, the No-effect ∅ tile first (`p0172-03-text-panel.png`); dragging scrolls them
  (`p0172-05-preset-scrolled.png`). STYLE: Color / Format / Border / Shadow split the row, capsule on Color
  (`p0172-04-style.png`). No divider line under either row.
- Side effects: none seen (places checked: PRESET, STYLE Color and Border, panel ✕/✓ still shown).

## PHA262026P0171 — Swipe Collage Color Picker ✕/✓ → OK
- RD note: text panel ✕/✓ showed beside the picker's own buttons; dragging added the preview colour to the custom
  swatch even on Cancel → ✕/✓ hidden while the picker is open; custom swatch only on Done.
- STYLE › Color › colour wheel: Cancel / Done at the top, no ✕/✓ at the bottom (`p0171-01-picker.png`). Drag, Cancel:
  swatch row unchanged, white still selected, ✕/✓ back (`p0171-cancel-pair.png`). Drag, Done: new custom swatch
  added and selected (`p0171-04-crop.png`). Border › colour wheel: no ✕/✓ either.
- Side effects: none seen (places checked: Color and Border pickers, return to the panel).

## PHA262026P0157 — Reel Creator from the Edit Room → OK
- RD note: Edit Room passed only an entry flag and dropped the photo id → now passes the saved photo's id, picker
  pre-selects it. Other entries unchanged.
- Edit › photo › Crop › Rotate (2560 × 1706) › ✓ › Effects › Reel Creator › Continue › Try Now › 「Paper Play」 (Horror
  Movie is no longer in the catalog) › Use Template: the tray shows the rotated photo with ✕ (`p0157-15-picker-preselected.png`),
  saved as `DCIM/PhotoDirector/2026-12-22-09-36-19-798.jpg`.
- First attempt's Rotate did not register (saved 1706 × 2560, unrotated), so it showed nothing; redone.
- Side effects: none seen (places checked: Launcher › Reel Creator › template › Use Template opens with no photo
  selected, `p0157-16-launcher-entry.png`).

## NSFW source check: -0063 / -0064 / -0065 / -0067 → Fail
- RD notes (all four): RootCause 「Current UI flow」; Solutions: AI Art 「Checks NSFW results and retries; no
  source-image NSFW precheck found」, Creative Studio 「Blocks NSFW results and handles error 4002; photo validation
  only checks aspect ratio」, Glow Up 「Handles NSFW results; no source-image NSFW precheck found」, AI Background
  「Handles NSFW results through retries and errors; no source-image NSFW precheck found」. Creative Studio and Glow
  Up add: iOS 20.16.6 added a source-image NSFW check; PM: Android does not follow this version's items.
- The bugs expect a check of the source photo. No source check was added; per `verify.md` the symptom is still there
  → Fail.
- AI Art (Free): photo accepted, Clean style, Generate 09:42:38, charged 2; `ArtisticAvatar_Generate_Status`
  `succeed` 09:42:48 then `nsfw_failed` 09:42:54; dialog 「Please Try Different Content — The credits have been
  refunded…」 (`nsfw-art-13-result.png`). Balance stayed 782 (no refund seen in the log through 09:59).
- AI Creative Studio (Free): Christmas bauble template, photo accepted, Generate 09:45:25, charged 8, `succeed`
  09:46:00; result in My AI Artwork (`nsfw-cs-07-artwork.png`).
- AI Glow Up (Premium; Free stops at the VIP paywall): only 「face too small」 notice, Continue Anyway, Generate 09:54:26,
  charged 2; result still nude, ✓ enabled; saved automatically to My AI Artwork (`nsfw-glow-08-result.png`).
- AI Background (Premium): photo accepted, Courtyard, Generate 09:57:17, charged 9; provider `moderation error`
  4002 at 09:57:26; app shows 「Error — Unsuccessful, please try again. Credits refunded.」 (`nsfw-bg-04-result.png`);
  refund 763 → 772.

## PHA262026P0184 — Camera live makeup → OK
- RD note: the export used the live Clair tracker shared with the preview (face_num 0 on the captured frame) → export
  runs still-image face detection on the same buffer it sends to Muse; preview unchanged. Only affects Camera.
- Camera › front camera › Makeup › Lipstick Classic Red 04, Eyeshadow Lavender; the tester in front of the phone
  (`p0184-04-preview.png`). Two shots at 10:05:22 and 10:05:31: log `ClairFaceInfo size: 1`, `is_face_detected... 1`.
  The front-facing photo has the red lipstick and lavender eyeshadow as in the preview
  (`p0184-saved-pair.jpg`, right; `p0184-2026-12-22-10-05-31-228.jpg`). On 12-01 every saved photo (7 of 7) had none.
- Only two photos: the camera was left by a Back press after the second shot, and when it was reopened the tester
  was no longer in front of the phone (no face frame for 3 min; makeup selection resets when the camera reopens).
- Side effects: on the first photo the tester's head was turned to the side and the lipstick / eyeshadow were drawn
  on the cheek (`p0184-saved-pair.jpg`, left) — listed under Other observations, does not fail the bug.

## Other observations
- AI Art: after the NSFW block the dialog says the credits were refunded, but the 2 credits were not returned
  (782 stayed; the next charge 09:45 went 782 → 774).
- AI Background: a moderation block (4002) shows the generic 「Unsuccessful, please try again」 error, not the
  「Please Try Different Content」 dialog AI Art shows.
- Camera live makeup: on a photo with the face turned to the side, the lipstick and eyeshadow were drawn on the cheek.
- AI Art refund confirmed missing in the app's credit history at 10:12 (consume 2 at 01:42:41 UTC, no return).
- My AI Artwork keeps the NSFW-source results of this run (Creative Studio, Glow Up).

## QA Report (filed)
- 2026-12-22 the tester ruled the four NSFW bugs OK per PM's decision (Android does not follow iOS 20.16.6's
  source-photo check); agent verdict was Fail on the evidence above.
- QR261222-0012 filed 10:30, `PHD-A - Bug verification [OK=8, Fail=0]`, text only; read back equal to
  `qa-report.ts text`. All 8 bugs Close (`qr-receipt.json`).
