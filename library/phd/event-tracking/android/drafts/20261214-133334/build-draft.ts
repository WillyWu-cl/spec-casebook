// Builds requirements.md and draft.csv for the Android event-tracking journey table from the parsed sheet.
// Run: node library/phd/event-tracking/android/drafts/20261214-133334/build-draft.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const feature = join(here, '..', '..', '..');
const sheet = JSON.parse(readFileSync(join(feature, 'specs/2026-12-14/extracted/events.json'), 'utf8'));

type Flags = { iosRd?: boolean; iosQa?: boolean; andRd?: boolean; andQa?: boolean; only?: string };
type Value = { raw: string; kind: string; flags: Flags; row: number; tab: string; desc?: string };
type Param = { name: string; sameAs?: string; values: Value[] };
type Ev = { name: string; tab: string; row: number; params: Param[]; flags?: Flags };

function status(f: Flags, ev: Flags = {}): string {
  if (f.only && f.only !== 'android') return 'other';
  const rd = f.andRd ?? ev.andRd, qa = f.andQa ?? ev.andQa;
  if (rd === undefined && qa === undefined) return 'unflagged';
  if (!rd) return 'notimpl';
  return qa ? 'regression' : 'pending';
}
const LABEL: Record<string, string> = { pending: 'pending QA', regression: 'regression', unflagged: 'no ticks', notimpl: 'not implemented', other: 'iOS only' };

// ---- requirements -------------------------------------------------------------------------------------------
const reqOf = new Map<string, string[]>();
const evLines: string[] = [];
const skipLines: string[] = [];
let n = 101, skipN = 901;
for (const ev of sheet.events as Ev[]) {
  const id = `R-${n++}`;
  reqOf.set(ev.name, [...(reqOf.get(ev.name) ?? []), id]);
  const tested: string[] = [], skipped: string[] = [];
  const counts: Record<string, number> = {};
  for (const p of ev.params) {
    const vals = p.values.filter(v => v.kind !== 'note');
    const ok = vals.filter(v => !['notimpl', 'other'].includes(status(v.flags, ev.flags)));
    const no = vals.filter(v => ['notimpl', 'other'].includes(status(v.flags, ev.flags)));
    for (const v of ok) { const s = status(v.flags, ev.flags); counts[s] = (counts[s] ?? 0) + 1; }
    const nm = p.name || '(no ParamName)';
    if (p.sameAs && !vals.length) tested.push(`${nm} = same as 「${p.sameAs}」`);
    else if (ok.length) tested.push(`${nm} = ${ok.map(v => v.raw.replace(/\s+/g, ' ')).join(' / ')}`.slice(0, 260));
    if (no.length) skipped.push(`${nm} = ${no.map(v => `${v.raw.replace(/\s+/g, ' ')} (${LABEL[status(v.flags, ev.flags)]})`).join(' / ')}`);
  }
  const st = Object.keys(counts).length ? Object.entries(counts).map(([s, c]) => `${LABEL[s]} ${c}`).join(', ')
    : LABEL[status(ev.flags ?? {}, {})];
  evLines.push(`- ${id} [Sheet: ${ev.tab} row ${ev.row}] 「${ev.name}」 is sent to UMA (and Mixpanel until 2026-12-31) ` +
    `${tested.length ? `with ${tested.join('; ')}` : 'with no params'}. Android values: ${st}.`);
  if (skipped.length) {
    const sid = `R-${skipN++}`;
    skipLines.push(`- ${sid} [Sheet: ${ev.tab} row ${ev.row}] 「${ev.name}」 ${skipped.join('; ')} — NOT TESTABLE: not for Android in this sheet (RD not ticked, or a Note limits it to iOS); recorded in the report as not implemented / iOS only, never as a failure.`);
  }
}

const r = (...names: string[]) => names.flatMap(nm => reqOf.get(nm) ?? []).join(', ');
const general = `## Capture and sinks
- R-001 [Req: REQ-004] Every event the app sends is logged under the UMA tag \`[PHD-A][UMA]\` with the same name and the same params as under \`[PHD-A][Mixpanel]\`, in both directions; UMA is the verdict sink.
- R-002 [Sheet: README / naming rule] Every event name follows the rule 「^(_?[A-Z][a-zA-Z0-9]+){3}$」 (three capitalised words joined by underscores).
- R-003 [Sheet: all tabs] Every param of every event is readable JSON with the names the sheet lists; a param the sheet does not list for that event is a finding.
- R-004 [Sheet: User Properties row 4] Every event carries \`subscription_plan\` = 「free」 for a free user and 「paid」 for a subscriber.
- R-005 [Sheet: User Properties rows 5–9] The user properties \`subscription_paid_plan\` (free / trial / pro; pro_plus is iOS only), \`appearance_mode\`, \`zoom_mode\`, \`image_quality\`, \`push_authorized\` and \`current_chats\` carry the user's current state.
- R-006 [Req: REQ-002] Android has only Pro: values that name Pro+ (\`pro_plus_*\`, \`ai_enhance_pro_plus\`, \`free_pro_pro_plus\` layouts) are not reached on Android, and an Android subscriber is reported as Pro.
- R-008 [KB: KP-140] The event log is the logcat of the app: each event under 「[PHD-A][UMA]」 and 「[PHD-A][Mixpanel]」 as 「<Event>:{json}」 or 「logEvent name=<Event>」, the entry as 「[setCurFrom] from = …」.
- R-007 [Req: REQ-001] Every event, param and value of the sheet that applies to Android is observed in a journey of this table, pending QA values first.
`;

