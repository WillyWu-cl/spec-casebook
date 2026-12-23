// Builds draft.csv for phd/artwork-recent-task-status. Run: node build-draft.ts <ios|android> [out.csv]
// The Android draft keeps its own copy of this script (its rows started from the iOS rows, 2026-12-21).
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const platform = (process.argv[2] ?? 'ios') as 'ios' | 'android';
const out = process.argv[3] ?? join(dirname(fileURLToPath(import.meta.url)), 'draft.csv');
const android = platform === 'android';

const phone = android ? 'Android phone' : 'iPhone';
const entry = android
  ? 'Launcher › AI Photos › My Artwork (top right)'
  : 'the Launcher’s My AI Artwork entry';
const base = `1. ${phone}, PhotoDirector (build under test) signed in
2. My AI Artwork holds finished photo works of at least two features, one processing task (F-1) and one failed photo task (F-2)`;
const open = `${base}
3. My AI Artwork open (${entry}) on 「Recent」, 「Photo」 selected, 「Show Failed Tasks」 ticked (as on entry)`;
const unticked = `${base}
3. My AI Artwork open (${entry}) on 「Recent」, 「Photo」 selected
4. 「Show Failed Tasks」 unticked by tapping it`;
const leave = android ? 'Tap ‹ (top left) to leave My AI Artwork' : 'Tap ‹ (top left) to leave My AI Artwork';

type Row = [string, string, string, string, string, string, string];
// Section, Precondition, Action, Expected Result, Priority, Spec Ref, Notes
const rows: Row[] = [];
const add = (...r: Row) => rows.push(r);

// --- Recent shows every task state
add('Recent shows every task state', base,
  `Open My AI Artwork (${entry})`,
  `The page opens on 「Recent」
「Show Failed Tasks」 shows as a check box at the right of the 「Photo」 / 「Video」 row, ticked
Recent lists the finished works, the processing task (F-1) and the failed task (F-2), newest first`,
  'P1', 'R-001, R-002, R-010, R-011', 'Q-1: the mockup draws the box unticked; the note says ticked on entry');
add('Recent shows every task state', open,
  `1. Look at the processing task (F-1) in Recent
2. Stay on Recent until the task finishes`,
  `While it runs, the task is listed in Recent with its progress state (as on its feature tab)
When it finishes, the same entry becomes a finished work in Recent without leaving the page
No duplicate entry for the task`,
  'P1', 'R-001, R-004', '');
add('Recent shows every task state', open,
  'Tap 「Show Failed Tasks」 to untick it',
  `The box is unticked
The failed task (F-2) disappears from Recent
The processing task (F-1) and the finished works stay listed`,
  'P1', 'R-003, R-012', '');
add('Recent shows every task state', unticked,
  'Tap 「Show Failed Tasks」 again to tick it',
  `The box is ticked
The failed task (F-2) shows again in Recent, in its place by date`,
  'P2', 'R-012', '');
add('Recent shows every task state',
  `${open}
4. A processing video task (Image to Video, F-1v) and a failed video task (F-2v)`,
  `1. Tap 「Video」
2. Tap 「Show Failed Tasks」 to untick it`,
  `Step 1: the processing and the failed video tasks are listed under 「Video」
Step 1: the photo tasks are not listed under 「Video」
Step 2: the failed video task disappears\nStep 2: the processing video task stays`,
  'P2', 'R-001, R-002, R-003, R-012', 'Q-4: tasks filed under 「Photo」 / 「Video」 by what they make');

// --- Check box on every category
add('Check box on every category', open,
  'Tap the tab of the feature the failed task (F-2) belongs to',
  `The tab shows 「Show Failed Tasks」, ticked, at the same place as on Recent
The failed task (F-2) is listed on the tab`,
  'P1', 'R-010, R-013, R-017', 'Q-5: feature tabs already list processing and failed tasks today');
add('Check box on every category', open,
  'Swipe the tab bar and tap every tab in turn, the last one included',
  `Every tab shows 「Show Failed Tasks」, ticked, including tabs with no works`,
  'P2', 'R-010', '');

// --- State shared within one visit
add('State shared within one visit', unticked,
  `1. Tap the tab of the feature the failed task (F-2) belongs to
2. Tap 「Recent」`,
  `Step 1: the box is unticked on the feature tab and F-2 is not listed there
Step 2: the box is still unticked on Recent and F-2 is still hidden`,
  'P1', 'R-013, R-017', '');
add('State shared within one visit', open,
  `1. Tap the tab of the feature the failed task (F-2) belongs to
2. Tap 「Show Failed Tasks」 to untick it
3. Tap 「Recent」`,
  `Step 2: F-2 disappears from the feature tab
Step 2: the processing task stays
Step 3: the box is unticked on Recent and F-2 is hidden there too`,
  'P1', 'R-012, R-013, R-017', '');
add('State shared within one visit', unticked,
  `1. Tap ☰ at the right of the tab bar
2. Choose the feature F-2 belongs to in 「All categories」`,
  `The feature tab opens with 「Show Failed Tasks」 unticked and F-2 not listed`,
  'P2', 'R-013', 'Variant: tab chosen from the All categories sheet');
