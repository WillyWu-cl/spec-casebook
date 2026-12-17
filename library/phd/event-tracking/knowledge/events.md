# What the app sends

## KF-001 User properties are not events
- kind: fact · platform: android · use: analysis, run · tags: user-properties, mixpanel, uma, logs
- source: run 2026-12-14-r1 R1-a (S23; inbox I-020) · verified: 20.19.5 (2026-12-14)

User properties (theme, notifications, plan…) send no UMA event: they appear only as 「MixpanelAgentHelper
setUserProperties」 lines, on a launch after a value changed. Check them there, after a relaunch.

## KF-003 Names the app spells differently from the sheet
- kind: fact · platform: android · use: analysis, run, ebug · tags: naming, sheet, intro, sign-in, image-to-video, settings
- source: event-tracking qa_log_check run 2026-12-14-s23-r0 (inbox I-019); run 2026-12-14-r1 R1-b, R1-d O-12, R1-g TC-162 (S23; inbox I-024, I-046) · verified: 20.19.5 (2026-12-15)
- status: disputed: differs from the PHDM Event sheet, which stands until RD / PM answer

App (sheet): 「OpenIntro_UpgradeVideo_Appear」 (OpenIntro_upgradevideo_Appear), feature 「updateintro_new_user」
(update_intro_new_user), 「Account_Signin_Success」 (Account_SignIn_success), Image to Video param 「used_style」
(used_styles), Settings Ultra HD paywall feature 「hight_quality」 with room 「launcher」.

## KF-004 Image to Video values on Android 20.19.5
- kind: fact · platform: android · use: analysis, run, ebug · tags: image-to-video, params, sheet
- source: run 2026-12-14-r1 R1-b TC-060 (S23; inbox I-024) · verified: 20.19.5 (2026-12-14)
- status: disputed: differs from the PHDM Event sheet (TC-060), which stands until RD / PM answer

Image to Video events send duration 「5s」 (not 「5」), quality 「std」 (not standard), and no model or bgm on Generate or
Save.

## KF-005 AI Art and AI Expand parameters
- kind: fact · platform: android · use: analysis, run, ebug · tags: ai-art, ai-expand, params, sheet
- source: run 2026-12-14-r1 R1-b TC-047, TC-054 (S23; inbox I-027) · verified: 20.19.5 (2026-12-14)
- status: disputed: differs from the PHDM Event sheet (TC-054), which stands until RD / PM answer

AI Art sends free_quantity on ArtisticAvatar_Generate_Status, not on ArtisticAvatar_Result_Generate, and
GenAI_Feature_Generate {feature: artistic_avatar} with the result, not on the Generate tap. AI Expand sends expand_ratio
as a JSON array string (「["1_1"]」).

## KF-006 A Pexels stock photo is logged as unsplash
- kind: fact · platform: android · use: analysis, run · tags: stock, collage, batch-editing, params
- source: run 2026-12-14-r1 R1-c TC-102 (S23; inbox I-030) · verified: 20.19.5 (2026-12-14)

A photo from the picker's free Pexels source (KP-166) is logged used_stocks 「["unsplash"]」; Getty / iStock is the
Premium source.

## KF-007 Discover (UGC) items and their events
- kind: fact · platform: android · use: analysis, run · tags: ugc, discover, genai, from
- source: run 2026-12-14-r1 R1-a (S23; inbox I-022, I-023) · verified: 20.19.5 (2026-12-14)

With the Discover tab shown (KP-159) its items log UGC_Content_Appear for ai_creative_studio, ai_try_on,
character_motion_swap and image_to_video; generating from one logs GenAI_Feature_Generate from 「Discover」, a value
not in the sheet's from list.

## KF-008 AI Edit Agent trigger_source by user state
- kind: fact · platform: android · use: analysis, run, ebug · tags: agent, trigger-source, premium, chats, credits
- source: PHDM Event sheet row 46 note; run 2026-12-14-r1 R1-c O-7, R1-e O-15, R1-f, R1-g (S23; inbox I-034, I-041, I-045); `library/phd/profile/qa_log_check.md` · verified: 20.19.5 (2026-12-15)

AIEditAgent_Dialog_Appear: an Android Premium user past the daily chats sends 「pro_plus_user_free_chats_exhausted」
(Android has only Pro; the sheet's note says so); a Free user past the 3 lifetime chats sends
「free_user_free_chats_exhausted」 whatever the balance. 「credits_insufficient」 needs a user with chats left
(Premium) and a balance below the request's cost (KP-162).

## KF-009 Rating dialog events
- kind: fact · platform: android · use: analysis, run · tags: rating, dialog
- source: run 2026-12-14-r1 R1-b O-4, R1-g (S23; inbox I-042) · verified: 20.19.5 (2026-12-15)

The two-button dialog (KP-173) sends RatingDialog_Appear {}; 「Not Now」 sends RatingDialog_Tap star 「0」, 「Totally!」
star 「5」. There is no feedback box, so RatingDialog_ResponseFeedback cannot be produced on Android.

## KF-012 AI Replace and AI Headshot events
- kind: fact · platform: android · use: analysis, run · tags: ai-replace, headshot, try-on, generate-status
- source: run 2026-12-14-r1 R1-f O-20, O-21 (S23; inbox I-040) · verified: 20.19.5 (2026-12-15)

Replace_More_Generate is sent when 「Replace More」 is tapped (prompt_artwork / ref_image_artwork), before any
Generate; with no result page (KP-168) prompt_resultpage and Replace_GenerateMore_Generate are unreachable. An AI
Headshot generation sends AITryOn_Generate_Status with the headshot style.

## KF-013 Swipe Collage sends only its Save event
- kind: fact · platform: android · use: analysis, run · tags: swipe-collage, save
- source: run 2026-12-14-r1 R1-e (S23, Premium; inbox I-036) · verified: 20.19.5 (2026-12-14)

Editing a Swipe Collage sends no tracking; only SwipeCollage_Result_Save at Save.

## KF-014 VIP Benefit sends only VIPBenefit_View, once a session
- kind: fact · platform: android · use: analysis, run · tags: vip-benefit, mine, premium
- source: run 2026-12-14-r1 R1-e (S23, Premium; inbox I-037) · verified: 20.19.5 (2026-12-14)

The VIP Benefit page is a Premium user's Mine tab. It sent VIPBenefit_View on the first open of the session only;
scrolling to the bottom, a banner's media and 「View more features」 sent no VIPBenefit_* event.

## KF-010 A plain launch sends Push_View_Click
- kind: quirk · platform: android · use: analysis, run, ebug · tags: push, launch, sheet
- source: run 2026-12-14-r1 R1-g O-23 (S23; inbox I-043) · verified: 20.19.5 (2026-12-15)
- status: disputed: the sheet lists Push_View_Click for a notification tap with push_type and push_source

Every launch with no notification tapped (`adb shell am start`) sends Push_View_Click {subscription_plan} with no
push_type or push_source, so a launch may count as a push open.
