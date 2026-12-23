# R26 RD note check — summary (PhotoDirector iOS 20.16.6.2612081936 R26, iPhone 14 Pro Max, 2026-12-09/10)

Not signed in; Pro+ by the debug plan; Demo Server on. 39 rows: 27 Pass, 12 Note, 0 Fail (`results.csv`,
`result-A.md` … `result-C.md`). Credits 598 → 566 (AI Face Swap 2, Image to Video 30). Submit on Send Feedback never
tapped; nothing saved to the photo library.

| RD item | Verdict |
| --- | --- |
| 1 Face Reshape / Body Reshape back; AI Video Try On / AI Group Shot hidden | Works: Beautify › Reshape and Edit room › Portrait › Body Tuner open; Try On / Group Shot gone from AI Videos, AI Photos, Home, Edit room, and their deep links land on Home. My AI Artwork still has their history tabs |
| 2 Body: Resize (bust) and Hip hidden; strengths cut; ranges unchanged | Resize and Hip gone; ranges -100…+100 (Leg Length 0…+100); the cut side is the weaker side on every named part. The 70 % / 50 % figures need the previous build (Note) |
| 3 Face: positive effects capped at old +70; values, preview, undo kept; deep-link defaults | Values, compare and undo/redo fine. +70 and +100 differ (effect keeps growing), consistent with a rescale, not a clamp; exact cap needs the previous build (Note). Deep-link default not checkable: RD names no link parameter (Note) |
| 4 Body Tuner name; -100 not truncated | Works: 「Body Tuner」 everywhere, 「Body Reshape」 nowhere; -100 drawn whole |
| 5 Report on AI Headshot, AI Face Swap, video Save & Share; top bar; Face Swap title hidden | Works: Report on every one (all video types, which R25 lacked); Face Swap has no title, no overlap; top-bar positions recorded (R25 had none to compare) |
| 6 Feedback from AI features opens AI Issues | Works: every AI entry opens AI Issues with 「1. AI Feature Name」 filled; non-AI places open General; My Artwork list opens AI Issues with the name empty |

## Worth raising (none is a clear failure against the RD note)

1. My AI Artwork still shows AI Group Shot and AI Video Try-On history tabs, and the `_complete` deep links open them,
   although both features are hidden (B, C05).
2. Body Tuner has two parts both labelled 「Width」 (A).
3. 「Looks Perfect! Join PhotoDirector Premium to unlock the current effect.」 sits invisibly in Reshape's accessibility
   tree for a Pro+ user (A12, C03).
4. Report sits top left on AI Glow Up and AI Background, top right everywhere else (B).
5. AI Issues page at 375 × 812: the Attach Screenshots box is under the fixed Submit area until scrolled (B).
6. Edit room says 「People Background」, the feedback form prefills 「AI Background」 (B).
7. Mine shows the typo 「AI Faceswap mult-face」 (A).

## Not settled on one build

The Body 70 % / 50 % cuts and the Face +70 cap are relative to the previous build, which is not on this phone; the
deep-link default needs RD to name the link and parameter.
