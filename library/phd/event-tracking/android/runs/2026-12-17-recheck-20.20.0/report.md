# Recheck report: event tracking eBug batch 2026-12-14-r1 on 20.20.0

- **Build:** PhotoDirector Android 20.20.0.v202612161943 (versionCode 90202000, SR PHA261201-01), TR261216-0065 R2, installed with `adb install -r` over 20.19.5.
- **Phone:** Pixel 8a (42201JEKB02229), Test server ON, Support ScreenShot ON, Free; Premium only by 「Set to subscriber」 for ISS-EVT-09, 17, 18, 28 (switched OFF after).
- **When:** 2026-12-17, RC-a 15:55–16:20 (ISS-EVT-01…14), RC-b 16:20–16:56 (ISS-EVT-15…29). ISS-EVT-08 was held and not rechecked.
- **Evidence:** UMA lines (`[PHD-A][UMA]`) from the live logcat capture; one excerpt per entry in `excerpts/ISS-EVT-NN.txt`, screenshots in `screenshots/`, results in `results.csv`.
- **Result:** 27 Still reproduce, 1 Can't reach (ISS-EVT-04), 0 Fixed. Nothing was filed or commented.

| Entry | Row | Verdict | Evidence (20.20.0) |
|---|---|---|---|
| ISS-EVT-01 | TC-010 | Still reproduces | The cold-launch Launcher_Shortcut_Appear burst still names shortcuts that are not on page 1, and Batch_Editing is still missing. |
| ISS-EVT-02 | TC-014 | Still reproduces | Generating from the View all page still sends from = seasonal_banner_view_more, and category_view_all is still sent only on SeasonalBanner_Tap. |
| ISS-EVT-03 | TC-015 | Still reproduces | Tapping a Trendy card (ID Photo, Christmas Collages) sends no Launcher_Trendy_Tap. |
| ISS-EVT-04 | TC-019 | Can't reach | No New Content dialog on 5 cold launches and no Launcher_ContentDialog_* line (the dialog comes from CMS). |
| ISS-EVT-05 | TC-032 | Still reproduces | AIMagicStudio_Feature_Appear is still never sent for ai_group_shot, ai_try_on or ai_hair_color. |
| ISS-EVT-06 | TC-042 | Still reproduces | Pet & Doll Red Cap: GenAI_Feature_Generate category "pet". |
| ISS-EVT-07 | TC-046 | Still reproduces | AI Group Shot: GenAI_Feature_Generate is sent with no style. |
| ISS-EVT-09 | TC-049 | Still reproduces | Saving an AI Enhance Advanced result sends only Photo_Result_Save, with no GenAI_Result_Save. |
| ISS-EVT-10 | TC-054 | Still reproduces | ArtisticAvatar_Result_Generate has no free_quantity; the param is still sent on Generate_Status. |
| ISS-EVT-11 | TC-060 | Still reproduces | ImageToVideo_Result_Generate still sends duration "10s", quality "std" and used_style, with no model or bgm. |
| ISS-EVT-12 | TC-070 | Still reproduces | Opening the Edit Agent from the edit room after My Artwork › Edit reports from AIPhoto. |
| ISS-EVT-13 | TC-071 | Still reproduces | A message with "@image1" still sends image_tag_used "false". |
| ISS-EVT-14 | TC-072 | Still reproduces | A welcome suggestion sends its hidden prompt as request_text. On 20.20.0, tapping a suggestion now only fills the input box. |
| ISS-EVT-15 | TC-078 | Still reproduces | 「Upgrade to Premium」 at 16:23:20 sends only Monetize_Subscription_Appear, with no AIEditAgent_Dialog_Click. The dialog's × does send cta_type close. |
| ISS-EVT-16 | TC-092 | Still reproduces | AI Removal 「Remove」 at 16:28:00: no [PHD-A] line follows Photo_Feature_Appear ai_removal. |
| ISS-EVT-17 | TC-093 | Still reproduces | Photo_Result_Save at 16:31:04 has used_quick_action_image_detection ["QuickActionPresetEffectClip"] but no used_quick_action_presets. |
| ISS-EVT-18 | TC-094 | Still reproduces | 「Turn Into Video」 at 16:31:26 opens Image to Video but logs nothing. |
| ISS-EVT-19 | TC-102 | Still reproduces | Collage Flip H/V (16:48:06–16:48:15) logs nothing, while Adjustments sends Collage_Feature_Appear adjust. |
| ISS-EVT-20 | TC-103 | Still reproduces | BatchEdit_Feature_Apply at 16:44:40 has apply_to_all "TRUE", and is_customize "FALSE" is still sent. |
| ISS-EVT-21 | TC-110 | Still reproduces | One shutter tap at 16:45:46 sends 2 × Photo_Result_Save, with used_features "camera_filter" and "camera_reshape" as plain strings. |
| ISS-EVT-22 | TC-111 | Still reproduces | Video_Result_Save at 16:55:25 has video_duration "10042" for a 10-second video. |
| ISS-EVT-23 | TC-130 | Still reproduces | Monetize_Subscription_Appear has no iap_layout from any entry. sku is also missing from the crown, Mine, Settings and feature paywalls; only the new sale popup carries it. |
| ISS-EVT-24 | TC-130 | Still reproduces | The Settings Ultra HD paywall at 16:40:07 sends feature "hight_quality", room "launcher" and from "Launcher_IAPicon". |
| ISS-EVT-25 | TC-131 | Still reproduces | The AI Enhance paywall at 16:42:38 sends iap_trigger_by "PaidStyleApplied". |
| ISS-EVT-26 | TC-133 | Still reproduces | The Swipe Collage room is entered from Launcher_TopBanner, but the paywall at 16:49:48 sends from "collage". |
| ISS-EVT-27 | TC-143 | Still reproduces | Opening the credit center and the YouTube task (+2) log no CreditCenter_* line. Only the daily Claim sends Credit_Free_Claim. |
| ISS-EVT-28 | TC-150 | Still reproduces | Only VIPBenefit_View is sent (now once per launch); there is no Item_Appear, Scroll or Item_Tap. |
| ISS-EVT-29 | TC-141 | Still reproduces | Monetize_Credit_Appear at 16:51:20 has no sku; Buy and Pay carry phd_50_credit_freeuser. The Play test sheet was cancelled. |

**Phone at the end:** Free (「Set to subscriber」 OFF, Mine 「Upgrade to Premium!」); Test server and Support ScreenShot are still ON. Credits 1869 (start 1936; RC-a spent 72, then +3 daily claim and +2 YouTube task; nothing bought). Edit Agent free chats are used up (3/3). Camera permission was granted. The app is open on Mine, and the live logcat capture is stopped (`pull-logs RC-b --end`, `logcat status` not running).

**New on 20.20.0 (observations O-1…O-9, not judged):**
- A launch can open a sale popup whose Subscription_Appear carries sku.
- VIPBenefit_View is now sent once per launch.
- Edit Agent suggestions now fill the input box instead of sending.
- Exporting from the video editor left the editor on screen.
