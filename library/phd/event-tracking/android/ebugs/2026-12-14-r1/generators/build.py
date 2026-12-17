"""Build the eBug drafts of event-tracking Android run 2026-12-14-r1 (phase R1, PhotoDirector 20.19.5 build 90201950).

Usage: python build.py   (from any folder; paths are found from this file)
Writes ../20261214_eBug_drafts_Event-Tracking-R1_20.19.5.md and its _images/<NN>_<ISS>/ folders: each entry's
screenshots (converted to JPEG from the run's screenshots/, local only) and its log excerpt (UMA lines of the
failure's time window, via excerpt.py, scrubbed). Logs themselves stay in the run folder, out of git.
"""
import os, shutil, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from excerpt import excerpt  # noqa: E402

BATCH = os.path.dirname(HERE)
RUN = os.path.normpath(os.path.join(BATCH, '..', '..', 'runs', '2026-12-14-r1'))
VER = '20.19.5'
DATE = '20261214'
NAME = f'{DATE}_eBug_drafts_Event-Tracking-R1_{VER}'
IMGROOT = os.path.join(BATCH, NAME + '_images')
SHEET = 'https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w'
DEVICE = 'Device: Samsung Galaxy S23 (SM-S9110) / Android 16, Test Server, debug log on ([PHD-A] tags), {tier}'
D1, D2 = '2026-12-14', '2026-12-15'
LOGSTEP = 'Watch adb logcat filtered on [PHD-A][UMA]'

E = []  # entries in run order


def add(**k):
    E.append(k)


add(slug='launcher_shortcut_appear', tc='TC-010', sev='S3', tier='Free account',
    title='Launcher_Shortcut_Appear on launch lists shortcuts not shown and misses Batch_Editing',
    short='Launcher: Tracking: Launcher_Shortcut_Appear on launch lists hidden shortcuts, misses Batch_Editing',
    steps=[LOGSTEP, 'Force-stop PhotoDirector', 'Launch the APP again', 'Close any dialog on the Launcher', 'Look at page 1 of the shortcut grid', 'Check the result'],
    result='On launch Launcher_Shortcut_Appear names 3 shortcuts not shown (e.g. Pet_Try-on) and omits Batch_Editing.',
    rzh='啟動時 Launcher_Shortcut_Appear 回報未顯示的捷徑，且漏掉 Batch_Editing。',
    expect='Launcher_Shortcut_Appear is sent once for each shortcut actually shown on the visible page of the grid.',
    ezh='應只對畫面上實際顯示的每個捷徑各送一次 Launcher_Shortcut_Appear。',
    spec=[('Launcher', 8, 'Launcher_Shortcut_Appear shortcut = $feature_name, the shortcut shown')],
    imgs=['tc010-top.png', 'tc010-shortcuts2.png'],
    logs=[(f'{D1} 14:18:20', f'{D1} 14:19:35', 'Launcher_Shortcut_Appear')],
    note='R-140 / TC-010. Page 1 shows Camera, AI Edit Agent, Image to Video, AI Creative Studio, Batch Editing, AI Removal, Swipe Collage, Reel Creator. The launch burst (14:18:26.514–.667) lists AI_Group_Shot, Character_Motion_Swap, Pet_Try-on (Pet Try-on is on neither page), repeats Camera / AI_Edit_Agent / AI_Group_Shot / Image_to_Video and sends AI_Removal / Swipe_Collage / Cinematic_Reel_Creator twice; no Batch_Editing. Scrolling back to the grid (14:19:22) and swiping to page 2 (14:19:29) send the right 8 each, so only the launch burst is wrong (stale CMS list before layout?). Mixpanel copies identical.')

add(slug='view_all_from', tc='TC-014', sev='S3', tier='Free account',
    title='Seasonal banner View all: from = seasonal_banner_view_more, and category_view_all sent on _Tap not _Appear',
    short='Launcher: Tracking: Seasonal banner View all sends from seasonal_banner_view_more, not seasonal_banner_view_all',
    steps=[LOGSTEP, 'Scroll the Launcher to the 「Christmas Collection」 seasonal banner', 'Tap 「View all」', 'Tap the 4th template card', 'Tap Generate', 'Check the result'],
    result='GenAI_Feature_Generate from the View all page sends from "seasonal_banner_view_more"; category_view_all rides on _Tap.',
    rzh='View all 頁生成的 from 為 seasonal_banner_view_more。',
    expect='from is "seasonal_banner_view_all", and category_view_all is sent on Launcher_SeasonalBanner_Appear as the sheet lists.',
    ezh='from 應為 seasonal_banner_view_all。',
    spec=[('GenAI', 60, 'GenAI_Feature_Generate from = seasonal_banner_view_all'), ('Launcher', 21, 'Launcher_SeasonalBanner_Appear category_view_all = $category_id')],
    imgs=['tc014-viewall.png', 'tc014-tpl.png'],
    logs=[(f'{D1} 14:24:15', f'{D1} 14:25:15', 'setCurFrom|Launcher_SeasonalBanner_Tap|Launcher_TrendingContentPage_Tap|GenAI_Feature_Generate')],
    note='R-14x / TC-014. [setCurFrom] from = seasonal_banner_view_more at 14:24:19; Launcher_SeasonalBanner_Tap {category_view_all:"3129"} (param not in the sheet for _Tap); no Launcher_SeasonalBanner_Appear carries category_view_all anywhere in the run (log-check). TrendingContentPage_Appear / _Tap pass. Also seen: is_customize "FALSE" upper case (entry 20). Mixpanel copies identical.')

add(slug='trendy_tap_missing', tc='TC-015', sev='S3', tier='Free account',
    title='Tapping a Launcher Trendy item sends no Launcher_Trendy_Tap',
    short='Launcher: Tracking: tapping a Trendy item sends no Launcher_Trendy_Tap',
    steps=[LOGSTEP, 'Scroll the Launcher to the Trendy items', 'Tap the 「ID Photo」 card', 'Tap Back', 'Tap the 「Christmas Collages」 card', 'Check the result'],
    result='Tapping either Trendy card sends no Launcher_Trendy_Tap and sets no from = Launcher_Trendy.',
    rzh='點 Trendy 卡片時沒有送出 Launcher_Trendy_Tap，也沒有 setCurFrom。',
    expect='Each Trendy tap sends Launcher_Trendy_Tap with the item style, and the feature opened reports from = Launcher_Trendy.',
    ezh='點 Trendy 應送 Launcher_Trendy_Tap（帶 style）。',
    spec=[('Launcher', 13, 'Launcher_Trendy_Tap style')],
    imgs=['tc015-trendy.png', 'tc015-opened2.png'],
    logs=[(f'{D1} 14:25:50', f'{D1} 14:26:45', '.')],
    note='R-14x / TC-015. Launcher_Trendy_Appear is sent for both items (launcher_banner_feature_IDphoto, launcher_banner_collage_christmas_202512). Tap 「ID Photo」 14:25:55: no tracking line at all (camera opens); tap 「Christmas Collages 🎄」 14:26:36: only Photo_Feature_Appear {feature:"collage"}. The excerpt is every [PHD-A] line of the window. Mixpanel identical.')

