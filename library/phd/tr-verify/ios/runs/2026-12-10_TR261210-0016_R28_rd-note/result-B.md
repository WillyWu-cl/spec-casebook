# Segment B — RD items 5–6 on R28 (report entry points, feedback routing)

PhotoDirector iOS 20.16.6 (2612101227, R28, TR261210-0016), iPhone 14 Pro Max (iOS 26.5, WDA 8100), Pro+ by the
debug plan, Demo Server, not signed in, 2026-12-10 14:43–15:04 (local). Reference: R27 segment B
(`../2026-12-10_TR261209-0090_R27_rd-note/result-B.md`). The same screens, My Artwork items and coordinates as R27
were used. Submit on Send Feedback was never tapped and nothing was typed in it. Nothing was saved to the photo library.

Credits went from 562 to 560: 2 used, for one AI Face Swap, the only way to reach the fresh Face Swap result with its
hidden title. Everything else reused existing My Artwork results; no video was generated. No consent dialog appeared.
The app was not relaunched. At the end Mine showed 「Hello VIP!」 and 560 credits, and the app was left on Home.

Pass 16 · Note 3 · Fail 0 (the same as R27). **All 19 R27 checks: R28 behaves the same as R27.** Nothing new on R28.

Screenshots were compared numerically with R27's of the same name (pixels changed by more than 24 levels, below the
status bar). 17 of 24 pairs are pixel-identical: every Save & Share screen, every Send Feedback form, the AI Headshot
screens, the artwork list and previews, Settings and the Edit room. The remaining differences come from content or
state, not the build:
- the credit count (562 → 560) on Glow Up, Background and AI Replace;
- a newly generated image on the Face Swap result (its top bar is identical);
- a different first Face Swap item in My Artwork;
- the Portrait vs Edit strip in the Edit-room capture.

| ID | RD item | Check | Result | R27 → R28 |
| --- | --- | --- | --- | --- |
| B01 | 5, 6 | AI Headshot result (pack): Report, AI Issues, Back | Pass | Same (pixel-identical) |
| B02 | 5, 6 | AI Headshot single headshot: Report | Pass | Same (pixel-identical) |
| B03 | 5, 6 | My AI Artwork list top bar Report | Pass | Same |
| B04 | 5, 6 | AI Face Swap fresh result: Report, no nav title, no overlap | Pass | Same (top bar pixel-identical; 2 credits) |
| B05 | 5, 6 | My AI Artwork › Face Swap preview: Report | Pass | Same |
| B06 | 5, 6 | Image to Video 「Dec 09 Capture Fashion」 › Save & Share: Report | Pass | Same (pixel-identical) |
| B07 | 5, 6 | Older Image to Video item › Save & Share | Pass | Same (pixel-identical) |
| B08 | 5, 6 | Character Motion Swap, Cinematic Reel Creator › Save & Share | Pass | Same (pixel-identical) |
| B09 | 5, 6 | AI Anime Video › Save & Share | Pass | Same (pixel-identical) |
| B10 | 6 | AI Expand, AI Glow Up previews (My Artwork) | Pass | Same (pixel-identical) |
| B11 | 6 | Settings › Send Feedback (non-AI) → General | Pass | Same (pixel-identical) |
| B12 | 5, 6 | Edit room top bar, plain photo → General | Pass | Same (pixel-identical) |
| B13 | 5 | Edit room › Portrait › AI Headshot (asks to save the photo) | Note | Same |
| B14 | 5, 6 | AI Glow Up feature screen → AI Issues | Pass | Same (only the credit count differs) |
| B15 | 5, 6 | People Background (AI Background) → AI Issues | Pass | Same (only the credit count differs) |
| B16 | 6 | AI Art result preview → AI Issues | Pass | Same |
| B17 | 5, 6 | My AI Artwork › Recent list and video items, AI Video Try-On / AI Group Shot tabs | Pass | Same |
| B18 | 5 | Artwork top bar placement (list, preview, Edit room) | Note | Same |
| B19 | 5, 6 | AI Removal / AI Replace tool screens and AI Replace preview | Note | Same |

Values, positions and evidence for each row are in `results.csv`.

## Item 5: report entry points

- **AI Headshot** (B01, B02, B13): same as R27. Report sits at the top right (330,59) on the pack screen, beside
  「Select」, and on the single-headshot preview. The style-selection screen 「AI Headshot - 1 of 2 Steps」 has no Report.
  From the Edit room, Portrait › AI Headshot first asks to save the photo. This was cancelled.
