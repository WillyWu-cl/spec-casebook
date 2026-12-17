# Log check — Android

- Logs: 1 file(s) from 2026-12-14 11:46:00; events read: 68 (uma 34, mixpanel 34); verdict sink: uma
- Distinct events fired: 12 of 136 in the sheet
- Pending-QA values seen: 1 of 179
- Findings: 2 to look at, 1 event(s) not in the sheet

## Value not in the sheet — 2

- GenAI_Feature_Generate [uma] is_customize: 「FALSE」 differs from the sheet's 「false」 only in case (first: seg1-20261214-1155/logcat-live.txt:14789 2026-12-14 11:54:07.268)
- GenAI_Feature_Generate [uma] from: 「」 is not in the sheet's list (Launcher_Shortcut, Launcher_Trendy, Launcher_SmartAITool, Launcher_AIMagic, AIVideo, AIPhoto, EditRoom, Artwork, …) (first: seg1-20261214-1155/logcat-live.txt:14789 2026-12-14 11:54:07.268)

## Events not in the sheet (information) — 1

- Firebase_RemoteConfig_Fetch [uma] Event is not in the sheet (first: seg1-20261214-1155/logcat-live.txt:9891 2026-12-14 11:51:36.100)

## Fired per event

- AICreativeStudio_Generate_Status × 1
- Artwork_Result_Save × 1
- Firebase_RemoteConfig_Fetch × 1
- GenAI_Feature_Generate × 1
- GenAI_Result_Save × 1
- Launcher_ContentDialog_Appear × 1
- Launcher_ContentDialog_CTAtap × 1
- Launcher_SeasonalBanner_Appear × 6
- Launcher_Shortcut_Appear × 18
- Launcher_TopBanner_Appear × 1
- Launcher_Wall_Appear × 1
- Push_View_Click × 1
