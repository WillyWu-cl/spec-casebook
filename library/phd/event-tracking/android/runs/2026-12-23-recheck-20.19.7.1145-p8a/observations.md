# Observations — 2026-12-23-recheck-20.19.7.1145-p8a

## O-1 · environment · - · RCP-a
Build 20.19.7 (90201970) on Pixel 8a after the first relaunch: 12:38:14 UMAAgentHelper: UMA server url = https://igleanervademo.cyberlink.com (from InitTask, isTestServer=true); [UMA] Send --> recordEvent landing_view (12:38:04) and Launch_PHDA (12:38:13) carry mixpanel_device_id b8412ce9-9777-4aec-839e-15df0dc63d9c. Server and device id as expected.

## O-2 · finding · TC-111 · wrap-up
Stale 'from' on 20.19.7.1145: the video editor opened from My AI Artwork logged Video_Room_Appear / Video_Result_Save from 'Launcher_Shortcut' (12:57:20, 12:59:17) after the Batch Editing shortcut had been used; the same route logged 'Artwork' on 20.19.7.v202612221721. The collage Getty paywall also logged from 'Launcher_Shortcut' (12:50:02, entered from a Home banner). Same pattern as the earlier Monetize 'from' carry-over.
