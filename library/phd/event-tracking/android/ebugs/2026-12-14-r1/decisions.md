# Reviewer decisions — 2026-12-17 (pasted by the user in chat, verbatim)

Account: WILLY_WU
Method: API
Source tag: [AIAgent]
TRCode: TR261216-0065

| # | ISS | Sev | Belong | Type | Action | Short Description | Note |
|---|---|---|---|---|---|---|---|
| F-1 | ISS-EVT-01 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Launcher: Tracking: Launcher_Shortcut_Appear on launch lists hidden shortcuts, misses Batch_Editing |  |
| F-2 | ISS-EVT-02 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Launcher: Tracking: Seasonal banner View all sends from seasonal_banner_view_more, not seasonal_banner_view_all |  |
| F-3 | ISS-EVT-03 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Launcher: Tracking: tapping a Trendy item sends no Launcher_Trendy_Tap |  |
| F-4 | ISS-EVT-04 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] Launcher: Tracking: New Content dialog 「Try Now」 leads to GenAI_Feature_Generate with empty from |  |
| F-5 | ISS-EVT-05 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Photos: Tracking: AIMagicStudio_Feature_Appear never sent for AI Group Shot, AI Try-On, AI Hair Color tiles |  |
| F-6 | ISS-EVT-06 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Try-On: Tracking: Pet & Doll style sends GenAI_Feature_Generate category "pet", not "pet&doll" |  |
| F-7 | ISS-EVT-07 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Group Shot: Tracking: GenAI_Feature_Generate is sent without style |  |
| F-8 | ISS-EVT-08 | 3 | RD | Functional | hold | PHD-A 20.19.5 - [AIAgent] AI Expand: Tracking: GenAI_Feature_Generate expand_ratio is the array string ["1_1"], not 1_1 |  |
| F-9 | ISS-EVT-09 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Enhance: Tracking: saving an Advanced result sends no GenAI_Result_Save ai_enhance_advanced |  |
| F-10 | ISS-EVT-10 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Art: Tracking: ArtisticAvatar_Result_Generate has no free_quantity (sent on Generate_Status instead) |  |
| F-11 | ISS-EVT-11 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Image to Video: Tracking: duration "10s", quality "std", used_style instead of used_styles, no model or bgm |  |
| F-12 | ISS-EVT-12 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: edit room entry reports from AIPhoto, not EditRoom, after My AI Artwork › Edit |  |
| F-13 | ISS-EVT-13 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: AIEditAgent_Request_Sent image_tag_used "false" for a message with @image1 |  |
| F-14 | ISS-EVT-14 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: welcome suggestion sends its hidden prompt as request_text, not its title |  |
| F-15 | ISS-EVT-15 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Edit Agent: Tracking: 「Upgrade to Premium」 on Free Chat Limit dialog sends no AIEditAgent_Dialog_Click |  |
| F-16 | ISS-EVT-16 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Removal: Tracking: 「Remove」 sends no Photo_Feature_Click feature ai_removal |  |
| F-17 | ISS-EVT-17 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Quick Actions: Tracking: Photo_Result_Save lacks used_quick_action_presets after a Presets apply |  |
| F-18 | ISS-EVT-18 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Save & Share: Tracking: 「Turn Into Video」 sends no Photo_Feature_Click save_page_2video |  |
| F-19 | ISS-EVT-19 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Collage: Tracking: Flip Horizontally / Flip Vertically send no Collage_Feature_Appear or Apply |  |
| F-20 | ISS-EVT-20 | 4 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Batch Editing: Tracking: apply_to_all sent as "TRUE" / "FALSE", sheet lists true / false |  |
| F-21 | ISS-EVT-21 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Camera: Tracking: one shot sends Photo_Result_Save twice, each used_features a single string |  |
| F-22 | ISS-EVT-22 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Video Editing: Tracking: Video_Result_Save video_duration is milliseconds ("10042"), not seconds |  |
| F-23 | ISS-EVT-23 | 2 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Premium page: Tracking: Monetize_Subscription_Appear has no iap_layout from any entry, sku only on the sale popup |  |
| F-24 | ISS-EVT-24 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Settings: Tracking: Ultra HD paywall logs room "launcher", feature "hight_quality", stale from Launcher_IAPicon |  |
| F-25 | ISS-EVT-25 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] AI Enhance: Tracking: paywall sends iap_trigger_by "PaidStyleApplied", not "Paid style applied" |  |
| F-26 | ISS-EVT-26 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Swipe Collage: Tracking: every paywall sends from "collage", not the room's entry (Launcher_TopBanner) |  |
| F-27 | ISS-EVT-27 | 2 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Credit Center: Tracking: no CreditCenter_View_Appear on open and no CreditCenter_Task_Claim for credited tasks |  |
| F-28 | ISS-EVT-28 | 2 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Mine: Tracking: VIP Benefit page sends no VIPBenefit_Item_Appear, VIPBenefit_Scroll or VIPBenefit_Item_Tap |  |
| F-29 | ISS-EVT-29 | 3 | RD | Functional | file | PHD-A 20.20.0 - [AIAgent] Credit page: Tracking: Monetize_Credit_Appear has no sku (Buy and Pay carry it) |  |

2026-12-17 user: F-1 Type back to Functional (RD).
2026-12-17 user (move to 20.20.0): file on TR261216-0065 (PhotoDirector Android 20.20.0.v202612161943, R2) after a recheck on that build; Account WILLY_WU, Method API, Source tag [AIAgent]. Short Descriptions re-versioned to 「PHD-A 20.20.0 - …」 with only the values the recheck saw change (F-11 duration "10s", F-22 "10042", F-23 sku now sent by the sale popup). F-4 = hold: not reachable on 20.20.0 (no New Content dialog), not verified on the TR's build. F-8 stays hold. Sev / Belong / Type unchanged. The 20.19.5 table is in `_20.19.5/decisions.md`.
