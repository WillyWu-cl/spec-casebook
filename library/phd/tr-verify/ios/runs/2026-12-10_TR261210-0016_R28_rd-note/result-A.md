# Segment A — RD items 1–4 on R28 (reshape entry points, Body Tuner, Face Reshape, naming)

PhotoDirector iOS 20.16.6 (2612101227, R28, TR261210-0016), iPhone 14 Pro Max (iOS 26.5, WDA 8100), Pro+ by the
debug plan, Demo Server, not signed in, 2026-12-10. Same photos and method as R27: Pexels 「woman full body standing」
first result (Body Tuner) and 「woman face close up portrait」 second result, the black-and-white close-up (Face Reshape).
The Pexels results were the same as on R27. Nothing was saved to the photo library, and every tool was cancelled out.

Pass 9 · Note 6 · Fail 0 (the same as R27 and R26)

| ID | RD item | Check | Result | R27 → R28 |
| --- | --- | --- | --- | --- |
| A01 | 1 | Home: launcher pages 1-2, banners, feed | Pass | Same (same launcher and feed sections) |
| A02 | 1 | AI Videos / AI Photos: AI Video Try On and AI Group Shot absent | Pass | Same |
| A03 | 1, 4 | Edit room: Portrait › Body Tuner present, hidden features absent | Pass | Same tool lists; the Quick Actions intro popup opened again, as on R27 |
| A04 | 1, 2 | Body Tuner opens; 7 parts, no Resize/bust, no Hip | Pass | Same; opening screen pixel-identical to R27 |
| A05 | 2, 4 | Body Tuner ranges, -100 label, effect at -100/+100, undo/redo | Pass | Same; all 25 screenshots pixel-identical to R27 |
| A06 | 1 | Home › Beautify › Reshape (Face Reshape) | Pass | Same; opening screen pixel-identical |
| A07 | 3 | Face Width +50/+70/+100, diff +70 vs +100, cross-build | Note | Same; previews pixel-identical to R27 |
| A08 | 3 | Face Reshape undo / redo / compare | Pass | Same; undo/redo/released shots pixel-identical |
| A09 | 3 | Eyes Size +50/+70/+100, cross-build | Note | Same; pixel-identical to R27 |
| A10 | 3 | Lips Size / Lift / Thickness +50/+70/+100, cross-build | Note | Same; all 12 previews pixel-identical to R27 |
| A11 | 3 | Values kept across options and categories; multi-step undo/redo | Pass | Same (incl. the Eyes pill staying highlighted) |
| A12 | 1 | 「Looks Perfect! Join PhotoDirector Premium…」 under Pro+ | Note | Same: still in the accessibility tree, never drawn |
| A13 | 1 | Edit room › Portrait › Beautify › Reshape | Pass | Same |
| A14 | 4 | 「Body Tuner」 on Mine › More features; no 「Body Reshape」 anywhere | Pass | Same |
| A15 | 2 | Body Tuner strength cuts (70 % / 50 %) vs the previous build | Note | Same; R28 renders exactly like R27 (and R26) |

Values and evidence for each row are in `results.csv`. Pixel diffs: Pillow on the preview area (Body Tuner y 51–592 pt,
Face Reshape y 51–577 pt). Two numbers per diff: the mean absolute difference, and the share of pixels changed by more
than 10. The cross-build diffs compare R28's screenshots with R27's saved screenshots of the same photo, part or option,
and value, with identical framing. Every one of them gave **0 px changed**. The same-build effect numbers (value vs 0,
+70 vs +100) match R27's to the second decimal.

## Item 1: restored entry points, hidden features

- **Face Reshape**: opens from Home › Beautify › Reshape (A06) and from Edit room › Portrait › Beautify › Reshape (A13),
  with Shape, Face, Eyes, Eyebrows, Nose and Lips. Same as R27.
- **Body Tuner**: Edit room › Portrait › Body Tuner (A03, A04). Home has no direct shortcut and there is no reshape
  banner (A01). The Mine › More features tile does nothing when tapped (A14). Same as R27.
- **AI Video Try On / AI Group Shot**: absent from AI Videos, AI Photos, the Home launcher and every Edit room category
  (A01–A03). Same as R27.

## Item 2: Body Tuner adjustments

- Parts: Width (leg), Length (leg), Waist, Arm, Shoulder, Width (body), Height. **Resize (bust) and Hip are absent** (A04).
- Ranges: -100..+100 for each part except Leg Length (0..+100). Undo and redo restore pixel-identical states (A05).
- **Every Body Tuner screenshot at 0, -100 and +100, and every undo/redo state, is pixel-identical to R27's** (0 px
  changed). R28 did not change the Body Tuner strengths. The 70 % / 50 % cuts still need the pre-R26 build to measure
  (A15, Note). Ratios on R28, unchanged: -100/+100 Waist 0.80, Arm 0.64, Shoulder 0.75, Body Width 0.79; +100/-100
  Leg Width 0.87.

## Item 3: Face Reshape adjustments

- Labels show +50, +70 and +100 exactly. Values stay after switching options and categories. Compare, undo and redo work
  (A08, A11).
- **+70 vs +100 is not identical** for Face Width (3.39 / 8.31 %), Eyes Size (0.35 / 0.77 %) or Lips Size, Lift and
  Thickness; the effect keeps rising to +100 with no plateau at +70, which fits a rescaled curve (A07, A09, A10, Note).
- **Cross-build:** R28's 0, +50, +70 and +100 previews of Face Width, Eyes Size, Lips Size, Lips Lift and Lips Thickness
  are **pixel-identical to R27's**. R28 has the same Face Reshape curve as R27 and R26: nothing changed, and there is no
  new evidence about the +70 cap (it would only show against the pre-R26 build).
- Deep-link defaults are segment C.

## Item 4: naming and -100

- 「Body Tuner」 appears in the English UI in the Edit room Portrait strip (label drawn whole) and in Mine › More features.
  「Body Reshape」 appears in none of the saved screen texts (A03, A14).
- 「-100」 is drawn whole on all six two-sided parts (`a05-slider-labels-sheet.png`).

## 「Looks Perfect!」 under Pro+ (A12)

Same as R27. The AppLogo, 「Looks Perfect!」 and 「Join PhotoDirector Premium to unlock the current effect.」 are in the
accessibility tree on every Reshape entry, but they are never drawn: 3 screenshots and 25 of the 85 MJPEG frames from
the first 9 s of a re-entry (`a12-reshape-entry-frames.png`) show none. Applying with ✓ raised no prompt. Note.

## Other observations

- Nothing new on R28 in segment A.
- Run note, not the build: in A03 the device helper's `lbl Edit` matched an AI Edit Agent element (「Meet AI Edit Agent」 banner or launcher) instead of the Home
  Edit button. The AI Edit Agent 「Hello VIP!」 intro popup opened (`a03-editagent-popup.png`). It was closed with X and
  Back, with nothing sent, and the Edit button was then tapped by its coordinates. The popup itself is a normal first-use
  intro, outside the RD note.
- The 「Edit photos smartly with Quick Actions」 intro popup opened over the Edit room again, as on R27
  (`a03-quickactions-popup.png`). It was closed with X.
- Unchanged from R27: two Body Tuner parts are both called 「Width」 (leg and body). After undo or redo the Face Reshape
  category pill stays on Eyes while the Lips options are shown. The Mine tile 「AI Faceswap mult-face」 still has the typo.
