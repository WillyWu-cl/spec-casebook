==================== PHA262026P0157 PHD-A 20.19.0 - [AIFound] Cinematic_Reel_Creator: Entry from Edit Room does not carry the edited photo into the template
Repro Steps:
1. Launch the APP
2. Tap Edit, open a photo, tap Crop > Rotate and apply
3. Tap Effects > Reel Creator > Continue
4. Tap Horror Movie > Use Template
5. Check the result

Result:
The picker opens with no photo selected; the edited photo is only saved to the PhotoDirector album.
摘要：選圖頁沒有預選任何照片，編輯後照片只被存到 PhotoDirector 相簿。
{20.19.0_crc04_edited_photo.jpg}
{20.19.0_crc04_continue_dialog.jpg}
{20.19.0_crc04_picker_after_continue.jpg}
{20.19.0_crc04_saved_photo_not_selected.jpg}
{20.19.0_crc04_picker_no_photo.jpg}

Expect Result:
The edited photo should be pre-selected for the template.
摘要：應自動帶入剛編輯的照片作為模板素材。

Note:
Device: Samsung SM-A5560 / Android 15

Files: ['20.19.0_crc04_edited_photo.jpg', '20.19.0_crc04_continue_dialog.jpg', '20.19.0_crc04_picker_after_continue.jpg', '20.19.0_crc04_saved_photo_not_selected.jpg', '20.19.0_crc04_picker_no_photo.jpg']

==================== PHA262026P0171 PHD-A 20.19.0 - [UX]Swipe_Collage: The [X/V] buttons are showing in Color Picker page
Repro Steps:
1. Launch the APP
2. Tap Collage on the Launcher
3. Tap the 「Try Swipe Collage!」 banner
4. Tap the Year-end Recap 「4 photos · 3 pages」 card
5. Tap Use Template
6. Tap the round 「+」
7. Tap Text
8. Tap ✓
9. Tap STYLE
10. Tap the color wheel in Color
11. Check the [X/V] buttons

Result:
The [X/V] buttons are showing in Color Picker page

Expect Result:
Should not show the buttons

Note:
Device = Samsung S23 (16.0)
Files: []

==================== PHA262026P0172 PHD-A 20.19.0 - [UX]Swipe_Collage: The categories in Text page are not sync to the spec
Repro Steps:
1. Launch the APP
2. Tap Collage on the Launcher
3. Tap the 「Try Swipe Collage!」 banner
4. Tap the Year-end Recap 「4 photos · 3 pages」 card
5. Tap Use Template
6. Tap the round 「+」
7. Tap Text
8. Check the categories in Text page

Result:
The categories in Text page are not sync to the spec

Expect Result:
Should change the design

Note:
Device = Samsung S23 (16.0)
Files: []

==================== PHA262026P0184 PHD-A 20.19.5 - [AIAgent] Camera: Live makeup shown in the preview is missing from the saved photo
Repro Steps:
1. Launch the APP
2. Tap Camera on the Launcher
3. Point the camera at a face
4. Tap Makeup
5. Tap Classic Red 04 in Lipstick
6. Tap Eyeshadow
7. Tap Lavender
8. Tap the shutter button
9. Open the saved photo in the gallery
10. Check the result

Result:
The preview shows the lipstick and eyeshadow, but the saved photo has no makeup (7 of 7 photos).
摘要：預覽有口紅和眼影，但存下的照片沒有任何妝容（7 張全部）。
{20.19.5_ct01_preview_makeup.jpg}
{20.19.5_ct01_saved_no_makeup.jpg}
{20.19.5_ct01_capture_log.txt}

Expect Result:
The saved photo has the same makeup as the preview.
摘要：存下的照片應有與預覽相同的妝容。

Note:
Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server
Spec Link: none (regression after the Clair 3.0 / TensorFlow Lite 2.18.0 eModule update; no camera spec on file)

Files: ['20.19.5_ct01_preview_makeup.jpg', '20.19.5_ct01_saved_no_makeup.jpg', '20.19.5_ct01_capture_log.txt']

