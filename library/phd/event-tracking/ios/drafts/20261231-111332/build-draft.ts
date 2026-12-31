// First iOS draft of phd/event-tracking (REQ-024): starts from the approved Android rows (v3), read against the iOS app's
// own controls, the sheet's iOS ticks and the Knowledge Center's PM event specs of 2026-12-31. Writes draft.csv and
// requirements.md in this folder. After the first draft the two tables go their own ways.
// Run from the repo root: node library/phd/event-tracking/ios/drafts/20261231-111332/build-draft.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const F = 'library/phd/event-tracking';
const D = `${F}/ios/drafts/20261231-111332`;
type Row = Record<string, string>;
const cols = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const LOG = '「Demo Server」 ON, iPhone system log capture running';
const pre = (...p: string[]) => [...p, LOG].map((x, i) => `${i + 1}. ${x}`).join('\n');
const FREE = 'Free user (「Debug Subscription Plan」 = Free)';
const PRO = 'Pro user (「Debug Subscription Plan」 = Pro)';
const PLUS = 'Pro+ user (「Debug Subscription Plan」 = Pro+)';
const AS_SYS = 'No subscription on the App Store account (「Debug Subscription Plan」 = As System)';
const HALLOWEEN = 'The Halloween campaign is live in the app';
const NOT_LIVE = 'Not reached while the campaign is not live (the last one ran in October and November).';

