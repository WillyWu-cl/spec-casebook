# Segment A — RD items 1–4 (reshape entry points, Body Tuner, Face Reshape, naming)

PhotoDirector iOS 20.16.6 (2612081936, R26), iPhone 14 Pro Max (iOS 26.5, WDA 8100), Pro+ by the debug plan, Demo
Server, not signed in, 2026-12-09. Photos: Pexels stock (Picker › Stock › Pexels) 「woman full body standing」 first result
for Body Tuner, 「woman face close up portrait」 second result (black-and-white close-up) for Face Reshape. Nothing saved
to the photo library; every tool was cancelled out.

Pass 9 · Note 6 · Fail 0

| ID | RD item | Check | Result |
| --- | --- | --- | --- |
| A01 | 1 | Home: launcher pages 1-2, banners, feed | Pass |
| A02 | 1 | AI Videos / AI Photos: AI Video Try On and AI Group Shot absent | Pass |
| A03 | 1, 4 | Edit room: Portrait › Body Tuner present, hidden features absent | Pass |
| A04 | 1, 2 | Body Tuner opens; 7 parts, no Resize/bust, no Hip | Pass |
| A05 | 2, 4 | Body Tuner ranges, -100 label, effect at -100/+100, undo/redo | Pass |
| A06 | 1 | Home › Beautify › Reshape (Face Reshape) | Pass |
| A07 | 3 | Face Width +50/+70/+100, diff +70 vs +100 | Note |
| A08 | 3 | Face Reshape undo / redo / compare | Pass |
| A09 | 3 | Eyes Size +50/+70/+100 | Note |
| A10 | 3 | Lips Size / Lift / Thickness +50/+70/+100 | Note |
| A11 | 3 | Values kept across options and categories; multi-step undo/redo | Pass |
| A12 | 1 | 「Looks Perfect! Join PhotoDirector Premium…」 under Pro+ | Note |
| A13 | 1 | Edit room › Portrait › Beautify › Reshape | Pass |
| A14 | 4 | 「Body Tuner」 on Mine › More features; no 「Body Reshape」 anywhere | Pass |
| A15 | 2 | Body Tuner strength cuts (70 % / 50 %) vs the previous build | Note |

Details, values and evidence per row are in `results.csv`. Pixel diffs: Pillow on the preview area of the device
screenshots (mean absolute difference, share of pixels changed by more than 10).

## Item 1: restored entry points, hidden features

- **Face Reshape**: Beautify › Reshape from Home's Beautify launcher (A06) and from Edit room › Portrait › Beautify (A13).
  It opens `FacialFeatureReshapeViewController` with Shape, Face, Eyes, Eyebrows, Nose, Lips.
- **Body Reshape / Body Tuner**: Edit room › Portrait › Body Tuner (A03, A04). Home has no direct shortcut for it, and
  no Home or IAP banner for either tool came up (A01). Mine › More features lists Body Tuner as an info tile that does
  not open anything (A14).
- **AI Video Try On** and **AI Group Shot**: absent from AI Videos, AI Photos, the Home launcher and every Edit room
  category (A01–A03).

## Item 2: Body Tuner adjustments

- Parts: Width (leg), Length (leg), Waist, Arm, Shoulder, Width (body), Height. **Resize (bust) and Hip are gone** (A04).
- Ranges: -100..+100 with 0 in the centre for every part except Leg Length, which runs 0..+100 (A05). Whether that
  matches the previous build can only be checked on the previous build.
- Effect at both ends is present and stays in the right body area; undo and redo restore exact pixel states (A05).
- Strength cuts (A15, Note): they compare against the previous build, which is not on this phone. On this build, the
  side RD says was cut is the weaker one for every part it names. -100/+100 diff ratios: Waist 0.80, Arm 0.64,
  Shoulder 0.75, Body Width 0.79. +100/-100 for Leg Width: 0.87. Height and Leg Length cannot be compared this way.

## Item 3: Face Reshape adjustments

- Each option tested at +50, +70 and +100 showed exactly those values in its label. The values stayed after switching
  options and categories (A11).
- **+70 vs +100 is not identical** for Face Width, Eyes Size, Lips Size, Lips Lift or Lips Thickness (A07, A09, A10).
  The +70→+100 step changes about as much per slider unit as +50→+70, so the curve keeps rising past +70 and is not
  clamped there. That fits a rescale (+100 now = the old +70). Confirming it needs the previous build: Note.
  RD's 「Face」 names no option; Face holds Width, Jaw, Forehead and Chin, and Width (the default) was measured.
- Compare (press and hold) shows the original. Undo and redo work, one step at a time, with toasts such as 「Redo: Lips
  Thickness (Both) 100」 (A08, A11).
- Deep-link defaults are segment C.

## Item 4: naming and -100

- English name **「Body Tuner」** in the Edit room Portrait strip (label shown whole) and in Mine › More features.
  「Body Reshape」 appeared on no screen (A03, A14).
- The **-100 value label is drawn whole** ("-100", no ellipsis) on every two-sided Body Tuner part: Leg Width, Waist,
  Arm, Shoulder, Body Width, Height (`a05-slider-labels-sheet.png`).

## 「Looks Perfect!」 message under Pro+ (A12)

「Looks Perfect!」 and 「Join PhotoDirector Premium to unlock the current effect.」 sit in the accessibility tree
(visible=true, with the AppLogo image) every time Reshape opens, under Pro+. They are **never drawn**: we checked 3
screenshots and 25 MJPEG frames from the first 8 s of a fresh entry (`a12-reshape-entry-frames.png`). Applying with ✓
raised no prompt. A Pro+ user doesn't see it, but VoiceOver and automation read a hidden Premium upsell. Recorded as
Note. A possible low-priority RD item: hide the view from accessibility when it isn't shown.

## Other observations

- Body Tuner has two parts labelled just 「Width」 (leg and body). Only the icons tell them apart.
- The Body Tuner part order changed between photos. On a cartoon screenshot with poor body detection, Shoulder came
  last, behind the toast 「Reshape capability restrained. Unable to detect certain body parts.」. On a real full-body
  photo, Shoulder came fifth.
- Face Reshape: after undo/redo jumped back to Lips Thickness, the category pill still highlighted Eyes while the Lips
  Thickness option was selected.
- Mine › More features has the tile 「AI Faceswap mult-face」 (typo for "multi-face"; outside the RD note).
- Leg Length is one-sided (0..100), so it has no -100 label to check.
