# TR261209-0090 RD note re-check — summary (PhotoDirector iOS 20.16.6.2612091907 R27, iPhone 14 Pro Max, 2026-12-10)

R27 installed over R26 (MD5 checked, profile lists the phone). Not signed in; Pro+ by the debug plan; Demo Server on.
40 rows: 27 Pass, 13 Note, 0 Fail (`results.csv`, `result-A.md`, `result-B.md`; C rows in `results.csv`). Credits
564 → 562 (one AI Face Swap). Submit on Send Feedback never tapped; nothing saved to the photo library. Reference: the
R26 run `../2026-12-09_R26_rd-note/`. The user said the previous build's issues are not to be filed: no eBug drafts.

**R27 behaves the same as R26 on every RD item.** Face Reshape and Body Tuner previews are pixel-identical to R26's for
the same photo, option and value, so R27 did not change the reshape strengths.

| RD item | R27 |
| --- | --- |
| 1 Face Reshape / Body Reshape back; AI Video Try On / AI Group Shot hidden | Works (entries, hidden in every tab and Edit room, their deep links land on Home) |
| 2 Body: Resize / Hip hidden; cuts; ranges unchanged | Resize / Hip gone; ranges unchanged; cut side weaker. 70 % / 50 % needs the build before R26 (Note) |
| 3 Face: +70 cap; values, preview, undo; deep-link defaults | Values, compare, undo fine; +70 ≠ +100 (rescale, not clamp); cap needs the build before R26; deep-link default not checkable without a parameter name (Note) |
| 4 Body Tuner name; -100 whole | Works |
| 5 Report on AI Headshot, Face Swap, video Save & Share; top bar; Face Swap title hidden | Works |
| 6 AI features open AI Issues | Works (feature name prefilled; non-AI places open General) |

## New on R27 or newly seen (not filed, per the user)

- AI Replace's tool screen has no Report before a result; AI Removal's does (B19). The RD note does not ask for
  pre-result buttons.
- `eye_reshape` from Home lands on Reshape › Shape, not Eyes (C04).
- A Quick Actions intro popup opened over the Edit room the first time (A03).

R26 observations still present on R27 (not filed): AI Group Shot / AI Video Try-On history tabs in My AI Artwork;
two Body Tuner parts called 「Width」; the invisible 「Looks Perfect!…」 text in Reshape; Report top-left on Glow Up,
AI Background and AI Removal; Attach box under the Submit area on AI Issues at 375 × 812; 「People Background」 vs
「AI Background」; 「AI Faceswap mult-face」. R26's 「Recent › Video lists only AI Anime Video」 was a misread.