add(slug='content_dialog_from_empty', tc='TC-019', sev='S3', tier='Free account',
    title='Feature opened from the New Content dialog CTA reports from = "" instead of Launcher_ContentDialog',
    short='Launcher: Tracking: New Content dialog 「Try Now」 leads to GenAI_Feature_Generate with empty from',
    steps=[LOGSTEP, 'Force-stop PhotoDirector', 'Launch the APP again', 'Tap 「Try Now」 on the New Content dialog', 'Tap a Christmas template in AI Creative Studio', 'Tap Generate', 'Check the result'],
    result='GenAI_Feature_Generate for the template opened from the dialog CTA sends from "" (empty).',
    rzh='從新內容對話框 Try Now 進入後生成，GenAI_Feature_Generate 的 from 為空字串。',
    expect='GenAI_Feature_Generate sends from = "Launcher_ContentDialog" for a feature entered from the dialog.',
    ezh='從對話框進入時 from 應為 Launcher_ContentDialog。',
    spec=[('GenAI', 58, 'GenAI_Feature_Generate from = Launcher_ContentDialog')],
    imgs=['tc019-cta1.png', 'tc019-result.png'],
    logs=[(f'{D1} 14:10:30', f'{D1} 14:11:40', 'Launcher_ContentDialog|setCurFrom|GenAI_Feature_Generate')],
    note='R-14x / TC-019. Same in R0 (2026-12-14 11:5x, run 2026-12-14-s23-r0). Launcher_ContentDialog_Appear / _CTAtap pass. Generate 14:11:37: {feature:"ai_creative_studio", from:""}. The sticker room opened from the other tab carries no from param at all. Mixpanel identical.')

add(slug='aiphotos_feature_appear', tc='TC-032', sev='S3', tier='Free account',
    title='AI Photos: AIMagicStudio_Feature_Appear misses AI Group Shot, AI Try-On and AI Hair Color',
    short='AI Photos: Tracking: AIMagicStudio_Feature_Appear never sent for AI Group Shot, AI Try-On, AI Hair Color tiles',
    steps=[LOGSTEP, 'Tap the 「AI Photos」 tab', 'Scroll the tab to the bottom', 'Check the result'],
    result='AIMagicStudio_Feature_Appear is never sent for the AI Group Shot, AI Try-On and AI Hair Color tiles shown at open.',
    rzh='AI Group Shot、AI Try-On、AI Hair Color 未送 Feature_Appear。',
    expect='AIMagicStudio_Feature_Appear is sent with feature = <feature name> for every tile shown, these three included.',
    ezh='每個顯示的功能卡片都應送 AIMagicStudio_Feature_Appear（含這三個）。',
    spec=[('AI Magic Studio AI Video', 10, 'AIMagicStudio_Feature_Appear feature = $feature_name')],
    imgs=['tc032-aiphotos.png', 'tc032-aiphotos-bottom.png'],
    logs=[(f'{D1} 14:39:28', f'{D1} 14:40:05', 'AIMagicStudio_Feature_Appear')],
    note='R-1xx / TC-032. Sent: ai_magic_studio_tab, my_artwork, ai_creative_studio, ai_headshot, ai_hairstyle, artistic_avatar, glow_up, then on scroll ai_background, hair_volume, image_fusion, ai_replace, ai_expand, ai_scene. The three tiles are rows 1–2 of 「AI Portrait Styles」 (screenshot). Feature_Tap on them was not checked here. Mixpanel identical.')

add(slug='tryon_category_pet', tc='TC-042', sev='S3', tier='Free account',
    title='AI Try-On Pet & Doll: GenAI_Feature_Generate sends category "pet", not "pet&doll"',
    short='AI Try-On: Tracking: Pet & Doll style sends GenAI_Feature_Generate category "pet", not "pet&doll"',
    steps=[LOGSTEP, 'Tap the 「AI Photos」 tab', 'Tap 「AI Try-On」', 'Import a portrait photo', 'Tap the 「Pet & Doll」 category', 'Tap the 「Red Cap」 style', 'Tap Generate', 'Check the result'],
    result='GenAI_Feature_Generate sends category "pet" for a Pet & Doll style (its Generate_Status sends "pet & doll").',
    rzh='Pet & Doll 風格的 category 送成 pet，不是 pet&doll。',
    expect='GenAI_Feature_Generate sends category = "pet&doll" for a Pet & Doll style.',
    ezh='Pet & Doll 風格的 GenAI_Feature_Generate category 應為 pet&doll。',
    spec=[('GenAI', 40, 'GenAI_Feature_Generate category = pet&doll')],
    imgs=['tc042-pet.png', 'tc042-done.png'],
    logs=[(f'{D1} 15:02:05', f'{D1} 15:04:30', 'GenAI_Feature_Generate|AITryOn_Generate_Status')],
    note='R-10x / TC-042. Female / Male pass (category female, male). Pet: Generate 15:04:03 category "pet"; AITryOn_Generate_Status 15:04:25 category "pet & doll" (the sheet\'s value for the status event). Minor, same family: GenAI_Result_Save of a Custom upload carries no upload_apparel_photo_quantity though the sheet\'s Save row says Custom uploads return it. Mixpanel identical.')

add(slug='groupshot_no_style', tc='TC-046', sev='S3', tier='Free account',
    title='AI Group Shot: GenAI_Feature_Generate carries no style',
    short='AI Group Shot: Tracking: GenAI_Feature_Generate is sent without style',
    steps=[LOGSTEP, 'Tap the 「AI Photos」 tab', 'Tap 「AI Group Shot」', 'Tap a princess template', 'Import 2 photos', 'Tap 「Generate Image」', 'Check the result'],
    result='GenAI_Feature_Generate for ai_group_shot has no style param; the later GenAI_Result_Save does carry the style.',
    rzh='AI Group Shot 生成時 GenAI_Feature_Generate 沒有 style。',
    expect='GenAI_Feature_Generate for AI Group Shot carries style = the template\'s style id.',
    ezh='AI Group Shot 的 GenAI_Feature_Generate 應帶所選模板的 style。',
    spec=[('GenAI', 23, 'GenAI_Feature_Generate style = $style_id')],
    imgs=['f-TC-046-group2.png', 'f-TC-046-groupres2.png'],
    logs=[(f'{D2} 09:03:00', f'{D2} 09:05:00', 'GenAI_Feature_Generate|GenAI_Result_Save|Artwork_Result_Save')],
    note='R-10x / TC-046 (re-run in R1-f with bought credits). Generate 09:03:14 {feature:"ai_group_shot", is_customize:"FALSE", from:"AIPhoto"}; Result_Save 09:04:46 has style Style_2051_Groupshot_Halloween_Satin-Flash-Royalty_Gemini, so the id is known. Not reached in the row: AI Glow Up (VIP-only on Free), AI Face Swap (no entry on this build). Mixpanel identical.')

add(slug='expand_ratio_array', tc='TC-047', sev='S3', tier='Free account',
    title='AI Expand: expand_ratio sent as a JSON array string ["1_1"]',
    short='AI Expand: Tracking: GenAI_Feature_Generate expand_ratio is the array string ["1_1"], not 1_1',
    steps=[LOGSTEP, 'Tap the 「AI Photos」 tab', 'Tap 「AI Expand」', 'Import a photo', 'Tap 「Square」', 'Tap Generate', 'Check the result'],
    result='GenAI_Feature_Generate sends expand_ratio "[\\"1_1\\"]" (a JSON array as a string) for Square.',
    rzh='AI Expand 的 expand_ratio 送成陣列字串 ["1_1"]。',
    expect='expand_ratio is the plain size value, "1_1" for Square.',
    ezh='expand_ratio 應為單一值，正方形為 1_1。',
    spec=[('GenAI', 46, 'GenAI_Feature_Generate expand_ratio = [size]: original/ custom/ 1_1/ 2_3/ …')],
    imgs=['tc047-expand4.png'],
    logs=[(f'{D1} 15:33:15', f'{D1} 15:35:40', 'AIMagicStudio_Feature_Tap|GenAI_Feature_Generate|Photo_Feature_Apply')],
    note='R-10x / TC-047. The sheet cell is 「[size]」 with the list 「original/ custom/ 1_1/ 2_3/ …」 in its description; the brackets there mean the placeholder, and other single-value params are sent unbracketed. If RD reads 「[size]」 as an array this is a sheet question rather than a bug (reviewer). AI Background / AI Replace in the same row pass. Mixpanel identical.')

