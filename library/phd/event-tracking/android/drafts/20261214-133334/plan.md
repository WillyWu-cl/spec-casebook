# Tracking events to verify on Android

Sheet: 【2026 NEW】PHDM Event (https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w) (parsed 2026-12-14), 136 events.

## Pending QA (RD done, QA not ticked) — 41

- Monetize_Subscription_Appear (Monetize_Subscription): feature = $feature_name | ai_hair_color | ai_exposure; used_hair_color = $guid; used_swipe_collage = stickers | filter | frame | background | text | template | ai_enhance | ai_enhance_advanced | ai_removal_gai | ai_removal; used_reel_creator = AITransition | AICinematicShorts | CreativeReel
- Monetize_Subscription_Buy (Monetize_Subscription): feature = $feature_name | ai_hair_color | ai_exposure; used_hair_color = $guid; used_swipe_collage = stickers | filter | frame | background | text | template | ai_enhance | ai_enhance_advanced | ai_removal_gai | ai_removal; used_reel_creator = AITransition | AICinematicShorts | CreativeReel
- Monetize_Subscription_Pay (Monetize_Subscription): feature = $feature_name | ai_hair_color | ai_exposure; used_hair_color = $guid; used_swipe_collage = stickers | filter | frame | background | text | template | ai_enhance | ai_enhance_advanced | ai_removal_gai | ai_removal; used_reel_creator = AITransition | AICinematicShorts | CreativeReel
- Monetize_Trial_Pay (Monetize_Subscription): feature = $feature_name | ai_hair_color | ai_exposure; used_hair_color = $guid; used_swipe_collage = stickers | filter | frame | background | text | template | ai_enhance | ai_enhance_advanced | ai_removal_gai | ai_removal; used_reel_creator = AITransition | AICinematicShorts | CreativeReel
- Monetize_Credit_Appear (Monetize_Credit): from = $feature_name
- Monetize_Credit_Buy (Monetize_Credit): from = $feature_name
- Monetize_Credit_Pay (Monetize_Credit): from = $feature_name
- SavePage_Media_Appear (Others(MX)): social_media = instagram | facebook | X | line | snapchat | tiktok | threads | pinterest | more
- SavePage_Media_Tap (Others(MX)): fires with no params
- SavePage_Xpromo_Appear (Others(MX)): pdrm_install = true
- SavePage_Xpromo_Tap (Others(MX)): (no name) = false
- TrickOrTreat_Result (Others(MX)): feature = $feature_name; result = trick | treat; trick_style = $style_id; bonus_pack = $credit amount
- TrickOrTreat_Tap (Others(MX)): button = skip | close | collect the spooks | see collection | don't show again today
- RatingDialog_Appear (Others(MX)): fires with no params
- RatingDialog_Tap (Others(MX)): star = $star amount
- RatingDialog_ResponseFeedback (Others(MX)): response_details = $agent response 內容
- Launcher_FloatingButton_Tap (Launcher): fires with no params
- Launcher_FloatingButton_Drag (Launcher): fires with no params
- Launcher_CollectionPage_Appear (Launcher): from = Launcher_TopBanner | Launcher_FloatingButton | PushNotification
- Launcher_CollectionPage_Tap (Launcher): feature = $feature_name
- Launcher_BingoPage_Appear (Launcher): from = Launcher_CollectionPage | Artwork
- Launcher_BingoPage_Bingo (Launcher): fires with no params
- GenAI_Feature_Generate (GenAI): feature = cinematic_reel_creator | ai_hair_color; from = swipe_collage; is_previous_images_applied = true | false
- GenAI_Result_Save (GenAI): feature = cinematic_reel_creator
- SwipeCollage_Room_Appear (Swipe Collage): (no name) = collage_room | Launcher_ContentDialog | Launcher_TopBanner | Launcher_Shortcut | Launcher_SeasonalBanner | seasonal_banner_view_all
- SwipeCollage_Result_Save (Swipe Collage): used_feature = stickers | frame | ai_enhance | ai_enhance_advanced | add_image | text | filter | ai_removal_gai | ai_removal; used_background = texture_background | solid_background; used_filter = [$filter_id]; used_fonts = [$font_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_stickers = [$sticker_id]; ratio = $ratio; pages = $pages; style = $style_id
- Artwork_FeatureList_Open (Art Work): tab = $feature_name
- Artwork_FeatureList_Select (Art Work): selected_feature = $feature_name; tab = $feature_name
- Artwork_Result_Save (Art Work): tab = $feature_name
- BatchEdit_Room_Appear (Batch Edit): from = Launcher_Shortcut; photo_count = [number]
- BatchEdit_Feature_Appear (Batch Edit): feature = ai_enhance | crop_rotate | adjustment
- BatchEdit_Feature_Apply (Batch Edit): feature = ai_enhance | crop_rotate | adjustment; apply_to_all = true | false; apply_to_all_count = [number]
- BatchEdit_Result_Save (Batch Edit): used_features = [$feature_name]; used_adjustment = auto_lighting | auto_color | subject_detection; photo_count = [number]
- AIEditAgent_Request_Sent (AI Edit Agent): trigger_source = inspiration_library; inspiration_style = $style_id; inspiration_category = $category_id
- AIEditAgent_Response_Received (AI Edit Agent): response_type = video
- AIEditAgent_Result_Save (AI Edit Agent): result_type = image | video
- AIEditAgent_ResponseFeedback_Click (AI Edit Agent): response_type = video
- AIEditAgent_Xpromote_Tap (AI Edit Agent): pdrm_install = true | false
- AIEditAgent_Xpromote_Appear (AI Edit Agent): pdrm_install = true | false
- Video_Room_Appear (Video): from = $feature name
- Video_Result_Save (Video): used_features = $feature name; used_stickers = [$sticker_id]; used_animated_stickers = [$animated_sticker_id]; used_fonts = [$font_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_music = [$music_id]; video_duration = $duration; from = $feature name

## Regression (RD and QA ticked) — 70

- Monetize_Subscription_Appear (Monetize_Subscription): room = launcher | media_picker | photo | collage | camera | id_photo | mine_credit | creditshop | settings | feature_dialog | IAP_dialog | vip_benefit | video_editing; from = Launcher_Trendy | Launcher_SmartAITool | Launcher_Shortcut | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | open_intro_new | open_intro_upgrade | mine_tab | Launcher_IAPicon | interstitial | Launcher_SeasonalBanner | Launcher_ContentDialog | PushNotification | Launcher_TopBanner | video_editing; feature = ai_enhance_pro_plus | ai_removal_gai | makeup (from room=photo) | makeup (from room=camera) | camera | interstitial | opening_intro_new_user | opening_intro_upgrade_user | update_intro_new_user | app_store_subscription_offer | settings | launcher | ai_magic_studio_tab | mine_tab | winback_push | collage | credit_in_app_purchase_summer_sale | churn_recovery | ai_enhance_advanced | ai_video_try_on | ai_edit_agent | ai_group_shot; sku = $sku_id; is_no_credit = $true | $false; iap_layout = free_pro_pro_plus | free_pro_plus | pro_upgrade_pro_plus | feature_tryout_version_202410 | thumbnail_review_version_202410 | feature_tryout_review_version_202410 | campaign_sale | us19.99_version_202501 | us24.99_version_202501 | us29.99_version_202501 | us19.99_review_version_202501 | us24.99_review_version_202501 | us29.99_review_version_202501 | newuser_offer_202503 | original_2025 | mimic_beautyplus_2025 | mimic_ios_2025 | new_2026 | 2026_trial_test_b | 2026_trial_test_c | 2026_layout_test_a | 2026_layout_test_b | 2026_layout_test_c | 2026_pricing_test_original | 2026_pricing_test_a | 2026_pricing_test_b; iap_banner = $style_id; review_version = yes | no; is_block_screenshot = $true | $false; is_feature_tryout = $true | $false; is_ai_magic = $true | $false; interstitial = $interstitial_id; used_ai_styles = [$ai_style_id]; used_ai_animes = $ai_anime_id; used_ai_sketches = $ai_sketch_id; used_t2img_style = $t2img_style; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_stickers = [$sticker_id]; used_filters = [$filter_id]; used_portrait_reshapes = [$portrait_reshape_option]; used_body_reshapes = [$body_reshape_option]; used_plumpnesses = [$plumpness_option]; used_makeups = [$makeup_option]; used_camera_features = [$camera_feature]; used_animated = [$animated_feature]; used_add_images = [$add_image_feature]; used_fonts = [$font_id]; iap_trigger_by = Premium tag | Paid style applied | Credit dialog | Try before buy dialog
- Monetize_Subscription_Buy (Monetize_Subscription): room = launcher | media_picker | photo | collage | camera | id_photo | mine_credit | creditshop | settings | feature_dialog | IAP_dialog | vip_benefit | video_editing; from = Launcher_Trendy | Launcher_SmartAITool | Launcher_Shortcut | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | open_intro_new | open_intro_upgrade | mine_tab | Launcher_IAPicon | interstitial | Launcher_SeasonalBanner | Launcher_ContentDialog | PushNotification | Launcher_TopBanner | video_editing; feature = ai_enhance_pro_plus | ai_removal_gai | makeup (from room=photo) | makeup (from room=camera) | camera | interstitial | opening_intro_new_user | opening_intro_upgrade_user | update_intro_new_user | app_store_subscription_offer | settings | launcher | ai_magic_studio_tab | mine_tab | winback_push | collage | credit_in_app_purchase_summer_sale | churn_recovery | ai_enhance_advanced | ai_video_try_on | ai_edit_agent | ai_group_shot; sku = $sku_id; is_no_credit = $true | $false; iap_layout = free_pro_pro_plus | free_pro_plus | pro_upgrade_pro_plus | feature_tryout_version_202410 | thumbnail_review_version_202410 | feature_tryout_review_version_202410 | campaign_sale | us19.99_version_202501 | us24.99_version_202501 | us29.99_version_202501 | us19.99_review_version_202501 | us24.99_review_version_202501 | us29.99_review_version_202501 | newuser_offer_202503 | original_2025 | mimic_beautyplus_2025 | mimic_ios_2025 | new_2026 | 2026_trial_test_b | 2026_trial_test_c | 2026_layout_test_a | 2026_layout_test_b | 2026_layout_test_c | 2026_pricing_test_original | 2026_pricing_test_a | 2026_pricing_test_b; iap_banner = $style_id; review_version = yes | no; is_block_screenshot = $true | $false; is_feature_tryout = $true | $false; is_ai_magic = $true | $false; interstitial = $interstitial_id; used_ai_styles = [$ai_style_id]; used_ai_animes = $ai_anime_id; used_ai_sketches = $ai_sketch_id; used_t2img_style = $t2img_style; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_stickers = [$sticker_id]; used_filters = [$filter_id]; used_portrait_reshapes = [$portrait_reshape_option]; used_body_reshapes = [$body_reshape_option]; used_plumpnesses = [$plumpness_option]; used_makeups = [$makeup_option]; used_camera_features = [$camera_feature]; used_animated = [$animated_feature]; used_add_images = [$add_image_feature]; used_fonts = [$font_id]; iap_trigger_by = Premium tag | Paid style applied | Credit dialog | Try before buy dialog; trial = $true | $false
- Monetize_Subscription_Pay (Monetize_Subscription): room = launcher | media_picker | photo | collage | camera | id_photo | mine_credit | creditshop | settings | feature_dialog | IAP_dialog | vip_benefit | video_editing; from = Launcher_Trendy | Launcher_SmartAITool | Launcher_Shortcut | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | open_intro_new | open_intro_upgrade | mine_tab | Launcher_IAPicon | interstitial | Launcher_SeasonalBanner | Launcher_ContentDialog | PushNotification | Launcher_TopBanner | video_editing; feature = ai_enhance_pro_plus | ai_removal_gai | makeup (from room=photo) | makeup (from room=camera) | camera | interstitial | opening_intro_new_user | opening_intro_upgrade_user | update_intro_new_user | app_store_subscription_offer | settings | launcher | ai_magic_studio_tab | mine_tab | winback_push | collage | credit_in_app_purchase_summer_sale | churn_recovery | ai_enhance_advanced | ai_video_try_on | ai_edit_agent | ai_group_shot; sku = $sku_id; is_no_credit = $true | $false; iap_layout = free_pro_pro_plus | free_pro_plus | pro_upgrade_pro_plus | feature_tryout_version_202410 | thumbnail_review_version_202410 | feature_tryout_review_version_202410 | campaign_sale | us19.99_version_202501 | us24.99_version_202501 | us29.99_version_202501 | us19.99_review_version_202501 | us24.99_review_version_202501 | us29.99_review_version_202501 | newuser_offer_202503 | original_2025 | mimic_beautyplus_2025 | mimic_ios_2025 | new_2026 | 2026_trial_test_b | 2026_trial_test_c | 2026_layout_test_a | 2026_layout_test_b | 2026_layout_test_c | 2026_pricing_test_original | 2026_pricing_test_a | 2026_pricing_test_b; iap_banner = $style_id; review_version = yes | no; is_block_screenshot = $true | $false; is_feature_tryout = $true | $false; is_ai_magic = $true | $false; interstitial = $interstitial_id; used_ai_styles = [$ai_style_id]; used_ai_animes = $ai_anime_id; used_ai_sketches = $ai_sketch_id; used_t2img_style = $t2img_style; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_stickers = [$sticker_id]; used_filters = [$filter_id]; used_portrait_reshapes = [$portrait_reshape_option]; used_body_reshapes = [$body_reshape_option]; used_plumpnesses = [$plumpness_option]; used_makeups = [$makeup_option]; used_camera_features = [$camera_feature]; used_animated = [$animated_feature]; used_add_images = [$add_image_feature]; used_fonts = [$font_id]; iap_trigger_by = Premium tag | Paid style applied | Credit dialog | Try before buy dialog; trial = $true | $false; status = succeed | failed; error = $error_code | failed
- Monetize_Trial_Pay (Monetize_Subscription): room = launcher | media_picker | photo | collage | camera | id_photo | mine_credit | creditshop | settings | feature_dialog | IAP_dialog | vip_benefit | video_editing; from = Launcher_Trendy | Launcher_SmartAITool | Launcher_Shortcut | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | open_intro_new | open_intro_upgrade | mine_tab | Launcher_IAPicon | interstitial | Launcher_SeasonalBanner | Launcher_ContentDialog | PushNotification | Launcher_TopBanner | video_editing; feature = ai_enhance_pro_plus | ai_removal_gai | makeup (from room=photo) | makeup (from room=camera) | camera | interstitial | opening_intro_new_user | opening_intro_upgrade_user | update_intro_new_user | app_store_subscription_offer | settings | launcher | ai_magic_studio_tab | mine_tab | winback_push | collage | credit_in_app_purchase_summer_sale | churn_recovery | ai_enhance_advanced | ai_video_try_on | ai_edit_agent | ai_group_shot; sku = $sku_id; is_no_credit = $true | $false; iap_layout = free_pro_pro_plus | free_pro_plus | pro_upgrade_pro_plus | feature_tryout_version_202410 | thumbnail_review_version_202410 | feature_tryout_review_version_202410 | campaign_sale | us19.99_version_202501 | us24.99_version_202501 | us29.99_version_202501 | us19.99_review_version_202501 | us24.99_review_version_202501 | us29.99_review_version_202501 | newuser_offer_202503 | original_2025 | mimic_beautyplus_2025 | mimic_ios_2025 | new_2026 | 2026_trial_test_b | 2026_trial_test_c | 2026_layout_test_a | 2026_layout_test_b | 2026_layout_test_c | 2026_pricing_test_original | 2026_pricing_test_a | 2026_pricing_test_b; iap_banner = $style_id; review_version = yes | no; is_block_screenshot = $true | $false; is_feature_tryout = $true | $false; is_ai_magic = $true | $false; interstitial = $interstitial_id; used_ai_styles = [$ai_style_id]; used_ai_animes = $ai_anime_id; used_ai_sketches = $ai_sketch_id; used_t2img_style = $t2img_style; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_stickers = [$sticker_id]; used_filters = [$filter_id]; used_portrait_reshapes = [$portrait_reshape_option]; used_body_reshapes = [$body_reshape_option]; used_plumpnesses = [$plumpness_option]; used_makeups = [$makeup_option]; used_camera_features = [$camera_feature]; used_animated = [$animated_feature]; used_add_images = [$add_image_feature]; used_fonts = [$font_id]; iap_trigger_by = Premium tag | Paid style applied | Credit dialog | Try before buy dialog; trial = $true | $false
- Monetize_IAP_Appear (Monetize_Subscription): from = $feature_name | image_to_video
- Monetize_IAP_Buy (Monetize_Subscription): from = $feature_name | image_to_video
- Monetize_IAP_Pay (Monetize_Subscription): from = $feature_name | image_to_video; status = succeed | failed
- Monetize_IAPDialog_Appear (Monetize_Subscription): dialog_layout = wait_dont_leave_202508 | congrats_video_202508 | wait_dont_leave_202605
- Monetize_IAPDialog_Click (Monetize_Subscription): dialog_layout = wait_dont_leave_202508 | congrats_video_202508 | wait_dont_leave_202605; button = ai_removal | image_to_video | continue | claim
- Monetize_DontLeave_Appear (Monetize_Subscription): sku = $sku_id
- Monetize_DontLeave_Click (Monetize_Subscription): sku = $sku_id; click = [subscribe]
- Monetize_Credit_Appear (Monetize_Credit): from = summer_sale_2025 | vip_benefit_page; sku = $sku_id
- Monetize_Credit_Buy (Monetize_Credit): from = summer_sale_2025 | vip_benefit_page; sku = $sku_id
- Monetize_Credit_Pay (Monetize_Credit): from = summer_sale_2025 | vip_benefit_page; sku = $sku_id; status = succeed | failed
- Account_SignIn_success (Others(MX)): from = setting | launcher_reinstall
- OpenIntro_upgradevideo_Appear (Others(MX)): feature = $feature_name
- OpenIntro_upgradevideo_Click (Others(MX)): feature = $feature_name
- VIPBenefit_View (Others(MX)): fires with no params
- VIPBenefit_Scroll (Others(MX)): fires with no params
- VIPBenefit_Item_Appear (Others(MX)): feature = feature name
- VIPBenefit_Item_Tap (Others(MX)): click = feature name | view_more
- Push_View_Click (Others(MX)): push_type = local_notificaiton | remote_notification; push_source = msr | app_local; push_id = [$push_id]; deeplink = [$deeplink]
- Promote_App_Appear (Others(MX)): app = VividAI | VividCut | Promeo
- Promote_App_Tap (Others(MX)): app = VividAI | VividCut | Promeo
- Credit_Free_Claim (Credit): from = mine_credit | credit_shop | credit_center
- CreditCenter_View_Appear (Credit): fires with no params
- CreditCenter_Task_Claim (Credit): task_type = invite_friend | share_artwork | follow_ig | follow_yt
- Launcher_Wall_Appear (Launcher): fires with no params
- Launcher_Content_Appear (Launcher): content = $feature_name | $content_id
- Launcher_Content_Tap (Launcher): fires with no params
- Launcher_Shortcut_Appear (Launcher): shortcut = $feature_name
- Launcher_Shortcut_Tap (Launcher): fires with no params
- Launcher_Trendy_Appear (Launcher): style = $style_id
- Launcher_Trendy_Tap (Launcher): style = $style_id
- Launcher_TrendingContentPage_Appear (Launcher): style = $style_id
- Launcher_TrendingContentPage_Tap (Launcher): style = $style_id
- Launcher_SeasonalBanner_Appear (Launcher): style = $style_id; category_view_all = $category_id
- Launcher_SeasonalBanner_Tap (Launcher): style = $style_id
- Launcher_ContentDialog_Appear (Launcher): style = $style_id
- Launcher_ContentDialog_Try (Launcher): style = $style_id
- Launcher_ContentDialog_CTAtap (Launcher): style = $style_id
- Launcher_EventPage_Appear (Launcher): from = sale_promo_popup | Launcher_ContentDialog
- Launcher_AITool_Appear (Launcher): style = $style_id
- Launcher_AITool_Tap (Launcher): style = $style_id
- Launcher_Opening_End (Launcher): content = $content_id | IAP
- Launcher_Banner_Appear (Launcher): banner = [$banner_id]
- Launcher_Banner_Tap (Launcher): banner = [$banner_id]
- Launcher_TopBanner_Appear (Launcher): banner = [$banner_id]
- Launcher_TopBanner_Tap (Launcher): banner = [$banner_id]
- AIVideos_Wall_Appear (AI Magic Studio AI Video): fires with no params
- AIVideos_Content_Appear (AI Magic Studio AI Video): feature = image_to_video | ai_anime_video | my_artwork; style = $style_id
- AIVideos_Content_Tap (AI Magic Studio AI Video): feature = image_to_video | ai_anime_video | my_artwork
- AIMagicStudio_Feature_Appear (AI Magic Studio AI Video): feature = $feature_name | my_artwork
- AIMagicStudio_Feature_Tap (AI Magic Studio AI Video): feature = $feature_name | my_artwork
- AIVideo_Feature_Appear (AI Magic Studio AI Video): feature = $feature_name | my_artwork
- AIVideo_Feature_Tap (AI Magic Studio AI Video): feature = $feature_name | my_artwork
- GenAI_Feature_Generate (GenAI): feature = ai_creative_studio | character_motion_swap | ai_try_on | ai_glow_up | ai_face_swap | ai_hairstyle | hair_volume | ai_background | ai_expand | image_fusion | ai_replace | ai_sketch | ai_cartoon | ai_scene | ai_anime | ai_enhance_advanced | ai_video_try_on | ai_group_shot; style = $style_id | [$ai_sketch_realistic_id] | intense_cool | intense_warm | natural_cool | natural_warm; upload_apparel_photo_quantity = [number]; custom_add_image = [number]; sample_video = [sample video guid]; video_length = [number]; mode = keep_the_photo_background | keep_the_video_background; prompt = $prompt; free_quantity = true | false; category = female | male | pet&doll; custom_from = my_style | my_style_edit; replace_mode = prompt | ref_image; model = [model guid]; expand_ratio = [size]; from = Launcher_Shortcut | Launcher_Trendy | Launcher_SmartAITool | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | congrats_video_202508 | opening_intro_upgrade_user | Launcher_SeasonalBanner | Launcher_ContentDialog | vip_benefit_page | seasonal_banner_view_all | Launcher_TopBanner; is_customize = true | false; customize_config = $json_string
- GenAI_Result_Save (GenAI): feature = ai_try_on | ai_creative_studio | ai_enhance_advanced | character_motion_swap | ai_hairstyle | ai_video_try_on | ai_group_shot; style = $style_id; prompt = $prompt; model = [model guid] | keep_the_photo_background | keep_the_video_background | image | video; upload_apparel_photo_quantity = [number]; use_case = I2I | I2V | I2I2V; sample_video = [sample video guid]; video_length = [number]; is_customize = false
- AIEditAgent_Entry_Appear (AI Edit Agent): from = Launcher_Shortcut | Launcher_TopBanner | AIPhoto | EditRoom | Artwork | vip_benefit_page
- AIEditAgent_Request_Sent (AI Edit Agent): trigger_source = user_input | welcome_suggestion_pool | analysis_suggestion_pool; request_text = $user_input | $suggestion_title; is_first_chat = $true | $false; input_image_count = $number; image_tag_used = $true | $false
- AIEditAgent_Response_Received (AI Edit Agent): trigger_source = user_input | welcome_suggestion_pool | analysis_suggestion_pool; trigger_source_details = $user_input | $suggestion_title; response_type = text | image; response_details = $agent response 內容; response_status = succeed | nsfw_failed | general_failed | gemini_resource_exhausted; result_image_count = $number
- AIEditAgent_Result_Save (AI Edit Agent): trigger_source = user_input | welcome_suggestion_pool | analysis_suggestion_pool; from = agent_feature_room | artwork
- AIEditAgent_Dialog_Appear (AI Edit Agent): trigger_source = credits_insufficient | free_user_free_chats_exhausted | pro_user_free_chats_exhausted | pro_plus_user_free_chats_exhausted
- AIEditAgent_Dialog_Click (AI Edit Agent): trigger_source = credits_insufficient | free_user_free_chats_exhausted | pro_user_free_chats_exhausted | pro_plus_user_free_chats_exhausted; cta_type = upgrade_premium | close
- AIEditAgent_ResponseFeedback_Click (AI Edit Agent): feedback_type = like | dislike; trigger_source = user_input | welcome_suggestion_pool | analysis_suggestion_pool; trigger_source_details = $user_input | $suggestion_title; response_type = text | image; response_details = $agent response 內容
- UGC_Content_Appear (UGC): feature = ai_creative_studio | ai_try_on | character_motion_swap | image_to_video; style = $style_id
- UGC_Content_Tap (UGC): feature = ai_creative_studio | ai_try_on | character_motion_swap | image_to_video; style = $style_id
- UGC_Content_Use (UGC): feature = ai_creative_studio | ai_try_on | character_motion_swap | image_to_video; style = $style_id
- UGC_Content_Generate (UGC): feature = ai_creative_studio | ai_try_on | character_motion_swap | image_to_video; style = $style_id; prompt = <empty string> | $prompt; upload_apparel_photo_quantity = [number]; mode = keep_the_photo_background | keep_the_video_background; video_length = [number]
- UGC_Hyperlink_Tap (UGC): feature = ai_creative_studio | ai_try_on | character_motion_swap | image_to_video; style = $style_id; user = $user_id

## No RD / QA ticks in the sheet — 38

- Credit_View_Appear (Credit): from = tabBar_mine_credit
- ImageToVideo_Result_Generate (Image to Video): duration = 4 | 5 | 6 | 8 | 10 | 12 | 15; quality = standard | pro; used_styles = [$style_id] | custom; prompt = $prompt; mode = 1_solo_photo | 1_duo_photo | 2_solo_photos; from = Launcher_Shortcut | Launcher_Trendy | Launcher_SmartAITool | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | congrats_video_202508 | opening_intro_upgrade_user | artwork_reuse; model = [model guid]; bgm = on | off; free_quantity = true | false; input_mode = single | start_end
- ImageToVideo_Result_Save (Image to Video): duration = 4 | 5 | 6 | 8 | 10 | 12 | 15; quality = standard | pro; used_styles = [$style_id] | custom; prompt = $prompt; mode = 1_solo_photo | 1_duo_photo | 2_solo_photos; model = [model guid]; bgm = on | off; input_mode = single | start_end
- Photo_Feature_Appear (Photo (Edit room)): feature = [$feature_name] | cutout_cut | ai_enhance | ai_exposure | ai_removal_gai
- Photo_Feature_Apply (Photo (Edit room)): feature = [$feature_name] | cutout_cut | ai_enhance | ai_exposure | ai_removal_gai | custom_filter | subject_detection | std_general | std_portrait | advanced_general | advanced_portrait | advanced_anime | advanced_product | advanced_scenery | advanced_pet | advanced_concert
- Photo_Result_Save (Photo (Edit room)): used_features = [$feature_name] | quick_action_auto | quick_action_subject | quick_action_retouch | quick_action_sky | quick_action_background | quick_action_presets | quick_action_wire | ai_exposure; used_quick_action_auto = [$auto_id]; used_quick_action_subject = [$subject_preset_id]; used_quick_action_retouch = [$retouch_preset_id]; used_quick_action_sky = [$sky_preset_id]; used_quick_action_background = [$background_preset_id]; used_quick_action_presets = [$presets_id]; used_ai_animes = [$anime_id]; used_ai_scenes = [$scene_id]; used_ai_sketches = [$sketch_id]; used_ai_stickers = [$sticker_style_id]; used_ai_styles = [$style_id]; used_animated_overlays = [$animated_overlay_id]; used_animated_skies = [$animated_sky_id]; used_animated_stickers = [$animated_sticker_id]; used_backgrounds = [$background_id]; used_blushes = [$blush_id]; used_bokehs = [$bokeh_id]; used_foundation = [$foundation_id]; used_contours = [$contour_id]; used_eyebrows = [$eyebrows_id]; used_eyebrows_colors = [$eyebrows_color_id]; used_filters = [$filter_id] | custom; used_fonts = [$font_id]; used_frames = [$frame_id]; used_lens_flares = [$lens_flare_id]; used_light_hits = [$light_hit_id]; used_light_leaks = [$light_leak_id]; used_lipstick_colors = [$lipstick_color_id]; used_lipsticks = [$lipstick_id]; used_magic_brushes = [$magic_brush_id]; used_masks = [$mask_id]; used_sparkles = [$sparkle_id]; used_static_skies = [$static_sky_id]; used_stickers = [$sticker_id]; used_stocks = [getty] | [unsplash]; used_strokes = [$stroke_id]; used_surreal_arts = [$surreal_art_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_wraparounds = [$wraparound_id]; used_people_bg = [$people_bg_id]; used_eyelashes = [$eyelashes_id]; used_eyelashes_colors = [$eyelashes_colors_id]; used_eyeliner = [$eyeliner_id]; used_eyeliner_colors = [$eyeliner_colors_id]; used_ai_cartoon = [$ai_cartoon_id]; used_ai_anime_video = [$ai_anime_video_id]; used_eyeshadow = [$eyeshadow_id]; used_mosaic = auto_face | auto_person | auto_background | manual | auto_foreground; used_mosaic_style = [$mosaic_id]; used_removal = auto_smartselect_swipe | auto_smartselect_box | auto_smartselect_circle | manual | auto_object | auto_wire; used_hairstyle = [$ai_hairstyle_id]; used_makeup_looks = [$makeuplooks_id]; used_image_fusion = [$imagefusion_id] | custom; used_blur = auto_foreground | auto_circular | auto_linear | manual; used_ai_hair_volume = [$hair_volume_id]; used_cutout = auto | box | circle | brush; used_adjustment = auto_lighting | auto_color | subject_detection; used_enhance = std_general | std_portrait | advanced_general | advanced_portrait | advanced_anime | advanced_product | advanced_scenery | advanced_pet | advanced_concert
- Photo_Tab_Appear (Photo (Edit room)): tab = Edit | Enhance | Portrait | Effect
- Photo_Tab_Click (Photo (Edit room)): tab = Edit | Enhance | Portrait | Effect
- Photo_Feature_Click (Photo (Edit room)): feature = ai_removal | custom_filter | face_swap_2video | save_page_2video | i2v_view_all | adjustment_subject_detection
- Artwork_Reuse_Click (Photo (Edit room)): fires with no params
- Photo_User_Import (Photo (Edit room)): user_photo_background = indoor | outdoor; user_photo_potrait = single | multiple | others; (same_as_photo_result_save) = (same_as_photo_result_save)
- Photo_User_Import (Photo (Edit room)): user_photo_information = [$image_to_prompt](TBD); (same_as_photo_result_save) = (same_as_photo_result_save)
- Replace_More_Generate (AI Replace): replace_mode = prompt_artwork | prompt_resultpage | ref_image_artwork
- Replace_GenerateMore_Generate (AI Replace): replace_mode = prompt
- ArtisticAvatar_Result_Generate (AI Art): used_styles = [$style_id]; free_quantity = true | false; category = cartoon | figurine | avatar | realistic_art | artistic_art | character | fantasy_3D | Female | Male; prompt = $prompt; from = Launcher_Shortcut | Launcher_Trendy | Launcher_SmartAITool | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | congrats_video_202508 | opening_intro_upgrade_user
- ArtisticAvatar_Result_Save (AI Art): used_styles = [$style_id] | custom; category = Female | Male; prompt = $prompt
- FaceSwap_Result_Generate (Face Swap): used_styles = [$style_id] | custom; face = 1 | 2 | 3 | 4; free_quantity = true | false; from = Launcher_Shortcut | Launcher_Trendy | Launcher_SmartAITool | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | congrats_video_202508 | opening_intro_upgrade_user
- FaceSwap_Result_Save (Face Swap): used_styles = [$style_id] | custom; face = 1 | 2 | 3 | 4
- AICreativeStudio_Generate_Status (Generate Status): style = $style_id; prompt = $prompt; generate_status = succeed | nsfw_failed | general_failed
- AITryOn_Generate_Status (Generate Status): category = female | male | pet & doll; style = $style_id; prompt = $prompt; upload_apparel_photo_quantity = [number]; generate_status = succeed | nsfw_failed | general_failed
- AIHairStyle_Generate_Status (Generate Status): category = female | male; style = $style_id; prompt = $prompt; generate_status = succeed | nsfw_failed | general_failed
- ArtisticAvatar_Generate_Status (Generate Status): category = female | male; style = $style_id; prompt = $prompt; generate_status = succeed | nsfw_failed | general_failed
- AIEnhanceAdvanced_Generate_Status (Generate Status): generate_status = succeed | nsfw_failed | general_failed
- AIEditAgent_Generate_Status (Generate Status): generate_status = succeed | nsfw_failed | general_failed; tool_type = nano banana pro; prompt = $prompt
- Animate_Result_Save (Animate): used_features = [$feature_name]; used_ai_animes = [$anime_id]; used_ai_scenes = [$scene_id]; used_ai_sketches = [$sketch_id]; used_ai_stickers = [$sticker_style_id]; used_ai_styles = [$style_id]; used_animated_overlays = [$animated_overlay_id]; used_animated_skies = [$animated_sky_id]; used_animated_stickers = [$animated_sticker_id]; used_backgrounds = [$background_id]; used_blushes = [$blush_id]; used_bokehs = [$bokeh_id]; used_contours = [$contour_id]; used_eyebrows = [$eyebrows_id]; used_eyebrows_colors = [$eyebrows_color_id]; used_filters = [$filter_id]; used_fonts = [$font_id]; used_frames = [$frame_id]; used_lens_flares = [$lens_flare_id]; used_light_hits = [$light_hit_id]; used_light_leaks = [$light_leak_id]; used_lipstick_colors = [$lipstick_color_id]; used_lipsticks = [$lipstick_id]; used_magic_brushes = [$magic_brush_id]; used_masks = [$mask_id]; used_sparkles = [$sparkle_id]; used_static_skies = [$static_sky_id]; used_stickers = [$sticker_id]; used_stocks = [getty/unsplash]; used_strokes = [$stroke_id]; used_surreal_arts = [$surreal_art_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_wraparounds = [$wraparound_id]
- Cutout_Result_Save (Cutout): used_features = [$feature_name]; used_ai_animes = [$anime_id]; used_ai_scenes = [$scene_id]; used_ai_sketches = [$sketch_id]; used_ai_stickers = [$sticker_style_id]; used_ai_styles = [$style_id]; used_animated_overlays = [$animated_overlay_id]; used_animated_skies = [$animated_sky_id]; used_animated_stickers = [$animated_sticker_id]; used_backgrounds = [$background_id]; used_blushes = [$blush_id]; used_bokehs = [$bokeh_id]; used_contours = [$contour_id]; used_eyebrows = [$eyebrows_id]; used_eyebrows_colors = [$eyebrows_color_id]; used_filters = [$filter_id]; used_fonts = [$font_id]; used_frames = [$frame_id]; used_lens_flares = [$lens_flare_id]; used_light_hits = [$light_hit_id]; used_light_leaks = [$light_leak_id]; used_lipstick_colors = [$lipstick_color_id]; used_lipsticks = [$lipstick_id]; used_magic_brushes = [$magic_brush_id]; used_masks = [$mask_id]; used_sparkles = [$sparkle_id]; used_static_skies = [$static_sky_id]; used_stickers = [$sticker_id]; used_stocks = [getty/unsplash]; used_strokes = [$stroke_id]; used_surreal_arts = [$surreal_art_id]; used_text_backgrounds = [$text_background_id]; used_text_bubbles = [$text_bubble_id]; used_text_styles = [$text_style_id]; used_wraparounds = [$wraparound_id]
- Collage_Feature_Appear (Collage): feature = image_replace | flip_horizontally | flip_vertically | adjust | filter
- Collage_Feature_Apply (Collage): feature = image_replace | flip_horizontally | flip_vertically | adjust | filter
- Collage_Result_Save (Collage): used_collage = $collage_id; used_filters = [$filter_id]; used_stocks = [getty] | [unsplash]
- Camera_Shutter_Tap (Camera): fires with no params
- Camera_Result_Save (Camera): used_features = [$feature_name]; used_filters = $filter_id; used_frames = $frame_id; used_makeup_looks = [$makeuplooks_id]; used_makeup_lipstick = [$lipstick_id]; used_makeup_eyebrows = [$eyebrows_id]; used_makeup_eyeshadows = [$eyeshadows_id]; used_makeup_eyeliner = [$eyeliner_id]; used_makeup_eyelashes = [$eyelashes_id]; used_makeup_contour = [$contour_id]; used_makeup_blush = [$blush_id]
- Headshot_Pack_Generate (Other(PM)): plan = $number_of_images; used_styles = [$style_id]
- Headshot_Result_Save (Other(PM)): used_styles = [$style_id]
- AnimeVideo_Pack_Generate (Other(PM)): plan = $number_of_sec; used_styles = $style_id; from = Launcher_Shortcut | Launcher_Trendy | Launcher_SmartAITool | Launcher_AIMagic | AIVideo | AIPhoto | EditRoom | Artwork | congrats_video_202508
- AnimeVideo_Result_Save (Other(PM)): used_styles = $style_id
- IDPhoto_Feature_Appear (Other(PM)): feature = [$feature_name] | size | color
- IDPhoto_Feature_Apply (Other(PM)): feature = [$feature_name] | size | color
- IDPhoto_Result_Save (Other(PM)): used_features = [$feature_name]; used_color = [$color_id]; used_size = $cm_width"x"$cm_height

## Not implemented (RD not ticked): skip, record as not implemented — 6

- Monetize_Subscription_Appear (Monetize_Subscription): feature = sale_promo_popup | cinematic_reel_creator | swipe_collage | batch_editing_ai_enhance
- Monetize_Subscription_Buy (Monetize_Subscription): feature = sale_promo_popup | cinematic_reel_creator | swipe_collage | batch_editing_ai_enhance
- Monetize_Subscription_Pay (Monetize_Subscription): feature = sale_promo_popup | cinematic_reel_creator | swipe_collage | batch_editing_ai_enhance
- Monetize_Trial_Pay (Monetize_Subscription): feature = sale_promo_popup | cinematic_reel_creator | swipe_collage | batch_editing_ai_enhance
- GenAI_Feature_Generate (GenAI): feature = ai_exposure; from = Launcher_CollectionPage
- GenAI_Result_Save (GenAI): feature = ai_exposure; is_customize = true; customize_config = $json_string

## Other platform only: skip — 8

- Monetize_Subscription_Appear (Monetize_Subscription): feature = vip_renew_offer; iap_layout = trial_schedule_ab_202506 | thumbnail_version_202410 | 2026_trial_test_a | renew_offer_202607
- Monetize_Subscription_Buy (Monetize_Subscription): feature = vip_renew_offer; iap_layout = trial_schedule_ab_202506 | thumbnail_version_202410 | 2026_trial_test_a | renew_offer_202607
- Monetize_Subscription_Pay (Monetize_Subscription): feature = vip_renew_offer; iap_layout = trial_schedule_ab_202506 | thumbnail_version_202410 | 2026_trial_test_a | renew_offer_202607; error = cancel
- Monetize_Trial_Pay (Monetize_Subscription): feature = vip_renew_offer; iap_layout = trial_schedule_ab_202506 | thumbnail_version_202410 | 2026_trial_test_a | renew_offer_202607
- Photo_Feature_Appear (Photo (Edit room)): feature = ai_enhance_pro_plus
- Photo_Feature_Apply (Photo (Edit room)): feature = ai_enhance_pro_plus
- Photo_Feature_Click (Photo (Edit room)): feature = gai_removal_pro_on | gai_removal_pro_off
- Camera_Result_Save (Camera): used_features = ar_sticker; used_arsticker = $arsticker_id

## Sheet issues to ask about — 12

- Monetize_Subscription row 105 (Monetize_Subscription_Appear): Param 「is_no_credit」 listed twice (also row 67)
- Others(MX) row 35 (SavePage_Xpromo_Tap): Value 「false」 has no ParamName
- Launcher row 51 (Launcher_FloatingButton_Drag): Value 「有被移動都算, 可以看 per user 移動頻率/ bother or not」 has no ParamName
- GenAI row 25 (GenAI_Feature_Generate): Param 「style」 listed twice (also row 23)
- GenAI row 82 (GenAI_Result_Save): Param 「model」 listed twice (also row 80)
- Swipe Collage row 2 (SwipeCollage_Room_Appear): Value 「collage_room」 has no ParamName
- Photo (Edit room) row 146 (Photo_User_Import): Event also defined at Photo (Edit room) row 139
- Launcher row 5 (Launcher_Content_Tap): 「same as [Launcher_Content_Tap]」 points at the event itself
- Launcher row 9 (Launcher_Shortcut_Tap): 「same as [Launcher_Shortcut_Tap]」 points at the event itself
- Others(MX) row 3 (Account_SignIn_success): Event name breaks the naming rule ^(_?[A-Z][a-zA-Z0-9]+){3}$
- Others(MX) row 7 (OpenIntro_upgradevideo_Appear): Event name breaks the naming rule ^(_?[A-Z][a-zA-Z0-9]+){3}$
- Others(MX) row 8 (OpenIntro_upgradevideo_Click): Event name breaks the naming rule ^(_?[A-Z][a-zA-Z0-9]+){3}$
