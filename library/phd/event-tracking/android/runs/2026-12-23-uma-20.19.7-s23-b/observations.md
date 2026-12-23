# Observations — 2026-12-23-uma-20.19.7-s23-b

## O-1 · knowledge · TC-054 · U2S-a
for TC-048: AI Art GenAI_Feature_Generate feature=artistic_avatar style=Style_1024_Clean_Flux from=AIPhoto — UMA 11:32:28.669 GenAI_Feature_Generate {subscription_plan:free, feature:artistic_avatar, is_customize:"FALSE", from:AIPhoto, style:Style_1024_Clean_Flux} (AI Art Female 'Clean'; user ruling 2026-12-23: AI Sketch/Cartoon/Anime merged into AI Art).

## O-2 · knowledge · TC-054 · U2S-a
for TC-048: AI Scene GenAI_Feature_Generate feature=ai_scene style=Style_013_Scandinavian from=AIPhoto — UMA 11:35:20.305 GenAI_Feature_Generate {subscription_plan:free, feature:ai_scene, is_customize:"FALSE", from:AIPhoto, style:Style_013_Scandinavian} (AI Photos › AI Scene, 1 credit; 11:35:08.836 Photo_Feature_Appear {feature:ai_scene}).
Evidence: screenshots/scene-2.png

## O-3 · knowledge · TC-136 · U2S-a
KP-171 contradicted on 20.19.7 (S23, stage): right after the test Annual Subscription (annual_subscription_20261106_100credits, 11:47:17) the AI Hair Color page showed 209 credits, 109 before — the 100 bonus credits arrived at once.
Evidence: screenshots/tc136-4.png

## O-4 · knowledge · TC-136 · U2S-a
Relaunch 11:45:45: UMAAgentHelper 'UMA server url = https://igleanervademo.cyberlink.com (default, InitTask not ready, isTestServer=true)' then '(from InitTask, isTestServer=true)' x2; recordEvent Launch_PHDA and landing_view carry mixpanel_device_id afd6db6c-f2c3-4de7-9747-dfd5fec6a5d0, the same id as U1S (correct stage server, id consistent). Sheet events still have no recordEvent line in UMAAgentHelper.

## O-5 · spec · TC-054 · U2S-a
log-check U2S-a: GenAI_Feature_Generate feature 'artistic_avatar' (AI Art, 11:32:28.669) is not in the sheet's feature list; with AI Sketch/Cartoon/Anime merged into AI Art the sheet may need it (TC-048/TC-054). Also expand_ratio is sent as '["1_1"]' (a JSON array string, 11:57:18.417, TC-047) where the sheet gives a size value; AIHairColor_Generate_Status is not a sheet event; is_customize 'FALSE' upper case ×25 (Q-8).