add(slug='enhance_advanced_no_result_save', tc='TC-049', sev='S3', tier='Premium (Set to subscriber ON)',
    title='AI Enhance Advanced: saving the result sends no GenAI_Result_Save',
    short='AI Enhance: Tracking: saving an Advanced result sends no GenAI_Result_Save ai_enhance_advanced',
    steps=[LOGSTEP, 'Tap the 「AI Enhance」 shortcut on the Launcher', 'Import a portrait photo', 'Tap 「Advanced」', 'Tap 「General」', 'Tap 「Enhance」', 'Tap ✓', 'Tap Save', 'Check the result'],
    result='The save of an AI Enhance Advanced result logs only Photo_Result_Save; no GenAI_Result_Save is sent.',
    rzh='儲存 Advanced 結果時沒有送 GenAI_Result_Save。',
    expect='Saving the result sends GenAI_Result_Save with feature = "ai_enhance_advanced".',
    ezh='儲存時應送 GenAI_Result_Save，feature = ai_enhance_advanced。',
    spec=[('GenAI', 71, 'GenAI_Result_Save feature = ai_enhance_advanced')],
    imgs=['tc049-result.png', 'tc049-save.png'],
    logs=[(f'{D1} 17:34:55', f'{D1} 17:37:40', 'GenAI_Feature_Generate|AIEnhanceAdvanced|Photo_Feature_Apply|Photo_Result_Save|GenAI_Result_Save')],
    note='R-10x / TC-049, R1-e on Premium (debug 「Set to subscriber」 ON; Advanced is Pro-only for Free). Generate 17:35:02 ai_enhance_advanced from "EditRoom" (entered from the Launcher shortcut; from noted only). Save 17:37:31 Photo_Result_Save {used_features:["ai_enhance"], used_enhance:["advanced_general"]}. Not tried: download from the Advanced history page. Mixpanel identical.')

add(slug='aiart_free_quantity', tc='TC-054', sev='S3', tier='Free account',
    title='AI Art: free_quantity is on ArtisticAvatar_Generate_Status instead of ArtisticAvatar_Result_Generate',
    short='AI Art: Tracking: ArtisticAvatar_Result_Generate has no free_quantity (sent on Generate_Status instead)',
    steps=[LOGSTEP, 'Tap the 「AI Photos」 tab', 'Tap 「AI Art」', 'Tap 「Female」', 'Tap the 「Cine Anime」 style', 'Import a portrait photo', 'Tap Generate', 'Check the result'],
    result='ArtisticAvatar_Result_Generate has no free_quantity (and adds image_number); free_quantity rides on Generate_Status.',
    rzh='Result_Generate 沒有 free_quantity，改放在 Generate_Status。',
    expect='ArtisticAvatar_Result_Generate carries free_quantity true or false, as the sheet lists for that event.',
    ezh='Result_Generate 應帶 free_quantity（true／false）。',
    spec=[('AI Art', 3, 'ArtisticAvatar_Result_Generate free_quantity = true / false')],
    imgs=['tc054-g1.png', 'tc054-save.png'],
    logs=[(f'{D1} 15:30:30', f'{D1} 15:31:45', 'ArtisticAvatar|GenAI_Feature_Generate|AIMagicStudio_Feature_Tap')],
    note='R-1xx / TC-054. 15:31:12 ArtisticAvatar_Result_Generate {image_number:"1", used_styles, category:"Female", from:"AIPhoto"}; 15:31:24 ArtisticAvatar_Generate_Status {…, free_quantity:"false"} (param not in the sheet for the status event). The free-try step was not reachable (the account\'s one-time try is used). GenAI_Feature_Generate feature "artistic_avatar" is not in the sheet\'s list either (log-check). Mixpanel identical.')

add(slug='i2v_values', tc='TC-060', sev='S3', tier='Free account',
    title='Image to Video: duration "5s", quality "std", param used_style, no model / bgm',
    short='Image to Video: Tracking: duration "5s", quality "std", used_style instead of used_styles, no model or bgm',
    steps=[LOGSTEP, 'Tap the 「Image to Video」 shortcut on the Launcher', 'Tap 「Try now」', 'Tap the 「Ghost Step」 template', 'Import a portrait photo', 'Set Duration 5 and Video Quality Standard', 'Tap Generate', 'Wait for the video to finish', 'Tap Save on Save & Share', 'Check the result'],
    result='ImageToVideo_Result_Generate / _Save send duration "5s", quality "std", used_style, and no model or bgm.',
    rzh='送出 duration 5s、quality std、used_style，缺 model 與 bgm。',
    expect='duration "5", quality "standard", used_styles = [style id], plus model = model guid and bgm on/off, as the sheet lists.',
    ezh='應送 duration 5、quality standard、used_styles，並帶 model 與 bgm。',
    spec=[('Image to Video', 2, 'ImageToVideo_Result_Generate duration / quality / used_styles / model / bgm'), ('Image to Video', 32, 'ImageToVideo_Result_Save params')],
    imgs=['tc060-settings.png', 'tc060-saved.png'],
    logs=[(f'{D1} 15:11:10', f'{D1} 15:25:40', 'Launcher_Shortcut_Tap|ImageToVideo_Result')],
    note='R-1xx / TC-060. Generate 15:12:30 {duration:"5s", mode:"1_solo_photo", used_style:"Example_236_Ghost-Step", from:"Launcher_Shortcut", input_mode:"single", quality:"std", free_quantity:"false"}; Save 15:25:34 same values. Earlier (R1-a 14:39:10) a Custom generation sent model "Model_PixverseV6" and quality "" (log-check). The sheet row 27 notes 「2026/06 發現實作沒對齊」 on model. One entry for the event pair because one serializer builds both. Mixpanel identical.')

add(slug='agent_from_carried', tc='TC-070', sev='S3', tier='Free account',
    title='AI Edit Agent from the edit room reports from = AIPhoto when the edit room came from My AI Artwork',
    short='AI Edit Agent: Tracking: edit room entry reports from AIPhoto, not EditRoom, after My AI Artwork › Edit',
    steps=[LOGSTEP, 'Tap the 「AI Photos」 tab', 'Tap 「My Artwork」', 'Tap a result', 'Tap 「Edit」', 'Tap 「AI Edit Agent」 in the edit room', 'Check the result'],
    result='AIEditAgent_Entry_Appear from the edit room sends from "AIPhoto" (carried over from the page before).',
    rzh='從 My AI Artwork 進編輯室再開 AI Edit Agent，from 帶成 AIPhoto。',
    expect='AIEditAgent_Entry_Appear opened from the edit room sends from = "EditRoom", whatever page opened the edit room.',
    ezh='從編輯室開啟 AI Edit Agent 時 from 應為 EditRoom。',
    spec=[('AI Edit Agent', 5, 'AIEditAgent_Entry_Appear from = EditRoom')],
    imgs=['tc070-editroom.png', 'tc070-arttab.png'],
    logs=[(f'{D1} 15:50:20', f'{D1} 15:51:30', 'setCurFrom|AIEditAgent_Entry_Appear')],
    note='R-1xx / TC-070. Edit room opened from the Edit shortcut: from "EditRoom" (15:50:26, pass). Via AI Photos › My Artwork › result › Edit: [setCurFrom] from = AIPhoto 15:50:48 and Entry_Appear {from:"AIPhoto"} 15:51:21. Launcher shortcut and Artwork values pass; Top banner not on the Test server. Mixpanel identical.')

