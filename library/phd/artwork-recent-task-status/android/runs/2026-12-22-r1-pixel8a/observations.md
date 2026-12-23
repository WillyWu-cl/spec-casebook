# Observations — 2026-12-22-r1-pixel8a

## O-1 · environment · TC-005 · R1-a
A failed task was on the account after all: Image to Video, 2026/12/18, Kling 4.5 Preview, prompt starting 「CAMERA: Single uninterrupted shot…」 (girl with red horns); its tile shows the thumbnail and a 「View Detail」 button instead of 「Expires on」, and View Detail opens 「An Error Has Occurred」 「The credits have been refunded. Modify the prompt or image, and then try again.」 OK. It serves as F-2v (and as a failed task for the Video list); no failed photo task was found.
Evidence: screenshots/F2v-tile-i2v-tab.png screenshots/F2v-viewdetail.png
Outcome: none — used as F-2v; fixtures.md to name it

## O-2 · finding · TC-005 · R1-a
Image to Video posted 「Image To Video Ready! · Tap to see your results.」 at 16:02:10, about 90 s after Generate (16:00:43, Kling 3.0, 5 s), while the task's tile in Recent and on the Image to Video tab still showed 「Processing…」 「9 minutes remaining…」; the video actually finished around 16:12 (generation 732 s) and no second notification came then (dumpsys notification lists only the 16:02 one). The completion notification seems to fire on submit/accept, not on completion (KP-029: long video jobs send a completion notification).
Evidence: screenshots/TC-005-off.png screenshots/TC-005-after.png screenshots/TC-014-video.png
Outcome: ebug — ISS-ART-04

## O-3 · tooling · - · wrap-up
Recipes and helpers made or fixed this segment: recipes/headshot-to-recent.steps (AI Headshot advice sheet comes up late: added waitfor before 「Continue」 and 「Generate」), recipes/to-recent.steps (6 tab-bar swipes then 「Recent」; 「Recent」 is not in the All categories sheet when it is scrolled); tools/tab-sweep.sh and tools/list-scan.sh (device-android.ts needs a path relative to the repo root when MSYS_NO_PATHCONV=1). The 「Photo」/「Video」 chips are not in the page source (tapped at 93,426 / 229,426); lbl "Video" hits the 「AI Anime Video」 tab.
Outcome: fixed — recipes headshot-to-recent / to-recent, tools tab-sweep / list-scan path fix