const questions = `## Open questions
- Q-1 The sheet names the upgrade intro events \`OpenIntro_upgradevideo_Appear\` / \`_Click\` (they break the naming rule) while build 20.19.5 sends \`OpenIntro_UpgradeVideo_Appear\` (seen 2026-12-14 11:00). Which spelling is right? Assumption: the app's \`OpenIntro_UpgradeVideo_*\` is intended and the sheet needs updating; scored as a name finding until PM answers. ${r('OpenIntro_upgradevideo_Appear', 'OpenIntro_upgradevideo_Click')}, TC-005.
- Q-2 \`Monetize_Subscription_Appear\` from the new-user intro carries \`feature=updateintro_new_user\`; the sheet lists \`update_intro_new_user\`. Which is right? Assumption: the sheet's value; the app's is a value finding. ${r('Monetize_Subscription_Appear')}, TC-004.
- Q-3 \`Account_SignIn_success\` breaks the naming rule (lower-case 「success」). Rename? Assumption: the sheet's spelling is what RD implemented; scored against it. ${r('Account_SignIn_success')}, TC-162.
- Q-4 \`SavePage_Xpromo_Tap\` lists the value 「false」 with no ParamName. Which param is it? Assumption: \`pdrm_install\`, as on \`SavePage_Xpromo_Appear\`. ${r('SavePage_Xpromo_Tap')}, TC-094.
- Q-5 \`Launcher_FloatingButton_Drag\` has a note in the ParamName place and no param. Assumption: the event fires with no params, once per drag. ${r('Launcher_FloatingButton_Drag')}, TC-022.
- Q-6 \`SwipeCollage_Room_Appear\` lists entry values (collage_room, Launcher_ContentDialog …) with no ParamName. Assumption: the param is \`from\`. ${r('SwipeCollage_Room_Appear')}, TC-100.
- Q-7 \`Launcher_Content_Tap\` and \`Launcher_Shortcut_Tap\` say 「same as」 themselves. Assumption: each carries the params of its \`_Appear\` event (\`content\`, \`shortcut\`). ${r('Launcher_Content_Tap', 'Launcher_Shortcut_Tap')}, TC-011, TC-017.
- Q-8 \`GenAI_Feature_Generate\` lists \`style\` twice and \`GenAI_Result_Save\` lists \`model\` twice; \`Monetize_Subscription_Appear\` lists \`is_no_credit\` twice; \`Photo_User_Import\` is defined twice. Assumption: the lists are merged; no value is dropped. ${r('Monetize_Subscription_Appear', 'GenAI_Feature_Generate', 'GenAI_Result_Save', 'Photo_User_Import')}, TC-040, TC-090.
- Q-9 \`Artwork_Result_Save tab\` is 「$feature_name」 in the sheet; build 20.19.5 sends the tab's display name (「AI Creative Studio」). Which form is wanted? Assumption: either is accepted until PM answers; the display name is reported. ${r('Artwork_Result_Save')}, TC-121.
- Q-10 \`Monetize_Trial_Pay\` counts users who still pay after the 7-day trial: it cannot fire during a run. Is it sent by the app on the 8th day or by the server? Assumption: not observed in this table's runs; reported as not reached. ${r('Monetize_Trial_Pay')}, TC-136.
- Q-11 After \`pm clear\` the app runs on Production and logs no \`[PHD-A]\` line, so first-launch events (\`Launcher_Opening_End\`, the new-user intro paywall) cannot be read on the first launch. Is there a way to have the test server or the log on before the first launch? Assumption: the first launch is observed on a second clear with the debug log on, else not reached. ${r('Monetize_Subscription_Appear', 'Launcher_Opening_End')}, TC-004.
- Q-12 Where do \`Promote_App_Appear\` / \`_Tap\` (VividAI, VividCut, Promeo) and the rating dialog appear, and what triggers them? Assumption: rows look for them on the Launcher and after a save; not reached if they do not appear. ${r('Promote_App_Appear', 'Promote_App_Tap', 'RatingDialog_Appear', 'RatingDialog_Tap', 'RatingDialog_ResponseFeedback')}, TC-027, TC-160.
- Q-13 The app also sends \`Firebase_RemoteConfig_Fetch\` (force = false), not in the sheet. Add it to the sheet? Assumption: information only. R-003, TC-163.
- Q-14 User properties other than \`subscription_plan\` (appearance_mode, push_authorized …) were not in any event line on 20.19.5. How are they logged on Android? Assumption: they are user-profile properties, read where the log shows them; not reached if never logged. R-005, TC-003.
`;

// ---- rows ---------------------------------------------------------------------------------------------------
const FREE = '1. Free user (「Set to subscriber」 OFF)\n2. 「Test server」 ON, log capture running';
const PREM = '1. Premium user (「Set to subscriber」 ON)\n2. 「Test server」 ON, log capture running';
type Row = { id: number; sec: string; pre?: string; act: string; exp: string; pri?: string; ev?: string[]; refs?: string[]; notes?: string };
const rows: Row[] = [];
let sec = '';
const S = (s: string) => { sec = s; };
const R = (r: Omit<Row, 'sec'>) => rows.push({ ...r, sec });

S('Capture and sinks');
R({ id: 1, pre: FREE, act: '1. Run every journey of this table\n2. Score the logs with `log-check.ts check`', exp: 'Every event in the UMA log is in the Mixpanel log with the same params, and the other way round (no 「sink-missing」 / 「sink-extra」)\nEvery event name follows ^(_?[A-Z][a-zA-Z0-9]+){3}$\nEvery param line is readable JSON with only the params the sheet lists for that event', pri: 'P1', refs: ['R-001', 'R-002', 'R-003', 'R-007', 'R-008'], notes: 'Scoring row: its verdict comes from log-check/summary.md of the whole run. Mixpanel is compared until 2026-12-31 (REQ-004).' });
R({ id: 2, pre: '1. 「Test server」 ON, log capture running', act: '1. With 「Set to subscriber」 OFF, open the Launcher\n2. Turn 「Set to subscriber」 ON, relaunch and open the Launcher', exp: 'Step 1: every event carries subscription_plan="free"\nStep 2: every event carries subscription_plan="paid"', pri: 'P1', refs: ['R-004', 'R-006'] });
R({ id: 3, pre: FREE, act: '1. Set Settings › Appearance to 「Light」\n2. Set it to 「Dark」\n3. Turn notifications off for the app in Android settings\n4. Reopen the app', exp: 'appearance_mode = light / dark and push_authorized = false appear where the log shows user properties\nsubscription_paid_plan = free', pri: 'P3', refs: ['R-005'], notes: 'Q-14' });
R({ id: 4, pre: '1. App data cleared (`pm clear`)\n2. Log capture running', act: '1. Launch the app\n2. Go through the consent and notification steps\n3. Watch the new-user intro and its Premium page', exp: '「Launcher_Opening_End」 content = $content_id or IAP\n「Monetize_Subscription_Appear」 from = open_intro_new, feature = update_intro_new_user', pri: 'P2', ev: ['Monetize_Subscription_Appear', 'Launcher_Opening_End'], notes: 'Q-2, Q-11: on 20.19.5 nothing is logged on the first launch after a clear (Production).' });
R({ id: 5, pre: '1. A previous release installed and used\n2. Log capture running', act: '1. Update to the build under test\n2. Launch the app\n3. Tap the upgrade intro video\'s CTA', exp: '「OpenIntro_upgradevideo_Appear」 feature = $feature_name\n「OpenIntro_upgradevideo_Click」 feature = $feature_name\nThe feature opened next carries from = opening_intro_upgrade_user', pri: 'P2', ev: ['OpenIntro_upgradevideo_Appear', 'OpenIntro_upgradevideo_Click'], notes: 'Q-1. Needs the previous release\'s APK (update in place, no uninstall).' });