add(slug='agent_image_tag', tc='TC-071', sev='S3', tier='Free account',
    title='AI Edit Agent: image_tag_used is "false" for a message with @image1',
    short='AI Edit Agent: Tracking: AIEditAgent_Request_Sent image_tag_used "false" for a message with @image1',
    steps=[LOGSTEP, 'Tap the 「AI Edit Agent」 shortcut on the Launcher', 'Tap + and add one photo', 'Type 「Make @image1 a watercolor painting」', 'Tap Send', 'Check the result'],
    result='AIEditAgent_Request_Sent sends image_tag_used "false" although the sent text contains @image1.',
    rzh='訊息含 @image1，但 image_tag_used 為 false。',
    expect='image_tag_used is true when the sent message contains at least one @imageN tag.',
    ezh='訊息含至少一個 @imageN 時 image_tag_used 應為 true。',
    spec=[('AI Edit Agent', 19, 'AIEditAgent_Request_Sent image_tag_used: at least one @imageN tag')],
    imgs=['tc071-typed.png', 'tc071-reply.png'],
    logs=[(f'{D1} 15:53:30', f'{D1} 15:54:05', 'AIEditAgent')],
    note='R-1xx / TC-071. The text was typed (adb text plus the keyboard @ key); no tag picker appeared, so the app may count only tags inserted through a picker. Reviewer: if a typed @image1 is not meant to count, drop this card. Request_Sent 15:53:38 {request_text:"Make @image1 a watercolor painting", input_image_count:"1", is_first_chat:"true", trigger_source:"user_input", image_tag_used:"false"}. The reply failed on credits (balance 5, image 7). Mixpanel identical.')

add(slug='agent_request_text', tc='TC-072', sev='S3', tier='Free account',
    title='AI Edit Agent: welcome suggestion sends its hidden prompt as request_text, not the title',
    short='AI Edit Agent: Tracking: welcome suggestion sends its hidden prompt as request_text, not its title',
    steps=[LOGSTEP, 'Tap the 「AI Edit Agent」 shortcut on the Launcher', 'Tap the welcome suggestion 「Joyful Twirl」', 'Check the result'],
    result='AIEditAgent_Request_Sent request_text is the suggestion\'s full hidden prompt, not 「Joyful Twirl」.',
    rzh='點歡迎建議時 request_text 是隱藏的完整 prompt，而不是建議標題。',
    expect='request_text = the suggestion title ($suggestion_title) when a suggestion is sent unchanged.',
    ezh='直接送出建議時 request_text 應為建議標題。',
    spec=[('AI Edit Agent', 15, 'AIEditAgent_Request_Sent request_text = $suggestion_title')],
    imgs=['tc072-step1r.png', 'tc072-reply.png'],
    logs=[(f'{D1} 15:59:30', f'{D1} 16:01:00', 'AIEditAgent_Request_Sent|AIEditAgent_Response_Received')],
    note='R-1xx / TC-072. 16:00:09 Request_Sent {request_text:"The character stands at a slight angle, facing the camera … nothing skipped.", trigger_source:"welcome_suggestion_pool"} (trigger_source pass). The Response_Received that follows says succeed with response_details "null" while no reply appeared (O-7, not filed). Step 2 (edited suggestion) hit the free-chat limit. Mixpanel identical.')

add(slug='agent_upgrade_no_click', tc='TC-078', sev='S3', tier='Free account (3 free chats used)',
    title='AI Edit Agent: 「Upgrade to Premium」 on the Free Chat Limit dialog sends no AIEditAgent_Dialog_Click',
    short='AI Edit Agent: Tracking: 「Upgrade to Premium」 on Free Chat Limit dialog sends no AIEditAgent_Dialog_Click',
    steps=[LOGSTEP, 'Use up the 3 free chats of a Free account in AI Edit Agent', 'Type 「Brighten the photo」', 'Tap Send', 'Tap 「Upgrade to Premium」 on the 「Free Chat Limit Reached」 dialog', 'Check the result'],
    result='Tapping 「Upgrade to Premium」 logs no AIEditAgent_Dialog_Click; only the Premium page\'s Monetize_Subscription_Appear.',
    rzh='點 Upgrade to Premium 沒有送 AIEditAgent_Dialog_Click。',
    expect='AIEditAgent_Dialog_Click is sent with cta_type = upgrade_premium and trigger_source = free_user_free_chats_exhausted.',
    ezh='應送 AIEditAgent_Dialog_Click，cta_type = upgrade_premium。',
    spec=[('AI Edit Agent', 51, 'AIEditAgent_Dialog_Click cta_type = upgrade_premium')],
    imgs=['tc078-dialog.png', 'tc078-premium.png'],
    logs=[(f'{D1} 16:02:45', f'{D1} 16:03:50', 'AIEditAgent_Dialog|Monetize_Subscription_Appear')],
    note='R-1xx / TC-078. Dialog_Appear {trigger_source:"free_user_free_chats_exhausted"} pass (16:02:51, 16:03:40). Upgrade 16:03:16: only Monetize_Subscription_Appear {feature:"ai_edit_agent", room:"launcher", from:"Launcher_Shortcut"}. The dialog\'s × does send Dialog_Click {cta_type:"close"} (16:03:44), so the event exists. Mixpanel identical.')

add(slug='removal_click', tc='TC-092', sev='S3', tier='Free account',
    title='AI Removal: 「Remove」 sends no Photo_Feature_Click ai_removal',
    short='AI Removal: Tracking: 「Remove」 sends no Photo_Feature_Click feature ai_removal',
    steps=[LOGSTEP, 'Tap 「Edit」 on the Launcher', 'Import a photo', 'Tap 「AI Removal」', 'Tap 「Smart Select」', 'Tap 「Box」', 'Draw a box around an object', 'Tap 「Remove」', 'Check the result'],
    result='「Remove」 removes the object but logs no tracking line at all (no Photo_Feature_Click ai_removal).',
    rzh='AI Removal 按 Remove 後沒有任何追蹤紀錄（缺 Photo_Feature_Click）。',
    expect='Tapping 「Remove」 sends Photo_Feature_Click with feature = ai_removal.',
    ezh='按 Remove 應送 Photo_Feature_Click，feature = ai_removal。',
    spec=[('Photo (Edit room)', 128, 'Photo_Feature_Click feature = ai_removal: 「AI Removal, remove button 的 click」')],
    imgs=['tc092-box3.png', 'tc092-removed.png'],
    logs=[(f'{D1} 14:20:04', f'{D1} 14:21:31', '.'), (f'{D1} 16:12:30', f'{D1} 16:14:17', '^(?!.*Photo_Tab_Appear)')],
    note='R-1xx / TC-092; also O-1 (R1-a, 14:21) and TC-131 (16:54, Remove logs nothing before the paywall): 3 of 3. Excerpt: from Photo_Feature_Appear ai_removal to the next line of the room in both windows (Remove tapped ~14:21:00–14:21:25 and 16:13:2x): nothing in between. Photo_Feature_Click does fire for custom_filter and adjustment_subject_detection in the same room, so the event works. Mixpanel identical.')