// ---- rows -------------------------------------------------------------------------------------------------------
const android = readRecords(readFileSync(`${F}/android/cases.csv`, 'utf8').replace(/^\uFEFF+/, '')) as Row[];
// Android rows that have no iOS counterpart (the reason is in requirements.md › Not for iOS, and update-plan.md).
const dropped = new Set(['TC-044', 'TC-100', 'TC-164', 'TC-103', 'TC-120', 'TC-121', 'TC-132', 'TC-133', 'TC-136', 'TC-160']);
const set: Record<string, Row> = {
  'TC-001': {
    'Expected Result': 'Every event in the UMA log is in the Mixpanel log with the same params, and the other way round\nEvery event name follows ^(_?[A-Z][a-zA-Z0-9]+){3}$\nEvery param is readable with only the params the spec lists for that event\nEvery param name is in snake_case',
    Notes: 'Scoring row: its verdict comes from log-check/summary.md of the whole run. Q-1: only the Mixpanel lines are known on iOS so far, and log-check.ts has no iOS sink yet.',
  },
  'TC-002': {
    Precondition: `1. ${LOG}`,
    Action: '1. With 「Debug Subscription Plan」 = Free, open the Launcher and another tab\n2. Set it to Pro, go back to the Launcher and open another tab\n3. Set it to Pro+, go back to the Launcher and open another tab',
    'Expected Result': 'Step 1: every event carries subscription_plan = free\nSteps 2–3: every event carries subscription_plan = paid',
    Notes: 'Do not relaunch: the debug plan goes back to As System.',
  },
  'TC-003': {
    Precondition: pre(FREE),
    Action: '1. Set Settings › Appearance to 「Light」\n2. Set it to 「Dark」\n3. Turn notifications off for the app in iOS Settings\n4. Go back to the app\n5. Set 「Debug Subscription Plan」 to Pro\n6. Set it to Pro+',
    'Expected Result': 'appearance_mode = light, then dark\npush_authorized = false\nsubscription_paid_plan = free, then pro, then pro_plus',
    Notes: 'Q-2: record where the iOS log shows the user properties. Turn notifications on again afterwards.',
  },
  'TC-004': {
    Precondition: '1. The app uninstalled and the build under test installed\n2. iPhone system log capture running before the first launch',
    Action: '1. Launch the app\n2. Answer the notification and consent dialogs\n3. Go through the new-user intro to its Premium page',
    'Expected Result': '「Launcher_Opening_End」 content = $content_id or IAP\n「Monetize_Subscription_Appear」 from = open_intro_new, feature = update_intro_new_user',
    Notes: '「Demo Server」 can only be turned on after the first launch. KC #b964da6831a3 (open): the spelling update_intro_new_user.',
  },
  'TC-005': {
    Precondition: '1. An older AdHoc build installed and opened twice\n2. iPhone system log capture running',
    Action: '1. Install the build under test over it\n2. Launch the app\n3. Tap the upgrade intro\'s CTA',
    Notes: 'Use an older build with a lower minor version: a patch update shows no intro on iOS. KC code docs: iOS sends the name as OpenIntro_UpgradeVideo_* (Q-5).',
  },
  'TC-010': {
    Precondition: pre(AS_SYS),
    'Expected Result': '「Launcher_Wall_Appear」 once\n「Launcher_TopBanner_Appear」 banner = [$banner_id]\n「Launcher_Shortcut_Appear」 shortcut = each shortcut shown\n「Launcher_SeasonalBanner_Appear」 style = each card shown\n「Launcher_Content_Appear」, 「Launcher_Trendy_Appear」, 「Launcher_AITool_Appear」 and 「Launcher_Banner_Appear」 for the blocks shown',
    Notes: 'The Home AI-tool grid has two pages: swipe it once. KC code docs did not find the Launcher_Banner block on the current iOS Launcher.',
  },
  'TC-011': {
    Action: '1. Look at the AI-tool grid on Home\n2. Tap 「AI Removal」',
    'Expected Result': 'Step 1: 「Launcher_Shortcut_Appear」 shortcut = object_removal for AI Removal (the feature name, not a GUID)\nStep 2: 「Launcher_Shortcut_Tap」 shortcut = object_removal, the same value as Appear\nThe room\'s next event with a from param has from = Launcher_Shortcut',
    Notes: 'KC #446fbc9af5cf: both send the feature name. KC code docs: iOS sends a GUID today.',
  },
  'TC-013': { Notes: '' },
  'TC-014': { Notes: 'Q-10: KC code docs find category_view_all on the Tap event on iOS, the spec lists it on Appear.' },
  'TC-017': { Notes: 'KC code docs: iOS sends the item GUID for some entries.' },
  'TC-018': { Notes: 'Not reached when the Launcher shows no such block (KC code docs did not find it on the current iOS Launcher).' },
  'TC-021': {
    Precondition: pre(FREE, HALLOWEEN),
    'Expected Result': 'Step 1: 「Launcher_FloatingButton_Tap」 once\nStep 1: 「Launcher_CollectionPage_Appear」 from = Launcher_FloatingButton\nStep 2: 「Launcher_CollectionPage_Tap」 feature = $feature_name, style = $style_id when the item opens a large preview\nStep 2: the feature opened reports from = Launcher_CollectionPage',
    Notes: NOT_LIVE,
  },
  'TC-023': { Precondition: pre('Free user with credits (「Debug Subscription Plan」 = Free)', HALLOWEEN), Notes: `Lines are completed by generating with the campaign's features; credits are spent. ${NOT_LIVE}` },
  'TC-024': { Precondition: pre(FREE, HALLOWEEN), Notes: NOT_LIVE },
  'TC-025': {
    Precondition: pre('Free user with credits (「Debug Subscription Plan」 = Free)', 'Notifications allowed'),
    Action: '1. Start an Image to Video generation\n2. Send the app to the background until the completion notification arrives\n3. Tap the notification',
    'Expected Result': '「Push_View_Click」 once, with push_type = local_notificaiton or remote_notification\npush_source = app_local or msr, matching the push_type',
    'Spec Ref': 'R-122',
    Notes: 'KC code docs: iOS schedules no local notification now, so record which push_type arrives. 「local_notificaiton」 is the spec\'s spelling.',
  },
  'TC-026': {
    Precondition: pre(FREE, 'A server (MSR) push sent to this iPhone'),
    Action: '1. Tap the push\n2. Repeat with a push whose deep link opens the campaign collection page',
    'Expected Result': 'Step 1: 「Push_View_Click」 push_type = remote_notification, push_source = msr, push_id = [$push_id], deeplink = [$deeplink]\nStep 2: 「Launcher_CollectionPage_Appear」 from = PushNotification',
    'Spec Ref': 'R-122, R-162',
    Notes: 'Send it from the MSR page\'s QA Test Push panel (push-notification skill). Step 2 needs a live campaign page.',
  },
  'TC-027': { Notes: 'Q-4' },
  'TC-031': {
    'Expected Result': 'Step 1: 「AIVideos_Content_Tap」 feature = the item\'s feature, style = $style_id\nStep 3: 「AIVideo_Feature_Tap」 feature = the feature tapped\nThe feature opened reports from = AIVideo',
  },
  'TC-035': {
    Precondition: pre(FREE), Action: '1. Open the 「Discover」 tab\n2. Tap a content item\n3. Tap 「Use」 on its preview',
    Notes: 'Repeat for ai_creative_studio, ai_try_on, character_motion_swap and image_to_video items. KC code docs: UGC_Content_Use is defined on iOS but no call was found.',
  },
  'TC-036': { Precondition: pre('Free user with credits (「Debug Subscription Plan」 = Free)') },
  'TC-037': { Precondition: pre(FREE) },
  'TC-040': { Action: '1. Open AI Creative Studio from the AI-tool grid on Home\n2. Pick a template and upload one photo\n3. Tap 「Generate」\n4. Save the result', Notes: '' },
  'TC-041': { Notes: 'KC #cb1553424801: RD proposes the exact style values; verify after RD changes them.' },
  'TC-042': { 'Expected Result': '「GenAI_Feature_Generate」 feature = ai_try_on, category = female / male / pet&doll\n「AITryOn_Generate_Status」 category, style, generate_status = succeed\nStep 4: upload_apparel_photo_quantity = 2\nStep 5: 「GenAI_Result_Save」 feature = ai_try_on', 'Spec Ref': 'R-173, R-174, R-213', Notes: 'KC code docs: iOS does not list category or upload_apparel_photo_quantity on the status event.' },
  'TC-043': { 'Spec Ref': 'R-173, R-214', Notes: 'KC code docs: iOS does not list category on the status event.' },
  'TC-045': {
    'Expected Result': 'feature = character_motion_swap with sample_video, video_length\nfeature = ai_video_try_on with the mode picked\n「GenAI_Result_Save」 feature, style, model for each',
    Notes: 'The spec notes that iOS records mode as move / mix mode (Q-7). KC code docs: iOS also sends VideoTransfer_Pack_Generate / VideoTransfer_Result_Save for Character Motion Swap.',
  },
  'TC-046': { 'Spec Ref': 'R-173, R-174' },
  'TC-047': {
    Action: '1. Generate AI Background\n2. Generate AI Expand\n3. Generate AI Replace with a prompt\n4. Generate AI Replace with a reference image',
    'Expected Result': 'feature = ai_background, ai_expand (with expand_ratio), ai_replace\nStep 3: replace_mode = prompt\nStep 4: replace_mode = ref_image',
    Notes: 'AI Scene and Image Fusion are no longer offered on iOS (KC code docs).',
  },
  'TC-048': {
    Action: '1. In AI Art generate with a style of the 「Realistic Art」 category\n2. Generate with a style of 「Artistic Art」\n3. Generate with a style of 「Character」\n4. Generate with a style of 「Fantasy 3D」',
    'Expected Result': '「ArtisticAvatar_Result_Generate」 used_styles = [$style_id], from\ncategory = realistic_art, artistic_art, character, fantasy_3D, one per step',
    'Spec Ref': 'R-208',
    Notes: 'AI Sketch, AI Anime and AI Cartoon are these AI Art categories now. Whether GenAI_Feature_Generate also applies waits for KC #c1ca54406085.',
  },
  'TC-049': {
    Precondition: pre('Pro+ user with credits (「Debug Subscription Plan」 = Pro+)'),
    Action: '1. In AI Enhance › 「Advanced」 enhance a photo\n2. Save the result', 'Spec Ref': 'R-173, R-174, R-216', Notes: 'On iOS 「Advanced」 is for Pro+ only.',
  },
  'TC-050': {
    Action: '1. Open Cinematic Reel Creator from the 「AI Videos」 tab\n2. Generate a reel\n3. Generate again with the previous images applied\n4. Save the reel',
    'Expected Result': '「GenAI_Feature_Generate」 feature = cinematic_reel_creator, from = AIVideo\nStep 2: is_previous_images_applied = false\nStep 3: is_previous_images_applied = true\nStep 4: 「GenAI_Result_Save」 feature = cinematic_reel_creator',
    Notes: 'Step 3 only if the build offers the previous images again.',
  },
  'TC-051': { Action: '1. Open AI Replace from the AI-tool grid on Home and go back\n2. Open it again from the 「AI Photos」 tab\n3. Generate' },
  'TC-052': { Notes: 'nsfw_failed is not forced: reported when the server returns it.' },
  'TC-053': { Precondition: pre('Free user with credits (「Debug Subscription Plan」 = Free)', 'An AI Replace result made with a prompt and one made with a reference image'), Notes: 'KC code docs: Replace_GenerateMore_Generate is defined on iOS but no call was found.' },
  'TC-060': { Action: '1. Open Image to Video from the AI-tool grid on Home\n2. Generate one solo photo, standard quality, with a style\n3. Save the video', Notes: 'Q-9: KC code docs say iOS sends duration with an 「s」 suffix. The spec notes that iOS sends the server\'s model parameter in model, not the CMS GUID.' },
  'TC-061': { Notes: 'The start and end photo mode is offered with Custom only.' },
  'TC-070': { Action: '1. Open AI Edit Agent from the AI-tool grid on Home\n2. From the top banner\n3. From the 「AI Photos」 tab\n4. From the edit room\n5. From My Artwork', Notes: 'The top banner step needs an AI Edit Agent banner on the Launcher.' },
  'TC-071': { Notes: 'image_tag_used is not ticked for iOS in the sheet, but the KC lists it for both platforms and iOS code sends it.' },
  'TC-078': { Notes: 'One-way state: run after every row needing free chats (TC-071–TC-077). Clear UUID on the credit debug page gives a fresh free user.' },
  'TC-079': { Precondition: pre('Free user with free chats used and fewer credits than a request costs (「Debug Subscription Plan」 = Free)'), Notes: 'Clear UUID on the credit debug page gives a free user with 0 credits.' },
  'TC-080': {
    Precondition: pre('Pro user (「Debug Subscription Plan」 = Pro) who has used the 10 free chats of the day'),
    'Expected Result': '「AIEditAgent_Dialog_Appear」 trigger_source = pro_user_free_chats_exhausted\n「AIEditAgent_Dialog_Click」 the same trigger_source, cta_type = the button tapped',
    Action: '1. Send another request\n2. Tap a button of the dialog', 'Spec Ref': 'R-006, R-188, R-189', Notes: '',
  },
  'TC-081': { Notes: 'Installing PowerDirector from the App Store is free; ask before installing.' },
  'TC-090': {
    Action: '1. Import a photo with a face and sky into the edit room\n2. Tap each tab: Quick Actions, Edit, Enhance, Portrait, Effects',
    'Expected Result': '「Photo_User_Import」 user_photo_background = indoor / outdoor, user_photo_potrait = single / multiple / others\n「Photo_Tab_Appear」 tab = Edit / Enhance / Portrait / Effect\n「Photo_Tab_Click」 tab = each tab tapped',
    'Spec Ref': 'R-204, R-200, R-201',
    Notes: 'KC code docs: iOS sends user_photo_portrait (Q-5) and 「mulitple」 for several faces. The spec lists no tab value for Quick Actions; record what is sent.',
  },
  'TC-091': {
    Precondition: pre('Pro+ user with credits (「Debug Subscription Plan」 = Pro+)'),
    Action: '1. Open Cutout and apply it\n2. Apply AI Enhance on 「Standard」 (General, then Portrait)\n3. Apply AI Enhance on 「Advanced」\n4. Open AI Exposure in Adjustments › Light\n5. Remove a large object in AI Removal with 「Generative AI」 on\n6. Apply a custom filter\n7. Use subject detection in Adjustments',
    'Expected Result': '「Photo_Feature_Appear」 feature = cutout_cut, ai_enhance, ai_exposure, ai_removal_gai\n「Photo_Feature_Apply」 feature = cutout_cut, custom_filter, subject_detection\nSteps 2–3: 「Photo_Feature_Apply」 is sent twice per enhance, feature = ai_enhance and feature = the scenario (std_general / std_portrait / advanced_*)',
    Notes: 'KC #762cb24496bc (open) is about cutout on Android only.',
  },
  'TC-093': { Action: '1. Apply quick actions (Auto, Subject, Retouch, Background, Presets) and a filter\n2. Save the photo', 'Expected Result': '「Photo_Result_Save」 used_features = [the features used] incl. quick_action_auto / _subject / _retouch / _background / _presets\nused_quick_action_* and used_filters = the ids used', Notes: 'Quick actions 「Sky」 and 「Wire」 only when the photo gets them.' },
  'TC-094': {
    Precondition: pre(FREE),
    'Expected Result': 'Step 1: 「SavePage_Media_Appear」 social_media = each icon shown (instagram / facebook / X / line / snapchat / tiktok / threads / pinterest / more)\nStep 2: 「SavePage_Media_Tap」 once\nStep 3: 「Photo_Feature_Click」 feature = save_page_2video',
    'Spec Ref': 'R-125, R-126, R-202', Notes: 'Not ticked for iOS in the sheet, but the KC lists the events for both platforms and iOS code sends them.',
  },
  'TC-095': { Notes: 'KC code docs did not find this event on iOS; Image to Video sends ImageToVideo_Reuse_Click.' },
  'TC-101': {
    Action: '1. In Swipe Collage use stickers, a frame, a texture background, AI Enhance and AI Removal, over two pages\n2. Save both pages\n3. Do it again with a solid background',
    'Expected Result': '「SwipeCollage_Result_Save」 used_feature = stickers, frame, ai_enhance / ai_enhance_advanced, ai_removal / ai_removal_gai as used\nused_background = texture_background, then solid_background\nused_stickers = [$sticker_id]\nratio = $ratio, pages = 2 (the pages saved), style = $style_id of the template opened first',
    Notes: 'RD ticked for iOS in the sheet, but KC code docs did not find the event on iOS. Blocked when the build has no Swipe Collage.',
  },
  'TC-110': { 'Expected Result': '「Camera_Shutter_Tap」 once\n「Camera_Result_Save」 used_features, used_filters, used_makeup_* ids\nNo 「Photo_Result_Save」 (iOS sends Camera_Result_Save only)' },
  'TC-111': { Action: '1. Open video editing from a video result\n2. Add a sticker, text and music\n3. Save a 5-second video', Notes: 'RD ticked for iOS in the sheet, but KC code docs did not find the two events on iOS.' },
  'TC-130': {
    Action: '1. Open the Premium page from the Launcher Premium icon\n2. From Settings\n3. From Mine › credits\n4. From the credit shop\n5. From the media picker banner',
    'Expected Result': '「Monetize_Subscription_Appear」 room = launcher, settings, mine_credit, creditshop, media_picker, with from, feature, sku as the spec lists\niap_layout = one of the iOS layouts of R-101\nis_no_credit, review_version and is_block_screenshot carry a listed value',
  },
  'TC-131': {
    Action: '1. In the edit room apply AI Removal and AI Enhance and tap save\n2. Apply a premium sticker and a premium filter and tap save',
    'Expected Result': '「Monetize_Subscription_Appear」 room = photo, feature = the feature, iap_trigger_by = Premium tag / Paid style applied / Try before buy dialog\nused_stickers / used_filters = the ids used',
  },
  'TC-134': { Action: '1. In Cinematic Reel Creator use a premium template\n2. Tap the button that opens the Premium page', 'Expected Result': '「Monetize_Subscription_Appear」 feature = cinematic_reel_creator', Notes: 'used_reel_creator is not implemented on iOS in the sheet.' },
  'TC-135': {
    Precondition: pre(FREE, 'App Store account without a subscription'),
    Action: '1. On the Premium page tap the yearly plan\n2. Cancel the App Store sheet', 'Spec Ref': 'R-102, R-103',
    'Expected Result': '「Monetize_Subscription_Buy」 sku = $sku_id, trial = true / false, with the page\'s room, from and feature\n「Monetize_Subscription_Pay」 status = failed, error = cancel',
    Notes: 'REQ-003: on iOS a subscription stops at the App Store sheet, never confirm it.',
  },
  'TC-140': {
    Action: '1. Open a one-time pack page (e.g. Image to Video pack)\n2. Tap buy\n3. Cancel the App Store sheet\n4. Buy it',
    Notes: 'REQ-003: IAP packs may be bought; tell the user the item and price before the final tap.',
  },
  'TC-141': { Notes: 'REQ-003: credits may be bought; tell the user the pack and price before the final tap. from = $feature_name is not ticked for iOS in the sheet, but the KC lists it for both platforms. Q-8: from Mine iOS sent mine_credit.' },
  'TC-150': { Precondition: pre(PLUS), Action: '1. Open the VIP Benefit page on the 「Mine」 tab\n2. Scroll to the bottom\n3. Tap a feature\'s media\n4. Tap 「View more」 under it', Notes: 'On iOS only Pro+ users see the VIP Benefit page.' },
  'TC-151': { Precondition: pre(PLUS), 'Expected Result': '「Monetize_Credit_Appear」 from = vip_benefit_page\n「AIEditAgent_Entry_Appear」 from = vip_benefit_page' },
  'TC-161': { Precondition: pre('Free user with credits (「Debug Subscription Plan」 = Free)', HALLOWEEN), Notes: `${NOT_LIVE} KC code docs: iOS names the events TrickOrTreat_MainPage_* (Q-5).` },
  'TC-162': { Precondition: pre('Free user, signed out'), Action: 'Sign in from Settings', Notes: 'The user signs in (never the agent). KC code docs: iOS sends Account_Signin_Success (Q-5). from = launcher_reinstall needs a reinstall while signed in: not reached.' },
  'TC-163': { Precondition: pre(AS_SYS), 'Expected Result': 'Events the app sends that the spec lacks are listed for PM (e.g. 「ImageToVideo_Reuse_Click」, 「VideoTransfer_Pack_Generate」, 「AIHeadshotV3_Generate_Status」)', Action: '1. Relaunch the app\n2. Read the events of the whole run', Notes: 'Information, not a failure.' },
};
const FREE_CR = 'Free user with credits (「Debug Subscription Plan」 = Free)';
const adapt = (p: string) => p.replace('Free user (「Set to subscriber」 OFF)', FREE).replace(/^1\. Free user with credits$/m, `1. ${FREE_CR}`)
  .replace(/Free user with free chats left/, 'Free user with free chats left (「Debug Subscription Plan」 = Free)').replace(/Free user who has used 3 free chats/, 'Free user who has used 3 free chats (「Debug Subscription Plan」 = Free)')
  .replace('「Test server」 ON, log capture running', LOG);