S('Launcher');
R({ id: 10, pre: FREE, act: '1. Relaunch the app\n2. Close any dialog\n3. Scroll the Launcher to the bottom', exp: '「Launcher_Wall_Appear」 once\n「Launcher_TopBanner_Appear」 banner = [$banner_id]\n「Launcher_Shortcut_Appear」 shortcut = each shortcut shown\n「Launcher_SeasonalBanner_Appear」 style = each card shown\n「Launcher_Content_Appear」, 「Launcher_Trendy_Appear」, 「Launcher_AITool_Appear」 and 「Launcher_Banner_Appear」 for the blocks shown', pri: 'P1', ev: ['Launcher_Wall_Appear', 'Launcher_TopBanner_Appear', 'Launcher_Shortcut_Appear', 'Launcher_SeasonalBanner_Appear', 'Launcher_Content_Appear', 'Launcher_Trendy_Appear', 'Launcher_AITool_Appear', 'Launcher_Banner_Appear'], notes: 'R0 (2026-12-14): each Launcher_Shortcut_Appear fired twice per show; report the count.' });
R({ id: 11, pre: FREE, act: 'Tap the 「AI Removal」 shortcut', exp: '「Launcher_Shortcut_Tap」 shortcut = PHDM_Launcher_Shortcut_AI_Removal\nThe room\'s next event with a from param has from = Launcher_Shortcut', pri: 'P1', ev: ['Launcher_Shortcut_Tap'], notes: 'Q-7' });
R({ id: 12, pre: FREE, act: 'Tap the top banner', exp: '「Launcher_TopBanner_Tap」 banner = [$banner_id] of the banner shown\nThe page it opens reports from = Launcher_TopBanner', pri: 'P2', ev: ['Launcher_TopBanner_Tap'] });
R({ id: 13, pre: FREE, act: 'Tap a seasonal banner card', exp: '「Launcher_SeasonalBanner_Tap」 style = the card\'s $style_id\nThe feature opened reports from = Launcher_SeasonalBanner', pri: 'P2', ev: ['Launcher_SeasonalBanner_Tap'] });
R({ id: 14, pre: FREE, act: '1. Tap 「View all」 on the seasonal section\n2. Tap a template on that page', exp: 'Step 1: 「Launcher_SeasonalBanner_Appear」 category_view_all = $category_id\nStep 1: 「Launcher_TrendingContentPage_Appear」 style = $style_id\nStep 2: 「Launcher_TrendingContentPage_Tap」 style = the template\'s $style_id\nStep 2: the feature opened reports from = seasonal_banner_view_all', pri: 'P2', ev: ['Launcher_TrendingContentPage_Appear', 'Launcher_TrendingContentPage_Tap'] });
R({ id: 15, pre: FREE, act: 'Tap a Trendy item', exp: '「Launcher_Trendy_Tap」 style = $style_id\nThe feature opened reports from = Launcher_Trendy', pri: 'P2', ev: ['Launcher_Trendy_Tap'] });
R({ id: 16, pre: FREE, act: 'Tap an AI tool item', exp: '「Launcher_AITool_Tap」 style = $style_id\nThe feature opened reports from = Launcher_SmartAITool', pri: 'P2', ev: ['Launcher_AITool_Tap'] });
R({ id: 17, pre: FREE, act: 'Tap a Launcher content item (feature tryout / AI magic card)', exp: '「Launcher_Content_Tap」 content = the item\'s $feature_name or $content_id', pri: 'P2', ev: ['Launcher_Content_Tap'], notes: 'Q-7' });
R({ id: 18, pre: FREE, act: 'Tap a Launcher banner', exp: '「Launcher_Banner_Tap」 banner = [$banner_id]', pri: 'P2', ev: ['Launcher_Banner_Tap'] });
R({ id: 19, pre: '1. Free user\n2. 「Test server」 ON, log capture running\n3. A 「New Content」 dialog is due on launch', act: '1. Relaunch the app\n2. Tap 「Try」 on one item\n3. Relaunch until the dialog shows again\n4. Tap the main CTA', exp: 'Step 1: 「Launcher_ContentDialog_Appear」 style = $style_id\nStep 2: 「Launcher_ContentDialog_Try」 style = the item\'s $style_id\nStep 4: 「Launcher_ContentDialog_CTAtap」 style = $style_id\nStep 4: 「Launcher_EventPage_Appear」 from = Launcher_ContentDialog when an event page opens\nThe feature opened reports from = Launcher_ContentDialog', pri: 'P1', ev: ['Launcher_ContentDialog_Appear', 'Launcher_ContentDialog_Try', 'Launcher_ContentDialog_CTAtap', 'Launcher_EventPage_Appear'], notes: 'R0: GenAI_Feature_Generate after the CTA had from="" (finding).' });
R({ id: 20, pre: '1. Free user\n2. A sale promo popup is live', act: 'Tap the sale promo popup\'s CTA', exp: '「Launcher_EventPage_Appear」 from = sale_promo_popup', pri: 'P3', ev: ['Launcher_EventPage_Appear'], notes: 'Not reached when no promo is live.' });
R({ id: 21, pre: FREE, act: '1. Tap the Launcher floating button\n2. Tap a feature on the collection page', exp: 'Step 1: 「Launcher_FloatingButton_Tap」 once\nStep 1: 「Launcher_CollectionPage_Appear」 from = Launcher_FloatingButton\nStep 2: 「Launcher_CollectionPage_Tap」 feature = $feature_name\nStep 2: the feature opened reports from = Launcher_CollectionPage', pri: 'P1', ev: ['Launcher_FloatingButton_Tap', 'Launcher_CollectionPage_Appear', 'Launcher_CollectionPage_Tap'] });
R({ id: 22, pre: FREE, act: 'Drag the floating button to another place', exp: '「Launcher_FloatingButton_Drag」 once per drag, no params', pri: 'P1', ev: ['Launcher_FloatingButton_Drag'], notes: 'Q-5' });
R({ id: 23, pre: FREE, act: '1. Open the bingo page from the collection page\n2. Complete one line\n3. Complete a move that finishes two lines at once', exp: 'Step 1: 「Launcher_BingoPage_Appear」 from = Launcher_CollectionPage\nStep 2: 「Launcher_BingoPage_Bingo」 once\nStep 3: 「Launcher_BingoPage_Bingo」 twice', pri: 'P1', ev: ['Launcher_BingoPage_Appear', 'Launcher_BingoPage_Bingo'], notes: 'Lines are completed by generating with the bingo features; credits are spent.' });
R({ id: 24, pre: FREE, act: '1. Open My AI Artwork\n2. Open the bingo page from there', exp: '「Launcher_BingoPage_Appear」 from = Artwork', pri: 'P2', ev: ['Launcher_BingoPage_Appear'] });
R({ id: 25, pre: '1. Free user\n2. Notifications allowed\n3. A local notification posted by the app', act: 'Tap the notification', exp: '「Push_View_Click」 push_type = local_notificaiton, push_source = app_local\n「Launcher_CollectionPage_Appear」 from = PushNotification when it opens the collection page', pri: 'P2', ev: ['Push_View_Click', 'Launcher_CollectionPage_Appear'], notes: 'R0: Push_View_Click was sent on a plain launch with no params (subscription_plan only).' });
R({ id: 26, pre: '1. Free user\n2. A server (MSR) push received', act: 'Tap the push', exp: '「Push_View_Click」 push_type = remote_notification, push_source = msr, push_id = [$push_id], deeplink = [$deeplink]', pri: 'P2', ev: ['Push_View_Click'], notes: 'Needs a push sent to the phone by the team; not reached otherwise.' });
R({ id: 27, pre: FREE, act: 'Find and tap the promotion of another CyberLink app', exp: '「Promote_App_Appear」 app = VividAI / VividCut / Promeo\n「Promote_App_Tap」 app = the same app', pri: 'P3', ev: ['Promote_App_Appear', 'Promote_App_Tap'], notes: 'Q-12' });

S('AI Videos and AI Photos tabs');
R({ id: 30, pre: FREE, act: 'Open the 「AI Videos」 tab', exp: '「AIVideos_Wall_Appear」 once\n「AIVideos_Content_Appear」 feature = image_to_video / ai_anime_video / my_artwork, style = $style_id\n「AIVideo_Feature_Appear」 feature = $feature_name / my_artwork', pri: 'P2', ev: ['AIVideos_Wall_Appear', 'AIVideos_Content_Appear', 'AIVideo_Feature_Appear'] });
R({ id: 31, pre: FREE, act: '1. Tap a content item on 「AI Videos」\n2. Go back\n3. Tap a feature on 「AI Videos」', exp: 'Step 1: 「AIVideos_Content_Tap」 feature = the item\'s feature\nStep 3: 「AIVideo_Feature_Tap」 feature = the feature tapped\nThe feature opened reports from = AIVideo', pri: 'P2', ev: ['AIVideos_Content_Tap', 'AIVideo_Feature_Tap'] });
R({ id: 32, pre: FREE, act: '1. Open the 「AI Photos」 tab\n2. Tap a feature\n3. Go back and tap 「My Artwork」', exp: 'Step 1: 「AIMagicStudio_Feature_Appear」 feature = each feature shown\nStep 2: 「AIMagicStudio_Feature_Tap」 feature = the feature tapped, then from = AIPhoto in the feature\nStep 3: 「AIMagicStudio_Feature_Tap」 feature = my_artwork', pri: 'P2', ev: ['AIMagicStudio_Feature_Appear', 'AIMagicStudio_Feature_Tap'] });