- **AI Face Swap** (B04, B05): same as R27, on a freshly generated result (2 credits, 32 s).
  - The result screen has no navigation title.
  - The bar holds back (15) and home (50) on the left, then Edit 255, Save 290 and Report 325 on the right
    (`faceSwapResult_reportButton`, label 「Report」). The frames touch but nothing overlaps.
  - The Add Faces screen still shows 「AI Face Swap」.
  - The My Artwork preview has Report alone at the right (336,66).
- **AI video 「Save & Share」** (B06–B09, B17): same as R27. `navReportButton` sits at 296,59, left of Home, for these
  items: Image to Video (Dec 09 item and older ones), Character Motion Swap, Cinematic Reel Creator, AI Anime Video and
  the AI Video Try-On history item.
- **Artwork top bar** (B03, B05, B12, B18): same as R27.
  - In the list, Info comes first and Report is outermost.
  - In the preview, Report is the only control on the right.
  - In the Edit room, Report comes first in the group Report, Save, Settings.
  - Nothing overlaps. The adjustment itself still can't be compared, because R25 recorded no positions (Note).
- Every Report button is a speech-bubble icon labelled 「Report」. Back always returned to the same screen with the
  result intact.

## Item 6: feedback routing

- Every AI entry opens Send Feedback on **AI Issues**, with 「1. AI Feature Name」 prefilled with the feature's name.
  This covers AI Headshot, AI Face Swap, Image to Video, Character Motion Swap, Cinematic Reel Creator, AI Anime Video,
  AI Expand, AI Glow Up, AI Background, AI Art, AI Video Try-On, AI Removal and AI Replace. The issue, prompt, e-mail
  and image fields are empty. Same as R27.
- The Report on the My AI Artwork list (AI Headshot, AI Anime Video and Recent tabs) opens AI Issues with the feature
  name empty, showing the placeholder 「e.g., Image to video, Character Motion Swap」.
- Non-AI places open **General**: Settings › Send Feedback (B11) and the Edit room Report on a plain photo (B12).

## Other observations

R27 side notes, checked again on R28. All are unchanged.

- **Attach box under the Submit area: still there.** On AI Issues at 375 × 812 pt, the 「Attach Screenshots」 add box
  sits under the fixed Submit area, which starts at y 636. Only its top edge shows. You have to scroll the form to see
  it (label at y 526 after scrolling). Evidence: `b01-hs-pack-feedback.png` (pixel-identical to R27),
  `b01-hs-feedback-scrolled.png`.
- **Report on the left on some screens: still there.** AI Glow Up (51,54), AI Background (51,54) and AI Removal (51,59)
  put Report at the top left, beside Info. Results, previews, Save & Share and the Edit room put it at the top right.
- **Hidden features still have My AI Artwork tabs.** The **AI Group Shot** tab (Photo / Video switch, no items) and
  the **AI Video Try-On** tab (item 「學校運動服」, 2026/09/22) are still listed. That item's Report prefills
  「AI Video Try-On」.
- **Name mismatch.** The Edit room calls the tool 「People Background」. The feedback form prefills 「AI Background」, and
  My AI Artwork names its tab 「AI Background」.
- **AI Replace tool screen without Report** before a result: still the case (back, picker, credits, My Artwork). The AI
  Replace result preview has Report and opens AI Issues 「AI Replace」.
- **Empty back-button labels.** The back buttons on the Face Swap result and Add Faces screens (`navBackButton`) still
  have empty accessibility labels.
- **AI Face Swap in the Edit room.** The Portrait strip still shows AI Face Swap, between AI Art and AI Try-On.

Run notes (not build changes):

- The Pexels searches returned the same results as on R27. This time the Face Swap target (「man portrait smiling」,
  cell 3) was taken directly, so the 「face too big」 refusal that R27 met on cell 2 did not come up.
- One `lbl Edit` tap matched 「AI Edit Agent」 and opened it. The run backed out without doing anything
  (`b12-ai-edit-agent-opened.png`).
- When Mine opened again after the Edit room, it first showed its list scrolled past the credits card, so 「Hello VIP!」
  and the credit count were out of view. One pull-down showed 「Hello VIP!」 and 560. This is scroll position, not a
  tier change.

New on R28: nothing.