add(slug='quick_action_presets', tc='TC-093', sev='S3', tier='Premium (Set to subscriber ON)',
    title='Quick Actions: Photo_Result_Save has no used_quick_action_presets; sends used_quick_action_image_detection',
    short='Quick Actions: Tracking: Photo_Result_Save lacks used_quick_action_presets after a Presets apply',
    steps=[LOGSTEP, 'Tap 「Edit」 on the Launcher', 'Import a photo', 'Tap 「Presets」 in Quick Actions', 'Tap 「Outdoor」', 'Tap 「Outdoor 02」', 'Tap ✓', 'Tap Save', 'Check the result'],
    result='Photo_Result_Save names quick_action_presets in used_features but has no used_quick_action_presets.',
    rzh='Photo_Result_Save 缺 used_quick_action_presets。',
    expect='Photo_Result_Save carries used_quick_action_presets = [the preset id] when a preset was applied.',
    ezh='套用 Presets 後 Photo_Result_Save 應帶 used_quick_action_presets。',
    spec=[('Photo (Edit room)', 36, 'Photo_Result_Save used_quick_action_presets = [$presets_id]')],
    imgs=['tc093-qa2.png', 'tc093-saved.png'],
    logs=[(f'{D1} 17:40:50', f'{D1} 17:41:00', 'Photo_Feature_Apply'), (f'{D1} 17:44:30', f'{D1} 17:44:40', 'Photo_Result_Save')],
    note='R-1xx / TC-093 (R1-e, Premium). Save 17:44:34 {used_quick_action_auto:["basic"], used_features:[…,"quick_action_presets",…], used_quick_action_image_detection:["QuickActionPresetEffectClip"], used_quick_action_background:["blur"], used_quick_action_subject:["pop"], used_quick_action_retouch:["smooth","conceal","eyebags","teeth whiten"]}. used_quick_action_image_detection is not in the sheet: it may be the presets param under another name. Retouch lists four items though only Smooth was tapped (not filed, ask RD). Sky / Wire not offered on this photo. Mixpanel identical.')

add(slug='save_page_2video', tc='TC-094', sev='S3', tier='Free account',
    title='Save & Share: 「Turn Into Video」 sends no Photo_Feature_Click save_page_2video',
    short='Save & Share: Tracking: 「Turn Into Video」 sends no Photo_Feature_Click save_page_2video',
    steps=[LOGSTEP, 'Tap 「Edit」 on the Launcher', 'Import a photo', 'Tap Save', 'Scroll the Save & Share page down', 'Tap 「Turn Into Video」', 'Check the result'],
    result='「Turn Into Video」 opens Image to Video but logs no tracking line (no Photo_Feature_Click save_page_2video).',
    rzh='點 Turn Into Video 沒有送 Photo_Feature_Click。',
    expect='Tapping 「Turn Into Video」 sends Photo_Feature_Click with feature = save_page_2video.',
    ezh='應送 Photo_Feature_Click，feature 為 save_page_2video。',
    spec=[('Photo (Edit room)', 133, 'Photo_Feature_Click feature = save_page_2video')],
    imgs=['tc094-bottom.png', 'tc094-i2v.png'],
    logs=[(f'{D1} 16:07:30', f'{D1} 16:08:30', '.')],
    note='R-1xx / TC-094. Excerpt = every [PHD-A] line from the Pinterest tap (16:07:34, SavePage_Media_Tap pass) to the I2V intro. Also on this page: SavePage_Media_Appear offers "tiktok" though TikTok is not installed, and X / LINE / Threads (installed) are not offered (Q-4 context, not filed); SavePage_Xpromo_Appear pdrm_install "TRUE" upper case (entry 20). Mixpanel identical.')

add(slug='collage_flip', tc='TC-102', sev='S3', tier='Free account',
    title='Collage: Flip Horizontally / Vertically send no Collage_Feature_Appear or _Apply',
    short='Collage: Tracking: Flip Horizontally / Flip Vertically send no Collage_Feature_Appear or Apply',
    steps=[LOGSTEP, 'Tap 「Collage」 on the Launcher', 'Tap the Christmas 「happy holidays」 template', 'Import 2 photos', 'Tap a photo cell', 'Tap 「Flip Horizontally」', 'Tap 「Flip Vertically」', 'Check the result'],
    result='Both flips apply on screen but no Collage_Feature_Appear or Collage_Feature_Apply is logged for them.',
    rzh='Collage 水平／垂直翻轉有作用，但沒有送 Collage_Feature_Appear／Apply。',
    expect='Each flip sends Collage_Feature_Appear (and Apply) with feature = flip_horizontally / flip_vertically.',
    ezh='翻轉應送 Collage_Feature_Appear／Apply（flip_*）。',
    spec=[('Collage', 3, 'Collage_Feature_Appear feature = flip_horizontally, flip_vertically (rows 3–4)')],
    imgs=['tc102-tools.png', 'tc102-adj.png'],
    logs=[(f'{D1} 16:29:56', f'{D1} 16:30:56', '.')],
    note='R-17x / TC-102. Excerpt = every [PHD-A] line from the stock pick to the Adjustments tap (16:30:42 Collage_Feature_Appear adjust, the first Collage line). Adjust and Filter pass; Replace could not apply (「Discard changes?」 dialog, O-10). Second finding of the row, a Pexels photo logged as used_stocks ["unsplash"], is not drafted: the sheet lists only [getty] / [unsplash] (Not raised). Mixpanel identical.')

add(slug='upper_case_booleans', tc='TC-103', sev='S4', tier='Free account',
    title='Booleans sent as upper-case strings: apply_to_all "TRUE"/"FALSE" (also is_customize, pdrm_install)',
    short='Batch Editing: Tracking: apply_to_all sent as "TRUE" / "FALSE", sheet lists true / false',
    steps=[LOGSTEP, 'Tap 「Batch Editing」 on the Launcher', 'Select 3 photos', 'Tap Next', 'Tap 「Crop & Rotate」', 'Tap Rotate', 'Tap 「All」', 'Tap ✓', 'Check the result'],
    result='BatchEdit_Feature_Apply sends apply_to_all "TRUE" (and "FALSE" without All); the sheet lists true / false.',
    rzh='apply_to_all 送成大寫 TRUE／FALSE，試算表為 true／false。',
    expect='apply_to_all is sent as true / false, lower case as in the sheet (likewise is_customize and pdrm_install).',
    ezh='apply_to_all 應為小寫 true／false（is_customize、pdrm_install 亦同）。',
    spec=[('Batch Edit', 8, 'BatchEdit_Feature_Apply apply_to_all = true / false'), ('GenAI', 2, 'GenAI_Feature_Generate is_customize = true / false')],
    imgs=['tc103-all.png'],
    logs=[(f'{D1} 16:34:00', f'{D1} 16:34:40', 'BatchEdit_Feature_Apply'), (f'{D1} 14:30:40', f'{D1} 14:30:41', 'GenAI_Feature_Generate'), (f'{D1} 15:25:09', f'{D1} 15:25:10', 'SavePage_Xpromo_Appear')],
    note='R-1xx / TC-103. log-check: apply_to_all "TRUE" ×1 / "FALSE" ×1, is_customize "FALSE" ×38 on GenAI_Feature_Generate and ×4 on GenAI_Result_Save, pdrm_install "TRUE" ×3 on SavePage_Xpromo_Appear: the same serializer habit, one card. S4: analysis tools that compare case-sensitively split the values. Mixpanel identical.')

