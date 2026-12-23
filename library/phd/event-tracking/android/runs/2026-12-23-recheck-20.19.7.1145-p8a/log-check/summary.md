# Log check — Android

- Logs: 14 file(s); events read: 1076 (uma 538, mixpanel 538); verdict sink: uma
- Distinct events fired: 41 of 136 in the sheet
- Pending-QA values seen: 38 of 179
- Findings: 19 to look at, 6 event(s) not in the sheet

## Value not in the sheet — 7

- Monetize_Subscription_Pay [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) (first: by-case/TC-135.txt:25 2026-12-23 13:07:06.524)
- Monetize_Subscription_Buy [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) (first: by-case/TC-135.txt:40 2026-12-23 13:06:54.722)
- Monetize_Subscription_Buy [uma] trial: 「0」 is not in the sheet's list (true, false) (first: RCP-a-20261223-132004/logcat-live.txt:4519 2026-12-24 12:39:20.525)
- AIEditAgent_Generate_Status [uma] tool_type: 「gpt image 2.5 sunburst」 is not in the sheet's list (nano banana pro) (first: RCP-a-20261223-132004/logcat-live.txt:6797 2026-12-23 12:43:42.751)
- Photo_Tab_Appear [uma] tab: 「Quick Action」 is not in the sheet's list (Edit, Enhance, Portrait, Effect) × 13 (first: RCP-a-20261223-132004/logcat-live.txt:11484 2026-12-23 12:48:46.889)
- BatchEdit_Result_Save [uma] used_adjustment: 「exposure」 is not in the sheet's list (auto_lighting, auto_color, subject_detection) (first: RCP-a-20261223-132004/logcat-live.txt:15295 2026-12-23 12:55:44.795)
- Monetize_Subscription_Appear [uma] iap_trigger_by: 「PaidStyleApplied」 is not in the sheet's list (Premium tag, Paid style applied, Credit dialog, Try before buy dialog) (first: RCP-a-20261223-132004/logcat-live.txt:18444 2026-12-23 13:05:39.898)

## Events not in the sheet (information) — 1

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet × 6 (first: RCP-a-20261223-132004/logcat-live.txt:922 2026-12-23 12:38:13.882)

## Fired per event

- AIEditAgent_Dialog_Appear × 2
- AIEditAgent_Dialog_Click × 1
- AIEditAgent_Entry_Appear × 3
- AIEditAgent_Generate_Status × 1
- AIEditAgent_Request_Sent × 3
- AIEditAgent_Response_Received × 3
- AIEditAgent_Result_Save × 2
- Artwork_Result_Save × 1
- BatchEdit_Feature_Appear × 3
- BatchEdit_Feature_Apply × 2
- BatchEdit_Result_Save × 1
- BatchEdit_Room_Appear × 1
- Collage_Feature_Appear × 3
- Collage_Feature_Apply × 3
- Collage_Result_Save × 1
- Credit_View_Appear × 4
- Firebase_RemoteConfig_Fetch × 6
- Launcher_SeasonalBanner_Appear × 120
- Launcher_Shortcut_Appear × 206
- Launcher_Shortcut_Tap × 5
- Launcher_TopBanner_Appear × 7
- Launcher_Trendy_Appear × 14
- Launcher_Wall_Appear × 14
- Monetize_Credit_Appear × 2
- Monetize_Credit_Buy × 1
- Monetize_Credit_Pay × 1
- Monetize_Subscription_Appear × 15
- Monetize_Subscription_Buy × 2
- Monetize_Subscription_Pay × 2
- Photo_Feature_Appear × 14
- Photo_Feature_Apply × 2
- Photo_Result_Save × 1
- Photo_Tab_Appear × 65
- Photo_Tab_Click × 3
- Push_View_Click × 7
- RatingDialog_Appear × 1
- RatingDialog_Tap × 1
- SavePage_Media_Appear × 12
- SavePage_Xpromo_Appear × 1
- Video_Result_Save × 1
- Video_Room_Appear × 1