S('UGC');
const UGC = '1. Free user\n2. 「Force show UGC tab」 ON\n3. 「Test server」 ON, log capture running';
R({ id: 35, pre: UGC, act: '1. Open the UGC (Discover) tab\n2. Tap a content item\n3. Tap 「Use」 on its preview', exp: 'Step 1: 「UGC_Content_Appear」 feature, style = each item shown\nStep 2: 「UGC_Content_Tap」 feature, style of the item\nStep 3: 「UGC_Content_Use」 feature, style of the item', pri: 'P2', ev: ['UGC_Content_Appear', 'UGC_Content_Tap', 'UGC_Content_Use'], notes: 'Repeat for ai_creative_studio, ai_try_on, character_motion_swap and image_to_video items.' });
R({ id: 36, pre: UGC, act: '1. Use a UGC style and generate without changing the prompt\n2. Use another and generate after editing the prompt', exp: 'Step 1: 「UGC_Content_Generate」 feature, style, prompt = <empty string>\nStep 2: 「UGC_Content_Generate」 prompt = the edited text\nmode / upload_apparel_photo_quantity / video_length as the feature uses them', pri: 'P2', ev: ['UGC_Content_Generate'], notes: 'One generate per feature: ai_creative_studio, ai_try_on, character_motion_swap, image_to_video.' });
R({ id: 37, pre: UGC, act: 'Tap the creator link (blue check) on a UGC preview', exp: '「UGC_Hyperlink_Tap」 feature, style, user = $user_id', pri: 'P3', ev: ['UGC_Hyperlink_Tap'] });

S('GenAI features');
const CRED = '1. Free user with credits\n2. 「Test server」 ON, log capture running';
R({ id: 40, pre: CRED, act: '1. Open AI Creative Studio from its Launcher shortcut\n2. Pick a template and upload one photo\n3. Tap 「Generate」\n4. Save the result', exp: 'Step 3: 「GenAI_Feature_Generate」 feature = ai_creative_studio, style = the template\'s $style_id, is_customize = false, from = Launcher_Shortcut, free_quantity = true / false\nStep 3: 「AICreativeStudio_Generate_Status」 generate_status = succeed, style\nStep 4: 「GenAI_Result_Save」 feature = ai_creative_studio, style', pri: 'P1', ev: ['GenAI_Feature_Generate', 'AICreativeStudio_Generate_Status', 'GenAI_Result_Save'], notes: 'R0: is_customize was "FALSE" (upper case), finding. Q-8' });
R({ id: 41, pre: CRED, act: '1. Open AI Creative Studio 「Custom」\n2. Generate with GPT Image 2 and a typed prompt\n3. Generate with Nano Banana and a typed prompt', exp: 'Step 2: style = Style_002_Custom_ChatGPT, prompt = the text typed\nStep 3: style = Style_001_Custom_Gemini, prompt = the text typed\nis_customize = true and customize_config = $json_string when the custom options are changed', pri: 'P1', ev: ['GenAI_Feature_Generate', 'AICreativeStudio_Generate_Status'] });
R({ id: 42, pre: CRED, act: '1. Generate AI Try-On with a Female style\n2. Generate with a Male style\n3. Generate with a Pet & Doll style\n4. Generate with Custom and 2 uploaded apparel photos\n5. Save one result', exp: '「GenAI_Feature_Generate」 feature = ai_try_on, category = female / male / pet&doll\n「AITryOn_Generate_Status」 category, style, generate_status = succeed\nStep 4: upload_apparel_photo_quantity = 2\nStep 5: 「GenAI_Result_Save」 feature = ai_try_on, model', pri: 'P1', ev: ['AITryOn_Generate_Status'] });
R({ id: 43, pre: CRED, act: '1. Generate AI Hairstyle with a Female style\n2. Generate with a Male style\n3. Generate Hair Volume', exp: 'feature = ai_hairstyle, then hair_volume\n「AIHairStyle_Generate_Status」 category = female / male, style, generate_status = succeed', pri: 'P2', ev: ['AIHairStyle_Generate_Status'] });
R({ id: 44, pre: CRED, act: '1. Open AI Hair Color\n2. Generate one colour\n3. Save the result', exp: '「GenAI_Feature_Generate」 feature = ai_hair_color, style = intense_cool / intense_warm / natural_cool / natural_warm\n「GenAI_Result_Save」 feature = ai_hair_color', pri: 'P1', ev: ['GenAI_Feature_Generate', 'GenAI_Result_Save'] });
R({ id: 45, pre: CRED, act: '1. Generate Character Motion Swap with a sample video\n2. Generate AI Video Try-On keeping the video background\n3. Save both results', exp: 'feature = character_motion_swap with sample_video, video_length\nfeature = ai_video_try_on with mode = keep_the_video_background\n「GenAI_Result_Save」 feature, style, model for each', pri: 'P2', ev: ['GenAI_Feature_Generate', 'GenAI_Result_Save'] });
R({ id: 46, pre: CRED, act: '1. Generate AI Glow Up\n2. Generate AI Face Swap (GenAI)\n3. Generate AI Group Shot and save it', exp: '「GenAI_Feature_Generate」 feature = ai_glow_up, ai_face_swap, ai_group_shot, each with style\n「GenAI_Result_Save」 feature = ai_group_shot', pri: 'P2', ev: ['GenAI_Feature_Generate'] });
R({ id: 47, pre: CRED, act: '1. Generate AI Background\n2. Generate AI Expand\n3. Generate Image Fusion\n4. Generate AI Replace with a prompt\n5. Generate AI Replace with a reference image', exp: 'feature = ai_background, ai_expand (expand_ratio), image_fusion (custom_add_image), ai_replace\nStep 4: replace_mode = prompt\nStep 5: replace_mode = ref_image', pri: 'P2', ev: ['GenAI_Feature_Generate'] });
R({ id: 48, pre: CRED, act: '1. Generate AI Sketch (Realistic and Artistic)\n2. Generate AI Cartoon\n3. Generate AI Scene\n4. Generate AI Anime', exp: 'feature = ai_sketch (style = [$ai_sketch_realistic_id]), ai_cartoon, ai_scene, ai_anime, each with style and from', pri: 'P2', ev: ['GenAI_Feature_Generate'] });
R({ id: 49, pre: CRED, act: '1. Run AI Enhance Advanced on a photo\n2. Save the result', exp: '「GenAI_Feature_Generate」 feature = ai_enhance_advanced\n「AIEnhanceAdvanced_Generate_Status」 generate_status = succeed\n「GenAI_Result_Save」 feature = ai_enhance_advanced', pri: 'P2', ev: ['AIEnhanceAdvanced_Generate_Status'] });
R({ id: 50, pre: CRED, act: '1. Open Cinematic Reel Creator from Swipe Collage\n2. Generate with the previous images applied\n3. Generate again without them\n4. Save the reel', exp: '「GenAI_Feature_Generate」 feature = cinematic_reel_creator, from = swipe_collage\nStep 2: is_previous_images_applied = true\nStep 3: is_previous_images_applied = false\nStep 4: 「GenAI_Result_Save」 feature = cinematic_reel_creator', pri: 'P1', ev: ['GenAI_Feature_Generate', 'GenAI_Result_Save'] });
R({ id: 51, pre: CRED, act: '1. Open AI Replace from the Launcher shortcut and go back\n2. Open it again from the 「AI Photos」 tab\n3. Generate', exp: '「GenAI_Feature_Generate」 from = AIPhoto (the last entry wins)', pri: 'P2', ev: ['GenAI_Feature_Generate'] });
R({ id: 52, pre: CRED, act: '1. Start an AI Creative Studio generation\n2. Turn on airplane mode before the result arrives', exp: '「AICreativeStudio_Generate_Status」 generate_status = general_failed\nThe credit is refunded as the app shows', pri: 'P2', ev: ['AICreativeStudio_Generate_Status'], notes: 'nsfw_failed is not forced: reported when the server returns it.' });
R({ id: 53, pre: '1. Free user with credits\n2. An AI Replace result made with a prompt', act: '1. Tap 「Replace More」 on the result page and generate\n2. Tap 「Generate More」 on the result page\n3. Tap 「Replace More」 on the result in My Artwork and generate\n4. Do step 3 on a result made with a reference image', exp: 'Step 1: 「Replace_More_Generate」 replace_mode = prompt_resultpage\nStep 2: 「Replace_GenerateMore_Generate」 replace_mode = prompt\nStep 3: 「Replace_More_Generate」 replace_mode = prompt_artwork\nStep 4: 「Replace_More_Generate」 replace_mode = ref_image_artwork', pri: 'P2', ev: ['Replace_More_Generate', 'Replace_GenerateMore_Generate'] });
R({ id: 54, pre: CRED, act: '1. Generate AI Art with the one-time free try\n2. Generate again with credits\n3. Save a result', exp: '「ArtisticAvatar_Result_Generate」 used_styles, category, from\nStep 1: free_quantity = true\nStep 2: free_quantity = false\n「ArtisticAvatar_Generate_Status」 category, style, generate_status = succeed\nStep 3: 「ArtisticAvatar_Result_Save」 used_styles, category', pri: 'P2', ev: ['ArtisticAvatar_Result_Generate', 'ArtisticAvatar_Generate_Status', 'ArtisticAvatar_Result_Save'] });
R({ id: 55, pre: CRED, act: '1. Generate Face Swap with 1 face\n2. Generate Face Swap with 2 faces\n3. Save a result\n4. Tap the button to Image to Video on the result page', exp: '「FaceSwap_Result_Generate」 used_styles, face = 1 / 2, free_quantity, from\n「FaceSwap_Result_Save」 used_styles, face\nStep 4: 「Photo_Feature_Click」 feature = face_swap_2video', pri: 'P2', ev: ['FaceSwap_Result_Generate', 'FaceSwap_Result_Save'] });

