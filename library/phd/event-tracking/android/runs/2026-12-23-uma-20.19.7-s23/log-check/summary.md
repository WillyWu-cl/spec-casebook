# Log check — Android

- Logs: 47 file(s); events read: 1044 (uma 522, mixpanel 522); verdict sink: uma
- Distinct events fired: 28 of 136 in the sheet
- Pending-QA values seen: 4 of 179
- Findings: 5 to look at, 8 event(s) not in the sheet

## Value not in the sheet — 3

- Monetize_Subscription_Appear [uma] from: 「seasonal_banner_view_more」 is not in the sheet's list (Launcher_Trendy, Launcher_SmartAITool, Launcher_Shortcut, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) (first: by-case/TC-014.txt:35 2026-12-23 10:48:18.068)
- Monetize_Subscription_Buy [uma] trial: 「0」 is not in the sheet's list (true, false) (first: by-case/TC-020.txt:79 2026-12-23 10:40:38.938)
- Photo_Tab_Appear [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 2 (first: U1S-a-20261223-110422/logcat-live.txt:2759 2026-12-23 10:42:12.419)

## Param not in the sheet for this event — 1

- Launcher_SeasonalBanner_Tap [uma] Param 「category_view_all」="3129" is not in the sheet for this event (first: U1S-a-20261223-110422/logcat-buffer.txt:2761 2026-12-23 10:47:34.031)

## Events not in the sheet (information) — 1

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet × 8 (first: U1S-a-20261223-110422/logcat-buffer.txt:5423 2026-12-23 10:52:13.471)

## Fired per event

- AIMagicStudio_Feature_Appear × 33
- AIMagicStudio_Feature_Tap × 3
- AIVideo_Feature_Appear × 6
- AIVideo_Feature_Tap × 1
- AIVideos_Wall_Appear × 1
- Credit_View_Appear × 1
- Firebase_RemoteConfig_Fetch × 8
- Launcher_SeasonalBanner_Appear × 105
- Launcher_SeasonalBanner_Tap × 2
- Launcher_Shortcut_Appear × 243
- Launcher_Shortcut_Tap × 1
- Launcher_TopBanner_Appear × 7
- Launcher_TopBanner_Tap × 1
- Launcher_TrendingContentPage_Appear × 16
- Launcher_TrendingContentPage_Tap × 1
- Launcher_Trendy_Appear × 14
- Launcher_Wall_Appear × 21
- Monetize_Credit_Appear × 1
- Monetize_Subscription_Appear × 6
- Monetize_Subscription_Buy × 1
- Monetize_Subscription_Pay × 1
- Photo_Feature_Appear × 2
- Photo_Tab_Appear × 10
- Push_View_Click × 7
- UGC_Content_Appear × 24
- UGC_Content_Tap × 3
- UGC_Content_Use × 2
- UGC_Hyperlink_Tap × 1