const row = (ID: string, Section: string, Precondition: string, Action: string, expected: string, Priority: string, ref: string, Notes = ''): Row => ({ ID, Section, Precondition, Action, 'Expected Result': expected, Priority, 'Spec Ref': ref, Notes });
// iOS-only rows, each placed after the row named (TC-022, 055, 137, 138 are numbers the Android table retired for removed features; here they are iOS rows).
const added: Record<string, Row[]> = {
  'TC-021': [row('TC-022', 'Launcher', pre(FREE, HALLOWEEN), 'Drag the Launcher floating button to another place', '「Launcher_FloatingButton_Drag」 once per drag', 'P3', 'R-161', NOT_LIVE)],
  'TC-054': [row('TC-055', 'GenAI features', pre(FREE_CR), '1. Generate AI Face Swap on a one-face photo with a template\n2. Generate on a two-face photo with a custom face\n3. Save both results', '「FaceSwap_Result_Generate」 used_styles = [$style_id], then custom\nface = 1, then 2\nfree_quantity = true / false and from as the entry used\nStep 3: 「FaceSwap_Result_Save」 used_styles and face as generated', 'P2', 'R-210, R-211', 'KC code docs: iOS sends the names as Faceswap_Result_* (Q-5).')],
  'TC-080': [row('TC-168', 'AI Edit Agent', pre('Pro+ user (「Debug Subscription Plan」 = Pro+) who has used the 30 free chats of the day'), '1. Send another request\n2. Tap a button of the dialog', '「AIEditAgent_Dialog_Appear」 trigger_source = pro_plus_user_free_chats_exhausted\n「AIEditAgent_Dialog_Click」 the same trigger_source, cta_type = the button tapped', 'P2', 'R-006, R-188, R-189', 'The dialog itself says the server is busy.')],
  'TC-092': [row('TC-167', 'Edit room', pre(PLUS), '1. Open AI Enhance on 「Advanced」\n2. Open AI Removal\n3. Turn 「Generative AI」 off\n4. Turn it on', 'Step 1: 「Photo_Feature_Appear」 feature = ai_enhance_pro_plus\nStep 3: 「Photo_Feature_Click」 feature = gai_removal_pro_off\nStep 4: 「Photo_Feature_Click」 feature = gai_removal_pro_on', 'P1', 'R-197, R-202', 'iOS only.')],
  'TC-094': [row('TC-170', 'Edit room', pre(FREE), '1. With PowerDirector not installed, save a photo\n2. Tap the PowerDirector promotion on the save page\n3. Install PowerDirector\n4. Save a photo again', 'Step 2: 「SavePage_Xpromo_Tap」 pdrm_install = false\nStep 4: 「SavePage_Xpromo_Appear」 pdrm_install = true', 'P3', 'R-127, R-128', 'Not ticked for iOS in the sheet, but iOS code sends both, with 1 / 0 (Q-9). The spec leaves the param name of the Tap event open. Ask before installing.')],
  'TC-110': [row('TC-169', 'Camera, Video and ID Photo', pre(FREE), '1. Open Camera and apply an AR sticker\n2. Take a photo and save it', '「Camera_Result_Save」 used_features includes ar_sticker\nused_arsticker = $arsticker_id', 'P3', 'R-229', 'iOS only.')],
  'TC-130': [
    row('TC-165', 'Subscription', pre(PRO), '1. In AI Enhance › 「Advanced」 tap 「Enhance」 and open the Premium page\n2. In AI Removal turn 「Generative AI」 on and open the Premium page', '「Monetize_Subscription_Appear」 iap_layout = pro_upgrade_pro_plus\nStep 1: feature = ai_enhance_pro_plus\nStep 2: feature = ai_removal_gai', 'P1', 'R-006, R-101', 'Step 1: the first tap ever shows an upgrade dialog first.'),
    row('TC-166', 'Subscription', pre('Free user (「Debug Subscription Plan」 = Free)', 'A sale campaign is live'), '1. On the Launcher open any page and close it, until the sale interstitial shows\n2. Tap its buy button', '「Monetize_Subscription_Appear」 feature = sale_promo_popup, sku = the sale\'s $sku_id', 'P1', 'R-101', 'Q-6: 20.16.7 sent iap_layout = campaign_sale here.'),
  ],
  'TC-135': [
    row('TC-137', 'Subscription', pre(FREE), '1. Open the Premium page and tap its close button\n2. Tap the main button of the 「Wait, don\'t leave」 dialog\n3. Cancel the App Store sheet', 'Step 1: 「Monetize_IAPDialog_Appear」 dialog_layout = wait_dont_leave_202605 where the offer runs, else wait_dont_leave_202508\nStep 2: 「Monetize_IAPDialog_Click」 the same dialog_layout, button = claim for the offer, else continue', 'P1', 'R-108, R-109', 'Stop at the App Store sheet (REQ-003).'),
    row('TC-138', 'Subscription', pre(FREE), '1. In a region without the offer, open the Premium page and tap its close button\n2. Tap the subscribe button of the text dialog\n3. Cancel the App Store sheet', 'Step 1: 「Monetize_DontLeave_Appear」 sku = $sku_id\nStep 2: 「Monetize_DontLeave_Click」 sku = $sku_id, click = [subscribe]', 'P2', 'R-110, R-111', 'Q-3: KC code docs found no call on iOS.'),
  ],
};
const rows: Row[] = [];
for (const a of android) {
  if (!dropped.has(a.ID)) {
    const s = set[a.ID] ?? {};
    const r: Row = { ...a, Precondition: adapt(a.Precondition), Notes: '', ...s };
    if (!/log capture/.test(r.Precondition)) r.Precondition = pre(...r.Precondition.split('\n').map(x => x.replace(/^\d+\. /, '')));
    r.Section = r.Section.replace('Subscription (Free user)', 'Subscription').replace('Premium user', 'Pro+ user').replace('Swipe Collage, Collage and Batch Edit', 'Swipe Collage and Collage').replace('My Artwork', 'Edit room');
    if (a.ID === 'TC-036') r.Notes = 'One generate per feature: ai_creative_studio, ai_try_on, character_motion_swap, image_to_video.';
    rows.push({ ...r, Change: 'new', 'Change Reason': 'REQ-024: first iOS table, from the Android row read against iOS' });
  }
  for (const n of added[a.ID] ?? []) rows.push({ ...n, Change: 'new', 'Change Reason': 'REQ-024: iOS-only case' });
}
for (const id of Object.keys(set)) if (!rows.some(r => r.ID === id)) throw new Error(`override for a missing row ${id}`);
for (const r of rows) for (const w of ['Set to subscriber', 'Test server', 'PHD-A', 'logcat', 'Google Play', 'APK', 'Force show', 'Android'])
  if ([r.Precondition, r.Action, r['Expected Result']].join(' ').includes(w)) throw new Error(`${r.ID} still says 「${w}」`);