S('Image to Video and video packs');
R({ id: 60, pre: CRED, act: '1. Open Image to Video from its Launcher shortcut\n2. Generate one solo photo, standard quality, with a style\n3. Save the video', exp: '「ImageToVideo_Result_Generate」 duration, quality = standard, used_styles = [$style_id], mode = 1_solo_photo, from = Launcher_Shortcut\n「ImageToVideo_Result_Save」 the same values plus model = [model guid], bgm = on / off, input_mode = single', pri: 'P1', ev: ['ImageToVideo_Result_Generate', 'ImageToVideo_Result_Save'] });
R({ id: 61, pre: CRED, act: '1. Generate with start and end photos, pro quality, a custom prompt\n2. Generate with one duo photo and BGM off\n3. Save each', exp: 'Step 1: input_mode = start_end, quality = pro, used_styles = custom, prompt = the text, mode = 2_solo_photos\nStep 2: mode = 1_duo_photo, bgm = off\nduration is one of 4 / 5 / 6 / 8 / 10 / 12 / 15', pri: 'P2', ev: ['ImageToVideo_Result_Generate', 'ImageToVideo_Result_Save'] });
R({ id: 62, pre: CRED, act: '1. Generate a Headshot pack\n2. Save a headshot', exp: '「Headshot_Pack_Generate」 plan = $number_of_images, used_styles\n「Headshot_Result_Save」 used_styles', pri: 'P3', ev: ['Headshot_Pack_Generate', 'Headshot_Result_Save'] });
R({ id: 63, pre: CRED, act: '1. Generate an AI Anime Video pack\n2. Save the video', exp: '「AnimeVideo_Pack_Generate」 plan = $number_of_sec, used_styles, from\n「AnimeVideo_Result_Save」 used_styles', pri: 'P3', ev: ['AnimeVideo_Pack_Generate', 'AnimeVideo_Result_Save'] });

S('AI Edit Agent');
R({ id: 70, pre: CRED, act: '1. Open AI Edit Agent from the Launcher shortcut\n2. From the top banner\n3. From the 「AI Photos」 tab\n4. From the edit room\n5. From My Artwork', exp: '「AIEditAgent_Entry_Appear」 from = Launcher_Shortcut, Launcher_TopBanner, AIPhoto, EditRoom, Artwork, one per entry', pri: 'P1', ev: ['AIEditAgent_Entry_Appear'] });
R({ id: 71, pre: '1. Free user with free chats left\n2. 「Test server」 ON, log capture running', act: '1. Add one photo with a tag\n2. Type a request and tap 「Send」\n3. Wait for an image reply', exp: '「AIEditAgent_Request_Sent」 trigger_source = user_input, request_text = the text, is_first_chat = true, input_image_count = 1, image_tag_used = true\n「AIEditAgent_Response_Received」 trigger_source = user_input, response_type = text / image, response_status = succeed\n「AIEditAgent_Generate_Status」 generate_status = succeed, tool_type, prompt', pri: 'P1', ev: ['AIEditAgent_Request_Sent', 'AIEditAgent_Response_Received', 'AIEditAgent_Generate_Status'] });
R({ id: 72, pre: CRED, act: '1. Tap a welcome suggestion and send it\n2. Tap another, edit its text and send', exp: 'Step 1: trigger_source = welcome_suggestion_pool, request_text = the suggestion title\nStep 2: trigger_source = user_input', pri: 'P2', ev: ['AIEditAgent_Request_Sent', 'AIEditAgent_Response_Received'] });
R({ id: 73, pre: CRED, act: 'Send a suggestion offered after the photo analysis', exp: 'trigger_source = analysis_suggestion_pool on 「AIEditAgent_Request_Sent」 and 「AIEditAgent_Response_Received」', pri: 'P2', ev: ['AIEditAgent_Request_Sent'] });
R({ id: 74, pre: CRED, act: 'Pick a style in the inspiration library and send it', exp: '「AIEditAgent_Request_Sent」 trigger_source = inspiration_library, inspiration_style = $style_id, inspiration_category = $category_id', pri: 'P1', ev: ['AIEditAgent_Request_Sent'] });
R({ id: 75, pre: CRED, act: '1. Ask the agent for a video\n2. Like the video reply\n3. Save the video', exp: '「AIEditAgent_Response_Received」 response_type = video\n「AIEditAgent_ResponseFeedback_Click」 response_type = video\n「AIEditAgent_Result_Save」 result_type = video', pri: 'P1', ev: ['AIEditAgent_Response_Received', 'AIEditAgent_ResponseFeedback_Click', 'AIEditAgent_Result_Save'] });
R({ id: 76, pre: CRED, act: '1. Tap 👍 on a text reply\n2. Tap 👎 on an image reply', exp: '「AIEditAgent_ResponseFeedback_Click」 feedback_type = like, then dislike, each with the reply\'s trigger_source, trigger_source_details, response_type, response_details', pri: 'P2', ev: ['AIEditAgent_ResponseFeedback_Click'] });
R({ id: 77, pre: CRED, act: '1. Save an image result in the agent room\n2. Save an agent result in My Artwork', exp: '「AIEditAgent_Result_Save」 from = agent_feature_room, then artwork, result_type = image', pri: 'P1', ev: ['AIEditAgent_Result_Save'] });
R({ id: 78, pre: '1. Free user who has used 3 free chats\n2. 「Test server」 ON, log capture running', act: '1. Send a 4th request\n2. Tap the dialog\'s upgrade CTA, go back\n3. Send again and tap close', exp: '「AIEditAgent_Dialog_Appear」 trigger_source = free_user_free_chats_exhausted\nStep 2: 「AIEditAgent_Dialog_Click」 cta_type = upgrade_premium\nStep 3: 「AIEditAgent_Dialog_Click」 cta_type = close', pri: 'P1', ev: ['AIEditAgent_Dialog_Appear', 'AIEditAgent_Dialog_Click'], notes: 'One-way state: run after every row needing free chats (TC-071–TC-077).' });
R({ id: 79, pre: '1. Free user with free chats used and fewer credits than a request costs\n2. 「Test server」 ON, log capture running', act: 'Send a request', exp: '「AIEditAgent_Dialog_Appear」 trigger_source = credits_insufficient\n「AIEditAgent_Dialog_Click」 on the CTA tapped', pri: 'P2', ev: ['AIEditAgent_Dialog_Appear', 'AIEditAgent_Dialog_Click'], notes: 'Needs the Test-server credits spent down; run last.' });
R({ id: 80, pre: '1. Premium user who has used the Pro free chats\n2. 「Test server」 ON, log capture running', act: 'Send another request', exp: '「AIEditAgent_Dialog_Appear」 trigger_source = pro_user_free_chats_exhausted\nNo pro_plus value is sent', pri: 'P2', ev: ['AIEditAgent_Dialog_Appear'], refs: ['R-006'] });
R({ id: 81, pre: CRED, act: '1. With PowerDirector not installed, reach the agent\'s PowerDirector promotion and tap it\n2. Install PowerDirector and repeat', exp: '「AIEditAgent_Xpromote_Appear」 and 「AIEditAgent_Xpromote_Tap」 pdrm_install = false, then true', pri: 'P2', ev: ['AIEditAgent_Xpromote_Appear', 'AIEditAgent_Xpromote_Tap'], notes: 'Installing PowerDirector from Google Play is free; ask before installing.' });

