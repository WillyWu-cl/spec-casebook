# TR261207-0041 Report button change log — summary (PhotoDirector iOS 20.16.6.2612072005 R25, iPhone 16, 2026-12-08)

Not signed in; Pro+ by the debug plan (no relaunch all run); Demo Server on. Credits 2586 → 2576 (10 used on
results). Submit on Send Feedback was never tapped. 30 rows: 21 Pass, 2 Fail, 7 Note (`results.csv`, `result-A.md`
… `result-C.md`).

| Change log entry point | Verdict | Button (icon) |
| --- | --- | --- |
| My Artwork list (every tab) and photo preview | Works | speech bubble, not circular |
| My Artwork **video** results (Recent › Video, AI Anime Video) | **No report button** (A04, A08): opens 「Save & Share」 | — |
| Short-task artwork previews | Works through My Artwork previews; Task Center itself is the credit task list (no previews) | speech bubble |
| Edit Room | Works | speech bubble |
| Artistic Avatar (「AI Art」) | Works | speech bubble |
| AI Glow Up | Works (also before a result) | circular |
| AI Background | Works (also before a result) | circular |
| AI Expand | Works (only after a result) | circular, ring |
| AI Replace | Works (only after a result) | speech bubble |
| AI Removal | Works (also before a result) | circular, filled |

Every report button has the accessibility label 「Report」 and opens 「Send Feedback」; Back returns to the same
screen with the result intact.

## Findings

1. **Video results have no report button** (A04, A08) — 「Save & Share」 of Character Motion Swap, Cinematic Reel
   Creator and AI Anime Video results. The change log says "all GAI results"; its list names only photo features, so
   RD/PM to confirm whether video is in scope.
2. **Send Feedback after an iOS Light/Dark switch while the app runs** (B04, R01, R02; app Appearance = System
   Default): Send Feedback takes the new theme, but the 「Attach Screenshots (Images)」 heading and the + of the
   add-image box keep the launch theme's colour — dark → Light: white heading, + missing; light → Dark: dark heading,
   faint +, invisible Submit text. Reproduced after a relaunch (2026-12-08 10:11). A fresh launch in either theme
   shows the screen correctly, and so does the app's own Settings › Appearance Light Mode (A12, B08, C07).
3. **Icon shape is mixed** (A13, B09, C08): circular on Glow Up, AI Background, Expand, Removal; plain speech bubble
   on My Artwork, Edit Room, Artistic Avatar, Replace. RD/PM to confirm which screens are meant to be circular.
4. **Nothing prefilled**: every entry opens the General tab with no description and no image, also from AI results
   (AI Issues tab not chosen). The change log calls prefill optional, so noted only.
5. **Select mode lost** (A05): Report in My Artwork Select mode, then Back, cancels Select mode and the selection.

Other observations: Send Feedback closes only with Back (no swipe-down); a failed AI Anime Video item's old
「Report」 capsule shows an error alert pointing to Settings › Send Feedback instead of opening it (A07); when the
button appears differs (before a result on Glow Up / Background / Removal, after on Expand / Replace); Removal ›
Manual leaves an empty slot where Info was; buttons beside Report still expose asset names or empty labels to
VoiceOver (「btn top goback n」, 「Btn Save N」, Replace's back/home/save unlabeled).
