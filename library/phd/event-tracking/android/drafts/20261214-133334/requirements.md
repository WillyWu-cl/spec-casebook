# Event tracking (Mixpanel / UMA) — requirements (android)
Spec: PHDM-Event-2026-NEW.xlsx (「【2026 NEW】PHDM Event」, https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w), parsed to specs/2026-12-14/extracted/events.json

How to read: each event requirement lists the params and values the sheet gives for Android; the run scores the log
against events.json with `log-check.ts` (qa_log_check skill), so a row's Expected Result names the events and the
values that journey must produce, and the full value lists are in the requirement and the sheet.

## Capture and sinks
- R-001 [Req: REQ-004] Every event the app sends is logged under the UMA tag `[PHD-A][UMA]` with the same name and the same params as under `[PHD-A][Mixpanel]`, in both directions; UMA is the verdict sink.
- R-002 [Sheet: README / naming rule] Every event name follows the rule 「^(_?[A-Z][a-zA-Z0-9]+){3}$」 (three capitalised words joined by underscores).
- R-003 [Sheet: all tabs] Every param of every event is readable JSON with the names the sheet lists; a param the sheet does not list for that event is a finding.
- R-004 [Sheet: User Properties row 4] Every event carries `subscription_plan` = 「free」 for a free user and 「paid」 for a subscriber.
- R-005 [Sheet: User Properties rows 5–9] The user properties `subscription_paid_plan` (free / trial / pro; pro_plus is iOS only), `appearance_mode`, `zoom_mode`, `image_quality`, `push_authorized` and `current_chats` carry the user's current state.
- R-006 [Req: REQ-002] Android has only Pro: values that name Pro+ (`pro_plus_*`, `ai_enhance_pro_plus`, `free_pro_pro_plus` layouts) are not reached on Android, and an Android subscriber is reported as Pro.
- R-008 [KB: KP-140] The event log is the logcat of the app: each event under 「[PHD-A][UMA]」 and 「[PHD-A][Mixpanel]」 as 「<Event>:{json}」 or 「logEvent name=<Event>」, the entry as 「[setCurFrom] from = …」.
- R-007 [Req: REQ-001] Every event, param and value of the sheet that applies to Android is observed in a journey of this table, pending QA values first.