add('State shared within one visit', unticked,
  `1. Tap 「Video」
2. Tap 「Photo」`,
  `The box stays unticked after each tap
The failed tasks stay hidden`,
  'P2', 'R-013', '');
add('State shared within one visit', unticked,
  `1. Open a finished work in Recent
2. Close the viewer back to My AI Artwork`,
  `Back on My AI Artwork the box is still unticked and F-2 is still hidden (record what shows: Q-2)`,
  'P2', 'R-013, R-014', 'Q-2: the viewer is assumed to be part of the same visit');
add('State shared within one visit', unticked,
  `1. Send PhotoDirector to the background (${android ? 'Home button' : 'swipe up to Home'})
2. Open PhotoDirector again`,
  `My AI Artwork shows again with the box still unticked and F-2 hidden (record what shows: Q-2)`,
  'P3', 'R-013, R-014', 'Q-2: background and return is assumed to be the same visit');

// --- Ticked again on every new visit
add('Ticked again on every new visit', unticked,
  `1. ${leave}
2. Open My AI Artwork again (${entry})`,
  `The box is ticked again
The failed task (F-2) is listed in Recent again`,
  'P1', 'R-011, R-014', '');
if (android) add('Ticked again on every new visit', unticked,
  `1. Press system Back to leave My AI Artwork
2. Open My AI Artwork again (${entry})`,
  `The box is ticked again and F-2 is listed in Recent`,
  'P2', 'R-011, R-014', 'Variant: leaving with system Back');
add('Ticked again on every new visit', unticked,
  `1. Close PhotoDirector from the app switcher
2. Launch PhotoDirector and open My AI Artwork (${entry})`,
  `The box is ticked and F-2 is listed in Recent`,
  'P2', 'R-011', '');
add('Ticked again on every new visit',
  `${unticked}
5. A feature with a History button (opens My AI Artwork on its own tab${android ? ', KP-026' : ''}) whose tab holds a failed task`,
  `1. ${leave}
2. Open that feature and tap its History button`,
  `My AI Artwork opens on that feature's tab with the box ticked and its failed task listed`,
  'P2', 'R-011, R-014', 'Variant: entry from a feature’s History button');

// --- Recent refills the list
add('Recent refills the list',
  `${base}
3. Recent holds more works than one screen, with failed tasks among the first screen's entries (F-3)
4. My AI Artwork open on 「Recent」, 「Photo」 selected, box ticked
5. The number of entries on the first screen counted`,
  `1. Tap 「Show Failed Tasks」 to untick it
2. Scroll Recent to the end`,
  `Step 1: the failed tasks go and later works move up, so the first screen is as full as before (no gaps, no blank tiles)
Step 2: every finished work and processing task is reached, in date order, each once, with no failed task and no endless loading`,
  'P1', 'R-015', 'Fixture F-3: several failed tasks; RD can say how many works one server page holds');
add('Recent refills the list',
  `${base}
3. A feature whose tab holds only failed tasks (F-2)
4. My AI Artwork open on that feature's tab, box ticked`,
  'Tap 「Show Failed Tasks」 to untick it',
  `The failed tasks go and the tab shows its empty state 「Nothing yet.」 (record what shows: Q-6)
The box stays shown so it can be ticked again`,
  'P2', 'R-012', 'Q-6: empty state assumed as for any empty tab (KP-028)');

// --- Select mode
add('Select mode', open,
  `1. Tap 「Select」
2. Tap 「Show Failed Tasks」
3. Tap 「Cancel」`,
  `Step 1: the box shows disabled (greyed) and stays ticked
Step 2: nothing changes: still ticked, F-2 still listed, selection unchanged
Step 3: the box is enabled again and can be unticked`,
  'P1', 'R-016', '');
add('Select mode', unticked,
  `1. Tap 「Select」
2. Tap 「Show Failed Tasks」
3. Tap 「Cancel」`,
  `Step 1: the box shows disabled and stays unticked
Step 1: F-2 stays hidden
Step 2: nothing changes
Step 3: the box is enabled and still unticked`,
  'P2', 'R-016', '');
add('Select mode',
  `${open}
4. The tab of the feature F-2 belongs to selected`,
  `1. Tap 「Select」
2. Tap 「Show Failed Tasks」`,
  `The box is disabled on the feature tab too
The tap changes nothing`,
  'P2', 'R-016', 'Variant: feature tab');

// --- Same rule in Recent and feature tabs
add('Same rule in Recent and feature tabs', open,
  `1. Tap the failed task (F-2) in Recent
2. Go back and tap the processing task (F-1) in Recent
3. Do the same on their feature tabs`,
  `In Recent each task looks and responds as on its own feature tab (same tile, same state text, same actions)
Record what each tap opens (Q-3)`,
  'P2', 'R-002, R-017', 'Q-3: the spec draws no failed or processing tile');

const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const header = 'ID,Section,Precondition,Action,Expected Result,Priority,Spec Ref,Notes,Change,Change Reason';
const lines = rows.map((r, i) => [`TC-${String(i + 1).padStart(3, '0')}`, ...r, 'new', 'New table (REQ-001)'].map(q).join(','));
writeFileSync(out, '\ufeff' + [header, ...lines].join('\n') + '\n');
console.log(`${rows.length} rows → ${out}`);