add(slug='camera_double_save', tc='TC-110', sev='S3', tier='Free account',
    title='Camera: one photo sends Photo_Result_Save twice, used_features as a string',
    short='Camera: Tracking: one shot sends Photo_Result_Save twice, each used_features a single string',
    steps=[LOGSTEP, 'Tap 「Camera」 on the Launcher', 'Tap Filter', 'Tap 「Vibrant 02」', 'Tap Makeup', 'Tap Lipstick 「Coral 01」', 'Tap the shutter', 'Check the result'],
    result='One shot sends Photo_Result_Save twice (used_features "camera_filter" and "camera_reshape"), each a plain string.',
    rzh='拍一張照片送出兩次 Photo_Result_Save，used_features 各為單一字串。',
    expect='One shot sends one Photo_Result_Save (plus Camera_Result_Save) with used_features as an array of every feature used.',
    ezh='拍一張只應送一次 Photo_Result_Save，used_features 為陣列。',
    spec=[('Camera', 3, 'Camera_Result_Save note: Android sends Photo_Result_Save and Camera_Result_Save'), ('Photo (Edit room)', 22, 'Photo_Result_Save used_features = [$feature_name]')],
    imgs=['tc110-makeup.png', 'tc110-shot.png'],
    logs=[(f'{D1} 16:36:15', f'{D1} 16:36:30', 'Camera_|Photo_Result_Save')],
    note='R-1xx / TC-110. 16:36:19 Camera_Shutter_Tap once; Photo_Result_Save {used_features:"camera_filter"} and {used_features:"camera_reshape"} the same ms; 16:36:24 Camera_Result_Save {used_features:[…7 items], used_filters:"ca73…" (string), used_makeup_lipstick:"lipstick_color_coral_01" (string)} — the sheet writes those two as [$id] arrays (minor, same family). Beautify defaults count as used without being touched (not filed). Mixpanel identical.')

add(slug='video_duration_ms', tc='TC-111', sev='S3', tier='Free account',
    title='Video room: Video_Result_Save video_duration is in milliseconds',
    short='Video Editing: Tracking: Video_Result_Save video_duration is milliseconds ("4767"), not seconds',
    steps=[LOGSTEP, 'Tap 「AI Photos」 tab', 'Tap 「My Artwork」', 'Tap 「Video」', 'Tap a video result', 'Tap 「Add Sticker」 on Save & Share', 'Add a sticker', 'Tap Export', 'Check the result'],
    result='Video_Result_Save sends video_duration "4767" for a 4-second video (milliseconds).',
    rzh='4 秒影片的 video_duration 送成 4767（毫秒）。',
    expect='video_duration is the whole number of seconds ("5" for five seconds), as the sheet says.',
    ezh='video_duration 應為整數秒數（5 秒記 5）。',
    spec=[('Video', 11, 'Video_Result_Save video_duration: 「只帶數字, 五秒就記 "5", 整數型別」')],
    imgs=['tc111-sticker.png', 'tc111-saved.png'],
    logs=[(f'{D1} 16:37:50', f'{D1} 16:40:10', 'Video_Room_Appear|Video_Result_Save')],
    note='R-1xx / TC-111. Export 16:40:00 Video_Result_Save {used_features:["text","sticker","music"], …, video_duration:"4767", from:"Artwork"}. Spec string quoted from the sheet note. Mixpanel identical.')

add(slug='subscription_appear_no_layout', tc='TC-130', sev='S2', tier='Free account',
    title='Monetize_Subscription_Appear never carries iap_layout (nor sku) from any entry',
    short='Premium page: Tracking: Monetize_Subscription_Appear has no iap_layout and no sku from any entry',
    steps=[LOGSTEP, 'Tap the crown icon on the Launcher', 'Check the Monetize_Subscription_Appear line', 'Tap ✕', 'Tap Mine', 'Tap 「Upgrade Now」', 'Check the result'],
    result='Every Monetize_Subscription_Appear (Launcher crown, Mine, feature paywalls) lacks iap_layout and sku.',
    rzh='所有入口的 Monetize_Subscription_Appear 都沒有 iap_layout 與 sku。',
    expect='Monetize_Subscription_Appear carries iap_layout = the page layout shown, and sku = the plan offered.',
    ezh='Monetize_Subscription_Appear 應帶 iap_layout 與 sku。',
    spec=[('Monetize_Subscription', 69, 'Monetize_Subscription_Appear iap_layout values'), ('Monetize_Subscription', 66, 'Monetize_Subscription_Appear sku = $sku_id')],
    imgs=['TC-130-1-launcher-iap.png', 'TC-130-3a-mine-upgrade.png'],
    logs=[(f'{D1} 16:48:20', f'{D1} 16:51:30', 'Monetize_Subscription_Appear')],
    note='R-10x / TC-130; the same on every paywall line of TC-131, TC-133, TC-078 and the R1-f purchase paths (37 Subscription_Appear lines in the run, none with either param). S2: the page layout A/B and SKU cannot be told apart in analytics. sku\'s sheet description reads 「BF sale」, so sku may be meant only on sale pages: the reviewer may drop the sku half and keep iap_layout. Mixpanel identical.')

add(slug='settings_paywall_room', tc='TC-130', sev='S3', tier='Free account',
    title='Settings Ultra HD paywall: room "launcher", feature "hight_quality", from left over from the Launcher',
    short='Settings: Tracking: Ultra HD paywall logs room "launcher", feature "hight_quality", stale from Launcher_IAPicon',
    steps=[LOGSTEP, 'Tap the crown icon on the Launcher', 'Tap ✕', 'Tap the Settings gear', 'Tap 「Image Quality Settings」', 'Tap 「Ultra HD」', 'Tap 「Use Ultra HD」', 'Check the result'],
    result='The Settings paywall logs room "launcher", feature "hight_quality" and from "Launcher_IAPicon" (from the page before).',
    rzh='設定頁付費牆記成 room launcher、feature hight_quality。',
    expect='The Settings paywall sends room = "settings", feature = "settings" (or the image-quality feature), and no stale from.',
    ezh='設定頁付費牆 room 應為 settings，feature 正確拼寫，from 不應沿用前頁。',
    spec=[('Monetize_Subscription', 11, 'Monetize_Subscription_Appear room = settings')],
    imgs=['TC-130-2-settings-iap.png'],
    logs=[(f'{D1} 16:48:20', f'{D1} 16:49:20', 'Monetize_Subscription_Appear|setCurFrom')],
    note='R-10x / TC-130 step 2. 16:49:17 {"feature":"hight_quality","room":"launcher","from":"Launcher_IAPicon"}; the crown paywall a minute earlier set that from. The feature list has "settings" but no image-quality value, and "hight" is misspelt. The only Settings paywall found: 「Remove AIGC Watermark」 toggles for Free with no paywall and no event (O-12, not filed). Mixpanel identical.')

