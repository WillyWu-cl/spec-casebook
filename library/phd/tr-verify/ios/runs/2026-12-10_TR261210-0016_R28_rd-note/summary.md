# TR261210-0016 RD note re-check — summary (PhotoDirector iOS 20.16.6.2612101227 R28, iPhone 14 Pro Max, 2026-12-10)

R28 installed over R27 (MD5 checked, profile lists the phone). Not signed in; Pro+ by the debug plan; Demo Server on.
40 rows: 27 Pass, 13 Note, 0 Fail (`results.csv`, `result-A.md`, `result-B.md`; C rows in `results.csv`). Credits
562 → 560 (one AI Face Swap). Submit on Send Feedback never tapped; nothing saved to the photo library. Reference: the
R27 run `../2026-12-10_TR261209-0090_R27_rd-note/` (and R26 before it). Earlier builds' issues are not filed (user,
2026-12-10): no eBug drafts.

**R28 behaves the same as R27 (and R26) on every RD item; nothing new on R28.** Every Face Reshape and Body Tuner
preview is pixel-identical to R27's for the same photo, option and value, so the reshape strengths did not change.

| RD item | R28 |
| --- | --- |
| 1 Face Reshape / Body Reshape back; AI Video Try On / AI Group Shot hidden | Works |
| 2 Body: Resize / Hip hidden; cuts; ranges unchanged | Resize / Hip gone; ranges unchanged; cut side weaker. 70 % / 50 % needs a pre-R26 build (Note) |
| 3 Face: +70 cap; values, preview, undo; deep-link defaults | Values, compare, undo fine; +70 ≠ +100 (no hard stop); the cap needs a pre-R26 build; deep-link default not checkable without a parameter name (Note) |
| 4 Body Tuner name; -100 whole | Works |
| 5 Report on AI Headshot, Face Swap, video Save & Share; top bar; Face Swap title hidden | Works |
| 6 AI features open AI Issues | Works (feature name prefilled; non-AI places open General) |

Still present from earlier builds (not filed): AI Group Shot / AI Video Try-On tabs in My AI Artwork; two Body Tuner
parts called 「Width」; invisible 「Looks Perfect!…」 text in Reshape; Report top-left on Glow Up, AI Background, AI
Removal; no Report on the AI Replace tool screen before a result; Attach box under the Submit area at 375 × 812;
「People Background」 vs 「AI Background」; `eye_reshape` lands on Shape, not Eyes; 「AI Faceswap mult-face」.
