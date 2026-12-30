# Segment B — RD items 5–6 (report entry points, feedback routing)

PhotoDirector iOS 20.16.6 (2612081936, R26), iPhone 14 Pro Max (iOS 26.5, WDA 8100), Pro+ by the debug plan, Demo
Server, not signed in, 2026-12-09 17:05–17:40. Submit on Send Feedback was never tapped and nothing was typed in it.
Nothing was saved to the photo library. Credits went from 598 to 566: 32 used (AI Face Swap 2, Image to Video 30).
At 17:39 Mine still showed 「Hello VIP!」 and 566. After that the WDA session dropped while the app was idle on Home.
The restart failed with BLOCKER (xcodebuild code 65: phone locked or certificate trust lost). The app was not
relaunched.

Pass 16 · Note 2 · Fail 0

| ID | RD item | Check | Result |
| --- | --- | --- | --- |
| B01 | 5, 6 | AI Headshot result (pack): Report, AI Issues, Back | Pass |
| B02 | 5, 6 | AI Headshot single headshot: Report | Pass |
| B03 | 5, 6 | My AI Artwork list top bar Report | Pass |
| B04 | 5, 6 | AI Face Swap result: Report, no nav title, no overlap | Pass |
| B05 | 5, 6 | My AI Artwork › Face Swap preview: Report | Pass |
| B06 | 5, 6 | New Image to Video result › Save & Share: Report | Pass |
| B07 | 5, 6 | Older Image to Video item › Save & Share | Pass |
| B08 | 5, 6 | Character Motion Swap, Cinematic Reel Creator › Save & Share | Pass |
| B09 | 5, 6 | AI Anime Video › Save & Share (tab and Recent › Video) | Pass |
| B10 | 6 | AI Expand, AI Glow Up previews (My Artwork) | Pass |
| B11 | 6 | Settings › Send Feedback (non-AI) → General | Pass |
| B12 | 5, 6 | Edit room top bar, plain photo → General | Pass |
| B13 | 5 | Edit room › Portrait › AI Headshot (asks to save the photo) | Note |
| B14 | 5, 6 | AI Glow Up feature screen → AI Issues | Pass |
| B15 | 5, 6 | People Background (AI Background) → AI Issues | Pass |
| B16 | 6 | AI Art result preview → AI Issues | Pass |
| B17 | 5, 6 | My AI Artwork › Recent list and video item | Pass |
| B18 | 5 | Artwork top bar placement (list, preview, Edit room) | Note |

Values, positions and evidence for each row are in `results.csv`.

## Item 5: report entry points

- **AI Headshot** (B01, B02). The pack screen and the single-headshot preview both have Report at the top right
  (330,59). On the pack screen it sits beside 「Select」. A Demo-Server pack (「Mar 16 / 20 Headshots」) was the result; no
  new pack was generated. The pre-result screens (style selection, 「1 of 2 Steps」) have no Report. From the Edit room,
  Portrait › AI Headshot first asks 「Would you like to save the current photo…」. It was cancelled to keep the photo
  library clean (B13).
- **AI Face Swap** (B04). The result screen has `faceSwapResult_reportButton` (「Report」) at the far right, after Edit
  and Save. **There is no navigation title** on the result. The template and Add Faces screens still show 「AI Face
  Swap」. Nothing overlaps: the 35-pt frames touch, but the icons are evenly spaced.
- **AI video 「Save & Share」** (B06–B09, B17). Report (`navReportButton`, 296,59) sits left of Home on the top right
  for every video result: a freshly generated Image to Video and older Image to Video, Character Motion Swap, Cinematic
  Reel Creator and AI Anime Video items. R25 found no button on these screens; this build fixes that.
- **Artwork top bar** (B03, B05, B12, B18). In the My AI Artwork list, Report sits right of Info at the top right. In
  the preview, Report is the only top-right control. In the Edit room, Report comes first in the right-hand group
  (Report, Save, Settings). There is no overlap anywhere. R25 recorded no positions, so we cannot check the
  "adjustment" itself (Note).
- Every Report button has the accessibility label 「Report」, a speech-bubble icon, and Back returns to the same screen
  with the result intact.

## Item 6: feedback routing

- Every AI entry opens Send Feedback on **AI Issues**: AI Headshot, AI Face Swap, Image to Video, Character Motion Swap,
  Cinematic Reel Creator, AI Anime Video, AI Expand, AI Glow Up, AI Background and AI Art. 「1. AI Feature Name」 is
  prefilled with the feature's name. The description, prompt and image are empty.
- The My AI Artwork list Report also opens AI Issues, with the feature name left empty (placeholder).
- Non-AI places open **General**: Settings › Send Feedback (B11) and the Edit room Report on a plain photo (B12).

## Other observations

- On the AI Issues page (375 × 812 pt), the 「Attach Screenshots」 add box (y 621–690) sits under the fixed Submit
  area (from y 636). You have to scroll the form to see it (`b01-hs-pack-feedback.png` vs
  `b01-hs-feedback-scrolled.png`).
- Report position varies. AI Glow Up and AI Background put it at the top **left** beside Info. Results, previews and
  Save & Share put it at the top right.
- My AI Artwork still has **AI Group Shot** and **AI Video Try-On** tabs (history), although both features are hidden
  (RD item 1; segment A did not look here).
- Recent › Video lists only the AI Anime Video item, not the Image to Video, Cinematic Reel Creator or Character Motion
  Swap videos.
- The AI Face Swap Templates tab (Multiple / Feminine) stayed empty on the Demo Server. Custom photos worked. A movie
  still and the BIRTHDAY photo were refused with 「Celebrity face detected…」.
- Image to Video showed an 「AI Processing Notice」 (third-party AI such as Gemini) on the first Generate; it was accepted.
  After Generate the app opens My AI Artwork (about 10 min estimated, about 15 min actual) instead of a result screen.
- The back buttons on the Face Swap result and the Image to Video editor have empty accessibility labels.
- The Edit room Portrait strip also shows AI Face Swap (between AI Art and AI Try-On), which the A03 list does not name.
- The Edit room calls the tool 「People Background」, but the feedback form prefills 「AI Background」.