add(slug='iap_trigger_paidstyleapplied', tc='TC-131', sev='S3', tier='Free account',
    title='AI Enhance paywall: iap_trigger_by "PaidStyleApplied", not "Paid style applied"',
    short='AI Enhance: Tracking: paywall sends iap_trigger_by "PaidStyleApplied", not "Paid style applied"',
    steps=[LOGSTEP, 'Tap 「Edit」 on the Launcher', 'Import a portrait photo', 'Tap 「AI Enhance」', 'Tap 「Got it」', 'Tap 「Standard」', 'Tap 「Enhance」', 'Tap ✓', 'Check the result'],
    result='The AI Enhance paywall sends iap_trigger_by "PaidStyleApplied" (feature ai_enhance_editing_room).',
    rzh='AI Enhance 付費牆的 iap_trigger_by 為 PaidStyleApplied。',
    expect='iap_trigger_by = "Paid style applied", as every other paywall in the edit room sends.',
    ezh='iap_trigger_by 應為 Paid style applied。',
    spec=[('Monetize_Subscription', 141, 'Monetize_Subscription_Appear iap_trigger_by = Paid style applied')],
    imgs=['TC-131-enhance-dialog.png', 'TC-131-enhance-iap.png'],
    logs=[(f'{D1} 16:54:10', f'{D1} 16:56:10', 'Monetize_Subscription_Appear')],
    note='R-10x / TC-131. 16:56:03 {"feature":"ai_enhance_editing_room","iap_trigger_by":"PaidStyleApplied","room":"photo","from":"EditRoom"}; AI Removal (16:54:13), AI Exposure, Filter and Sticker paywalls send "Paid style applied". Also at 16:10:07 (R1-c). Mixpanel identical.')

add(slug='swipe_collage_from', tc='TC-133', sev='S3', tier='Free account',
    title='Swipe Collage paywalls send from "collage"',
    short='Swipe Collage: Tracking: every paywall sends from "collage", not the room\'s entry (Launcher_TopBanner)',
    steps=[LOGSTEP, 'Tap the 「Swipe Collages」 top banner on the Launcher', 'Tap 「Year-end Recap」', 'Tap a premium 10-photo template', 'Tap 「Use Template」', 'Tap 「Background」', 'Tap 「Texture」', 'Tap a crown texture', 'Check the result'],
    result='Monetize_Subscription_Appear from Swipe Collage sends from "collage", not one of the sheet\'s from values.',
    rzh='Swipe Collage 付費牆的 from 為 collage，不在試算表清單中。',
    expect='from = the entry of the Swipe Collage room (here Launcher_TopBanner), a value from the sheet\'s list.',
    ezh='from 應為進入 Swipe Collage 的入口（此例 Launcher_TopBanner）。',
    spec=[('Monetize_Subscription', 16, 'Monetize_Subscription_Appear from values (rows 16–33)')],
    imgs=['TC-133-bg-iap.png', 'TC-133-frame-iap.png'],
    logs=[(f'{D1} 17:03:00', f'{D1} 17:08:15', 'Monetize_Subscription_Appear|SwipeCollage_Room_Appear|Launcher_TopBanner_Tap')],
    note='R-10x / TC-133. Room entered from the top banner (SwipeCollage_Room_Appear from "Launcher_TopBanner"). Paywalls 17:04:43 background, 17:06:30 stickers, 17:07:38 frame, 17:08:10 template: all from "collage" (×4 in log-check); used_swipe_collage values pass. Mixpanel identical.')

add(slug='credit_center_no_events', tc='TC-143', sev='S2', tier='Free account',
    title='Credit center sends no CreditCenter_View_Appear and no CreditCenter_Task_Claim',
    short='Credit Center: Tracking: no CreditCenter_View_Appear on open and no CreditCenter_Task_Claim for credited tasks',
    steps=[LOGSTEP, 'Tap Mine', 'Tap the credit-center icon', 'Tap 「Earn」 on 「Visit our YouTube」', 'Tap Back to return to PhotoDirector', 'Check the result'],
    result='Opening the credit center and earning tasks (+2, +2, +1, +2 credited) log no CreditCenter line at all.',
    rzh='開啟任務中心與領取任務點數都沒有任何 CreditCenter 事件。',
    expect='Opening sends CreditCenter_View_Appear; each credited task sends CreditCenter_Task_Claim with its task_type.',
    ezh='開啟應送 View_Appear，每個任務應送 Task_Claim。',
    spec=[('Credit', 6, 'CreditCenter_View_Appear'), ('Credit', 7, 'CreditCenter_Task_Claim task_type = invite_friend / share_artwork / follow_ig / follow_yt')],
    imgs=['TC-143-youtube.png', 'TC-143-end.png'],
    logs=[(f'{D1} 17:16:30', f'{D1} 17:20:30', '^(?!.*Launcher_Shortcut_Appear)')],
    note='R-1xx / TC-143. Opened twice (17:16:40, 17:17:45, TaskCenterActivity resumed). Tasks: YouTube 8 → 10, Instagram 10 → 12, Share Artwork 12 → 13, Invite Friends 13 → 15. Excerpt = every [PHD-A] line of the window except the Launcher shortcut burst. The daily Claim on the same page sends Credit_Free_Claim from "credit_center" (TC-142). Share Artwork / Invite Friends pay out on a cancelled share sheet (O-11, not filed). S2: the whole credit-center funnel is missing. Mixpanel identical.')

add(slug='vip_benefit_events', tc='TC-150', sev='S2', tier='Premium (Set to subscriber ON)',
    title='VIP Benefit page sends only VIPBenefit_View (first open only): no Item_Appear, Scroll or Item_Tap',
    short='Mine: Tracking: VIP Benefit page sends no VIPBenefit_Item_Appear, VIPBenefit_Scroll or VIPBenefit_Item_Tap',
    steps=[LOGSTEP, 'Turn 「Set to subscriber」 on in the About debug dialog', 'Tap Mine', 'Scroll the VIP Benefit page to the bottom', 'Tap the 「AI Creative Studio」 banner', 'Tap Back', 'Tap 「View more features」', 'Check the result'],
    result='Only VIPBenefit_View is sent, on the first open; no Item_Appear, Scroll or Item_Tap at any step.',
    rzh='VIP 頁只送一次 View，沒有 Item_Appear、Scroll、Item_Tap。',
    expect='VIPBenefit_View on each open, VIPBenefit_Item_Appear per item shown, VIPBenefit_Scroll, and VIPBenefit_Item_Tap per tap.',
    ezh='應送 View、Item_Appear、Scroll 與 Item_Tap。',
    spec=[('Others(MX)', 11, 'VIPBenefit_View / _Scroll / _Item_Appear / _Item_Tap (rows 11–15)')],
    imgs=['tc150-top.png', 'tc150-step3.png'],
    logs=[(f'{D1} 17:22:40', f'{D1} 17:24:50', '^(?!.*Launcher_Shortcut_Appear)')],
    note='R-1xx / TC-150 (R1-e, Premium by the debug switch). 17:22:43 VIPBenefit_View; second open 17:23:18 sends only Credit_View_Appear; scroll ×2, AI Creative Studio banner (only [setCurFrom] vip_benefit_page), 「View more features」 (only a Launcher_Shortcut_Appear burst). No VIPBenefit_Item_* line in any PHD log on this computer. S2: the benefit page funnel is missing. Mixpanel identical.')

