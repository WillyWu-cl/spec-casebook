# Submission video — changes for the next re-record

Requested by the user on 2026-12-10 after watching
`PhD_iOS_20.16.6_2612081936_AI-Creative-Studio_review.mp4`. Apply all of them when the user says to re-run the video.

1. **Drop the "check" caption.** Remove the caption `Template tagged "check" no longer appear` (at 1:01 in the first video).
2. **Do not walk every category.** Do not scroll through every template category, and do not caption that Football Fever is gone.
3. **Show the NSFW photo in full.** After uploading the NSFW photo (at 5:00 in the first video), tap the expand button at the bottom-right of that photo. Show the whole image in full view, then continue.
4. **Shorten the feedback caption.** The caption at 8:49 should read only `Describe the issue`, without `: "qa ai test"`. The text "qa ai test" is still typed on the phone.
5. **Play the final video at 1.25×.** Apply this in `make.py` (`setpts` / `atempo`) on top of the existing cuts and speed-ups. Retime the captions and tap rings to match.

## Added 2026-12-10 (after the v2 video)
6. **Short step captions.** Write "Select template", not "Select the first Portrait template".
7. **No captions for navigation.** Moves such as "Leave the template and go to Custom" and "Back to the studio" get no caption.
8. **Cut idle time while picking a photo.** Cut the photo-tips sheet, the open album list, and the pause after a photo is picked.
9. **NSFW photo: no full view.** Tap the photo, then Next. Do not open it in full view; this replaces rule 3.
10. **Captions state only the step.** No celebrity names, album names or "(waiting shown at N× speed)" notes.
