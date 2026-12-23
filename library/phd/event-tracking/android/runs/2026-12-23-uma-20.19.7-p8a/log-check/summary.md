# Log check — Android

- Logs: 28 file(s); events read: 1602 (uma 801, mixpanel 801); verdict sink: uma
- Distinct events fired: 62 of 136 in the sheet
- Pending-QA values seen: 65 of 179
- Findings: 47 to look at, 6 event(s) not in the sheet

## Value not in the sheet — 16

- Monetize_Subscription_Pay [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) (first: by-case/TC-135.txt:17 2026-12-23 10:47:03.936)
- Monetize_Subscription_Buy [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) (first: by-case/TC-135.txt:32 2026-12-23 10:46:53.680)
- Photo_Tab_Appear [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 18 (first: U1P-a-20261223-111445/logcat-live.txt:3563 2026-12-23 10:42:01.943)
- Monetize_Subscription_Appear [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) (first: U1P-a-20261223-111445/logcat-live.txt:7784 2026-12-23 10:46:23.929)
- AIEditAgent_Generate_Status [uma] tool_type: 「gpt image 2.5 sunburst」 is not in the sheet's list (nano banana pro) × 3 (first: U1P-a-20261223-111445/logcat-live.txt:10260 2026-12-23 10:54:05.631)
- AIEditAgent_Response_Received [uma] trigger_source: 「inspiration_library」 is not in the sheet's list (user_input, welcome_suggestion_pool, analysis_suggestion_pool) (first: U1P-a-20261223-111445/logcat-live.txt:10813 2026-12-23 10:59:05.679)
- AIEditAgent_Result_Save [uma] trigger_source: 「inspiration_library」 is not in the sheet's list (user_input, welcome_suggestion_pool, analysis_suggestion_pool) (first: U1P-a-20261223-111445/logcat-live.txt:11024 2026-12-23 11:01:12.588)
- AIEditAgent_Result_Save [uma] from: 「Artwork」 differs from the sheet's 「artwork」 only in case (first: U1P-a-20261223-111445/logcat-live.txt:11024 2026-12-23 11:01:12.588)
- BatchEdit_Feature_Apply [uma] apply_to_all: 「TRUE」 differs from the sheet's 「true」 only in case (first: U1P-a-20261223-120402/logcat-live.txt:2229 2026-12-23 11:21:14.366)
- BatchEdit_Feature_Apply [uma] apply_to_all: 「FALSE」 differs from the sheet's 「false」 only in case (first: U1P-a-20261223-120402/logcat-live.txt:2747 2026-12-23 11:21:33.492)
- BatchEdit_Result_Save [uma] used_adjustment: 「exposure」 is not in the sheet's list (auto_lighting, auto_color, subject_detection) (first: U1P-a-20261223-120402/logcat-live.txt:3053 2026-12-23 11:21:40.186)
- Monetize_Subscription_Appear [uma] from: 「collage」 is not in the sheet's list (Launcher_Trendy, Launcher_SmartAITool, Launcher_Shortcut, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) × 5 (first: U1P-a-20261223-120402/logcat-live.txt:19188 2026-12-23 11:34:53.613)
- GenAI_Feature_Generate [uma] is_previous_images_applied: 「FALSE」 differs from the sheet's 「false」 only in case (first: U1P-a-20261223-120402/logcat-live.txt:22600 2026-12-23 11:42:21.026)
- GenAI_Feature_Generate [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case (first: U1P-a-20261223-120402/logcat-live.txt:22600 2026-12-23 11:42:21.026)
- SavePage_Xpromo_Appear [uma] pdrm_install: 「TRUE」 differs from the sheet's 「true」 only in case (first: U1P-a-20261223-120402/logcat-live.txt:31937 2026-12-23 11:59:30.924)
- GenAI_Result_Save [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case (first: U1P-a-20261223-120402/logcat-live.txt:32017 2026-12-23 11:59:53.363)

## Param not in the sheet for this event — 4

- Photo_User_Import [uma] Param 「user_photo_background」=["outdoor"] is not in the sheet for this event × 2 (first: U1P-a-20261223-111445/logcat-live.txt:8524 2026-12-23 10:50:04.743)
- Photo_User_Import [uma] Param 「user_photo_portrait」=["others"] is not in the sheet for this event × 2 (first: U1P-a-20261223-111445/logcat-live.txt:8524 2026-12-23 10:50:04.743)
- SavePage_Media_Tap [uma] Param 「social_media」="instagram" is not in the sheet for this event (first: U1P-a-20261223-111445/logcat-live.txt:8537 2026-12-23 10:50:18.125)
- SwipeCollage_Room_Appear [uma] Param 「from」="Launcher_Shortcut" is not in the sheet for this event × 3 (first: U1P-a-20261223-111445/logcat-live.txt:11409 2026-12-23 11:03:15.228)

## Events not in the sheet (information) — 2

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet × 4 (first: U1P-a-20261223-111445/logcat-live.txt:1020 2026-12-23 10:40:09.206)
- SwipeCollage_Content_Tap [uma] Event is not in the sheet × 2 (first: U1P-a-20261223-120402/logcat-live.txt:8336 2026-12-23 11:29:00.721)

## Fired per event

- AIEditAgent_Dialog_Appear × 2
- AIEditAgent_Dialog_Click × 1
- AIEditAgent_Entry_Appear × 7
- AIEditAgent_Generate_Status × 3
- AIEditAgent_Request_Sent × 5
- AIEditAgent_ResponseFeedback_Click × 1
- AIEditAgent_Response_Received × 5
- AIEditAgent_Result_Save × 3
- AIMagicStudio_Feature_Appear × 51
- AIMagicStudio_Feature_Tap × 1
- Animate_Result_Save × 1
- Artwork_FeatureList_Open × 2
- Artwork_FeatureList_Select × 2
- Artwork_Result_Save × 3
- BatchEdit_Feature_Appear × 3
- BatchEdit_Feature_Apply × 2
- BatchEdit_Result_Save × 1
- BatchEdit_Room_Appear × 1
- Camera_Result_Save × 1
- Camera_Shutter_Tap × 1
- Collage_Feature_Appear × 3
- Collage_Feature_Apply × 3
- Collage_Result_Save × 1
- Credit_Free_Claim × 1
- Credit_View_Appear × 2
- Cutout_Result_Save × 2
- Firebase_RemoteConfig_Fetch × 4
- GenAI_Feature_Generate × 1
- GenAI_Result_Save × 2
- IDPhoto_Feature_Appear × 2
- IDPhoto_Feature_Apply × 2
- IDPhoto_Result_Save × 1
- Launcher_ContentDialog_Appear × 2
- Launcher_SeasonalBanner_Appear × 105
- Launcher_SeasonalBanner_Tap × 1
- Launcher_Shortcut_Appear × 298
- Launcher_Shortcut_Tap × 13
- Launcher_TopBanner_Appear × 5
- Launcher_TopBanner_Tap × 2
- Launcher_Trendy_Appear × 12
- Launcher_Wall_Appear × 31
- Monetize_Credit_Appear × 1
- Monetize_Subscription_Appear × 19
- Monetize_Subscription_Buy × 1
- Monetize_Subscription_Pay × 1
- Photo_Feature_Appear × 12
- Photo_Feature_Apply × 4
- Photo_Result_Save × 6
- Photo_Tab_Appear × 90
- Photo_Tab_Click × 13
- Photo_User_Import × 2
- Push_View_Click × 7
- RatingDialog_Appear × 2
- RatingDialog_Tap × 2
- SavePage_Media_Appear × 42
- SavePage_Media_Tap × 1
- SavePage_Xpromo_Appear × 1
- SwipeCollage_Content_Tap × 2
- SwipeCollage_Result_Save × 1
- SwipeCollage_Room_Appear × 3
- Video_Result_Save × 1
- Video_Room_Appear × 1