add(slug='credit_appear_no_sku', tc='TC-141', sev='S3', tier='Free account',
    title='Credit page: Monetize_Credit_Appear carries no sku',
    short='Credit page: Tracking: Monetize_Credit_Appear has no sku (Buy and Pay carry it)',
    steps=[LOGSTEP, 'Tap the 「Image to Video」 shortcut on the Launcher', 'Tap the credit (+) icon', 'Check the Monetize_Credit_Appear line', 'Tap the 50 credits pack', 'Tap 「Get 50 Credits for NT$340」', 'Check the result'],
    result='Monetize_Credit_Appear from image_to_video has no sku; Monetize_Credit_Buy and _Pay carry phd_50_credit_freeuser.',
    rzh='Monetize_Credit_Appear 沒有 sku，Buy 與 Pay 則有。',
    expect='Monetize_Credit_Appear carries sku = $sku_id, as the sheet lists.',
    ezh='Monetize_Credit_Appear 應帶 sku。',
    spec=[('Monetize_Credit', 5, 'Monetize_Credit_Appear sku = $sku_id')],
    imgs=['f-TC-141-creditpage.png', 'f-TC-141-sheet.png'],
    logs=[(f'{D2} 08:49:20', f'{D2} 08:50:20', 'Monetize_Credit')],
    note='R-1xx / TC-141 (R1-f). Bought "50 Credits" NT$340.00 on the Google Play test card (user-approved), credits 11 → 61. Appear 08:49:24 {from:"image_to_video"}; Buy 08:49:43 and Pay 08:50:16 {sku:"phd_50_credit_freeuser"}. Which sku an Appear of a page with several packs should carry (the selected / default pack?) is for RD to confirm. Mixpanel identical.')


def jpg(src, dst):
    im = Image.open(src)
    if im.width > 1080:
        im = im.resize((1080, round(im.height * 1080 / im.width)))
    im.convert('RGB').save(dst, quality=82)


def build():
    if os.path.isdir(IMGROOT):
        shutil.rmtree(IMGROOT)
    os.makedirs(IMGROOT)
    out = []
    out.append(f'# Event tracking (Android) — eBug drafts, round R1 (table v1), PhotoDirector {VER} build 90201950\n')
    out.append(f'**Source:** spec-agent-v2 run `library/phd/event-tracking/android/runs/2026-12-14-r1/` — phase R1 of draft `drafts/20261214-133334` (table v1, 96 rows), 2026-12-14 14:07 → 2026-12-15 10:42, Samsung Galaxy S23 (SM-S9110) / Android 16, Appium / UiAutomator2, Test Server, qa_log_check (UMA verdict sink, Mixpanel compared). Tally: 20 Pass, 45 Fail (29 defect, 16 question), 31 Blocked.\n')
    out.append('**Status:** drafts only — nothing filed, uploaded or commented, no ECL form opened. Target TR: TR261208-0038 (named by the user 2026-12-15; R18, PhotoDirector Mobile for Android 20.19.5.v202612081552, testers BIAGGI_LI, WILLY_WU). The phone reports only 20.19.5 / versionCode 90201950, which every 20.19.5 TR build shares; the build installed 2026-12-10 is taken to be v202612081552 (not readable in the app): confirm before filing. ECL product 「PhotoDirector Mobile for Android」; Creator, source tag and method from the newest filed PHD Android batch.\n')
    out.append('Rules: reviewer rules 2026-10-21 — one action per Repro step, a Spec Link on every entry (URL on its own line), at least one image per entry, the UMA log excerpt on every entry, no video. Every entry is `[AIAgent]` Functional, owner RD: the tracking sheet 「【2026 NEW】PHDM Event」 states each event and value and the app sends something else. The evidence is the log (UMA lines quoted; the Mixpanel copy was identical on every line, 3420 = 3420); screenshots show the screen the event belongs to, so their red-box list is empty (`boxes.json`). Filed entries come first; the ISS-ID, not the number, identifies an entry.\n')
    out.append(f'**What is drafted:** {len(E)} entries (ISS-EVT-01…{len(E):02d}) from the 29 Fail (defect) rows: TC-130 splits into two defects (entries 23, 24), TC-102 keeps one of its two, TC-001 (whole-run log-check) is folded into the row entries it repeats. The 16 Fail (question) rows are not drafted in this batch (the orchestrator limited it to defects): their Q-ids are in `report.md` › Open questions. Dedupe per OS: `dedupe.txt`.\n')
    out.append('Legend — Class: Functional / UI / UX · Severity: S1 critical and blocking only, S2 important, S3 moderate, S4 minor · Owner: RD / PM.\n')
    out.append('---\n')
    for i, e in enumerate(E, 1):
        iss = f'ISS-EVT-{i:02d}'
        folder = f'{i:02d}_{iss}'
        d = os.path.join(IMGROOT, folder)
        os.makedirs(d)
        files = []
        for j, s in enumerate(e['imgs'], 1):
            name = f'{VER}_evt{i:02d}_{e["slug"]}' + (f'_{j}' if len(e['imgs']) > 1 else '') + '.jpg'
            jpg(os.path.join(RUN, 'screenshots', s), os.path.join(d, name))
            files.append(name)
        lines = []
        for (a, b, rx) in e['logs']:
            got = excerpt(a, b, rx)
            lines.append(f'# {a} → {b}  filter: {rx}  ({len(got)} UMA / setCurFrom line(s); Mixpanel copies identical, omitted)')
            lines.extend(got if got else ['(no matching line in this window)'])
        logname = f'{VER}_evt{i:02d}_{e["slug"]}_log.txt'
        with open(os.path.join(d, logname), 'w', encoding='utf-8', newline='\n') as fh:
            fh.write(f'PhotoDirector {VER} (90201950), Samsung Galaxy S23 / Android 16, run 2026-12-14-r1, {e["tc"]}\n')
            fh.write('\n'.join(lines) + '\n')
        files.append(logname)
        steps = ['Launch the APP'] + e['steps']
        rep = '1/1'
        if e['tc'] == 'TC-092':
            rep = '3/3'
        out.append(f'## {i}. {iss} — {e["title"]}  ·  Class: Functional  ·  Severity: {e["sev"]}  ·  Owner: RD\n')
        out.append(f'**Report step:** {e["tc"]}  ·  **Reproduce:** {rep}  ·  **Verified on:** {VER}.90201950\n')
        out.append(f'> **QA note — not pasted into eBug.** {e["note"]}\n')
        out.append('**Short Description:**\n')
        out.append('```\n' + f'PHD-A {VER} - [AIAgent] {e["short"]}' + '\n```\n')
        body = ['Repro Steps:'] + [f'{n}. {s}' for n, s in enumerate(steps, 1)]
        body += ['', 'Result:', e['result'], '摘要：' + e['rzh'], ' '.join('{' + f + '}' for f in files)]
        body += ['', 'Expect Result:', e['expect'], '摘要：' + e['ezh']]
        body += ['', 'Note:', DEVICE.format(tier=e['tier'])]
        for tab, row, what in e['spec']:
            body.append(f'Spec Link: 【2026 NEW】PHDM Event sheet (PHDM-Event-2026-NEW.xlsx), {tab} tab, row {row} ({what}) -')
            body.append(SHEET)
        body.append('<Claude Reviewed>')
        out.append('**Description:**\n')
        out.append('```\n' + '\n'.join(body) + '\n```\n')
        out.append(f'**Images:** `{NAME}_images/{folder}/`\n')
        out.append('---\n')
    with open(os.path.join(HERE, 'tail.md'), encoding='utf-8') as fh:
        out.append(fh.read())
    with open(os.path.join(BATCH, NAME + '.md'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write('\n'.join(out))
    print(f'{len(E)} entries -> {NAME}.md')


if __name__ == '__main__':
    build()
