// Draft 20261229-111933 of phd/event-tracking android: approved v2 moved onto the sheet's final snapshot
// (specs/2026-12-29; the sheet is frozen and the event definitions live in the PHDM Knowledge Center from now on,
// REQ-020) plus the rulings that came after v2 (REQ-013, REQ-015, REQ-017, REQ-019; KC answers). Writes draft.csv and
// requirements.md in this folder.
// Run from the repo root: node library/phd/event-tracking/android/drafts/20261229-111933/build-draft.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const T = 'library/phd/event-tracking/android';
const D = `${T}/drafts/20261229-111933`;
const rows = readRecords(readFileSync(`${T}/cases.csv`, 'utf8').replace(/^\uFEFF/, '')) as Record<string, string>[];
const cols = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];
const PRE = '1. Free user (「Set to subscriber」 OFF)\n2. 「Test server」 ON, log capture running';

const removed: Record<string, string> = {
  'TC-020': 'REQ-017 (KC #ece05a864a80): the PM no longer tracks the event page from the sale promo popup; R-152 moved to Not for Android.',
  'TC-022': 'REQ-013 (user, 2026-12-23): the floating-button drag does not matter; R-161 moved to Not for Android.',
};
const modified: Record<string, { set: Record<string, string>; reason: string }> = {
  'TC-003': {
    set: { 'Expected Result': 'After a relaunch, appearance_mode = light / dark and push_authorized = false appear on the 「MixpanelAgentHelper setUserProperties」 line (KF-001)\nsubscription_paid_plan = free\nNo user property on the 「[PHD-A][UMA]」 lines is not a finding (UMA has no user-property setting)', Notes: 'REQ-013: Q-14 answered.' },
    reason: 'REQ-013 (user, 2026-12-23): UMA has no user-property setting, so user properties are read on Mixpanel only and their absence on UMA is not a finding.',
  },
  'TC-004': {
    set: {
      Precondition: '1. The app uninstalled and the build under test reinstalled\n2. The PhotoDirector folder (test-server and log settings) copied onto the phone by hand before the first launch\n3. Log capture running',
      Notes: 'Q-2 (KC #b964da6831a3, no change yet). REQ-013: Q-11 answered, the copied folder replaces turning 「Test server」 on by hand.',
    },
    reason: 'REQ-013 (user, 2026-12-23): the new-user first launch is logged by reinstalling and copying the PhotoDirector folder onto the phone before the first launch (Q-11).',
  },
  'TC-011': {
    set: {
      Action: '1. Look at the Launcher shortcuts\n2. Tap the 「AI Removal」 shortcut',
      'Expected Result': 'Step 1: 「Launcher_Shortcut_Appear」 shortcut = object_removal for the AI Removal shortcut (the feature name, not PHDM_Launcher_Shortcut_*)\nStep 2: 「Launcher_Shortcut_Tap」 shortcut = object_removal, the same value as Appear\nThe room\'s next event with a from param has from = Launcher_Shortcut',
      'Spec Ref': 'R-141, R-142', Notes: 'Q-7 answered by KC #446fbc9af5cf. PHA262026P0322 (Appear sent PHDM_Launcher_Shortcut_AI_Removal on 20.19.7).',
    },
    reason: 'KC #446fbc9af5cf (REQ-017): Launcher_Shortcut_Appear and _Tap both send the feature name, the same value for one shortcut.',
  },
  'TC-041': {
    set: {
      'Expected Result': 'Step 2: style names the model version picked (e.g. GPT Image 2, not only ChatGPT), prompt = the text typed\nStep 3: style names the model version picked (e.g. Nano Banana 2, not only Gemini), prompt = the text typed\nis_customize = true and customize_config = $json_string when the custom options are changed',
      Notes: 'KC #cb1553424801: RD proposes the exact style values (like Image to Video\'s mode and model); verify after RD changes it.',
    },
    reason: 'KC #cb1553424801 (REQ-019): a Custom style must carry the model version, not only the vendor; the exact values are RD\'s to propose.',
  },
  'TC-042': {
    set: { 'Expected Result': '「GenAI_Feature_Generate」 feature = ai_try_on, category = female / male / pet&doll\n「AITryOn_Generate_Status」 category, style, generate_status = succeed\nStep 4: upload_apparel_photo_quantity = 2\nStep 5: 「GenAI_Result_Save」 feature = ai_try_on (no model: the sheet sends model for Wan 2.2 and Kling motion control only)' },
    reason: 'REQ-015: the sheet\'s note limits model on GenAI_Result_Save to Wan 2.2 and Kling motion control, so AI Try-On is not expected to send it.',
  },
  'TC-047': {
    set: { 'Expected Result': 'feature = ai_background, ai_expand (expand_ratio), image_fusion, ai_replace\nStep 4: replace_mode = prompt\nStep 5: replace_mode = ref_image\nNo custom_add_image on image_fusion (the sheet\'s note limits it to ai_creative_studio)' },
    reason: 'REQ-015: the sheet\'s note limits custom_add_image to ai_creative_studio, so Image Fusion is not expected to send it.',
  },
  'TC-090': {
    set: { 'Expected Result': '「Photo_User_Import」 user_photo_background, user_photo_portrait (the sheet\'s 「potrait」 is a typo) and the sky / face values\n「Photo_Tab_Appear」 tab = Edit / Enhance / Portrait / Effect\n「Photo_Tab_Click」 tab = each tab tapped' },
    reason: 'REQ-013 (user, 2026-12-23): the sheet\'s user_photo_potrait is a typo; user_photo_portrait is right.',
  },
  'TC-091': {
    set: {
      'Expected Result': '「Photo_Feature_Appear」 feature = cutout, ai_enhance, ai_exposure, ai_removal_gai\n「Photo_Feature_Apply」 feature = each applied (cutout, custom_filter, subject_detection), with std_general / std_portrait / advanced_* for the enhance mode',
      Notes: 'KC #762cb24496bc: Android sends cutout, not the sheet\'s cutout_cut. Photo_Feature_Apply ai_exposure is not in the sheet\'s list: information, not a finding (REQ-015).',
    },
    reason: 'KC #762cb24496bc (REQ-017): Android\'s cutout is right; REQ-015: ai_exposure on Photo_Feature_Apply is not in the sheet, so it is not expected there.',
  },
  'TC-094': {
    set: {
      Action: '1. Save a photo and stay on the save page\n2. Tap a social media icon\n3. Tap 「to video」 on the save page',
      'Expected Result': 'Step 1: 「SavePage_Media_Appear」 social_media = instagram / facebook / X / line / snapchat / tiktok / threads / pinterest / more\nStep 1: 「SavePage_Xpromo_Appear」 pdrm_install = true\nStep 2: 「SavePage_Media_Tap」\nStep 3: 「Photo_Feature_Click」 feature = save_page_2video',
      'Spec Ref': 'R-125, R-126, R-127', Notes: 'REQ-013: the Xpromo tap (Q-4) does not matter.',
    },
    reason: 'REQ-013 (user, 2026-12-23): the PowerDirector promotion tap (SavePage_Xpromo_Tap, Q-4) does not matter; R-128 moved to Not for Android.',
  },
  'TC-101': {
    set: {
      Action: '1. In Swipe Collage use stickers, frame, text, filter, a background, AI Enhance, AI Removal and add an image, over two pages\n2. Save both pages',
      'Expected Result': '「SwipeCollage_Result_Save」 used_feature = each used, used_background = texture_background / solid_background, used_filter = [$filter_id], used_fonts, used_text_backgrounds, used_stickers\nratio = $ratio, pages = 2 (the pages saved)\nNo style (not implemented on Android in the sheet)',
    },
    reason: 'Snapshot 2026-12-29: R-176 lists ratio and pages, which the row did not name; KC (Android code) says the save event records the pages actually saved.',
  },
  'TC-121': {
    set: {
      Action: '1. Save a result on the 「AI Creative Studio」 tab\n2. Save a result on another tab\n3. Save a result on the 「Recent」 tab',
      'Expected Result': 'Step 1: 「Artwork_Result_Save」 tab = ai_creative_studio (the feature code, not the tab name)\nStep 2: tab = that tab\'s feature code (e.g. ai_try_on)\nStep 3: tab = the feature code of the artwork saved, not Recent',
      Notes: 'Q-9 answered by KC #5deda74d16c2. RD (Jane Lai) to change; 20.19.7.1145 still sends the tab names; no eBug until RD changes it (user, 2026-12-23).',
    },
    reason: 'KC #5deda74d16c2 (REQ-019): tab sends the feature code, also from Recent (the artwork\'s own feature).',
  },
};
const added: Record<string, string>[] = [{
  ID: 'TC-164', Section: 'Swipe Collage, Collage and Batch Edit', Precondition: PRE,
  Action: '1. Open Swipe Collage and scroll its template list\n2. Tap a template',
  'Expected Result': 'Step 1: 「SwipeCollage_Content_Appear」 style = $style_id for each template shown\nStep 2: 「SwipeCollage_Content_Tap」 style = the tapped template\'s id',
  Priority: 'P2', 'Spec Ref': 'R-908', Notes: 'New in the 2026-12-29 snapshot with RD not ticked; KC (Android code) says the template impression and tap events carry the style id, so it is tested.',
  Change: 'new', 'Change Reason': 'Snapshot 2026-12-29 adds SwipeCollage_Content_Appear / _Tap (R-908).',
}];
const after = 'TC-100';