writeFileSync(`${D}/draft.csv`, '\uFEFF' + writeRecords(cols, rows).replace(/^\uFEFF+/, ''));

// ---- requirements -----------------------------------------------------------------------------------------------
type V = { raw: string; note?: string; flags?: Record<string, boolean> };
type P = { name: string; sameAs?: string; values: V[] };
type E = { name: string; tab: string; row: number; flags?: Record<string, boolean>; params: P[] };
const { events } = JSON.parse(readFileSync(`${F}/specs/2026-12-29/extracted/events.json`, 'utf8')) as { events: E[] };
const ids: Record<string, string> = {};
for (const m of readFileSync(`${F}/android/requirements.md`, 'utf8').matchAll(/^- (R-[12]\d\d) \[Sheet: [^\]]*\] 「([A-Za-z0-9_]+)」 is sent/gm)) ids[m[2]] ??= m[1];
// Values the sheet gives to Android only, and values struck out or moved off iOS.
const androidLayouts = /^(us\d|mimic_|2026_layout_test|2026_pricing_test|original_2025|campaign_sale)/;
const retired: Record<string, string[]> = {
  'Monetize_Subscription_Appear.feature': ['camera'], 'Monetize_Subscription_Appear.iap_banner': ['$style_id'], 'Photo_Result_Save.used_removal': ['auto_object'],
  'GenAI_Feature_Generate.feature': ['ai_scene', 'image_fusion', 'ai_hair_color'],
};
const tested = /^(SavePage_|Monetize_Credit_Appear)/; // not ticked for iOS, yet the KC lists them and iOS code sends them
const notFor: Record<string, string> = {
  Monetize_Trial_Pay: 'sent only when a user still pays after a 7-day trial; no subscription is bought on iOS (REQ-003)',
  Launcher_ContentDialog_Appear: 'the Launcher content dialog was removed from iOS in 20.16.7 [KB: KP-210]',
  Launcher_ContentDialog_Try: 'the Launcher content dialog was removed from iOS in 20.16.7 [KB: KP-210]',
  Launcher_ContentDialog_CTAtap: 'the Launcher content dialog was removed from iOS in 20.16.7 [KB: KP-210]',
  Launcher_EventPage_Appear: 'the PM no longer tracks the event page (KC #ece05a864a80, comment of 2026-12-23)',
  RatingDialog_Appear: 'not ticked for iOS in the sheet; iOS has no rating dialog (KC code docs)',
  RatingDialog_Tap: 'not ticked for iOS in the sheet; iOS has no rating dialog (KC code docs)',
  RatingDialog_ResponseFeedback: 'not ticked for iOS in the sheet; iOS has no rating dialog (KC code docs)',
  SwipeCollage_Room_Appear: 'not ticked for iOS in the sheet, not found in iOS code (KC code docs); Q-11',
};
for (const n of ['SwipeCollage_Content_Appear', 'SwipeCollage_Content_Tap']) notFor[n] = notFor.SwipeCollage_Room_Appear;
for (const n of ['Artwork_FeatureList_Open', 'Artwork_FeatureList_Select', 'Artwork_Result_Save', 'BatchEdit_Room_Appear', 'BatchEdit_Feature_Appear', 'BatchEdit_Feature_Apply', 'BatchEdit_Result_Save'])
  notFor[n] = 'the sheet\'s tab has Android columns only, not found in iOS code (KC code docs); Q-11';