S('Edit room');
R({ id: 90, pre: FREE, act: '1. Import a photo with a face and sky into the edit room\n2. Tap each tab: Edit, Enhance, Portrait, Effect', exp: '「Photo_User_Import」 user_photo_background, user_photo_potrait and the sky / face values\n「Photo_Tab_Appear」 tab = Edit / Enhance / Portrait / Effect\n「Photo_Tab_Click」 tab = each tab tapped', pri: 'P2', ev: ['Photo_User_Import', 'Photo_Tab_Appear', 'Photo_Tab_Click'], notes: 'R0 (12-10): Photo_Tab_Appear tab = "Quick Action", not in the sheet. Q-8' });
R({ id: 91, pre: FREE, act: '1. Open and apply Cutout (Cut)\n2. AI Enhance (standard and advanced modes)\n3. AI Exposure\n4. AI Removal (GenAI)\n5. A custom filter\n6. Subject detection in Adjustment', exp: '「Photo_Feature_Appear」 feature = cutout_cut, ai_enhance, ai_exposure, ai_removal_gai\n「Photo_Feature_Apply」 feature = each applied, with std_general / std_portrait / advanced_* for the enhance mode, custom_filter, subject_detection', pri: 'P2', ev: ['Photo_Feature_Appear', 'Photo_Feature_Apply'] });
R({ id: 92, pre: FREE, act: '1. Tap 「Remove」 in AI Removal\n2. Tap an uploaded custom filter\n3. Tap Image to Video 「View all」\n4. Tap subject detection in Adjustment', exp: '「Photo_Feature_Click」 feature = ai_removal, custom_filter, i2v_view_all, adjustment_subject_detection', pri: 'P2', ev: ['Photo_Feature_Click'] });
R({ id: 93, pre: FREE, act: '1. Apply quick actions (Auto, Subject, Retouch, Sky, Background, Presets, Wire) and AI Exposure\n2. Save the photo', exp: '「Photo_Result_Save」 used_features = [the features used] incl. quick_action_* and ai_exposure, with used_quick_action_* ids', pri: 'P2', ev: ['Photo_Result_Save'] });
R({ id: 94, pre: '1. Free user, PowerDirector installed\n2. 「Test server」 ON, log capture running', act: '1. Save a photo and stay on the save page\n2. Tap a social media icon\n3. Tap the PowerDirector promotion\n4. Tap 「to video」 on the save page', exp: 'Step 1: 「SavePage_Media_Appear」 social_media = instagram / facebook / X / line / snapchat / tiktok / threads / pinterest / more\nStep 1: 「SavePage_Xpromo_Appear」 pdrm_install = true\nStep 2: 「SavePage_Media_Tap」\nStep 3: 「SavePage_Xpromo_Tap」\nStep 4: 「Photo_Feature_Click」 feature = save_page_2video', pri: 'P1', ev: ['SavePage_Media_Appear', 'SavePage_Media_Tap', 'SavePage_Xpromo_Appear', 'SavePage_Xpromo_Tap'], notes: 'Q-4' });
R({ id: 95, pre: FREE, act: 'Tap 「Reuse」 on a result in My Artwork', exp: '「Artwork_Reuse_Click」 once', pri: 'P3', ev: ['Artwork_Reuse_Click'] });
R({ id: 96, pre: FREE, act: '1. Cut out a subject and save it as a sticker\n2. Animate a photo and save it', exp: '「Cutout_Result_Save」 used_features and the used_* ids\n「Animate_Result_Save」 used_features and the used_* ids', pri: 'P3', ev: ['Cutout_Result_Save', 'Animate_Result_Save'] });

S('Swipe Collage, Collage and Batch Edit');
R({ id: 100, pre: FREE, act: '1. Open Swipe Collage from its Launcher shortcut\n2. From the top banner\n3. From a seasonal banner card and from 「View all」\n4. From the content dialog\n5. From the collage room', exp: '「SwipeCollage_Room_Appear」 from = Launcher_Shortcut, Launcher_TopBanner, Launcher_SeasonalBanner, seasonal_banner_view_all, Launcher_ContentDialog, collage_room', pri: 'P1', ev: ['SwipeCollage_Room_Appear'], notes: 'Q-6' });
R({ id: 101, pre: FREE, act: '1. In Swipe Collage use stickers, frame, text, filter, a background, AI Enhance, AI Removal and add an image\n2. Save', exp: '「SwipeCollage_Result_Save」 used_feature = each used, used_background = texture_background / solid_background, used_filter = [$filter_id], used_fonts, used_text_backgrounds', pri: 'P1', ev: ['SwipeCollage_Result_Save'] });
R({ id: 102, pre: FREE, act: '1. In Collage open and apply replace, flip horizontal, flip vertical, adjust and filter\n2. Save with a stock photo', exp: '「Collage_Feature_Appear」 and 「Collage_Feature_Apply」 feature = each\n「Collage_Result_Save」 used_collage, used_filters, used_stocks = [getty] / [unsplash]', pri: 'P3', ev: ['Collage_Feature_Appear', 'Collage_Feature_Apply', 'Collage_Result_Save'] });
R({ id: 103, pre: FREE, act: '1. Open Batch Editing from its shortcut with 3 photos\n2. Open AI Enhance, Crop & Rotate and Adjustment\n3. Tap 「Apply to all」 in one, not in another\n4. Save', exp: '「BatchEdit_Room_Appear」 from = Launcher_Shortcut, photo_count = 3\n「BatchEdit_Feature_Appear」 feature = ai_enhance / crop_rotate / adjustment\n「BatchEdit_Feature_Apply」 apply_to_all = true with apply_to_all_count, and false\n「BatchEdit_Result_Save」 used_features, used_adjustment, photo_count = 3', pri: 'P1', ev: ['BatchEdit_Room_Appear', 'BatchEdit_Feature_Appear', 'BatchEdit_Feature_Apply', 'BatchEdit_Result_Save'] });

