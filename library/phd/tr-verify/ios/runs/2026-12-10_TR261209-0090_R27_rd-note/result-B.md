# Segment B — RD items 5–6 (report entry points, feedback routing), R27

PhotoDirector iOS 20.16.6 (2612091907, R27), iPhone 14 Pro Max (iOS 26.5, WDA 8100), Pro+ by the debug plan, Demo
Server, not signed in, 2026-12-10 09:49–10:13 (local). Reference: R26 segment B
(`../2026-12-09_R26_rd-note/result-B.md`). Submit on Send Feedback was never tapped and nothing was typed in it.
Nothing was saved to the photo library. Credits went from 564 to 562: 2 used, for one AI Face Swap. This was the only
way to reach the fresh Face Swap result screen with its hidden title. Everything else reused existing My Artwork
results; no video was generated (see B06). No consent dialog appeared. The app was not relaunched. At the end Mine
showed 「Hello VIP!」 and 562 credits, and the app was left on Home.

Pass 16 · Note 3 · Fail 0. All 18 R26 checks: R27 behaves the same as R26. B19 is a new check.

| ID | RD item | Check | Result | R26 → R27 |
| --- | --- | --- | --- | --- |
| B01 | 5, 6 | AI Headshot result (pack): Report, AI Issues, Back | Pass | Same |
| B02 | 5, 6 | AI Headshot single headshot: Report | Pass | Same |
| B03 | 5, 6 | My AI Artwork list top bar Report | Pass | Same |
| B04 | 5, 6 | AI Face Swap fresh result: Report, no nav title, no overlap | Pass | Same (Templates tab now has content: server) |
| B05 | 5, 6 | My AI Artwork › Face Swap preview: Report | Pass | Same |
| B06 | 5, 6 | Image to Video (R26's new item) › Save & Share: Report | Pass | Same (reused, not regenerated) |
| B07 | 5, 6 | Older Image to Video item › Save & Share | Pass | Same |
| B08 | 5, 6 | Character Motion Swap, Cinematic Reel Creator › Save & Share | Pass | Same |
| B09 | 5, 6 | AI Anime Video › Save & Share | Pass | Same |
| B10 | 6 | AI Expand, AI Glow Up previews (My Artwork) | Pass | Same |
| B11 | 6 | Settings › Send Feedback (non-AI) → General | Pass | Same |
| B12 | 5, 6 | Edit room top bar, plain photo → General | Pass | Same |
| B13 | 5 | Edit room › Portrait › AI Headshot (asks to save the photo) | Note | Same |
| B14 | 5, 6 | AI Glow Up feature screen → AI Issues | Pass | Same (no 「Continue Anyway」 dialog this time) |
| B15 | 5, 6 | People Background (AI Background) → AI Issues | Pass | Same |
| B16 | 6 | AI Art result preview → AI Issues | Pass | Same |
| B17 | 5, 6 | My AI Artwork › Recent list and video items | Pass | Same (R26's 「only AI Anime Video」 note corrected, see below) |
| B18 | 5 | Artwork top bar placement (list, preview, Edit room) | Note | Same |
| B19 | 5, 6 | AI Removal / AI Replace tool screens and AI Replace preview | Note | **New check** |

Values, positions and evidence for each row are in `results.csv`.

## Item 5: report entry points

- **AI Headshot** (B01, B02): same as R26. Report is at the top right (330,59) on the pack screen, beside 「Select」, and
  on the single-headshot preview. The style-selection screen has no Report. From the Edit room, Portrait › AI Headshot
  first asks to save the photo; this was cancelled (B13).
- **AI Face Swap** (B04): same as R26, on a freshly generated result (2 credits). The result screen has no navigation
  title. The bar holds back and home on the left, then Edit 255, Save 290 and Report 325 (`faceSwapResult_reportButton`,
  label 「Report」) on the right. The frames touch but nothing overlaps. The Templates, Custom and Add Faces screens
  still show 「AI Face Swap」.
- **AI video 「Save & Share」** (B06–B09, B17): same as R26. `navReportButton` sits at 296,59, left of Home, for Image
  to Video (R26's new item and older ones), Character Motion Swap, Cinematic Reel Creator, AI Anime Video and an AI
  Video Try-On history item.
- **Artwork top bar** (B03, B05, B12, B18): same as R26. In the list, Info comes first and Report is outermost. In the
  preview, Report is the only control on the right. In the Edit room, Report comes first in the group Report, Save,
  Settings. There is no overlap. The adjustment itself cannot be checked, because R25 recorded no positions (Note).
- Every Report button is a speech-bubble icon with the label 「Report」. Back always returned to the same screen with the
  result intact.

## Item 6: feedback routing

- Every AI entry opens Send Feedback on **AI Issues**, with 「1. AI Feature Name」 prefilled with the feature's name.
  This covers AI Headshot, AI Face Swap, Image to Video, Character Motion Swap, Cinematic Reel Creator, AI Anime Video,
  AI Expand, AI Glow Up, AI Background, AI Art and AI Video Try-On, plus AI Removal and AI Replace (new, B19). The
  issue, prompt, e-mail and image fields are empty. Same as R26.
- The Report on the My AI Artwork list (any tab, including Recent) opens AI Issues with the feature name empty.
- Non-AI places open **General**: Settings › Send Feedback (B11) and the Edit room Report on a plain photo (B12).

## Other observations

R26 side notes, checked again on R27:

- **Attach box under the Submit area: still there.** On AI Issues at 375 × 812 pt, the 「Attach Screenshots」 add box
  (y 621–690) sits under the fixed Submit area, which starts at y 636. You have to scroll the form to see it (at
  y 552 after scrolling). Evidence: `b01-hs-pack-feedback.png`, `b01-hs-feedback-scrolled.png`. Same as R26.
- **Report on the left on some screens: still there.** AI Glow Up, AI Background (and AI Removal, new) put Report at
  the top left (51,54), beside Info. Results, previews, Save & Share and the Edit room put it at the top right. Same as
  R26.
- **Hidden features still have My AI Artwork tabs.** The **AI Group Shot** and **AI Video Try-On** tabs are still
  there, and an AI Video Try-On item also shows in Recent › Video. Its Report prefills 「AI Video Try-On」. Same as R26.
- **Name mismatch.** The Edit room calls the tool 「People Background」. The feedback form prefills 「AI Background」,
  and My AI Artwork names its tab 「AI Background」. Same as R26.
- **Empty back-button labels.** The back buttons on the Face Swap result and Add Faces screens have empty accessibility
  labels. Same as R26.
- **AI Face Swap in the Edit room.** The Portrait strip still shows AI Face Swap, between AI Art and AI Try-On. Same as
  R26.

Corrections and run differences (not build changes):

- **Correction to R26.** R26 noted that Recent › Video lists only the AI Anime Video item. R26's own
  `b17-recent-video.png` actually shows the **AI Anime Video tab**. On R27, Recent › Video lists every video, from Dec
  09 back to Sep 10 (Image to Video, AI Video Try-On and others). Treat the R26 note as a misread, not as a difference
  between builds.
- **Face Swap Templates.** The Multiple / Feminine / Masculine sub-tabs now list templates (Double / Triple /
  Quadruple). On R26 this tab was empty. This is Demo Server content, not the build.
- **Face Swap inputs.** The Pexels search results differed from R26. One target was refused with 「The face in this
  photo is too big」, and there was no celebrity refusal.
- **Glow Up dialog.** R26's 「Continue Anyway」 dialog did not appear on Glow Up with the same Sample photo.

New on R27 (not checked on R26):

- **AI Replace (B19).** The tool screen, before a result, has no Report button. This matches the AI Headshot and AI Art
  pre-result screens, but not the Glow Up, Background and Removal tool screens, which do have one. The AI Replace
  result preview in My Artwork has Report, which opens AI Issues 「AI Replace」. The RD note does not say whether
  pre-result tool screens need Report, so this is recorded as a Note only.
- **AI Removal (B19).** The tool screen has Report at the top left, which opens AI Issues 「AI Removal」.
