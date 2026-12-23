# Observations — 2026-12-23-uma-20.19.7-s23

## O-1 · knowledge · TC-002 · U1S-a
At 10:40 launch (stage/demo server): UMAAgentHelper 'UMA server url = https://igleanervademo.cyberlink.com (default, InitTask not ready, isTestServer=true)' then '(from InitTask, isTestServer=true)' twice: correct stage server. recordEvent lines Launch_PHDA and landing_view both carry mixpanel_device_id afd6db6c-f2c3-4de7-9747-dfd5fec6a5d0 (same id).

## O-2 · finding · TC-002 · U1S-a
Build 20.19.7 (90201970) still writes [PHD-A][Mixpanel] lines for every event next to [PHD-A][UMA] and [PHD-A][Analytics] (e.g. 10:40:04 Launcher_TopBanner_Appear in all three); the build was expected to remove Mixpanel.
Outcome: none — User ruling 2026-12-23: Mixpanel stays until 2027-01-01, so [PHD-A][Mixpanel] lines on this build are expected.

## O-3 · finding · TC-003 · U1S-a
User properties (themeMode, push_authorized, subscription_plan, image_quality, official_app, current_chats) are written only by MixpanelAgentHelper ([PHD-A][Mixpanel] setUserProperties) on 20.19.7; there is no UMA counterpart line. If Mixpanel is removed as planned, user properties have no sink in the log (TC-003, 10:52).

## O-4 · environment · TC-040 · wrap-up
The S23's stage (demo) server credit balance is 0 (Mine 'My Credits 0', 10:50) and My AI Artwork is empty; with no purchase this round every GenAI row of U1S-a (TC-036, 040–055, 060–063) was Blocked test-data. 'from' params were read instead from Monetize_Subscription_Appear after Generate › 'Get Credit Refilled!' › 'Upgrade for 1200 free credits'.

## O-5 · finding · TC-032 · wrap-up
AI Photos tab: AIMagicStudio_Feature_Appear is never sent for the AI Group Shot, AI Try-On and AI Hair Color tiles though they are shown at the top of the tab (UMA and Mixpanel alike, 10:57); it also sends feature='ai_magic_studio_tab'. Recorded on TC-032.

## O-6 · finding · TC-020 · wrap-up
log-check (U1S-a): Monetize_Subscription_Buy from the sale promo popup carries trial=0 (number) where the sheet lists true/false (10:40:38, TC-020; the following _Pay has trial=false); Photo_Tab_Appear sends tab='Quick Action', not in the sheet's list (Edit, Enhance, Portrait, Effect) (10:42:12, TC-011). Firebase_RemoteConfig_Fetch (×8) is sent to UMA but is not a sheet event.
