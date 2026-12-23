# My AI Artwork and saving

## KP-024 Finished AI images save to their feature tab
- kind: rule · platform: android · tags: artwork, save · authority: team
- source: PHD domain confirmed-rules.md K47a (user, 2026-10-16) · aka: K47a, K47

Every credit-deducting AI feature that finishes an image Generate saves the result to My AI Artwork automatically,
under that feature's own tab. Images only (not video, failed or unfinished jobs); tab names and order are not set here.

## KP-025 AI Exposure results go to Recent and the AI Exposure tab
- kind: rule · platform: android · tags: artwork, ai-exposure · authority: team
- source: PHD domain confirmed-rules.md K47b (user, 2026-10-16) · aka: K47b

A finished Generate is saved to My AI Artwork › Recent and › AI Exposure whether or not [V] brings it back to
Adjustment; no jump to Artwork is required. Artwork entry: Launcher › AI Photos › My Artwork (top right). Not
extended to other features.

## KP-026 History button opens the feature's Artwork tab
- kind: rule · platform: android · use: analysis, run, ebug · tags: artwork, history · authority: team
- source: PHD domain confirmed-rules.md K76 (user, 2026-11-03); seen on creative-reel run 2026-11-17-r1 TC-112 and i2v-reuse run 2026-11-19-r1 O-4 (Image to Video) · aka: K76 · verified: 20.19.0.v202611181947 (2026-11-19)

Some AI features have a History button (a sheet of paper with a clock at its bottom right); tapping it opens My AI
Artwork with that feature's own tab selected. Only where the spec draws the button.

## KP-027 New features' works reach Recent
- kind: rule · platform: android · tags: artwork, recent · authority: spec
- source: PHD domain confirmed-rules.md K47c (PHA262026-0436) · aka: K47c

A new feature's works appear in Recent when the feature is meant to (Headshot V3 fix).

## KP-028 Empty Artwork filter shows Nothing yet
- kind: rule · platform: android · tags: artwork, empty-state · authority: spec
- source: PHD domain confirmed-rules.md K46 (PHA262026-0363) · aka: K46

An Artwork filter with no matching item shows 「Nothing yet」 (e.g. Group Shot with videos only, Photo filter).

## KP-029 Long-task tiles and completion notifications
- kind: rule · platform: android · tags: artwork, notification, long-task · authority: spec
- source: PHD domain confirmed-rules.md K48 (PHA262026-0375, -0373); tile thumbnail seen on i2v-reuse run 2026-11-19-r1 TC-023 (notification not checked); notification broken on artwork-recent-task-status run 2026-12-22-r1-pixel8a O-2 · aka: K48 · verified: 20.19.0.v202611181947 (2026-11-19)

Processing tiles of long tasks show the source thumbnail. Long video jobs (Cinematic Reel Creator, Group Shot video)
send a completion notification whose title, message and deep link open the right page. On 20.20.0 Image to Video sent
「Image To Video Ready!」 about 90 s after Generate while the job ran 12 more minutes, and none at the end: a defect
(ISS-ART-04; the closed PHA262026-0090 came back), not a change of rule.

## KP-030 Saved output matches the last preview
- kind: rule · platform: android · tags: save, output · authority: spec
- source: PHD domain confirmed-rules.md K50 (PHA262026-0404) · aka: K50

The saved file matches the preview the user last saw (e.g. Collage pinch-zoom).

## KP-031 Save & Share Next Edit starts a new edit
- kind: rule · platform: ios · tags: save, share · authority: observed
- source: PHDi exploration editor-navigation-map.md ISS-02 (2026-07-24) · verified: 20.15.0 (2607222248) 2026-07-24

Save & Share › 「Next Edit」 reopens the photo picker for a new edit, not continuing the current one. Expectation
unconfirmed.

## KP-168 AI Replace results go straight to My AI Artwork
- kind: fact · platform: android · use: analysis, run · tags: ai-replace, artwork, result
- source: event-tracking run 2026-12-14-r1 R1-f O-20 (S23; inbox I-040) · verified: 20.19.5 (2026-12-15)

An AI Replace generation shows no result page: it lands in My AI Artwork as 「Processing…」, so anything on a result
page (Generate More) is unreachable; Replace More is reached from the item in My AI Artwork.

## KP-169 In the My AI Artwork viewer 「Create More」 sits under the delete button
- kind: quirk · platform: android · use: run, ebug · tags: artwork, viewer, delete
- source: event-tracking run 2026-12-14-r1 R1-f O-20 (S23) · verified: 20.19.5 (2026-12-15)

A tap meant for the grid's 「Create More」 hit the viewer's delete button and opened 「Delete this photo permanently?」:
cancel it, and check which control is on top before tapping there.

## KP-188 AI Headshot results go straight to My AI Artwork
- kind: fact · platform: android · use: analysis, run · tags: ai-headshot, artwork, processing, result
- source: artwork-recent-task-status run prep and run 2026-12-22-r1-pixel8a R1-a (Pixel 8a; inbox I-096, I-099) · verified: 20.20.0 (90202000) (2026-12-22)

AI Headshot (8 credits, Premium) shows no result page: Generate opens My AI Artwork on the AI Headshot tab with a
「Processing…」 tile, and the job finishes in about 25–50 s. Like AI Replace (KP-168).

## KP-189 Processing tiles open nothing; long video jobs count down
- kind: fact · platform: android · use: run · tags: artwork, processing, long-task, image-to-video
- source: artwork-recent-task-status run 2026-12-22-r1-pixel8a R1-a (Pixel 8a; inbox I-099) · verified: 20.20.0 (90202000) (2026-12-22)

Tapping a 「Processing…」 tile in My AI Artwork opens nothing. Image to Video Kling 3.0, 5 s took 732 s (about 12
minutes) on the Test server, the tile counting down 「N minutes remaining…」; plan rows that wait on it accordingly.

## KP-190 Failed tasks in My AI Artwork show 「View Detail」
- kind: fact · platform: android · use: analysis, run, ebug · tags: artwork, failed, refund, image-to-video
- source: artwork-recent-task-status run 2026-12-22-r1-pixel8a R1-a O-1 (Pixel 8a, an Image to Video Kling 4.5 Preview job of 2026-12-18; inbox I-098) · verified: 20.20.0 (90202000) (2026-12-22)

A failed job keeps its thumbnail and shows 「View Detail」 where a finished work shows 「Expires on」. The tile or
「View Detail」 opens 「An Error Has Occurred」 「The credits have been refunded. Modify the prompt or image, and then
try again.」 with 「OK」. Which failed task the QA account holds is in the feature's `fixtures.md`, not here.

## KP-191 My AI Artwork's 「Photo」 / 「Video」 chips are not in the page source
- kind: quirk · platform: android · use: run · tags: artwork, filter, appium, recipes
- source: artwork-recent-task-status run 2026-12-22-r1-pixel8a R1-a O-3 (Pixel 8a; inbox I-097) · verified: 20.20.0 (90202000) (2026-12-22)

UiAutomator does not list the 「Photo」 / 「Video」 chips; tap them by position (Pixel 8a: 93,426 and 229,426). A
label match on "Video" hits the 「AI Anime Video」 tab instead. 「Recent」 is not in the 「All categories」 sheet once the
tab bar is scrolled: reach it by swiping the tab bar back (recipe `to-recent.steps` of phd/artwork-recent-task-status).