S('Camera, Video and ID Photo');
R({ id: 110, pre: FREE, act: '1. Open Camera, apply a filter and a makeup look\n2. Take a photo and save it', exp: '「Camera_Shutter_Tap」 once\n「Camera_Result_Save」 used_features, used_filters, used_makeup_* ids\n「Photo_Result_Save」 is also sent (Android sends both)', pri: 'P3', ev: ['Camera_Shutter_Tap', 'Camera_Result_Save'] });
R({ id: 111, pre: FREE, act: '1. Open video editing from a feature\n2. Add a sticker, text and music\n3. Save a 5-second video', exp: '「Video_Room_Appear」 from = the feature\n「Video_Result_Save」 used_features, used_stickers, used_fonts, used_music, video_duration = 5 (integer)', pri: 'P2', ev: ['Video_Room_Appear', 'Video_Result_Save'] });
R({ id: 112, pre: FREE, act: '1. In ID Photo open and apply size and colour\n2. Save', exp: '「IDPhoto_Feature_Appear」 / 「IDPhoto_Feature_Apply」 feature = size, color\n「IDPhoto_Result_Save」 used_color, used_size = <width>x<height>', pri: 'P3', ev: ['IDPhoto_Feature_Appear', 'IDPhoto_Feature_Apply', 'IDPhoto_Result_Save'] });

S('My Artwork');
R({ id: 120, pre: FREE, act: '1. Open My AI Artwork on the 「Recent」 tab\n2. Open the category list (☰)\n3. Pick 「AI Try-On」', exp: 'Step 2: 「Artwork_FeatureList_Open」 tab = the tab open\nStep 3: 「Artwork_FeatureList_Select」 selected_feature = the feature picked, tab = the tab open when tapped', pri: 'P1', ev: ['Artwork_FeatureList_Open', 'Artwork_FeatureList_Select'] });
R({ id: 121, pre: '1. Free user with results in two features\n2. 「Test server」 ON, log capture running', act: '1. Save a result on the 「AI Creative Studio」 tab\n2. Save a result on another tab', exp: '「Artwork_Result_Save」 tab = the tab open at the save', pri: 'P1', ev: ['Artwork_Result_Save'], notes: 'Q-9. R0: tab = "AI Creative Studio".' });

S('Subscription (Free user)');
R({ id: 130, pre: FREE, act: '1. Open the Premium page from the Launcher crown\n2. From Settings\n3. From Mine › credits\n4. From the credit shop\n5. From the media picker banner', exp: '「Monetize_Subscription_Appear」 room = launcher, settings, mine_credit, creditshop, media_picker, with from, feature, sku, iap_layout as the sheet lists\nNo pro_plus layout or value (Android Pro only)', pri: 'P1', ev: ['Monetize_Subscription_Appear'], refs: ['R-006'] });
R({ id: 131, pre: FREE, act: '1. In the edit room apply a premium feature (AI Removal, AI Enhance, AI Exposure) and tap save\n2. Apply a premium sticker and filter and tap save', exp: '「Monetize_Subscription_Appear」 room = photo, feature = the feature, iap_trigger_by = Premium tag / Paid style applied / Try before buy dialog\nfeature = ai_exposure for AI Exposure\nused_stickers / used_filters = the ids used', pri: 'P1', ev: ['Monetize_Subscription_Appear'] });
R({ id: 132, pre: FREE, act: 'Apply a premium hair colour and tap save', exp: '「Monetize_Subscription_Appear」 feature = ai_hair_color, used_hair_color = $guid', pri: 'P1', ev: ['Monetize_Subscription_Appear'] });
R({ id: 133, pre: FREE, act: '1. In Swipe Collage use a premium sticker, filter, frame, background, text, template, AI Enhance and AI Removal\n2. Tap save', exp: '「Monetize_Subscription_Appear」 used_swipe_collage = each premium item used', pri: 'P1', ev: ['Monetize_Subscription_Appear'] });
R({ id: 134, pre: FREE, act: '1. In Cinematic Reel Creator use AI Transition, AI Cinematic Shorts and Creative Reel\n2. Tap save', exp: '「Monetize_Subscription_Appear」 used_reel_creator = AITransition / AICinematicShorts / CreativeReel', pri: 'P1', ev: ['Monetize_Subscription_Appear'] });
R({ id: 135, pre: FREE, act: '1. On the Premium page tap the yearly plan\n2. Cancel the Google Play sheet', exp: '「Monetize_Subscription_Buy」 with the page\'s room, from, feature, sku and trial eligibility\nNo 「Monetize_Subscription_Pay」 after the cancel', pri: 'P1', ev: ['Monetize_Subscription_Buy'] });
R({ id: 136, pre: '1. Free user signed in to the Google Play test account\n2. 「Test server」 ON, log capture running', act: '1. Open the Premium page from AI Hair Color\n2. Tap a plan\n3. Complete the purchase on the Google Play sheet', exp: '「Monetize_Subscription_Pay」 with room, from, feature = ai_hair_color, sku\n「Monetize_Trial_Pay」 is not sent during the run', pri: 'P1', ev: ['Monetize_Subscription_Pay', 'Monetize_Trial_Pay'], notes: 'REQ-003: real subscription on Android only; tell the user the SKU and price and wait for their yes before the final tap. One-way state: run after every Free row. Q-10' });
R({ id: 137, pre: FREE, act: '1. Open the Premium page\n2. Close it without buying', exp: '「Monetize_DontLeave_Appear」 sku = $sku_id\n「Monetize_IAPDialog_Appear」 dialog_layout = wait_dont_leave_202605 (or another layout the sheet lists)', pri: 'P1', ev: ['Monetize_DontLeave_Appear', 'Monetize_IAPDialog_Appear'] });
R({ id: 138, pre: '1. Free user\n2. The 「Wait, don\'t leave」 dialog is open', act: '1. Tap 「Subscribe」\n2. Cancel the Google Play sheet\n3. Reopen the dialog and tap each other button (AI Removal, Image to Video, Continue, Claim)', exp: '「Monetize_DontLeave_Click」 sku, click = [subscribe]\n「Monetize_IAPDialog_Click」 dialog_layout, button = ai_removal / image_to_video / continue / claim', pri: 'P2', ev: ['Monetize_DontLeave_Click', 'Monetize_IAPDialog_Click'] });

S('IAP packs and credits');
R({ id: 140, pre: CRED, act: '1. Open a one-time pack page (e.g. Image to Video pack)\n2. Tap buy\n3. Cancel the Google Play sheet\n4. Buy it', exp: 'Step 1: 「Monetize_IAP_Appear」 from = $feature_name / image_to_video\nStep 2: 「Monetize_IAP_Buy」 from\nStep 3: 「Monetize_IAP_Pay」 status = failed\nStep 4: 「Monetize_IAP_Pay」 status = succeed', pri: 'P1', ev: ['Monetize_IAP_Appear', 'Monetize_IAP_Buy', 'Monetize_IAP_Pay'], notes: 'REQ-003: IAP packs may be bought; tell the user the item and price before the final tap.' });
R({ id: 141, pre: CRED, act: '1. From a GenAI feature, open the credit purchase page\n2. Tap a credit pack\n3. Buy it', exp: '「Monetize_Credit_Appear」 from = $feature_name, sku = $sku_id\n「Monetize_Credit_Buy」 from, sku\n「Monetize_Credit_Pay」 from, sku, status = succeed', pri: 'P1', ev: ['Monetize_Credit_Appear', 'Monetize_Credit_Buy', 'Monetize_Credit_Pay'], notes: 'REQ-003: credits may be bought; tell the user the pack and price before the final tap.' });
R({ id: 142, pre: FREE, act: '1. Tap the credit balance on Mine\n2. Claim the free credits there\n3. Claim them in the credit shop and the credit center', exp: '「Credit_View_Appear」 from = tabBar_mine_credit\n「Credit_Free_Claim」 from = mine_credit / credit_shop / credit_center', pri: 'P2', ev: ['Credit_View_Appear', 'Credit_Free_Claim'] });
R({ id: 143, pre: FREE, act: '1. Open the credit center\n2. Claim each task you can finish (share an artwork, follow on IG, follow on YT, invite a friend)', exp: '「CreditCenter_View_Appear」 once per visit\n「CreditCenter_Task_Claim」 task_type = share_artwork / follow_ig / follow_yt / invite_friend', pri: 'P2', ev: ['CreditCenter_View_Appear', 'CreditCenter_Task_Claim'] });

