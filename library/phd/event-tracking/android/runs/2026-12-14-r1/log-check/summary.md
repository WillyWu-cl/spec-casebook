# Log check — Android

- Logs: 499 file(s); events read: 6840 (uma 3420, mixpanel 3420); verdict sink: uma
- Distinct events fired: 84 of 136 in the sheet
- Pending-QA values seen: 72 of 179
- Findings: 206 to look at, 41 event(s) not in the sheet

## Value not in the sheet — 26

- Monetize_Subscription_Buy [uma] trial: 「0」 is not in the sheet's list (true, false) (first: by-case/TC-020.txt:76 2026-12-14 14:08:20.118)
- GenAI_Feature_Generate [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case × 38 (first: R1-a-20261214-145158/logcat-buffer.txt:2937 2026-12-14 14:30:40.967)
- Photo_Tab_Appear [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 78 (first: R1-a-20261214-145158/logcat-buffer.txt:5549 2026-12-14 14:35:02.545)
- ImageToVideo_Result_Generate [uma] duration: 「5s」 is not in the sheet's list (4, 5, 6, 8, 10, 12, 15) × 2 (first: R1-a-20261214-145158/logcat-buffer.txt:10481 2026-12-14 14:39:10.108)
- ImageToVideo_Result_Generate [uma] model: 「Model_PixverseV6」 is not in the sheet's list (model guid) (first: R1-a-20261214-145158/logcat-buffer.txt:10481 2026-12-14 14:39:10.108)
- ImageToVideo_Result_Generate [uma] quality: 「」 is not in the sheet's list (standard, pro) (first: R1-a-20261214-145158/logcat-buffer.txt:10481 2026-12-14 14:39:10.108)
- GenAI_Feature_Generate [uma] from: 「Discover」 is not in the sheet's list (Launcher_Shortcut, Launcher_Trendy, Launcher_SmartAITool, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) × 2 (first: R1-a-20261214-145158/logcat-buffer.txt:18380 2026-12-14 14:43:14.422)
- GenAI_Feature_Generate [uma] from: 「」 is not in the sheet's list (Launcher_Shortcut, Launcher_Trendy, Launcher_SmartAITool, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) (first: R1-a-20261214-145158/logcat-live.txt:9106 2026-12-14 14:11:37.083)
- GenAI_Feature_Generate [uma] from: 「seasonal_banner_view_more」 is not in the sheet's list (Launcher_Shortcut, Launcher_Trendy, Launcher_SmartAITool, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) (first: R1-a-20261214-145158/logcat-live.txt:30202 2026-12-14 14:25:10.804)
- SavePage_Xpromo_Appear [uma] pdrm_install: 「TRUE」 differs from the sheet's 「true」 only in case × 3 (first: R1-b-20261214-154558/logcat-buffer.txt:7196 2026-12-14 15:25:09.528)
- ImageToVideo_Result_Save [uma] duration: 「5s」 is not in the sheet's list (4, 5, 6, 8, 10, 12, 15) (first: R1-b-20261214-154558/logcat-buffer.txt:7311 2026-12-14 15:25:34.068)
- ImageToVideo_Result_Save [uma] quality: 「std」 is not in the sheet's list (standard, pro) (first: R1-b-20261214-154558/logcat-buffer.txt:7311 2026-12-14 15:25:34.068)
- GenAI_Feature_Generate [uma] feature: 「artistic_avatar」 is not in the sheet's list (ai_creative_studio, character_motion_swap, ai_try_on, ai_glow_up, ai_face_swap, ai_hairstyle, hair_volume, ai_background, …) × 2 (first: R1-b-20261214-154558/logcat-buffer.txt:13775 2026-12-14 15:31:24.656)
- GenAI_Feature_Generate [uma] expand_ratio: 「["1_1"]」 is not in the sheet's list (size) (first: R1-b-20261214-154558/logcat-buffer.txt:17168 2026-12-14 15:33:57.368)
- GenAI_Feature_Generate [uma] category: 「pet」 is not in the sheet's list (female, male, pet&doll) (first: R1-b-20261214-154558/logcat-live.txt:6720 2026-12-14 15:04:03.023)
- GenAI_Result_Save [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case × 4 (first: R1-b-20261214-154558/logcat-live.txt:7645 2026-12-14 15:06:47.799)
- ImageToVideo_Result_Generate [uma] quality: 「std」 is not in the sheet's list (standard, pro) (first: R1-b-20261214-154558/logcat-live.txt:11213 2026-12-14 15:12:30.556)
- Monetize_Subscription_Appear [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) × 2 (first: R1-c-20261214-164358/logcat-buffer.txt:2594 2026-12-14 16:10:07.171)
- Photo_Tab_Click [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 3 (first: R1-c-20261214-164358/logcat-buffer.txt:6153 2026-12-14 16:15:53.055)
- GenAI_Result_Save [uma] feature: 「ai_replace」 is not in the sheet's list (ai_try_on, ai_creative_studio, ai_enhance_advanced, character_motion_swap, ai_hairstyle, ai_video_try_on, ai_group_shot, cinematic_reel_creator, …) (first: R1-c-20261214-164358/logcat-buffer.txt:14637 2026-12-14 16:23:06.405)
- BatchEdit_Feature_Apply [uma] apply_to_all: 「TRUE」 differs from the sheet's 「true」 only in case (first: R1-c-20261214-164358/logcat-buffer.txt:22384 2026-12-14 16:34:04.878)
- BatchEdit_Feature_Apply [uma] apply_to_all: 「FALSE」 differs from the sheet's 「false」 only in case (first: R1-c-20261214-164358/logcat-buffer.txt:23066 2026-12-14 16:34:38.685)
- BatchEdit_Result_Save [uma] used_adjustment: 「exposure」 is not in the sheet's list (auto_lighting, auto_color, subject_detection) (first: R1-c-20261214-164358/logcat-buffer.txt:23596 2026-12-14 16:35:05.055)
- Monetize_Subscription_Appear [uma] from: 「collage」 is not in the sheet's list (Launcher_Trendy, Launcher_SmartAITool, Launcher_Shortcut, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) × 4 (first: by-case/TC-133.txt:7370 2026-12-14 17:04:43.137)
- GenAI_Feature_Generate [uma] feature: 「ai_headshot」 is not in the sheet's list (ai_creative_studio, character_motion_swap, ai_try_on, ai_glow_up, ai_face_swap, ai_hairstyle, hair_volume, ai_background, …) (first: R1-f-20261215-093015/logcat-buffer.txt:16739 2026-12-15 09:12:08.283)
- GenAI_Result_Save [uma] feature: 「ai_headshot」 is not in the sheet's list (ai_try_on, ai_creative_studio, ai_enhance_advanced, character_motion_swap, ai_hairstyle, ai_video_try_on, ai_group_shot, cinematic_reel_creator, …) (first: R1-f-20261215-093015/logcat-buffer.txt:16931 2026-12-15 09:13:20.607)

## Param not in the sheet for this event — 27

- Photo_User_Import [uma] Param 「user_photo_background」=["outdoor"] is not in the sheet for this event × 8 (first: R1-a-20261214-145158/logcat-buffer.txt:5975 2026-12-14 14:35:13.981)
- Photo_User_Import [uma] Param 「user_photo_portrait」=["others"] is not in the sheet for this event × 4 (first: R1-a-20261214-145158/logcat-buffer.txt:5975 2026-12-14 14:35:13.981)
- ImageToVideo_Result_Generate [uma] Param 「used_style」="custom" is not in the sheet for this event (first: R1-a-20261214-145158/logcat-buffer.txt:10481 2026-12-14 14:39:10.108)
- Launcher_SeasonalBanner_Tap [uma] Param 「category_view_all」="3129" is not in the sheet for this event × 3 (first: R1-a-20261214-145158/logcat-live.txt:29329 2026-12-14 14:24:19.452)
- SwipeCollage_Room_Appear [uma] Param 「from」="Launcher_TopBanner" is not in the sheet for this event × 6 (first: R1-a-20261214-145158/logcat-live.txt:34135 2026-12-14 14:28:27.986)
- ImageToVideo_Result_Save [uma] Param 「used_style」="Example_236_Ghost-Step" is not in the sheet for this event (first: R1-b-20261214-154558/logcat-buffer.txt:7311 2026-12-14 15:25:34.068)
- ArtisticAvatar_Result_Generate [uma] Param 「image_number」="1" is not in the sheet for this event × 2 (first: R1-b-20261214-154558/logcat-buffer.txt:10714 2026-12-14 15:31:12.068)
- ArtisticAvatar_Generate_Status [uma] Param 「free_quantity」="false" is not in the sheet for this event × 2 (first: R1-b-20261214-154558/logcat-buffer.txt:13779 2026-12-14 15:31:24.658)
- ImageToVideo_Result_Generate [uma] Param 「used_style」="Example_236_Ghost-Step" is not in the sheet for this event (first: R1-b-20261214-154558/logcat-live.txt:11213 2026-12-14 15:12:30.556)
- Photo_User_Import [uma] Param 「user_photo_portrait」=["single"] is not in the sheet for this event × 4 (first: R1-c-20261214-164358/logcat-buffer.txt:459 2026-12-14 16:06:34.785)
- SavePage_Media_Tap [uma] Param 「social_media」="pinterest" is not in the sheet for this event (first: R1-c-20261214-164358/logcat-buffer.txt:546 2026-12-14 16:07:34.256)
- Photo_User_Import [uma] Param 「used_backgrounds」=["CHANGE_BACKGROUND_USER_COLOR_GUID"] is not in the sheet for this event (first: R1-c-20261214-164358/logcat-buffer.txt:12204 2026-12-14 16:19:11.583)
- Photo_User_Import [uma] Param 「used_features」=["cutout","exposure","adjustment","filter"] is not in the sheet for this event (first: R1-c-20261214-164358/logcat-buffer.txt:12204 2026-12-14 16:19:11.583)
- Photo_User_Import [uma] Param 「used_adjustment」=["subject_detection"] is not in the sheet for this event (first: R1-c-20261214-164358/logcat-buffer.txt:12204 2026-12-14 16:19:11.583)
- Photo_User_Import [uma] Param 「used_filters」=["custom"] is not in the sheet for this event (first: R1-c-20261214-164358/logcat-buffer.txt:12204 2026-12-14 16:19:11.583)
- SwipeCollage_Room_Appear [uma] Param 「from」="Launcher_Shortcut" is not in the sheet for this event × 2 (first: R1-c-20261214-164358/logcat-buffer.txt:15095 2026-12-14 16:23:39.310)
- SwipeCollage_Room_Appear [uma] Param 「from」="collage_room" is not in the sheet for this event (first: R1-c-20261214-164358/logcat-buffer.txt:16875 2026-12-14 16:24:54.673)
- Photo_User_Import [uma] Param 「used_features」=["ai_enhance"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:12859 2026-12-14 17:37:32.005)
- Photo_User_Import [uma] Param 「used_enhance」=["advanced_general"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:12859 2026-12-14 17:37:32.005)
- Photo_Result_Save [uma] Param 「used_quick_action_image_detection」=["QuickActionPresetEffectClip"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:22965 2026-12-14 17:44:34.607)
- Photo_User_Import [uma] Param 「used_quick_action_auto」=["basic"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:23156 2026-12-14 17:44:35.243)
- Photo_User_Import [uma] Param 「used_features」=["quick_action_auto","quick_action_subject","quick_action_retouch","quick_action_background","quick_action_presets","adjustment","ai_exposure"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:23156 2026-12-14 17:44:35.243)
- Photo_User_Import [uma] Param 「used_quick_action_subject」=["pop"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:23156 2026-12-14 17:44:35.243)
- Photo_User_Import [uma] Param 「used_quick_action_retouch」=["smooth","conceal","eyebags","teeth whiten"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:23156 2026-12-14 17:44:35.243)
- Photo_User_Import [uma] Param 「used_quick_action_background」=["blur"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:23156 2026-12-14 17:44:35.243)
- Photo_User_Import [uma] Param 「used_quick_action_image_detection」=["QuickActionPresetEffectClip"] is not in the sheet for this event (first: R1-e-20261214-175337/logcat-buffer.txt:23156 2026-12-14 17:44:35.243)
- Photo_User_Import [uma] Param 「used_features」=["crop_rotate"] is not in the sheet for this event × 2 (first: R1-g-20261215-100358/logcat-buffer.txt:35876 2026-12-15 10:01:09.319)

## Event name differs in case — 1

- Account_Signin_Success [uma] Sheet spells it 「Account_SignIn_success」 (first: R1-g-20261215-103945/logcat-buffer.txt:22296 2026-12-15 10:39:03.580)

## Events not in the sheet (information) — 2

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet × 36 (first: R1-a-20261214-145158/logcat-buffer.txt:642 2026-12-14 14:29:59.514)
- AIHairColor_Generate_Status [uma] Event is not in the sheet × 5 (first: R1-b-20261214-154558/logcat-live.txt:9138 2026-12-14 15:08:07.578)

## Fired per event

- AICreativeStudio_Generate_Status × 12
- AIEditAgent_Dialog_Appear × 6
- AIEditAgent_Dialog_Click × 4
- AIEditAgent_Entry_Appear × 11
- AIEditAgent_Request_Sent × 33
- AIEditAgent_Response_Received × 33
- AIEnhanceAdvanced_Generate_Status × 1
- AIHairColor_Generate_Status × 5
- AIHairStyle_Generate_Status × 2
- AIMagicStudio_Feature_Appear × 157
- AIMagicStudio_Feature_Tap × 27
- AITryOn_Generate_Status × 5
- AIVideo_Feature_Appear × 21
- AIVideo_Feature_Tap × 5
- AIVideos_Wall_Appear × 8
- Account_Signin_Success × 1
- ArtisticAvatar_Generate_Status × 2
- ArtisticAvatar_Result_Generate × 2
- ArtisticAvatar_Result_Save × 1
- Artwork_FeatureList_Open × 7
- Artwork_FeatureList_Select × 5
- Artwork_Result_Save × 7
- BatchEdit_Feature_Appear × 3
- BatchEdit_Feature_Apply × 2
- BatchEdit_Result_Save × 1
- BatchEdit_Room_Appear × 1
- Camera_Result_Save × 1
- Camera_Shutter_Tap × 1
- Collage_Feature_Appear × 3
- Collage_Feature_Apply × 2
- Collage_Result_Save × 1
- Credit_Free_Claim × 1
- Credit_View_Appear × 11
- Cutout_Result_Save × 1
- Firebase_RemoteConfig_Fetch × 36
- GenAI_Feature_Generate × 38
- GenAI_Result_Save × 6
- IDPhoto_Feature_Appear × 2
- IDPhoto_Feature_Apply × 2
- IDPhoto_Result_Save × 1
- ImageToVideo_Result_Generate × 2
- ImageToVideo_Result_Save × 1
- Launcher_ContentDialog_Appear × 5
- Launcher_ContentDialog_CTAtap × 2
- Launcher_SeasonalBanner_Appear × 378
- Launcher_SeasonalBanner_Tap × 5
- Launcher_Shortcut_Appear × 1334
- Launcher_Shortcut_Tap × 34
- Launcher_TopBanner_Appear × 36
- Launcher_TopBanner_Tap × 8
- Launcher_TrendingContentPage_Appear × 32
- Launcher_TrendingContentPage_Tap × 2
- Launcher_Trendy_Appear × 62
- Launcher_Wall_Appear × 128
- Monetize_Credit_Appear × 6
- Monetize_Credit_Buy × 2
- Monetize_Credit_Pay × 4
- Monetize_Subscription_Appear × 37
- Monetize_Subscription_Buy × 4
- Monetize_Subscription_Pay × 4
- Photo_Feature_Appear × 61
- Photo_Feature_Apply × 18
- Photo_Feature_Click × 2
- Photo_Result_Save × 12
- Photo_Tab_Appear × 390
- Photo_Tab_Click × 27
- Photo_User_Import × 8
- Push_View_Click × 44
- RatingDialog_Appear × 5
- RatingDialog_Tap × 5
- Replace_More_Generate × 2
- SavePage_Media_Appear × 78
- SavePage_Media_Tap × 1
- SavePage_Xpromo_Appear × 3
- SwipeCollage_Result_Save × 2
- SwipeCollage_Room_Appear × 9
- UGC_Content_Appear × 183
- UGC_Content_Generate × 2
- UGC_Content_Tap × 5
- UGC_Content_Use × 5
- UGC_Hyperlink_Tap × 1
- VIPBenefit_View × 1
- Video_Result_Save × 1
- Video_Room_Appear × 1
