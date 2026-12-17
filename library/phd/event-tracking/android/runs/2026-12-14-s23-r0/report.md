# Event tracking — Android S23, R0 (setup and first journey), 2026-12-14

- Device: Samsung Galaxy S23 (SM-S9110, RFCW2198L7B). Build 20.19.5 (versionCode 90201950, installed 2026-12-10 16:52).
- Setup (REQ-005): `pm clear` of PhotoDirector at 11:46; consent, notifications allowed, What's-new and Premium page
  closed; debug dialog: 「Test server」 and 「Support ScreenShot for free user」 on, everything else off; relaunched
  11:51:35, Launcher shows 「Test Server」. Free user, 210 credits on Test Server (8 spent).
- Log: own `adb logcat --uid` capture (device-android.ts `logcat` needs `ps -axo`, missing on this Windows PC),
  `logs/seg1-20261214-1155/logcat-live.txt`. Scored with `log-check.ts` from 11:46 → `log-check/`.

## Journey 1: launcher → New Content dialog → AI Creative Studio template → generate → save

| Step | UMA events (same in Mixpanel) | Verdict |
|---|---|---|
| Relaunch | Launcher_TopBanner_Appear, Launcher_Shortcut_Appear ×18, Launcher_SeasonalBanner_Appear ×6, Launcher_ContentDialog_Appear (style PHDM_Content_Dialog_1210_01), Launcher_Wall_Appear, Push_View_Click | in the sheet, values OK |
| 「Try Now」 | Launcher_ContentDialog_CTAtap (same style) | OK |
| Generate (template Style_40301_Portrait-Vintage-Xmas-Card_Gemini) | GenAI_Feature_Generate | **from = ""** (entered from the Content Dialog: sheet lists Launcher_ContentDialog); **is_customize = "FALSE"** (sheet True / False) |
| Result | AICreativeStudio_Generate_Status succeed | OK |
| Save in My AI Artwork | Artwork_Result_Save tab="AI Creative Studio"; GenAI_Result_Save | OK (tab is the display name; sheet says $feature_name: ask) |

## Notes

- No [PHD-A] tracking line was logged on the first launch after the clear (Production, debug off): first-launch
  events cannot be read this way (inbox I-019).
- Before the clear (11:00, earlier use) the app sent `OpenIntro_UpgradeVideo_Appear` (sheet spells
  `OpenIntro_upgradevideo_Appear`) and `feature=updateintro_new_user` (sheet `update_intro_new_user`).
- UMA and Mixpanel matched record for record.
