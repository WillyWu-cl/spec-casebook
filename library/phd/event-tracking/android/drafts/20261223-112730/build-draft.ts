// Draft 20261223-112730 of phd/event-tracking android: approved v1 with the REQ-010 changes (user, 2026-12-23):
// the New Content dialog, AI Face Swap and the "Wait, don't leave" dialog are removed from the Android app; AI Sketch /
// Cartoon / Anime are merged into AI Art. Writes draft.csv and requirements.md in this folder.
// Run from the repo root: node library/phd/event-tracking/android/drafts/20261223-112730/build-draft.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { readRecords, writeRecords } from '../../../../../../scripts/lib/csv.ts';

const T = 'library/phd/event-tracking/android';
const D = `${T}/drafts/20261223-112730`;
const rows = readRecords(readFileSync(`${T}/cases.csv`, 'utf8').replace(/^\uFEFF/, ''));
const cols = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'];

const removed: Record<string, string> = {
  'TC-019': 'REQ-010: the Launcher New Content dialog was removed from the Android app (R-149–R-151 moved to Not for Android).',
  'TC-055': 'REQ-010: AI Face Swap was removed from the Android app (R-210, R-211 moved to Not for Android).',
  'TC-137': "REQ-010: the 「Wait, don't leave」 dialog was removed from the Android app (R-108, R-110 moved to Not for Android).",
  'TC-138': "REQ-010: the 「Wait, don't leave」 dialog was removed from the Android app (R-109, R-111 moved to Not for Android).",
};
const modified: Record<string, { set: Record<string, string>; reason: string }> = {
  'TC-048': {
    set: {
      Action: '1. Open AI Art and generate with a style that replaced AI Sketch (Realistic or Artistic)\n2. Generate with a style that replaced AI Cartoon\n3. Generate AI Scene\n4. Generate with a style that replaced AI Anime',
      'Expected Result': 'Steps 1, 2 and 4: 「GenAI_Feature_Generate」 with the feature value AI Art sends (Q-15: ai_sketch / ai_cartoon / ai_anime, or one AI Art value), each with style and from\nStep 3: feature = ai_scene, with style and from',
      'Spec Ref': 'R-173, REQ-010',
    },
    reason: 'REQ-010: AI Sketch, AI Cartoon and AI Anime are merged into AI Art on Android; the row reaches them through AI Art (Q-15 asks which feature value it sends).',
  },
  'TC-046': {
    set: {
      Action: '1. Generate AI Glow Up\n2. Generate AI Group Shot and save it',
      'Expected Result': '「GenAI_Feature_Generate」 feature = ai_glow_up, ai_group_shot, each with style\n「GenAI_Result_Save」 feature = ai_group_shot',
    },
    reason: 'REQ-010: AI Face Swap was removed from the Android app, so its step and the ai_face_swap value are dropped.',
  },
  'TC-100': {
    set: {
      Action: '1. Open Swipe Collage from its Launcher shortcut\n2. From the top banner\n3. From a seasonal banner card and from 「View all」\n4. From the collage room',
      'Expected Result': '「SwipeCollage_Room_Appear」 from = Launcher_Shortcut, Launcher_TopBanner, Launcher_SeasonalBanner, seasonal_banner_view_all, collage_room',
    },
    reason: 'REQ-010: the New Content dialog was removed from the Android app, so the entry from it (from = Launcher_ContentDialog) is dropped.',
  },
};

const out = rows.map((r) => {
  const o: Record<string, string> = { ...r, Change: 'unchanged', 'Change Reason': '' };
  if (removed[r.ID]) Object.assign(o, { Change: 'removed', 'Change Reason': removed[r.ID] });
  const m = modified[r.ID];
  if (m) Object.assign(o, m.set, { Change: 'modified', 'Change Reason': m.reason });
  return o;
});
for (const id of [...Object.keys(removed), ...Object.keys(modified)]) if (!rows.some((r) => r.ID === id)) throw new Error(`no row ${id}`);
writeFileSync(`${D}/draft.csv`, '\uFEFF' + writeRecords(cols, out));

// requirements.md: approved text with the REQ-010 changes.
const rawReq = readFileSync(`${T}/requirements.md`, 'utf8'); const eol = rawReq.includes('\r\n') ? '\r\n' : '\n';
let req = rawReq.replace(/\r\n/g, '\n');
const lines = req.split('\n');
const move = ['R-108', 'R-109', 'R-110', 'R-111', 'R-149', 'R-150', 'R-151', 'R-210', 'R-211'];
const why: Record<string, string> = {
  'R-108': "the 「Wait, don't leave」 dialog", 'R-109': "the 「Wait, don't leave」 dialog", 'R-110': "the 「Wait, don't leave」 dialog",
  'R-111': "the 「Wait, don't leave」 dialog", 'R-149': 'the Launcher New Content dialog', 'R-150': 'the Launcher New Content dialog',
  'R-151': 'the Launcher New Content dialog', 'R-210': 'AI Face Swap', 'R-211': 'AI Face Swap',
};
const moved: string[] = [];
const kept = lines.filter((l) => {
  const id = move.find((x) => l.startsWith(`- ${x} `));
  if (id) { moved.push(`${l} — NOT TESTABLE: ${why[id]} was removed from the Android app (REQ-010, user 2026-12-23)`); return false; }
  const traced = move.find((x) => l.startsWith(`| ${x} |`));
  return !traced;
});
req = kept.join('\n');
const notFor = '## Not for Android\n';
if (!req.includes(notFor)) throw new Error('no Not for Android section');
const nfEnd = req.indexOf('\n## Open questions');
req = req.slice(0, nfEnd).replace(/\n+$/, '\n') + moved.join('\n') + '\n' + req.slice(nfEnd);
req = req.replace(/(- R-152 [^\n]*?)with from = sale_promo_popup \/ Launcher_ContentDialog\.([^\n]*)/,
  '$1with from = sale_promo_popup / Launcher_ContentDialog.$2 On Android the New Content dialog was removed, so only from = sale_promo_popup is reached (REQ-010).');
req = req.replace(/(- R-173 [^\n]*)/, '$1 On Android (REQ-010): AI Sketch, AI Cartoon and AI Anime are merged into AI Art (reached through AI Art, Q-15); AI Face Swap was removed, so feature = ai_face_swap and from = Launcher_ContentDialog are not reached.');
req = req.replace(/(\| R-152 \|[^\n]*\|) TC-019, TC-020 \|/, '$1 TC-020 |');
req = req.replace(/(- Q-14 [^\n]*\n)/, "$1- Q-15 AI Sketch, AI Cartoon and AI Anime are merged into AI Art on Android (user, 2026-12-23). Which `GenAI_Feature_Generate` feature value does AI Art send: ai_sketch / ai_cartoon / ai_anime by style, or one AI Art value (the sheet has none)? Assumption: the old values, by the style picked. R-173, TC-048.\n");
req = req.replace(/(\| REQ-004 \| R-001 \|\n)/, '$1| REQ-010 | R-152, R-173 (R-108–R-111, R-149–R-151, R-210, R-211 moved to Not for Android) |\n');
for (const must of ['Q-15', '| REQ-010 |', 'only from = sale_promo_popup', 'On Android (REQ-010)']) if (!req.includes(must)) throw new Error(`requirements: ${must} not applied`);
writeFileSync(`${D}/requirements.md`, req); void eol; // LF: check.ts reads the grids with LF only
console.log(`draft.csv: ${out.length} rows, removed ${Object.keys(removed).length}, modified ${Object.keys(modified).length}; requirements: ${moved.length} moved to Not for Android`);