const out: Record<string, string>[] = [];
for (const r of rows) {
  const o: Record<string, string> = { ...r, Change: 'unchanged', 'Change Reason': '' };
  if (removed[r.ID]) Object.assign(o, { Change: 'removed', 'Change Reason': removed[r.ID] });
  const m = modified[r.ID];
  if (m) Object.assign(o, m.set, { Change: 'modified', 'Change Reason': m.reason });
  out.push(o);
  if (r.ID === after) out.push(...added);
}
for (const id of [...Object.keys(removed), ...Object.keys(modified), after]) if (!rows.some((r) => r.ID === id)) throw new Error(`no row ${id}`);
writeFileSync(`${D}/draft.csv`, '\uFEFF' + writeRecords(cols, out));

// requirements.md: approved text with the snapshot and the rulings.
let req = readFileSync(`${T}/requirements.md`, 'utf8').replace(/\r\n/g, '\n');
const sub = (re: RegExp, to: string) => { if (!re.test(req)) throw new Error(`requirements: ${re} not found`); req = req.replace(re, to); };
sub(/parsed to specs\/2026-12-14\/extracted\/events\.json/, 'final snapshot of 2026-12-29 (the sheet is frozen since 2026-12-15), parsed to specs/2026-12-29/extracted/events.json. From 2026-12-23 the event definitions live in the PHDM Knowledge Center (KC #446fbc9af5cf, REQ-020): where KC differs from the snapshot, KC wins and the requirement names the KC link');
sub(/(- R-005 [^\n]*)/, '$1 On Android UMA has no user-property setting: the properties are read on Mixpanel only, and their absence on UMA is not a finding (REQ-013, Q-14).');
sub(/(- R-142 [^\n]*)/, '$1 KC #446fbc9af5cf: 「Launcher_Shortcut_Appear」 and 「Launcher_Shortcut_Tap」 both send the feature name (AI Removal → object_removal), the same value for one shortcut.');
sub(/(- R-173 [^\n]*)/, '$1 KC #cb1553424801: a Custom style carries the model version picked (values proposed by RD). REQ-015: custom_add_image is sent for ai_creative_studio only (sheet note).');
sub(/(- R-174 [^\n]*)/, '$1 REQ-015: model is sent for Wan 2.2 and Kling motion control only (sheet note).');
sub(/(- R-176 \[Sheet: Swipe Collage row )8\]/, '$110]');
sub(/(- R-176 [^\n]*\n)/, '$1- R-908 [Sheet: Swipe Collage rows 8–9] 「SwipeCollage_Content_Appear」 and 「SwipeCollage_Content_Tap」 are sent to UMA (and Mixpanel until 2026-12-31) with style = $style_id. New in the 2026-12-29 snapshot, RD not ticked; KC (Android code, derived-swipe-collage) says the template impression and tap events carry the style id, so they are tested.\n');
sub(/(- R-179 [^\n]*)/, '$1 KC #5deda74d16c2: tab is the feature code (e.g. ai_try_on), never the tab name; from Recent, the feature code of the artwork saved.');
sub(/(- R-197 [^\n]*)/, '$1 KC #762cb24496bc: Android sends cutout, not cutout_cut.');
sub(/(- R-198 [^\n]*)/, '$1 KC #762cb24496bc: Android sends cutout. ai_exposure is not in the list: if sent, information only (REQ-015).');
sub(/(- R-204 [^\n]*)/, '$1 REQ-013: user_photo_potrait is a sheet typo; user_photo_portrait is right.');
// Moved to Not for Android.
const moveWhy: Record<string, string> = {
  'R-128': 'the PowerDirector promotion tap does not matter (REQ-013, user 2026-12-23)',
  'R-152': 'the PM no longer tracks the event page (KC #ece05a864a80, REQ-017)',
  'R-161': 'the floating-button drag does not matter (REQ-013, user 2026-12-23)',
};
const moved: string[] = [];
req = req.split('\n').filter((l) => {
  const id = Object.keys(moveWhy).find((x) => l.startsWith(`- ${x} `));
  if (id) { moved.push(`${l} — NOT TESTABLE: ${moveWhy[id]}`); return false; }
  return !Object.keys(moveWhy).some((x) => l.startsWith(`| ${x} |`));
}).join('\n');
if (moved.length !== 3) throw new Error(`moved ${moved.length} of 3`);
const nfEnd = req.indexOf('\n## Open questions');
req = req.slice(0, nfEnd).replace(/\n+$/, '\n') + moved.join('\n') + '\n' + req.slice(nfEnd);
sub(/(\| R-175 \|[^\n]*\n)/, '$1| R-908 | The event is sent in the background: nothing on screen shows it or its params | The 「[PHD-A][UMA]」 / 「[PHD-A][Mixpanel]」 logcat lines, scored by log-check.ts | TC-164 |\n');
// Open questions answered.
const answered: Record<string, string> = {
  'Q-4': 'Answered (REQ-013): the Xpromo tap does not matter; R-128 not tested.',
  'Q-5': 'Answered (REQ-013): the floating-button drag does not matter; R-161 not tested.',
  'Q-7': 'Answered (KC #446fbc9af5cf): Appear and Tap send the feature name.',
  'Q-9': 'Answered (KC #5deda74d16c2): the feature code, also from Recent.',
  'Q-11': 'Answered (REQ-013): reinstall and copy the PhotoDirector folder onto the phone before the first launch.',
  'Q-14': 'Answered (REQ-013): UMA has no user-property setting; read them on Mixpanel only.',
};
for (const [q, a] of Object.entries(answered)) sub(new RegExp(`(- ${q} [^\\n]*)`), `$1 — ${a}`);
sub(/(\| REQ-010 \|[^\n]*\n)/, '$1| REQ-013 | R-005, R-204 (R-128, R-161 moved to Not for Android) |\n| REQ-015 | R-173, R-174, R-198 |\n| REQ-017 | R-142, R-197, R-198 (R-152 moved to Not for Android) |\n| REQ-019 | R-173, R-179 |\n| REQ-020 | R-908; every requirement now reads the 2026-12-29 snapshot, KC winning |\n| REQ-021 | This draft: the table moved onto the 2026-12-29 snapshot (TC-164 new; TC-003, 004, 011, 041, 042, 047, 090, 091, 094, 101, 121 modified; TC-020, TC-022 removed) |\n');
writeFileSync(`${D}/requirements.md`, req);
console.log(`draft.csv: ${out.length} rows (new ${added.length}, modified ${Object.keys(modified).length}, removed ${Object.keys(removed).length}); requirements: ${moved.length} moved to Not for Android`);
