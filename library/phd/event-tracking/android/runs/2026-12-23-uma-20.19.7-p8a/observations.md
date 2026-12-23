# Observations — 2026-12-23-uma-20.19.7-p8a

## O-1 · finding · TC-070 · U1P-a
Mixpanel not removed: build 20.19.7 (90201970) still writes [PHD-A][Mixpanel] lines beside every [PHD-A][UMA] line (e.g. 10:40:04 Launcher_TopBanner_Appear, Launcher_Shortcut_Appear, Push_View_Click). The TR said this build removes Mixpanel and keeps the UMA log.
Evidence: screenshots/start.png
Outcome: none — User ruling 2026-12-23: Mixpanel stays until 2027-01-01, so [PHD-A][Mixpanel] lines on this build are expected.

## O-2 · knowledge · TC-070 · U1P-a
UMA server and device id at launch (Pixel 8a, 10:40): UMAAgentHelper 'UMA server url = https://igleanervademo.cyberlink.com (default, InitTask not ready, isTestServer=true)' then '(from InitTask, isTestServer=true)' twice. recordEvent lines seen: landing_view (10:40:08, 10:40:16) and Launch_PHDA (10:40:09), each event_value carrying mixpanel_device_id b8412ce9-9777-4aec-839e-15df0dc63d9c (same id in all three). Only these UMA-own events show recordEvent lines; sheet events show only as [PHD-A][UMA].

## O-3 · spec · TC-073 · U1P-a
A follow-up suggestion chip under an AI Edit Agent image reply ('Try a travel poster', after 'Change the background to a beach') is logged AIEditAgent_Request_Sent / Response_Received trigger_source welcome_suggestion_pool (10:55:23). The sheet's values are welcome_suggestion_pool / analysis_suggestion_pool / user_input / inspiration_library; whether reply follow-ups should be analysis_suggestion_pool is unclear.
Evidence: screenshots/TC-073-tap.png

## O-4 · spec · TC-077 · U1P-a
AIEditAgent_Result_Save sends trigger_source inspiration_library (11:01:12) for a result made from the inspiration library, but the sheet lists only user_input / welcome_suggestion_pool / analysis_suggestion_pool for that param.

## O-5 · finding · TC-130 · U1P-a
Monetize_Subscription_Appear keeps a stale 'from': after a visit to the Mine tab, later Premium pages log from 'mine_tab' wherever they open: the edit room's premium filter (11:11:12, room photo) and the launcher's Christmas sale popup (11:12:47 {feature:sale_promo_popup, room:launcher, from:mine_tab}); likewise Settings › Image Quality logged room launcher / from Launcher_IAPicon right after the crown (TC-130).
Evidence: screenshots/TC-131-filterprem.png screenshots/TC-110-cam.png

## O-6 · finding · TC-110 · U1P-a
One Camera tap on the Launcher logs Launcher_Shortcut_Tap {shortcut:camera_button} twice (11:13:13.572 and .574, UMA and Mixpanel), and one Camera shot logs Photo_Result_Save twice (used_features 'camera_filter', then 'camera_reshape', each a string, not an array).
Evidence: screenshots/TC-110-shot.png

## O-7 · spec · TC-071 · U1P-a
AIEditAgent_Generate_Status tool_type is 'gpt image 2.5 sunburst' (10:54:05, 10:56:05, 10:58:55); the sheet lists only 'nano banana pro' (log-check).

## O-8 · knowledge · TC-134 · U1P-a
Reel Creator Creative Reel ('Paper Play', 12 photos) generates for a Free user for 90 credits and saves with no Premium page on 20.19.7 (11:42-11:59); contradicts KP-160 (Reel Creator premium on Generate, 20.19.5).
Evidence: screenshots/t134-6.png screenshots/t134-16.png
