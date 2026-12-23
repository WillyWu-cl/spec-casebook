# Log check — Android

- Logs: 15 file(s); events read: 837 (uma 418, mixpanel 419); verdict sink: uma
- Distinct events fired: 34 of 136 in the sheet
- Pending-QA values seen: 19 of 179
- Findings: 56 to look at, 2 event(s) not in the sheet

## Value not in the sheet — 6

- GenAI_Feature_Generate [uma] feature: 「artistic_avatar」 is not in the sheet's list (ai_creative_studio, character_motion_swap, ai_try_on, ai_glow_up, ai_face_swap, ai_hairstyle, hair_volume, ai_background, …) (first: U2S-a-20261223-120545/logcat-buffer.txt:5789 2026-12-23 11:32:28.669)
- GenAI_Feature_Generate [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case × 25 (first: U2S-a-20261223-120545/logcat-buffer.txt:5789 2026-12-23 11:32:28.669)
- Photo_Tab_Appear [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 15 (first: U2S-a-20261223-120545/logcat-buffer.txt:9441 2026-12-23 11:35:08.744)
- GenAI_Feature_Generate [uma] category: 「pet」 is not in the sheet's list (female, male, pet&doll) (first: U2S-a-20261223-120545/logcat-buffer.txt:12028 2026-12-23 11:39:27.316)
- GenAI_Result_Save [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case × 4 (first: U2S-a-20261223-120545/logcat-buffer.txt:12861 2026-12-23 11:41:49.965)
- GenAI_Feature_Generate [uma] expand_ratio: 「["1_1"]」 is not in the sheet's list (size) (first: U2S-a-20261223-120545/logcat-buffer.txt:25429 2026-12-23 11:57:18.417)

## Param not in the sheet for this event — 6

- ArtisticAvatar_Result_Generate [uma] Param 「image_number」="1" is not in the sheet for this event (first: U2S-a-20261223-120545/logcat-buffer.txt:1576 2026-12-23 11:32:11.271)
- ArtisticAvatar_Generate_Status [uma] Param 「free_quantity」="false" is not in the sheet for this event (first: U2S-a-20261223-120545/logcat-buffer.txt:5793 2026-12-23 11:32:28.671)
- Photo_User_Import [uma] Param 「used_features」=["ai_enhance"] is not in the sheet for this event (first: U2S-a-20261223-120545/logcat-buffer.txt:20113 2026-12-23 11:49:48.426)
- Photo_User_Import [uma] Param 「used_enhance」=["advanced_general"] is not in the sheet for this event (first: U2S-a-20261223-120545/logcat-buffer.txt:20113 2026-12-23 11:49:48.426)
- Photo_User_Import [uma] Param 「user_photo_background」=["outdoor"] is not in the sheet for this event × 2 (first: U2S-a-20261223-120545/logcat-buffer.txt:20113 2026-12-23 11:49:48.426)
- Photo_User_Import [uma] Param 「user_photo_portrait」=["others"] is not in the sheet for this event × 2 (first: U2S-a-20261223-120545/logcat-buffer.txt:20113 2026-12-23 11:49:48.426)

## Sent to another sink but missing from the verdict sink — 1

- Photo_Feature_Appear [mixpanel] 1 of 2 「mixpanel」 record(s) have no identical 「uma」 record (first: U2S-a-20261223-120545/logcat-buffer.txt:27500)

## Events not in the sheet (information) — 2

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet (first: U2S-a-20261223-120545/logcat-buffer.txt:15885 2026-12-23 11:45:45.326)
- AIHairColor_Generate_Status [uma] Event is not in the sheet (first: U2S-a-20261223-120545/logcat-live.txt:7569 2026-12-23 11:23:48.034)

## Fired per event

- AICreativeStudio_Generate_Status × 4
- AIEnhanceAdvanced_Generate_Status × 1
- AIHairColor_Generate_Status × 1
- AIHairStyle_Generate_Status × 3
- AIMagicStudio_Feature_Appear × 61
- AIMagicStudio_Feature_Tap × 12
- AITryOn_Generate_Status × 4
- ArtisticAvatar_Generate_Status × 1
- ArtisticAvatar_Result_Generate × 1
- ArtisticAvatar_Result_Save × 1
- Artwork_Result_Save × 5
- Credit_View_Appear × 1
- Firebase_RemoteConfig_Fetch × 1
- GenAI_Feature_Generate × 25
- GenAI_Result_Save × 5
- Launcher_SeasonalBanner_Appear × 6
- Launcher_Shortcut_Appear × 146
- Launcher_Shortcut_Tap × 3
- Launcher_TopBanner_Appear × 1
- Launcher_Trendy_Appear × 2
- Launcher_Wall_Appear × 20
- Monetize_Subscription_Appear × 2
- Monetize_Subscription_Buy × 1
- Monetize_Subscription_Pay × 1
- Photo_Feature_Appear × 12
- Photo_Feature_Apply × 2
- Photo_Result_Save × 2
- Photo_Tab_Appear × 75
- Photo_Tab_Click × 1
- Photo_User_Import × 2
- Push_View_Click × 2
- RatingDialog_Appear × 1
- RatingDialog_Tap × 1
- SavePage_Media_Appear × 12