S('Premium user');
R({ id: 150, pre: PREM, act: '1. Open the VIP Benefit page from the footer\n2. Scroll to the bottom\n3. Tap a feature\'s media\n4. Tap 「View more」 under it', exp: '「VIPBenefit_View」 once\n「VIPBenefit_Item_Appear」 feature = each item shown\nStep 2: 「VIPBenefit_Scroll」 once\nStep 3: 「VIPBenefit_Item_Tap」 click = the feature\nStep 4: 「VIPBenefit_Item_Tap」 click = view_more', pri: 'P2', ev: ['VIPBenefit_View', 'VIPBenefit_Scroll', 'VIPBenefit_Item_Appear', 'VIPBenefit_Item_Tap'] });
R({ id: 151, pre: PREM, act: '1. Open the credit purchase page from the VIP Benefit page\n2. Open AI Edit Agent from the VIP Benefit page', exp: '「Monetize_Credit_Appear」 from = vip_benefit_page, never mine_tab\n「AIEditAgent_Entry_Appear」 from = vip_benefit_page', pri: 'P2', ev: ['Monetize_Credit_Appear', 'AIEditAgent_Entry_Appear'] });

S('Other prompts and dialogs');
R({ id: 160, pre: FREE, act: '1. Reach the rating dialog\n2. Pick 4 stars and send\n3. Answer the follow-up with a typed text', exp: '「RatingDialog_Appear」 once\n「RatingDialog_Tap」 star = 4\n「RatingDialog_ResponseFeedback」 response_details = the text sent', pri: 'P1', ev: ['RatingDialog_Appear', 'RatingDialog_Tap', 'RatingDialog_ResponseFeedback'], notes: 'Q-12' });
R({ id: 161, pre: '1. Free user\n2. The Trick or Treat event is live', act: '1. Trigger the game from a feature\n2. Tap each button (skip, close, collect the spooks, see collection, don\'t show again today)', exp: '「TrickOrTreat_Result」 feature, result = trick / treat, trick_style, bonus_pack\n「TrickOrTreat_Tap」 button = each tapped', pri: 'P1', ev: ['TrickOrTreat_Result', 'TrickOrTreat_Tap'], notes: 'A Halloween event: not reached when it is not live; ask RD for a switch.' });
R({ id: 162, pre: '1. Free user, signed out\n2. 「Test server」 ON, log capture running', act: 'Sign in from Settings › 「User Sign in」', exp: '「Account_SignIn_success」 from = setting', pri: 'P2', ev: ['Account_SignIn_success'], notes: 'Q-3. The user signs in (never the agent). from = launcher_reinstall needs a reinstall while signed in: not reached.' });
R({ id: 163, pre: FREE, act: 'Relaunch the app', exp: 'Events the app sends that the sheet lacks are listed for PM (e.g. 「Firebase_RemoteConfig_Fetch」 force = false)', pri: 'P3', refs: ['R-003'], notes: 'Q-13. Information, not a failure.' });

// ---- write ---------------------------------------------------------------------------------------------------
const tc = (i: number) => `TC-${String(i).padStart(3, '0')}`;
const cited = new Set<string>();
const csvRows = rows.map(r => {
  const refs = [...(r.refs ?? []), ...(r.ev ?? []).flatMap(e => { const ids = reqOf.get(e); if (!ids) throw new Error(`no requirement for ${e}`); return ids; })];
  refs.forEach(x => cited.add(x));
  const notes = [r.notes ?? ''].join('');
  return [tc(r.id), r.sec, r.pre ?? '', r.act, r.exp, r.pri ?? 'P2', [...new Set(refs)].join(', '), notes, 'new', 'New table'];
});
const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
writeFileSync(join(here, 'draft.csv'), '﻿' + ['ID,Section,Precondition,Action,Expected Result,Priority,Spec Ref,Notes,Change,Change Reason', ...csvRows.map(r => r.map(q).join(','))].join('\r\n') + '\r\n');

const ledger = `## Request ledger coverage
| Ledger entry | Requirements |
|---|---|
| REQ-001 | R-007 |
| REQ-002 | R-006 |
| REQ-004 | R-001 |
`;
const rowsOf = new Map<string, string[]>();
csvRows.forEach(c => c[6].split(', ').forEach(id => rowsOf.set(id, [...(rowsOf.get(id) ?? []), c[0]])));
const hidden = (sheet.events as Ev[]).flatMap(e => reqOf.get(e.name) ?? []).filter((v, i, a) => a.indexOf(v) === i)
  .map(id => `| ${id} | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | ${(rowsOf.get(id) ?? []).join(', ')} |`);
const grids = `## Added 2026-12-14 — coverage passes and standing inputs
### Hidden clauses

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
${hidden.join('\n')}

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
| KP-014 | ${r('Monetize_Subscription_Appear')} |
| KP-016 | ${r('ArtisticAvatar_Result_Generate', 'FaceSwap_Result_Generate')} |
${['KP-015', 'KP-017', 'KP-018', 'KP-019', 'KP-020', 'KP-021', 'KP-024', 'KP-025', 'KP-026', 'KP-027', 'KP-028', 'KP-029', 'KP-030', 'KP-032', 'KP-033', 'KP-034', 'KP-035', 'KP-036', 'KP-037', 'KP-038', 'KP-039', 'KP-040', 'KP-041', 'KP-042', 'KP-043', 'KP-044', 'KP-045', 'KP-046', 'KP-047', 'KP-048', 'KP-049', 'KP-050', 'KP-134'].map(k => `| ${k} | n/a (feature behaviour, not an event the tracking sheet lists) |`).join('\n')}
`;
const req = `# Event tracking (Mixpanel / UMA) — requirements (android)
Spec: PHDM-Event-2026-NEW.xlsx (「【2026 NEW】PHDM Event」, https://docs.google.com/spreadsheets/d/1TPeEqa-hh0j2VKUukcVUcm72M08xOdZwJ7m5QZnXh1w), parsed to specs/2026-12-14/extracted/events.json

How to read: each event requirement lists the params and values the sheet gives for Android; the run scores the log
against events.json with \`log-check.ts\` (qa_log_check skill), so a row's Expected Result names the events and the
values that journey must produce, and the full value lists are in the requirement and the sheet.

${general}
## Events (sheet order)
${evLines.join('\n')}

## Not for Android
${skipLines.join('\n')}

${questions}
${grids}
${ledger}`;
writeFileSync(join(here, 'requirements.md'), req);

const uncited = (sheet.events as Ev[]).map(e => e.name).filter(nm => !(reqOf.get(nm) ?? []).some(id => cited.has(id)));
console.log(`${rows.length} rows, ${evLines.length} event requirements, ${skipLines.length} not-for-Android`);
console.log(`Events with no row: ${[...new Set(uncited)].join(', ') || 'none'}`);