## Events (sheet order)
- R-101 [Sheet: Monetize_Subscription row 3] 「Monetize_Subscription_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with room = launcher / media_picker / photo / collage / camera / id_photo / mine_credit / creditshop / settings / feature_dialog / IAP_dialog / vip_benefit / video_editing; from = Launcher_Trendy / Launcher_SmartAITool / Launcher_Shortcut / Launcher_AIMagic / AIVideo / AIPhoto / EditRoom / Artwork / open_intro_new / open_intro_upgrade / mine_tab / Launcher_IAPicon / interstitial / Launcher_SeasonalBanner / Launcher_ContentDialog ; feature = $feature_name / ai_enhance_pro_plus / ai_removal_gai / makeup (from room=photo) / makeup (from room=camera) / camera / interstitial / opening_intro_new_user / opening_intro_upgrade_user / update_intro_new_user / app_store_subscription_offer / setting; sku = $sku_id; is_no_credit = $true / $false / $true / $false; iap_layout = free_pro_pro_plus / free_pro_plus / pro_upgrade_pro_plus / feature_tryout_version_202410 / thumbnail_review_version_202410 / feature_tryout_review_version_202410 / campaign_sale / us19.99_version_202501 / us24.99_version_202501 / us29.99_version_2; iap_banner = $style_id; review_version = yes / no; is_block_screenshot = $true / $false; is_feature_tryout = $true / $false; is_ai_magic = $true / $false; interstitial = $interstitial_id; used_ai_styles = [$ai_style_id]; used_ai_animes = $ai_anime_id; used_ai_sketches = $ai_sketch_id; used_t2img_style = $t2img_style; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_stickers = [$sticker_id]; used_filters = [$filter_id]; used_portrait_reshapes = [$portrait_reshape_option]; used_body_reshapes = [$body_reshape_option]; used_plumpnesses = [$plumpness_option]; used_makeups = [$makeup_option]; used_camera_features = [$camera_feature]; used_animated = [$animated_feature]; used_add_images = [$add_image_feature]; used_fonts = [$font_id]; used_hair_color = $guid; used_swipe_collage = stickers / filter / frame / background / text / template / ai_enhance / ai_enhance_advanced / ai_removal_gai / ai_removal; used_reel_creator = AITransition / AICinematicShorts / CreativeReel; iap_trigger_by = Premium tag / Paid style applied / Credit dialog / Try before buy dialog. Android values: regression 116, pending QA 17.
- R-102 [Sheet: Monetize_Subscription row 144] 「Monetize_Subscription_Buy」 is sent to UMA (and Mixpanel until 2026-12-31) with sku = $sku_id; trial = $true / $false. Android values: regression 3.
- R-103 [Sheet: Monetize_Subscription row 148] 「Monetize_Subscription_Pay」 is sent to UMA (and Mixpanel until 2026-12-31) with status = succeed / failed; error = $error_code / failed. Android values: regression 4.
- R-104 [Sheet: Monetize_Subscription row 154] 「Monetize_Trial_Pay」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-105 [Sheet: Monetize_Subscription row 157] 「Monetize_IAP_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = $feature_name / image_to_video. Android values: regression 2.
- R-106 [Sheet: Monetize_Subscription row 159] 「Monetize_IAP_Buy」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-107 [Sheet: Monetize_Subscription row 160] 「Monetize_IAP_Pay」 is sent to UMA (and Mixpanel until 2026-12-31) with status = succeed / failed. Android values: regression 2.
- R-108 [Sheet: Monetize_Subscription row 163] 「Monetize_IAPDialog_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with dialog_layout = wait_dont_leave_202508 / congrats_video_202508 / wait_dont_leave_202605. Android values: regression 3.
- R-109 [Sheet: Monetize_Subscription row 165] 「Monetize_IAPDialog_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with dialog_layout = same as 「Monetize_IAPDialog_Appear」; button = ai_removal / image_to_video / continue / claim. Android values: regression 4.
- R-110 [Sheet: Monetize_Subscription row 172] 「Monetize_DontLeave_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with sku = $sku_id. Android values: regression 1.
- R-111 [Sheet: Monetize_Subscription row 173] 「Monetize_DontLeave_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with sku = $sku_id; click = [subscribe]. Android values: regression 2.
- R-112 [Sheet: Monetize_Credit row 2] 「Monetize_Credit_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = $feature_name / summer_sale_2025 / vip_benefit_page; sku = $sku_id. Android values: pending QA 1, regression 3.
- R-113 [Sheet: Monetize_Credit row 6] 「Monetize_Credit_Buy」 is sent to UMA (and Mixpanel until 2026-12-31) with from = same as 「Monetize_Credit_Appear」; sku = $sku_id. Android values: regression 1.
- R-114 [Sheet: Monetize_Credit row 8] 「Monetize_Credit_Pay」 is sent to UMA (and Mixpanel until 2026-12-31) with from = same as 「Monetize_Credit_Appear」; sku = $sku_id; status = succeed / failed. Android values: regression 3.
- R-115 [Sheet: Others(MX) row 3] 「Account_SignIn_success」 is sent to UMA (and Mixpanel until 2026-12-31) with from = setting / launcher_reinstall. Android values: regression 2.
- R-116 [Sheet: Others(MX) row 7] 「OpenIntro_upgradevideo_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = $feature_name. Android values: regression 1.
- R-117 [Sheet: Others(MX) row 8] 「OpenIntro_upgradevideo_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = same as 「OpenIntro_upgradevideo_Appear」. Android values: regression.
- R-118 [Sheet: Others(MX) row 11] 「VIPBenefit_View」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-119 [Sheet: Others(MX) row 12] 「VIPBenefit_Scroll」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-120 [Sheet: Others(MX) row 13] 「VIPBenefit_Item_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = feature name. Android values: regression 1.
- R-121 [Sheet: Others(MX) row 14] 「VIPBenefit_Item_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with click = feature name / view_more. Android values: regression 2.
- R-122 [Sheet: Others(MX) row 18] 「Push_View_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with push_type = local_notificaiton / remote_notification; push_source = msr / app_local; push_id = [$push_id]; deeplink = [$deeplink]. Android values: regression 6.
- R-123 [Sheet: Others(MX) row 26] 「Promote_App_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with app = VividAI / VividCut / Promeo. Android values: regression 3.
- R-124 [Sheet: Others(MX) row 29] 「Promote_App_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with app = same as 「Promote_App_Appear」. Android values: regression.
- R-125 [Sheet: Others(MX) row 32] 「SavePage_Media_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with social_media = instagram / facebook / X / line / snapchat / tiktok / threads / pinterest / more. Android values: pending QA 9.
- R-126 [Sheet: Others(MX) row 33] 「SavePage_Media_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: pending QA.
- R-127 [Sheet: Others(MX) row 34] 「SavePage_Xpromo_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with pdrm_install = true. Android values: pending QA 1.
- R-128 [Sheet: Others(MX) row 35] 「SavePage_Xpromo_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with (no name) = false. Android values: pending QA 1.
- R-129 [Sheet: Others(MX) row 38] 「TrickOrTreat_Result」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = $feature_name; result = trick / treat; trick_style = $style_id; bonus_pack = $credit amount. Android values: pending QA 5.
- R-130 [Sheet: Others(MX) row 42] 「TrickOrTreat_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with button = skip / close / collect the spooks / see collection / don't show again today. Android values: pending QA 5.
- R-131 [Sheet: Others(MX) row 45] 「RatingDialog_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: pending QA.
- R-132 [Sheet: Others(MX) row 46] 「RatingDialog_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with star = $star amount. Android values: pending QA 1.
- R-133 [Sheet: Others(MX) row 47] 「RatingDialog_ResponseFeedback」 is sent to UMA (and Mixpanel until 2026-12-31) with response_details = $agent response 內容. Android values: pending QA 1.
- R-134 [Sheet: Credit row 2] 「Credit_View_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = tabBar_mine_credit. Android values: no ticks 1.
- R-135 [Sheet: Credit row 3] 「Credit_Free_Claim」 is sent to UMA (and Mixpanel until 2026-12-31) with from = mine_credit / credit_shop / credit_center. Android values: regression 3.
- R-136 [Sheet: Credit row 6] 「CreditCenter_View_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-137 [Sheet: Credit row 7] 「CreditCenter_Task_Claim」 is sent to UMA (and Mixpanel until 2026-12-31) with task_type = invite_friend / share_artwork / follow_ig / follow_yt. Android values: regression 4.
- R-138 [Sheet: Launcher row 2] 「Launcher_Wall_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-139 [Sheet: Launcher row 3] 「Launcher_Content_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with content = $feature_name / $content_id. Android values: regression 2.
- R-140 [Sheet: Launcher row 5] 「Launcher_Content_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with content = same as 「Launcher_Content_Tap」. Android values: regression.
- R-141 [Sheet: Launcher row 8] 「Launcher_Shortcut_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with shortcut = $feature_name. Android values: regression 1.
- R-142 [Sheet: Launcher row 9] 「Launcher_Shortcut_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with shortcut = same as 「Launcher_Shortcut_Tap」. Android values: regression.
- R-143 [Sheet: Launcher row 12] 「Launcher_Trendy_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id. Android values: regression 1.
- R-144 [Sheet: Launcher row 13] 「Launcher_Trendy_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with style = same as 「Launcher_Trendy_Appear」. Android values: regression.
- R-145 [Sheet: Launcher row 16] 「Launcher_TrendingContentPage_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id. Android values: regression 1.
- R-146 [Sheet: Launcher row 17] 「Launcher_TrendingContentPage_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with style = same as 「Launcher_TrendingContentPage_Appear」. Android values: regression.
- R-147 [Sheet: Launcher row 20] 「Launcher_SeasonalBanner_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id; category_view_all = $category_id. Android values: regression 2.
- R-148 [Sheet: Launcher row 22] 「Launcher_SeasonalBanner_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with style = same as 「Launcher_SeasonalBanner_Appear」. Android values: regression.
- R-149 [Sheet: Launcher row 25] 「Launcher_ContentDialog_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id. Android values: regression 1.
- R-150 [Sheet: Launcher row 26] 「Launcher_ContentDialog_Try」 is sent to UMA (and Mixpanel until 2026-12-31) with style = same as 「Launcher_ContentDialog_Appear」. Android values: regression.
- R-151 [Sheet: Launcher row 27] 「Launcher_ContentDialog_CTAtap」 is sent to UMA (and Mixpanel until 2026-12-31) with style = same as 「Launcher_ContentDialog_Appear」. Android values: regression.
- R-152 [Sheet: Launcher row 30] 「Launcher_EventPage_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = sale_promo_popup / Launcher_ContentDialog. Android values: regression 2.
- R-153 [Sheet: Launcher row 34] 「Launcher_AITool_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id. Android values: regression 1.
- R-154 [Sheet: Launcher row 35] 「Launcher_AITool_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with style = same as 「Launcher_AITool_Appear」. Android values: regression.
- R-155 [Sheet: Launcher row 38] 「Launcher_Opening_End」 is sent to UMA (and Mixpanel until 2026-12-31) with content = $content_id / IAP. Android values: regression 2.
- R-156 [Sheet: Launcher row 42] 「Launcher_Banner_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with banner = [$banner_id]. Android values: regression 1.
- R-157 [Sheet: Launcher row 43] 「Launcher_Banner_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with banner = same as 「Launcher_Banner_Appear」. Android values: regression.
- R-158 [Sheet: Launcher row 46] 「Launcher_TopBanner_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with banner = [$banner_id]. Android values: regression 1.
- R-159 [Sheet: Launcher row 47] 「Launcher_TopBanner_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with banner = same as 「Launcher_TopBanner_Appear」. Android values: regression.
- R-160 [Sheet: Launcher row 50] 「Launcher_FloatingButton_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: pending QA.
- R-161 [Sheet: Launcher row 51] 「Launcher_FloatingButton_Drag」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: pending QA.
- R-162 [Sheet: Launcher row 54] 「Launcher_CollectionPage_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = Launcher_TopBanner / Launcher_FloatingButton / PushNotification. Android values: pending QA 3.
- R-163 [Sheet: Launcher row 55] 「Launcher_CollectionPage_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = $feature_name. Android values: pending QA 1.
- R-164 [Sheet: Launcher row 59] 「Launcher_BingoPage_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = Launcher_CollectionPage / Artwork. Android values: pending QA 2.
- R-165 [Sheet: Launcher row 61] 「Launcher_BingoPage_Bingo」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: pending QA.
- R-166 [Sheet: AI Magic Studio AI Video row 3] 「AIVideos_Wall_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: regression.
- R-167 [Sheet: AI Magic Studio AI Video row 4] 「AIVideos_Content_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = image_to_video / ai_anime_video / my_artwork; style = $style_id. Android values: regression 4.
- R-168 [Sheet: AI Magic Studio AI Video row 6] 「AIVideos_Content_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = same as 「AIVideos_Content_Appear」. Android values: regression.
- R-169 [Sheet: AI Magic Studio AI Video row 10] 「AIMagicStudio_Feature_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = $feature_name / my_artwork. Android values: regression 2.
- R-170 [Sheet: AI Magic Studio AI Video row 12] 「AIMagicStudio_Feature_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = my_artwork. Android values: regression 1.
- R-171 [Sheet: AI Magic Studio AI Video row 16] 「AIVideo_Feature_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = $feature_name / my_artwork. Android values: regression 2.
- R-172 [Sheet: AI Magic Studio AI Video row 18] 「AIVideo_Feature_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = my_artwork. Android values: regression 1.
- R-173 [Sheet: GenAI row 2] 「GenAI_Feature_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_creative_studio / character_motion_swap / ai_try_on / ai_glow_up / ai_face_swap / ai_hairstyle / hair_volume / ai_background / ai_expand / image_fusion / ai_replace / ai_sketch / ai_cartoon / ai_scene / ai_anime / ai_enhance_advanced / ai_video_tr; style = $style_id / [$ai_sketch_realistic_id] / intense_cool / intense_warm / natural_cool / natural_warm; upload_apparel_photo_quantity = [number]; custom_add_image = [number]; sample_video = [sample video guid]; video_length = [number]; mode = keep_the_photo_background / keep_the_video_background; prompt = $prompt; free_quantity = true / false; category = female / male / pet&doll; custom_from = my_style / my_style_edit; replace_mode = prompt / ref_image; model = [model guid]; expand_ratio = [size]; from = Launcher_Shortcut / Launcher_Trendy / Launcher_SmartAITool / Launcher_AIMagic / AIVideo / AIPhoto / EditRoom / Artwork / congrats_video_202508 / opening_intro_upgrade_user / Launcher_SeasonalBanner / Launcher_ContentDialog / vip_benefit_page / seasonal_; is_customize = true / false; customize_config = $json_string; is_previous_images_applied = true / false. Android values: regression 60, pending QA 5.
- R-174 [Sheet: GenAI row 69] 「GenAI_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_try_on / ai_creative_studio / ai_enhance_advanced / character_motion_swap / ai_hairstyle / ai_video_try_on / ai_group_shot / cinematic_reel_creator; style = $style_id; prompt = $prompt; model = [model guid] / keep_the_photo_background / keep_the_video_background / image / video; upload_apparel_photo_quantity = [number]; use_case = I2I / I2V / I2I2V; sample_video = [sample video guid]; video_length = [number]; is_customize = false. Android values: regression 21, pending QA 1.
- R-175 [Sheet: Swipe Collage row 2] 「SwipeCollage_Room_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with (no name) = collage_room / Launcher_ContentDialog / Launcher_TopBanner / Launcher_Shortcut / Launcher_SeasonalBanner / seasonal_banner_view_all. Android values: pending QA 6.
- R-176 [Sheet: Swipe Collage row 8] 「SwipeCollage_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_feature = stickers / frame / ai_enhance / ai_enhance_advanced / add_image / text / filter / ai_removal_gai / ai_removal; used_background = texture_background / solid_background; used_filter = [$filter_id]; used_fonts = [$font_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_stickers = [$sticker_id]; ratio = $ratio; pages = $pages; style = $style_id. Android values: pending QA 20.
- R-177 [Sheet: Art Work row 2] 「Artwork_FeatureList_Open」 is sent to UMA (and Mixpanel until 2026-12-31) with tab = $feature_name. Android values: pending QA 1.
- R-178 [Sheet: Art Work row 3] 「Artwork_FeatureList_Select」 is sent to UMA (and Mixpanel until 2026-12-31) with selected_feature = $feature_name; tab = $feature_name. Android values: pending QA 2.
- R-179 [Sheet: Art Work row 5] 「Artwork_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with tab = $feature_name. Android values: pending QA 1.
- R-180 [Sheet: Batch Edit row 2] 「BatchEdit_Room_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = Launcher_Shortcut; photo_count = [number]. Android values: pending QA 2.
- R-181 [Sheet: Batch Edit row 4] 「BatchEdit_Feature_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_enhance / crop_rotate / adjustment. Android values: pending QA 3.
- R-182 [Sheet: Batch Edit row 7] 「BatchEdit_Feature_Apply」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = same as 「BatchEdit_Feature_Appear」; apply_to_all = true / false; apply_to_all_count = [number]. Android values: pending QA 3.
- R-183 [Sheet: Batch Edit row 11] 「BatchEdit_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = [$feature_name]; used_adjustment = same as 「Photo_Result_Save: used_adjustment」; photo_count = [number]. Android values: pending QA 2.
- R-184 [Sheet: AI Edit Agent row 2] 「AIEditAgent_Entry_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = Launcher_Shortcut / Launcher_TopBanner / AIPhoto / EditRoom / Artwork / vip_benefit_page. Android values: regression 6.
- R-185 [Sheet: AI Edit Agent row 8] 「AIEditAgent_Request_Sent」 is sent to UMA (and Mixpanel until 2026-12-31) with trigger_source = user_input / welcome_suggestion_pool / analysis_suggestion_pool / inspiration_library; inspiration_style = $style_id; inspiration_category = $category_id; request_text = $user_input / $suggestion_title; is_first_chat = $true / $false; input_image_count = $number; image_tag_used = $true / $false. Android values: regression 10, pending QA 3.
- R-186 [Sheet: AI Edit Agent row 21] 「AIEditAgent_Response_Received」 is sent to UMA (and Mixpanel until 2026-12-31) with trigger_source = user_input / welcome_suggestion_pool / analysis_suggestion_pool; trigger_source_details = $user_input / $suggestion_title; response_type = text / image / video; response_details = $agent response 內容; response_status = succeed / nsfw_failed / general_failed / gemini_resource_exhausted; result_image_count = $number. Android values: regression 13, pending QA 1.
- R-187 [Sheet: AI Edit Agent row 36] 「AIEditAgent_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with trigger_source = user_input / welcome_suggestion_pool / analysis_suggestion_pool; from = agent_feature_room / artwork; result_type = image / video. Android values: regression 5, pending QA 2.
- R-188 [Sheet: AI Edit Agent row 43] 「AIEditAgent_Dialog_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with trigger_source = credits_insufficient / free_user_free_chats_exhausted / pro_user_free_chats_exhausted / pro_plus_user_free_chats_exhausted. Android values: regression 4.
- R-189 [Sheet: AI Edit Agent row 47] 「AIEditAgent_Dialog_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with trigger_source = credits_insufficient / free_user_free_chats_exhausted / pro_user_free_chats_exhausted / pro_plus_user_free_chats_exhausted; cta_type = upgrade_premium / close. Android values: regression 6.
- R-190 [Sheet: AI Edit Agent row 53] 「AIEditAgent_ResponseFeedback_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with feedback_type = like / dislike; trigger_source = user_input / welcome_suggestion_pool / analysis_suggestion_pool; trigger_source_details = $user_input / $suggestion_title; response_type = text / image / video; response_details = $agent response 內容. Android values: regression 10, pending QA 1.
- R-191 [Sheet: AI Edit Agent row 64] 「AIEditAgent_Xpromote_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with pdrm_install = true / false. Android values: pending QA 2.
- R-192 [Sheet: AI Edit Agent row 66] 「AIEditAgent_Xpromote_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with pdrm_install = true / false. Android values: pending QA 2.
- R-193 [Sheet: Video row 2] 「Video_Room_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with from = $feature name. Android values: pending QA 1.
- R-194 [Sheet: Video row 3] 「Video_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = $feature name; used_stickers = [$sticker_id]; used_animated_stickers = [$animated_sticker_id]; used_fonts = [$font_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_music = [$music_id]; video_duration = $duration; from = $feature name. Android values: pending QA 10.
- R-195 [Sheet: Image to Video row 2] 「ImageToVideo_Result_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with duration = 4 / 5 / 6 / 8 / 10 / 12 / 15; quality = standard / pro; used_styles = [$style_id] / custom; prompt = $prompt; mode = 1_solo_photo / 1_duo_photo / 2_solo_photos; from = Launcher_Shortcut / Launcher_Trendy / Launcher_SmartAITool / Launcher_AIMagic / AIVideo / AIPhoto / EditRoom / Artwork / congrats_video_202508 / opening_intro_upgrade_user / artwork_reuse; model = [model guid]; bgm = on / off; free_quantity = true / false; input_mode = single / start_end. Android values: no ticks 33.
- R-196 [Sheet: Image to Video row 32] 「ImageToVideo_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with duration = 4 / 5 / 6 / 8 / 10 / 12 / 15; quality = standard / pro; used_styles = [$style_id] / custom; prompt = $prompt; mode = 1_solo_photo / 1_duo_photo / 2_solo_photos; model = [model guid]; bgm = on / off; input_mode = single / start_end. Android values: no ticks 20.
- R-197 [Sheet: Photo (Edit room) row 3] 「Photo_Feature_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = [$feature_name] / cutout_cut / ai_enhance / ai_exposure / ai_removal_gai. Android values: no ticks 5.
- R-198 [Sheet: Photo (Edit room) row 9] 「Photo_Feature_Apply」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = custom_filter / cutout_cut / subject_detection / std_general / std_portrait / advanced_general / advanced_portrait / advanced_anime / advanced_product / advanced_scenery / advanced_pet / advanced_concert. Android values: no ticks 12.
- R-199 [Sheet: Photo (Edit room) row 22] 「Photo_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = [$feature_name] / quick_action_auto / quick_action_subject / quick_action_retouch / quick_action_sky / quick_action_background / quick_action_presets / quick_action_wire / ai_exposure; used_quick_action_auto = [$auto_id]; used_quick_action_subject = [$subject_preset_id]; used_quick_action_retouch = [$retouch_preset_id]; used_quick_action_sky = [$sky_preset_id]; used_quick_action_background = [$background_preset_id]; used_quick_action_presets = [$presets_id]; used_ai_animes = [$anime_id]; used_ai_scenes = [$scene_id]; used_ai_sketches = [$sketch_id]; used_ai_stickers = [$sticker_style_id]; used_ai_styles = [$style_id]; used_animated_overlays = [$animated_overlay_id]; used_animated_skies = [$animated_sky_id]; used_animated_stickers = [$animated_sticker_id]; used_backgrounds = [$background_id]; used_blushes = [$blush_id]; used_bokehs = [$bokeh_id]; used_foundation = [$foundation_id]; used_contours = [$contour_id]; used_eyebrows = [$eyebrows_id]; used_eyebrows_colors = [$eyebrows_color_id]; used_filters = [$filter_id] / custom; used_fonts = [$font_id]; used_frames = [$frame_id]; used_lens_flares = [$lens_flare_id]; used_light_hits = [$light_hit_id]; used_light_leaks = [$light_leak_id]; used_lipstick_colors = [$lipstick_color_id]; used_lipsticks = [$lipstick_id]; used_magic_brushes = [$magic_brush_id]; used_masks = [$mask_id]; used_sparkles = [$sparkle_id]; used_static_skies = [$static_sky_id]; used_stickers = [$sticker_id]; used_stocks = [getty] / [unsplash]; used_strokes = [$stroke_id]; used_surreal_arts = [$surreal_art_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_wraparounds = [$wraparound_id]; used_people_bg = [$people_bg_id]; used_eyelashes = [$eyelashes_id]; used_eyelashes_colors = [$eyelashes_colors_id]; used_eyeliner = [$eyeliner_id]; used_eyeliner_colors = [$eyeliner_colors_id]; used_ai_cartoon = [$ai_cartoon_id]; used_ai_anime_video = [$ai_anime_video_id]; used_eyeshadow = [$eyeshadow_id]; used_mosaic = auto_face / auto_person / auto_background / manual / auto_foreground; used_mosaic_style = [$mosaic_id]; used_removal = auto_smartselect_swipe / auto_smartselect_box / auto_smartselect_circle / manual / auto_object / auto_wire; used_hairstyle = [$ai_hairstyle_id]; used_makeup_looks = [$makeuplooks_id]; used_image_fusion = [$imagefusion_id] / custom; used_blur = auto_foreground / auto_circular / auto_linear / manual; used_ai_hair_volume = [$hair_volume_id]; used_cutout = auto / box / circle / brush; used_adjustment = auto_lighting / auto_color / subject_detection; used_enhance = std_general / std_portrait / advanced_general / advanced_portrait / advanced_anime / advanced_product / advanced_scenery / advanced_pet / advanced_concert. Android values: no ticks 97.
- R-200 [Sheet: Photo (Edit room) row 121] 「Photo_Tab_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with tab = Edit / Enhance / Portrait / Effect. Android values: no ticks 4.
- R-201 [Sheet: Photo (Edit room) row 125] 「Photo_Tab_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with tab = same as 「Photo_Tab_Appear」. Android values: no ticks.
- R-202 [Sheet: Photo (Edit room) row 128] 「Photo_Feature_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_removal / custom_filter / face_swap_2video / save_page_2video / i2v_view_all / adjustment_subject_detection. Android values: no ticks 6.
- R-203 [Sheet: Photo (Edit room) row 136] 「Artwork_Reuse_Click」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: no ticks.
- R-204 [Sheet: Photo (Edit room) row 139] 「Photo_User_Import」 is sent to UMA (and Mixpanel until 2026-12-31) with user_photo_background = indoor / outdoor; user_photo_potrait = single / multiple / others; (same_as_photo_result_save) = (same_as_photo_result_save). Android values: no ticks 6.
- R-205 [Sheet: Photo (Edit room) row 146] 「Photo_User_Import」 is sent to UMA (and Mixpanel until 2026-12-31) with user_photo_information = [$image_to_prompt](TBD); (same_as_photo_result_save) = (same_as_photo_result_save). Android values: no ticks 2.
- R-206 [Sheet: AI Replace row 2] 「Replace_More_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with replace_mode = prompt_artwork / prompt_resultpage / ref_image_artwork. Android values: no ticks 3.
- R-207 [Sheet: AI Replace row 5] 「Replace_GenerateMore_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with replace_mode = prompt. Android values: no ticks 1.
- R-208 [Sheet: AI Art row 2] 「ArtisticAvatar_Result_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with used_styles = [$style_id]; free_quantity = true / false; category = cartoon / figurine / avatar / realistic_art / artistic_art / character / fantasy_3D / Female / Male; prompt = $prompt; from = Launcher_Shortcut / Launcher_Trendy / Launcher_SmartAITool / Launcher_AIMagic / AIVideo / AIPhoto / EditRoom / Artwork / congrats_video_202508 / opening_intro_upgrade_user. Android values: no ticks 23.
- R-209 [Sheet: AI Art row 24] 「ArtisticAvatar_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_styles = [$style_id] / custom; category = Female / Male; prompt = $prompt. Android values: no ticks 5.
- R-210 [Sheet: Face Swap row 2] 「FaceSwap_Result_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with used_styles = [$style_id] / custom; face = 1 / 2 / 3 / 4; free_quantity = true / false; from = Launcher_Shortcut / Launcher_Trendy / Launcher_SmartAITool / Launcher_AIMagic / AIVideo / AIPhoto / EditRoom / Artwork / congrats_video_202508 / opening_intro_upgrade_user. Android values: no ticks 18.
- R-211 [Sheet: Face Swap row 17] 「FaceSwap_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_styles = [$style_id] / custom; face = 1 / 2 / 3 / 4. Android values: no ticks 6.
- R-212 [Sheet: Generate Status row 2] 「AICreativeStudio_Generate_Status」 is sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id; prompt = $prompt; generate_status = succeed / nsfw_failed / general_failed. Android values: no ticks 5.
- R-213 [Sheet: Generate Status row 8] 「AITryOn_Generate_Status」 is sent to UMA (and Mixpanel until 2026-12-31) with category = female / male / pet & doll; style = $style_id; prompt = $prompt; upload_apparel_photo_quantity = [number]; generate_status = succeed / nsfw_failed / general_failed. Android values: no ticks 9.
- R-214 [Sheet: Generate Status row 18] 「AIHairStyle_Generate_Status」 is sent to UMA (and Mixpanel until 2026-12-31) with category = female / male; style = $style_id; prompt = $prompt; generate_status = succeed / nsfw_failed / general_failed. Android values: no ticks 7.
- R-215 [Sheet: Generate Status row 26] 「ArtisticAvatar_Generate_Status」 is sent to UMA (and Mixpanel until 2026-12-31) with category = female / male; style = $style_id; prompt = $prompt; generate_status = succeed / nsfw_failed / general_failed. Android values: no ticks 7.
- R-216 [Sheet: Generate Status row 34] 「AIEnhanceAdvanced_Generate_Status」 is sent to UMA (and Mixpanel until 2026-12-31) with generate_status = succeed / nsfw_failed / general_failed. Android values: no ticks 3.
- R-217 [Sheet: Generate Status row 39] 「AIEditAgent_Generate_Status」 is sent to UMA (and Mixpanel until 2026-12-31) with generate_status = succeed / nsfw_failed / general_failed; tool_type = nano banana pro; prompt = $prompt. Android values: no ticks 5.
- R-218 [Sheet: UGC row 2] 「UGC_Content_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_creative_studio / ai_try_on / character_motion_swap / image_to_video; style = $style_id. Android values: regression 5.
- R-219 [Sheet: UGC row 7] 「UGC_Content_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_creative_studio / ai_try_on / character_motion_swap / image_to_video; style = $style_id. Android values: regression 5.
- R-220 [Sheet: UGC row 12] 「UGC_Content_Use」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_creative_studio / ai_try_on / character_motion_swap / image_to_video; style = $style_id. Android values: regression 5.
- R-221 [Sheet: UGC row 17] 「UGC_Content_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_creative_studio / ai_try_on / character_motion_swap / image_to_video; style = $style_id; prompt = <empty string> / $prompt; upload_apparel_photo_quantity = [number]; mode = keep_the_photo_background / keep_the_video_background; video_length = [number]. Android values: regression 11.
- R-222 [Sheet: UGC row 28] 「UGC_Hyperlink_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = ai_creative_studio / ai_try_on / character_motion_swap / image_to_video; style = $style_id; user = $user_id. Android values: regression 6.
- R-223 [Sheet: Animate row 2] 「Animate_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = [$feature_name]; used_ai_animes = [$anime_id]; used_ai_scenes = [$scene_id]; used_ai_sketches = [$sketch_id]; used_ai_stickers = [$sticker_style_id]; used_ai_styles = [$style_id]; used_animated_overlays = [$animated_overlay_id]; used_animated_skies = [$animated_sky_id]; used_animated_stickers = [$animated_sticker_id]; used_backgrounds = [$background_id]; used_blushes = [$blush_id]; used_bokehs = [$bokeh_id]; used_contours = [$contour_id]; used_eyebrows = [$eyebrows_id]; used_eyebrows_colors = [$eyebrows_color_id]; used_filters = [$filter_id]; used_fonts = [$font_id]; used_frames = [$frame_id]; used_lens_flares = [$lens_flare_id]; used_light_hits = [$light_hit_id]; used_light_leaks = [$light_leak_id]; used_lipstick_colors = [$lipstick_color_id]; used_lipsticks = [$lipstick_id]; used_magic_brushes = [$magic_brush_id]; used_masks = [$mask_id]; used_sparkles = [$sparkle_id]; used_static_skies = [$static_sky_id]; used_stickers = [$sticker_id]; used_stocks = [getty/unsplash]; used_strokes = [$stroke_id]; used_surreal_arts = [$surreal_art_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_wraparounds = [$wraparound_id]. Android values: no ticks 35.
- R-224 [Sheet: Cutout row 2] 「Cutout_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = [$feature_name]; used_ai_animes = [$anime_id]; used_ai_scenes = [$scene_id]; used_ai_sketches = [$sketch_id]; used_ai_stickers = [$sticker_style_id]; used_ai_styles = [$style_id]; used_animated_overlays = [$animated_overlay_id]; used_animated_skies = [$animated_sky_id]; used_animated_stickers = [$animated_sticker_id]; used_backgrounds = [$background_id]; used_blushes = [$blush_id]; used_bokehs = [$bokeh_id]; used_contours = [$contour_id]; used_eyebrows = [$eyebrows_id]; used_eyebrows_colors = [$eyebrows_color_id]; used_filters = [$filter_id]; used_fonts = [$font_id]; used_frames = [$frame_id]; used_lens_flares = [$lens_flare_id]; used_light_hits = [$light_hit_id]; used_light_leaks = [$light_leak_id]; used_lipstick_colors = [$lipstick_color_id]; used_lipsticks = [$lipstick_id]; used_magic_brushes = [$magic_brush_id]; used_masks = [$mask_id]; used_sparkles = [$sparkle_id]; used_static_skies = [$static_sky_id]; used_stickers = [$sticker_id]; used_stocks = [getty/unsplash]; used_strokes = [$stroke_id]; used_surreal_arts = [$surreal_art_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_wraparounds = [$wraparound_id]. Android values: no ticks 35.
- R-225 [Sheet: Collage row 2] 「Collage_Feature_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = image_replace / flip_horizontally / flip_vertically / adjust / filter. Android values: no ticks 5.
- R-226 [Sheet: Collage row 7] 「Collage_Feature_Apply」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = same as 「Collage_Feature_Appear」. Android values: no ticks.
- R-227 [Sheet: Collage row 8] 「Collage_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_collage = $collage_id; used_filters = [$filter_id]; used_stocks = [getty] / [unsplash]. Android values: no ticks 4.
- R-228 [Sheet: Camera row 2] 「Camera_Shutter_Tap」 is sent to UMA (and Mixpanel until 2026-12-31) with no params. Android values: no ticks.
- R-229 [Sheet: Camera row 3] 「Camera_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = [$feature_name]; used_filters = $filter_id; used_frames = $frame_id; used_makeup_looks = [$makeuplooks_id]; used_makeup_lipstick = [$lipstick_id]; used_makeup_eyebrows = [$eyebrows_id]; used_makeup_eyeshadows = [$eyeshadows_id]; used_makeup_eyeliner = [$eyeliner_id]; used_makeup_eyelashes = [$eyelashes_id]; used_makeup_contour = [$contour_id]; used_makeup_blush = [$blush_id]. Android values: no ticks 11.
- R-230 [Sheet: Other(PM) row 3] 「Headshot_Pack_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with plan = $number_of_images; used_styles = [$style_id]. Android values: no ticks 2.
- R-231 [Sheet: Other(PM) row 5] 「Headshot_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_styles = [$style_id]. Android values: no ticks 1.
- R-232 [Sheet: Other(PM) row 8] 「AnimeVideo_Pack_Generate」 is sent to UMA (and Mixpanel until 2026-12-31) with plan = $number_of_sec; used_styles = $style_id; from = Launcher_Shortcut / Launcher_Trendy / Launcher_SmartAITool / Launcher_AIMagic / AIVideo / AIPhoto / EditRoom / Artwork / congrats_video_202508. Android values: no ticks 11.
- R-233 [Sheet: Other(PM) row 19] 「AnimeVideo_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_styles = $style_id. Android values: no ticks 1.
- R-234 [Sheet: Other(PM) row 22] 「IDPhoto_Feature_Appear」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = [$feature_name] / size / color. Android values: no ticks 3.
- R-235 [Sheet: Other(PM) row 25] 「IDPhoto_Feature_Apply」 is sent to UMA (and Mixpanel until 2026-12-31) with feature = same as 「IDPhoto_Feature_Appear」. Android values: no ticks.
- R-236 [Sheet: Other(PM) row 26] 「IDPhoto_Result_Save」 is sent to UMA (and Mixpanel until 2026-12-31) with used_features = [$feature_name]; used_color = [$color_id]; used_size = $cm_width"x"$cm_height. Android values: no ticks 3.

## Not for Android
- R-901 [Sheet: Monetize_Subscription row 3] 「Monetize_Subscription_Appear」 feature = sale_promo_popup (not implemented) / vip_renew_offer (iOS only) / cinematic_reel_creator (not implemented) / swipe_collage (not implemented) / batch_editing_ai_enhance (not implemented); iap_layout = trial_schedule_ab_202506 (iOS only) / thumbnail_version_202410 (iOS only) / 2026_trial_test_a (iOS only) / renew_offer_202607 (iOS only) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.
- R-902 [Sheet: Monetize_Subscription row 148] 「Monetize_Subscription_Pay」 error = cancel (iOS only) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.
- R-903 [Sheet: GenAI row 2] 「GenAI_Feature_Generate」 feature = ai_exposure (not implemented); from = Launcher_CollectionPage (not implemented) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.
- R-904 [Sheet: GenAI row 69] 「GenAI_Result_Save」 feature = ai_exposure (not implemented); is_customize = true (not implemented); customize_config = $json_string (not implemented) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.
- R-905 [Sheet: Photo (Edit room) row 3] 「Photo_Feature_Appear」 feature = ai_enhance_pro_plus (iOS only) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.
- R-906 [Sheet: Photo (Edit room) row 128] 「Photo_Feature_Click」 feature = gai_removal_pro_on (iOS only) / gai_removal_pro_off (iOS only) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.
- R-907 [Sheet: Camera row 3] 「Camera_Result_Save」 used_features = ar_sticker (iOS only); used_arsticker = $arsticker_id (iOS only) — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.

## Open questions
- Q-1 The sheet names the upgrade intro events `OpenIntro_upgradevideo_Appear` / `_Click` (they break the naming rule) while build 20.19.5 sends `OpenIntro_UpgradeVideo_Appear` (seen 2026-12-14 11:00). Which spelling is right? Assumption: the app's `OpenIntro_UpgradeVideo_*` is intended and the sheet needs updating; scored as a name finding until PM answers. R-116, R-117, TC-005.
- Q-2 `Monetize_Subscription_Appear` from the new-user intro carries `feature=updateintro_new_user`; the sheet lists `update_intro_new_user`. Which is right? Assumption: the sheet's value; the app's is a value finding. R-101, TC-004.
- Q-3 `Account_SignIn_success` breaks the naming rule (lower-case 「success」). Rename? Assumption: the sheet's spelling is what RD implemented; scored against it. R-115, TC-162.
- Q-4 `SavePage_Xpromo_Tap` lists the value 「false」 with no ParamName. Which param is it? Assumption: `pdrm_install`, as on `SavePage_Xpromo_Appear`. R-128, TC-094.
- Q-5 `Launcher_FloatingButton_Drag` has a note in the ParamName place and no param. Assumption: the event fires with no params, once per drag. R-161, TC-022.
- Q-6 `SwipeCollage_Room_Appear` lists entry values (collage_room, Launcher_ContentDialog …) with no ParamName. Assumption: the param is `from`. R-175, TC-100.
- Q-7 `Launcher_Content_Tap` and `Launcher_Shortcut_Tap` say 「same as」 themselves. Assumption: each carries the params of its `_Appear` event (`content`, `shortcut`). R-140, R-142, TC-011, TC-017.
- Q-8 `GenAI_Feature_Generate` lists `style` twice and `GenAI_Result_Save` lists `model` twice; `Monetize_Subscription_Appear` lists `is_no_credit` twice; `Photo_User_Import` is defined twice. Assumption: the lists are merged; no value is dropped. R-101, R-173, R-174, R-204, R-205, TC-040, TC-090.
- Q-9 `Artwork_Result_Save tab` is 「$feature_name」 in the sheet; build 20.19.5 sends the tab's display name (「AI Creative Studio」). Which form is wanted? Assumption: either is accepted until PM answers; the display name is reported. R-179, TC-121.
- Q-10 `Monetize_Trial_Pay` counts users who still pay after the 7-day trial: it cannot fire during a run. Is it sent by the app on the 8th day or by the server? Assumption: not observed in this table's runs; reported as not reached. R-104, TC-136.
- Q-11 After `pm clear` the app runs on Production and logs no `[PHD-A]` line, so first-launch events (`Launcher_Opening_End`, the new-user intro paywall) cannot be read on the first launch. Is there a way to have the test server or the log on before the first launch? Assumption: the first launch is observed on a second clear with the debug log on, else not reached. R-101, R-155, TC-004.
- Q-12 Where do `Promote_App_Appear` / `_Tap` (VividAI, VividCut, Promeo) and the rating dialog appear, and what triggers them? Assumption: rows look for them on the Launcher and after a save; not reached if they do not appear. R-123, R-124, R-131, R-132, R-133, TC-027, TC-160.
- Q-13 The app also sends `Firebase_RemoteConfig_Fetch` (force = false), not in the sheet. Add it to the sheet? Assumption: information only. R-003, TC-163.
- Q-14 User properties other than `subscription_plan` (appearance_mode, push_authorized …) were not in any event line on 20.19.5. How are they logged on Android? Assumption: they are user-profile properties, read where the log shows them; not reached if never logged. R-005, TC-003.

## Added 2026-12-14 — coverage passes and standing inputs
### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-101 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-004, TC-130, TC-131, TC-132, TC-133, TC-134 |
| R-102 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-135 |
| R-103 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-136 |
| R-104 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-136 |
| R-105 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-140 |
| R-106 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-140 |
| R-107 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-140 |
| R-108 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-137 |
| R-109 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-138 |
| R-110 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-137 |
| R-111 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-138 |
| R-112 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-141, TC-151 |
| R-113 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-141 |
| R-114 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-141 |
| R-115 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-162 |
| R-116 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-005 |
| R-117 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-005 |
| R-118 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-150 |
| R-119 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-150 |
| R-120 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-150 |
| R-121 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-150 |
| R-122 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-025, TC-026 |
| R-123 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-027 |
| R-124 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-027 |
| R-125 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-094 |
| R-126 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-094 |
| R-127 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-094 |
| R-128 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-094 |
| R-129 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-161 |
| R-130 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-161 |
| R-131 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-160 |
| R-132 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-160 |
| R-133 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-160 |
| R-134 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-142 |
| R-135 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-142 |
| R-136 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-143 |
| R-137 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-143 |
| R-138 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-139 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-140 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-017 |
| R-141 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-142 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-011 |
| R-143 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-144 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-015 |
| R-145 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-014 |
| R-146 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-014 |
| R-147 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-148 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-013 |
| R-149 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-019 |
| R-150 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-019 |
| R-151 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-019 |
| R-152 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-019, TC-020 |
| R-153 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-154 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-016 |
| R-155 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-004 |
| R-156 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-157 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-018 |
| R-158 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-010 |
| R-159 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-012 |
| R-160 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-021 |
| R-161 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-022 |
| R-162 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-021, TC-025 |
| R-163 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-021 |
| R-164 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-023, TC-024 |
| R-165 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-023 |
| R-166 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-030 |
| R-167 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-030 |
| R-168 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-031 |
| R-169 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-032 |
| R-170 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-032 |
| R-171 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-030 |
| R-172 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-031 |
| R-173 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-040, TC-041, TC-044, TC-045, TC-046, TC-047, TC-048, TC-050, TC-051 |
| R-174 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-040, TC-044, TC-045, TC-050 |
| R-175 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-100 |
| R-176 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-101 |
| R-177 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-120 |
| R-178 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-120 |
| R-179 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-121 |
| R-180 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-103 |
| R-181 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-103 |
| R-182 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-103 |
| R-183 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-103 |
| R-184 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-070, TC-151 |
| R-185 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-071, TC-072, TC-073, TC-074 |
| R-186 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-071, TC-072, TC-075 |
| R-187 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-075, TC-077 |
| R-188 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-078, TC-079, TC-080 |
| R-189 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-078, TC-079 |
| R-190 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-075, TC-076 |
| R-191 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-081 |
| R-192 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-081 |
| R-193 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-111 |
| R-194 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-111 |
| R-195 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-060, TC-061 |
| R-196 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-060, TC-061 |
| R-197 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-091 |
| R-198 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-091 |
| R-199 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-093 |
| R-200 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-090 |
| R-201 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-090 |
| R-202 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-092 |
| R-203 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-095 |
| R-204 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-090 |
| R-205 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-090 |
| R-206 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-053 |
| R-207 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-053 |
| R-208 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-054 |
| R-209 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-054 |
| R-210 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-055 |
| R-211 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-055 |
| R-212 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-040, TC-041, TC-052 |
| R-213 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-042 |
| R-214 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-043 |
| R-215 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-054 |
| R-216 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-049 |
| R-217 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-071 |
| R-218 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-035 |
| R-219 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-035 |
| R-220 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-035 |
| R-221 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-036 |
| R-222 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-037 |
| R-223 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-096 |
| R-224 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-096 |
| R-225 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-102 |
| R-226 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-102 |
| R-227 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-102 |
| R-228 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-110 |
| R-229 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-110 |
| R-230 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-062 |
| R-231 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-062 |
| R-232 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-063 |
| R-233 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-063 |
| R-234 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-112 |
| R-235 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-112 |
| R-236 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-112 |

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-006 | Free | TC-002, TC-130 |
| R-006 | Pro (Set to subscriber ON, or a real subscription) | TC-002, TC-080, TC-136 |
| R-006 | Pro+ | n/a (Android has no Pro+, REQ-002) |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-012 | R-006 |
| KP-014 | R-101 |
| KP-016 | R-208, R-210 |
| KP-015 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-017 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-018 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-019 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-020 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-021 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-024 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-025 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-026 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-027 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-028 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-029 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-030 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-032 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-033 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-034 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-035 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-036 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-037 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-038 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-039 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-040 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-041 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-042 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-043 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-044 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-045 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-046 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-047 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-048 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-049 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-050 | n/a (feature behaviour, not an event the tracking sheet lists) |
| KP-134 | n/a (feature behaviour, not an event the tracking sheet lists) |

## Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-007 |
| REQ-002 | R-006 |
| REQ-004 | R-001 |