const extra: Record<string, string> = {
  Monetize_Subscription_Appear: 'iOS has two paid tiers, so the Pro+ values and layouts apply (REQ-002).',
  Launcher_Shortcut_Appear: 'KC #446fbc9af5cf: the feature name (AI Removal → object_removal).',
  Launcher_Shortcut_Tap: 'KC #446fbc9af5cf: the feature name, the same value as on Appear.',
  GenAI_Feature_Generate: 'With several entries used, from is the last one. mode: iOS records move / mix mode (Q-7). KC #cb1553424801: a Custom style carries the model version picked.',
  Photo_Feature_Apply: 'Applying an AI Enhance scenario sends two events: ai_enhance and the scenario.',
  Camera_Result_Save: 'iOS sends this event only, no Photo_Result_Save.',
  ImageToVideo_Result_Generate: 'model: iOS sends the server\'s model parameter.',
  Launcher_CollectionPage_Tap: 'style only for an item opened into a large preview.',
  SavePage_Xpromo_Tap: 'The spec leaves the param name open; iOS code uses pdrm_install.',
};
const used = new Map<string, string[]>();
for (const r of rows) for (const id of r['Spec Ref'].match(/R-\d{3}/g) ?? []) used.set(id, [...(used.get(id) ?? []), r.ID]);
const main: string[] = [], not: string[] = [], rest: string[] = [];
let seen = new Set<string>();
for (const e of events) {
  if (seen.has(e.name)) continue; seen.add(e.name);
  const more = events.filter(x => x.name === e.name).slice(1).flatMap(x => x.params);
  const out: string[] = [], skipped: string[][] = [];
  const merged = new Map<string, P>();
  for (const p of [...e.params, ...more]) { const m = merged.get(p.name); if (m) m.values = [...m.values, ...p.values]; else merged.set(p.name, { ...p, values: [...p.values] }); }
  for (const p of merged.values()) {
    if (/^\(same_as/.test(p.name)) continue;
    const drag = e.name === 'Launcher_FloatingButton_Drag'; if (drag) continue;
    const ok: string[] = [];
    for (const v of p.values) {
      const key = `${e.name}.${p.name}`;
      const raw = key === 'Launcher_CollectionPage_Tap.style' ? '$style_id' : v.raw.replace(/\s*\n\s*/g, ' ');
      const kept = key === 'Monetize_Subscription_Appear.feature' && v.raw === '$feature_name'; // the KC lists it for both platforms
      const why = notFor[e.name] || kept ? '' : retired[key]?.includes(v.raw) ? 'retired or not offered on iOS' : p.name === 'iap_layout' && androidLayouts.test(v.raw) ? 'Android only'
        : p.name === 'error' && v.raw === '$error_code' ? 'Android only' : v.flags && 'iosRd' in v.flags && !v.flags.iosRd && !tested.test(e.name) && p.name !== 'image_tag_used' && !(e.name === 'Monetize_Credit_Appear') ? 'not ticked for iOS'
        : v.flags && !('iosRd' in v.flags) && v.flags.andRd === false ? 'not ticked on any platform' : '';
      if (why) skipped.push([p.name, why, raw]); else if (!ok.includes(raw)) ok.push(raw);
    }
    const same = p.sameAs ? `same as 「${p.sameAs}」` : '';
    if (ok.length || same || !p.values.length) out.push(`${p.name === '(no name)' ? (e.name === 'SavePage_Xpromo_Tap' ? 'pdrm_install' : '(no name)') : p.name}${ok.length || same ? ` = ${[same, ...ok].filter(Boolean).join(' / ')}` : ''}`);
  }
  const f = e.flags ?? {};
  const tick = !('iosRd' in f) ? 'the sheet has no iOS tick' : !f.iosRd ? 'not ticked for iOS in the sheet, sent by iOS code' : f.iosQa ? 'regression' : 'pending QA';
  const id = ids[e.name] ?? ({ SwipeCollage_Content_Appear: 'R-908', SwipeCollage_Content_Tap: 'R-910' } as Record<string, string>)[e.name];
  if (!id) throw new Error(`no requirement id for ${e.name}`);
  const text = `- ${id} [Sheet: ${e.tab} row ${e.row}; KC: PM event spec] 「${e.name}」 is sent to UMA (and Mixpanel until 2026-12-31) with ${out.length ? out.join('; ') : 'no params'}. iOS: ${tick}.${extra[e.name] ? ' ' + extra[e.name] : ''}`;
  if (notFor[e.name]) not.push(`${text.replace(/iOS: not ticked[^.]*\. ?/, '').trim()} — NOT TESTABLE: ${notFor[e.name]}`);
  else { main.push(text); if (!used.has(id)) throw new Error(`${id} ${e.name} has no row`); if (skipped.length) {
    const g = new Map<string, string[]>();
    for (const [p, why, raw] of skipped) g.set(`${p}|${why}`, [...(g.get(`${p}|${why}`) ?? []), raw]);
    rest.push(`${e.name}: ${[...g].map(([k, v]) => `${k.split('|')[0]} = ${v.join(' / ')} (${k.split('|')[1]})`).join('; ')}`);
  } }
}
rest.forEach((t, i) => not.push(`- R-${911 + i} [Sheet: iOS ticks and notes] 「${t.replace(': ', '」 ')} — NOT TESTABLE: not for iOS; recorded as not implemented, never as a failure.`));
not.push(`- R-${911 + rest.length} [Req: REQ-003] Values only a completed subscription produces: 「Monetize_Subscription_Pay」 status = succeed; dialog_layout = congrats_video_202508 with button = ai_removal / image_to_video; feature = vip_renew_offer and iap_layout = renew_offer_202607 (a cancelled plan near its end) — NOT TESTABLE: on iOS a subscription stops at the App Store sheet.`);

const hiddenGrid = main.map(l => l.match(/R-\d{3}/)![0]).map(id => `| ${id} | The event is sent in the background: nothing on screen shows it or its params | The 「[Mixpanel] Log: <Event>」 lines of the iPhone system log (UMA: Q-1) | ${used.get(id)!.join(', ')} |`);
writeFileSync(`${D}/requirements.md`, `# Event tracking (Mixpanel / UMA) — requirements (ios)
Spec: PHDM-Event-2026-NEW.xlsx, the sheet's final snapshot (specs/2026-12-29), and the PM event specs of the PHDM Knowledge Center (photodirector_mobile/product-rules/event-index.md and its event-monetize, -launcher, -genai, -photo, -creative and -reference pages, updated 2026-12-31). Where the two differ, the Knowledge Center (KC) wins.

How to read: each event requirement lists the params and values that apply to iOS. The KC pages carry no platform ticks, so
iOS comes from the sheet's iOS columns and notes. 「KC code docs」 are the KC's derived pages on what the code does now:
they show where to look, they are not acceptance criteria. Requirement numbers match the Android table's for the same event.

## Capture and sinks
- R-001 [Req: REQ-004] Every event the app sends goes to UMA with the same name and the same params as to Mixpanel, in both directions; UMA is the verdict sink, Mixpanel is compared until 2026-12-31 (Q-1).
- R-002 [Sheet: README / naming rule] Every event name follows the rule 「^(_?[A-Z][a-zA-Z0-9]+){3}$」 (three capitalised words joined by underscores).
- R-003 [Sheet: all tabs] Every param of every event is readable, named in snake_case as the spec lists it; a param the spec does not list for that event is a finding.
- R-004 [Sheet: User Properties row 4] Every event carries \`subscription_plan\` = 「free」 for a free user and 「paid」 for a subscriber.
- R-005 [Sheet: User Properties rows 5–9] The user properties \`subscription_paid_plan\` (free / trial / pro / pro_plus), \`appearance_mode\`, \`zoom_mode\`, \`image_quality\`, \`push_authorized\` and \`current_chats\` carry the user's current state (Q-2).
- R-006 [Req: REQ-002; KB: KP-013] iOS has two paid tiers, Pro and Pro+: each tier's own values (\`pro_user_*\`, \`pro_plus_user_*\`, \`pro_upgrade_pro_plus\`, \`ai_enhance_pro_plus\`) are sent for that tier.
- R-007 [Req: REQ-001, REQ-024] Every event, param and value of the spec that applies to iOS is observed in a journey of this table, pending QA values first.
- R-008 [KB: KP-199] The Mixpanel events are in the iPhone system log (process photodirector) as 「[Mixpanel] Log: <Event> { … }」, read right after each row: the buffer holds about 10 000 lines and each read empties it.

## Events (sheet order)
${main.join('\n')}

## Not for iOS
${not.join('\n')}

## Open questions
- Q-1 Where does the iPhone log show the events sent to UMA? Only the 「[Mixpanel] Log:」 lines are known, and Mixpanel ends on 2026-12-31. Assumption: until RD names the UMA line or switch, a row is scored on its Mixpanel line and UMA is reported as not observed. R-001, R-008, TC-001.
- Q-2 Where does the iPhone log show the user properties (appearance_mode, push_authorized, subscription_paid_plan …)? Assumption: they are set on the Mixpanel profile; not observed if the log never shows them. R-005, TC-003.
- Q-3 Does the text version of the 「Wait, don't leave」 dialog still show on iOS, and does it send Monetize_DontLeave_*? The sheet ticks both events, but KC code docs found no call. Assumption: it shows only where the offer does not run. R-110, R-111, TC-138.
- Q-4 Where do the promotions of VividAI, VividCut and Promeo (Promote_App_Appear / _Tap) show on iOS? Assumption: on the Launcher, Mine or Settings; not reached if none shows. R-123, R-124, TC-027.
- Q-5 [PM] In PhotoDirector iOS some event names differ from the event spec: Faceswap_Result_Generate / _Save (spec FaceSwap_Result_*), Account_Signin_Success (spec Account_SignIn_success), OpenIntro_UpgradeVideo_Appear / _Click (spec OpenIntro_upgradevideo_*), TrickOrTreat_MainPage_Result / _Tap (spec TrickOrTreat_Result / _Tap), and the param user_photo_portrait (spec user_photo_potrait). Should the app follow the spec, or should the spec take the app's names?
- Q-6 [PM] In PhotoDirector iOS the sale interstitial sends Monetize_Subscription_Appear with iap_layout = campaign_sale, which the event spec marks as Android only. Is campaign_sale also right for iOS, or should iOS send another layout there?
- Q-7 [PM] For Character Motion Swap and AI Video Try-On the event spec lists mode = keep_the_photo_background / keep_the_video_background and notes that iOS records move / mix mode. Which exact values should iOS send?
- Q-8 [PM] On iOS, opening the credit purchase page from Mine sends the Monetize_Credit events with from = mine_credit, which the event spec does not list (it has the feature name, summer_sale_2025 and vip_benefit_page). Should mine_credit be added to the spec?
- Q-9 [PM] iOS sends some values in another format than the event spec: Image to Video duration with an 「s」 suffix (spec 5.0) and pdrm_install as 1 / 0 (spec true / false). Should iOS change to the spec's format, or are both accepted?
- Q-10 [PM] The event spec lists category_view_all on Launcher_SeasonalBanner_Appear, while iOS sends it on Launcher_SeasonalBanner_Tap when 「View all」 is tapped. Which event should carry it?
- Q-11 [PM] The events of Batch Editing (BatchEdit_*), of the My Artwork category list and save (Artwork_FeatureList_*, Artwork_Result_Save) and of the Swipe Collage room and templates (SwipeCollage_Room_Appear, SwipeCollage_Content_*) have no iOS tick in the sheet, and the Knowledge Center does not say which platform they are for. Does PhotoDirector iOS have to send them, and from which version?

## Added 2026-12-31 — coverage passes and standing inputs
### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-006 | The tier's own values are only in the event, not on screen | The 「[Mixpanel] Log: <Event>」 lines of the iPhone system log (UMA: Q-1) | ${used.get('R-006')!.join(', ')} |
${hiddenGrid.join('\n')}

### Variants

| Requirement | Variant | Rows |
|---|---|---|
| R-004 | Free | TC-002 |
| R-004 | Pro and Pro+ (paid) | TC-002 |
| R-005 | Free | TC-003 |
| R-005 | Pro | TC-003 |
| R-005 | Pro+ | TC-003 |
| R-006 | Free | TC-130, TC-078 |
| R-006 | Pro | TC-165, TC-080 |
| R-006 | Pro+ | TC-168 |
| R-101 | Free | TC-130, TC-131, TC-166 |
| R-101 | Pro | TC-165 |
| R-101 | Pro+ | n/a (a Pro+ user meets no Premium page; the renew offer needs a cancelled subscription, REQ-003) |

### Domain rules

| Entry | Requirements |
|---|---|
| KP-013 | R-006 |
| KP-016 | R-208, R-210 |
| KP-199 | R-008 |
| KP-200 | R-001 |
| KP-031 | n/a (feature behaviour, not an event the spec lists) |
| KP-127 | n/a (feature behaviour, not an event the spec lists) |
| KP-128 | n/a (feature behaviour, not an event the spec lists) |

## Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-007 |
| REQ-002 | R-006 |
| REQ-004 | R-001 |
| REQ-024 | R-007; this draft |
`);
console.log(`${rows.length} rows, ${main.length} events tested, ${not.length} not for iOS`);
