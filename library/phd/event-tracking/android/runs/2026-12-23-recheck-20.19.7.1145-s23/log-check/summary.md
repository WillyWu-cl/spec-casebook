# Log check — Android

- Logs: 18 file(s); events read: 2226 (uma 1113, mixpanel 1113); verdict sink: uma
- Distinct events fired: 33 of 136 in the sheet
- Pending-QA values seen: 10 of 179
- Findings: 48 to look at, 20 event(s) not in the sheet

## Value not in the sheet — 5

- Photo_Tab_Appear [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 27 (first: RCS-a-20261223-134603/logcat-buffer.txt:2415 2026-12-23 13:11:00.094)
- GenAI_Feature_Generate [uma] expand_ratio: 「["1_1"]」 is not in the sheet's list (size) (first: RCS-a-20261223-134603/logcat-buffer.txt:5514 2026-12-23 13:12:45.146)
- Photo_Tab_Click [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) (first: RCS-a-20261223-134603/logcat-buffer.txt:30240 2026-12-23 13:39:05.435)
- GenAI_Feature_Generate [uma] from: 「seasonal_banner_view_more」 is not in the sheet's list (Launcher_Shortcut, Launcher_Trendy, Launcher_SmartAITool, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) (first: RCS-a-20261223-134603/logcat-live.txt:9540 2026-12-23 12:44:04.771)
- GenAI_Feature_Generate [uma] category: 「pet」 is not in the sheet's list (female, male, pet&doll) (first: RCS-a-20261223-134603/logcat-live.txt:19099 2026-12-23 12:56:37.935)

## Param not in the sheet for this event — 12

- Photo_User_Import [uma] Param 「user_photo_background」=["outdoor"] is not in the sheet for this event × 4 (first: RCS-a-20261223-134603/logcat-buffer.txt:17755 2026-12-23 13:24:07.140)
- Photo_User_Import [uma] Param 「user_photo_portrait」=["single"] is not in the sheet for this event × 2 (first: RCS-a-20261223-134603/logcat-buffer.txt:17755 2026-12-23 13:24:07.140)
- Photo_Result_Save [uma] Param 「used_quick_action_image_detection」=["QuickActionPresetEffectClip"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-buffer.txt:37410 2026-12-23 13:42:01.105)
- Photo_User_Import [uma] Param 「used_quick_action_auto」=["basic"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-buffer.txt:37610 2026-12-23 13:42:01.598)
- Photo_User_Import [uma] Param 「used_features」=["quick_action_auto","quick_action_subject","quick_action_background","quick_action_presets","adjustment","ai_exposure"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-buffer.txt:37610 2026-12-23 13:42:01.598)
- Photo_User_Import [uma] Param 「used_quick_action_subject」=["light"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-buffer.txt:37610 2026-12-23 13:42:01.598)
- Photo_User_Import [uma] Param 「used_quick_action_background」=["blur"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-buffer.txt:37610 2026-12-23 13:42:01.598)
- Photo_User_Import [uma] Param 「used_quick_action_image_detection」=["QuickActionPresetEffectClip"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-buffer.txt:37610 2026-12-23 13:42:01.598)
- Photo_User_Import [uma] Param 「used_features」=["ai_removal_gai"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-live.txt:6594 2026-12-23 12:42:24.144)
- Photo_User_Import [uma] Param 「used_removal」=["auto_smartselect_box"] is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-live.txt:6594 2026-12-23 12:42:24.144)
- Photo_User_Import [uma] Param 「user_photo_portrait」=["others"] is not in the sheet for this event × 2 (first: RCS-a-20261223-134603/logcat-live.txt:6594 2026-12-23 12:42:24.144)
- Launcher_SeasonalBanner_Tap [uma] Param 「category_view_all」="3129" is not in the sheet for this event (first: RCS-a-20261223-134603/logcat-live.txt:7680 2026-12-23 12:43:01.218)

## Events not in the sheet (information) — 2

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet × 19 (first: RCS-a-20261223-134603/logcat-buffer.txt:411 2026-12-23 13:10:34.442)
- AIHairColor_Generate_Status [uma] Event is not in the sheet (first: RCS-a-20261223-134603/logcat-live.txt:15002 2026-12-23 12:51:07.776)

## Fired per event

- AICreativeStudio_Generate_Status × 5
- AIEditAgent_Entry_Appear × 1
- AIEnhanceAdvanced_Generate_Status × 1
- AIHairColor_Generate_Status × 1
- AIMagicStudio_Feature_Appear × 106
- AIMagicStudio_Feature_Tap × 8
- AITryOn_Generate_Status × 4
- Animate_Result_Save × 1
- Artwork_Result_Save × 3
- Cutout_Result_Save × 2
- Firebase_RemoteConfig_Fetch × 19
- GenAI_Feature_Generate × 20
- GenAI_Result_Save × 3
- Launcher_SeasonalBanner_Appear × 147
- Launcher_SeasonalBanner_Tap × 1
- Launcher_Shortcut_Appear × 414
- Launcher_Shortcut_Tap × 5
- Launcher_TopBanner_Appear × 19
- Launcher_TrendingContentPage_Appear × 8
- Launcher_TrendingContentPage_Tap × 1
- Launcher_Trendy_Appear × 38
- Launcher_Wall_Appear × 24
- Photo_Feature_Appear × 33
- Photo_Feature_Apply × 19
- Photo_Feature_Click × 4
- Photo_Result_Save × 4
- Photo_Tab_Appear × 135
- Photo_Tab_Click × 19
- Photo_User_Import × 4
- Push_View_Click × 19
- RatingDialog_Appear × 2
- RatingDialog_Tap × 1
- SavePage_Media_Appear × 42
