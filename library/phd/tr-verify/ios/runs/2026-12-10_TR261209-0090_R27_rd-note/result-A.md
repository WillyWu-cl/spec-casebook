# Segment A — RD items 1–4 on R27 (reshape entry points, Body Tuner, Face Reshape, naming)

PhotoDirector iOS 20.16.6 (2612091907, R27, TR261209-0090), iPhone 14 Pro Max (iOS 26.5, WDA 8100), Pro+ by the
debug plan, Demo Server, not signed in, 2026-12-10. Same photos as R26: Pexels 「woman full body standing」 first result
(Body Tuner) and 「woman face close up portrait」 second result, black-and-white close-up (Face Reshape). The Pexels
results were the same as on R26. Nothing was saved to the photo library, and every tool was cancelled out.

Pass 9 · Note 6 · Fail 0 (the same as R26)

| ID | RD item | Check | Result | R26 → R27 |
| --- | --- | --- | --- | --- |
| A01 | 1 | Home: launcher pages 1-2, banners, feed | Pass | Same (one feed section is now 「AI Makes Reels」 instead of 「Try GPT Image 2.5」: server content) |
| A02 | 1 | AI Videos / AI Photos: AI Video Try On and AI Group Shot absent | Pass | Same |
| A03 | 1, 4 | Edit room: Portrait › Body Tuner present, hidden features absent | Pass | Same tool lists. **New on R27 run:** the Quick Actions intro popup opened over the Edit room |
| A04 | 1, 2 | Body Tuner opens; 7 parts, no Resize/bust, no Hip | Pass | Same; opening screen pixel-identical |
| A05 | 2, 4 | Body Tuner ranges, -100 label, effect at -100/+100, undo/redo | Pass | Same; all 20 previews pixel-identical to R26 |
| A06 | 1 | Home › Beautify › Reshape (Face Reshape) | Pass | Same |
| A07 | 3 | Face Width +50/+70/+100, diff +70 vs +100, cross-build | Note | Same; previews pixel-identical to R26 |
| A08 | 3 | Face Reshape undo / redo / compare | Pass | Same |
| A09 | 3 | Eyes Size +50/+70/+100, cross-build | Note | Same; pixel-identical to R26 |
| A10 | 3 | Lips Size / Lift / Thickness +50/+70/+100, cross-build | Note | Same; all 12 pixel-identical to R26 |
| A11 | 3 | Values kept across options and categories; multi-step undo/redo | Pass | Same (incl. the Eyes pill staying highlighted) |
| A12 | 1 | 「Looks Perfect! Join PhotoDirector Premium…」 under Pro+ | Note | Same: still in the accessibility tree, never drawn |
| A13 | 1 | Edit room › Portrait › Beautify › Reshape | Pass | Same |
| A14 | 4 | 「Body Tuner」 on Mine › More features; no 「Body Reshape」 anywhere | Pass | Same |
| A15 | 2 | Body Tuner strength cuts (70 % / 50 %) vs the previous build | Note | Same; R27 renders exactly like R26 |

Values and evidence for each row are in `results.csv`. Pixel diffs: Pillow on the preview area (y 51–592 pt; Face
Reshape y 51–577 pt). Two numbers per diff: the mean absolute difference, and the share of pixels changed by more than 10.
The cross-build diffs compare R27's screenshots with R26's saved screenshots of the same photo, part or option, and value.
The numbers differ a little from R26's own table because the crop box is different. Both builds give the same
images, so they measure the same thing.

## Item 1: restored entry points, hidden features

- **Face Reshape**: opens from Home › Beautify › Reshape (A06) and from Edit room › Portrait › Beautify › Reshape (A13),
  with Shape, Face, Eyes, Eyebrows, Nose and Lips. Same as R26.
- **Body Tuner**: Edit room › Portrait › Body Tuner (A03, A04). Home has no direct shortcut and there is no
  reshape banner (A01). The Mine › More features tile does nothing when tapped (A14). Same as R26.
- **AI Video Try On / AI Group Shot**: absent from AI Videos, AI Photos, the Home launcher and every Edit room category
  (A01–A03). Same as R26.

## Item 2: Body Tuner adjustments

- Parts: Width (leg), Length (leg), Waist, Arm, Shoulder, Width (body), Height. **Resize (bust) and Hip are absent** (A04).
- Ranges: -100..+100 for each part except Leg Length (0..+100). Undo and redo restore pixel-identical states (A05).
- **Every Body Tuner preview at 0, -100 and +100 is pixel-identical to R26's** (0 px changed). R27 did not change the
  Body Tuner strengths again. The 70 % / 50 % cuts still need the pre-R26 build to measure (A15, Note). On R27, the side RD
  says was cut is the weaker side: the -100/+100 ratio is 0.80 for Waist, 0.64 for Arm, 0.75 for Shoulder and 0.79 for
  Body Width; the +100/-100 ratio for Leg Width is 0.87. These are the same ratios as R26.

## Item 3: Face Reshape adjustments

- Labels show +50, +70 and +100 exactly. Values stay after switching options and categories. Compare, undo and redo work
  (A08, A11).
- **+70 vs +100 is not identical** for Face Width (3.39 / 8.31 %), Eyes Size (0.35 / 0.77 %) or Lips Size, Lift and
  Thickness. Each slider unit changes the picture about as much from +70 to +100 as from +50 to +70, so there is no
  plateau at +70. That fits a rescaled curve, where +100 is the old +70 (A07, A09, A10, Note).
- **Cross-build:** R27's +50, +70 and +100 previews of Face Width, Eyes Size, Lips Size, Lips Lift and Lips Thickness are
  **pixel-identical to R26's** saved screenshots. The photo, option, value and framing are the same. So R27 has the same
  Face Reshape curve as R26. This gives no new evidence about the +70 cap: it would only show against the pre-R26 build.
- Deep-link defaults are segment C.

## Item 4: naming and -100

- 「Body Tuner」 appears in the English UI in the Edit room Portrait strip (label shown whole) and in Mine › More features.
  「Body Reshape」 appears on no screen (A03, A14).
- 「-100」 is drawn whole on all six two-sided parts (`a05-slider-labels-sheet.png`).

## 「Looks Perfect!」 under Pro+ (A12)

This is the same as R26. The AppLogo, 「Looks Perfect!」 and 「Join PhotoDirector Premium to unlock the current effect.」
are in the accessibility tree on every Reshape entry, but they are never drawn. We checked 3 screenshots and 25 of the
75 MJPEG frames from the first 8 s of a re-entry (`a12-reshape-entry-frames.png`). Applying with ✓ raised no prompt.
Recorded as Note, as in R26.

## Other observations

- New on this run, likely not on the build: the 「Edit photos smartly with Quick Actions」 intro popup opened the first
  time the Edit room was used with this photo (`a03-quickactions-popup.png`). It was closed with X. R26 did not record it.
  It has Continue and Don't show again, and it is not part of the RD note.
- An iOS Photos notification banner (「The vibe is vibing」) came over the app during A05. A toast such as 「Undo: Width
  100」 also stays for about 3 s after undo and redo. Screens were retaken after 4 s. This is not an app issue.
- Unchanged from R26: two Body Tuner parts are both called 「Width」 (leg and body). After undo or redo the Face Reshape
  category pill stays on Eyes while the Lips options are shown. The Mine tile 「AI Faceswap mult-face」 still has the typo.
