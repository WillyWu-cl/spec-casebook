// Builds draft.csv for phd/filter-ui-ux-optimization. Run: node build-draft.ts <ios|android> [out.csv]
// The Android draft keeps its own copy of this script (its rows started from the iOS rows, 2026-12-22).
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const platform = (process.argv[2] ?? 'ios') as 'ios' | 'android';
const out = process.argv[3] ?? join(dirname(fileURLToPath(import.meta.url)), 'draft.csv');
const android = platform === 'android';

const phone = android ? 'Android phone' : 'iPhone';
const room = android
  ? 'Launcher 「Edit」 › photo P-1 › Edit Room › 「Filter」'
  : 'Launcher 「Edit」 › photo P-1 › Edit Room › 「Enhance」 › 「Filter」';
const base = `1. ${phone}, PhotoDirector (build under test) signed in
2. Photo P-1 (a portrait photo) in the gallery`;
const fresh = `${base}
3. No filter has ever been added to Favorites (app data cleared or fresh install, Reset part of this case when a favourite exists)`;
const hasFav = `${base}
3. At least one filter added to Favorites (TC-020)`;
const open = (pre: string, n: number) => `${pre}
${n}. Filter room open (${room}), as on entry`;
const on = (pre: string, n: number) => `${open(pre, n)}
${n + 1}. Toggle 「Preview: use your image in thumbnails」 turned on`;

type Row = [string, string, string, string, string, string, string];
// Section, Precondition, Action, Expected Result, Priority, Spec Ref, Notes
const rows: Row[] = [];
const add = (...r: Row) => rows.push(r);
const S1 = 'Entry and default state', S2 = 'Use your image in thumbnails', S3 = 'Collapse the panel',
  S4 = 'Favorite hint', S5 = 'Favorites category', S6 = 'Leaving the room', S7 = 'Other entries';

// --- Entry and default state
add(S1, fresh, `Open the Filter room (${room})`,
  `The Filter panel opens expanded
A row 「Preview: use your image in thumbnails」 sits above the categories, its toggle off, ⌄ at its right
The categories start with 「Favorites」, then 「Trending」, 「Pure」, 「Basic」 …
The strip starts with 「Custom Filter」, then the styles
Every style thumbnail shows the stock preview image, not photo P-1
The hint bubble 「Long-press any style to add it to Favorites」 points at the first style, with a close button
No colour-match hint bubble appears`,
  'P1', 'R-001, R-002, R-003, R-004, R-012, R-020, R-021, R-030', 'PM-only: no Design frame read yet (Design file not readable, Q-1)');
add(S1, `${base}
3. App data cleared, so no filter has been downloaded yet`,
  `1. Open the Filter room (${room})
2. Wait 10 s without tapping a style
3. Tap one style that is not downloaded`,
  `Steps 1–2: no style starts downloading on its own (the thumbnails keep their not-downloaded look, as in the room before this change)
Step 3: only the tapped style downloads, then applies to photo P-1`,
  'P2', 'R-005', '');
add(S1, open(base, 3), 'Look at the toggle row',
  `「Preview: use your image in thumbnails」 shows in full on one line
The label does not overlap the toggle or ⌄`,
  'P3', 'R-009', 'Q-7: the character limit the designer set is not given');

// --- Use your image in thumbnails
add(S2, open(base, 3), 'Tap the toggle 「Preview: use your image in thumbnails」',
  `The toggle turns on
The styles load on their own, without tapping any
Each style thumbnail turns into photo P-1 with that style applied
Photo P-1 above stays unfiltered and no style is selected`,
  'P1', 'R-006, R-007', '');
add(S2, on(base, 3),
  `1. Scroll the strip to its end
2. Tap 「Trending」
3. Tap 「Pure」
4. Tap 「Basic」`,
  `Steps 1–4: every style thumbnail in every category shows photo P-1 with that style
Steps 1–4: the toggle stays on`,
  'P1', 'R-006', '');
add(S2, `${on(base, 3)}
5. Style 「Vlogger 05」 (or the first style) tapped`,
  'Tap the toggle again to turn it off',
  `The toggle turns off
The thumbnails show the stock preview images again
The selected style stays selected and photo P-1 keeps it`,
  'P2', 'R-008', '');
add(S2, on(base, 3), 'Tap the style 「Vlogger 05」 (or the first style)',
  `Photo P-1 shows the style
Its thumbnail is framed as selected
An intensity slider with its value appears between the toggle row and the categories`,
  'P1', 'R-013', 'Q-6: the mockup draws the value 「70」');
add(S2, `${on(base, 3)}
5. Style 「Vlogger 05」 selected, intensity moved to about 40`,
  'Tap ✓',
  `The Filter room closes to the Edit Room
Photo P-1 keeps 「Vlogger 05」 at the chosen intensity, as with the toggle off
Nothing of the thumbnail preview is left on the photo`,
  'P1', 'R-014', '');
add(S2, on(base, 3),
  `1. Tap ✕
2. Open the Filter room again`,
  `Step 2: the toggle is off
Step 2: the panel is expanded
Step 2: the thumbnails show the stock preview images`,
  'P1', 'R-003, R-012', '');
add(S2, `${base}
3. App data cleared, so no filter has been downloaded yet
4. Wi-Fi and mobile data off
5. Filter room open (${room})`,
  `1. Turn the toggle on
2. Wait 10 s
3. Turn Wi-Fi on`,
  `Step 1: the app does not freeze or close
Step 2: record what each thumbnail shows (photo P-1, stock image, an error or a spinner)
Step 2: no spinner runs on with no message past 10 s
Step 3: the thumbnails fill with photo P-1 without leaving the room`,
  'P2', 'R-006', 'Q-8: the spec does not say what the toggle does offline; any message or stuck state is recorded as a Fail (question)');
add(S2, `${base}
3. ${android ? 'Free user (Settings › About debug 「Set to subscriber」 OFF, KP-131)' : 'Free user (no Pro / Pro+)'}
4. Filter room open (${room})`,
  `1. Turn the toggle on
2. Scroll to a premium style`,
  `The toggle works for a Free user as for a paid one
Premium style thumbnails also show photo P-1, with their premium mark kept`,
  'P3', 'R-006', 'Tier variant: the spec gives no tier rule for the toggle');
add(S2, on(base, 3),
  `1. Send the app to the background
2. Return to the app`,
  `The Filter room is still open
The toggle is still on and the thumbnails still show photo P-1`,
  'P3', 'R-003', 'Q-11: assumption, only leaving the room starts a new entry');

// --- Collapse the panel
add(S3, open(base, 3), 'Tap ⌄ on the toggle row',
  `The panel collapses: the toggle row is hidden
A ^ button appears at the right, above the categories (above the slider when a style is selected)
The categories, the strip and ✕ / ✓ stay
The photo area grows`,
  'P1', 'R-010', '');
add(S3, `${on(base, 3)}
5. Style 「Vlogger 05」 selected
6. Panel collapsed with ⌄`,
  `1. Look at the panel
2. Tap 「Trending」`,
  `Step 1: the intensity slider stays, with ^ at its right
Steps 1–2: the thumbnails keep showing photo P-1`,
  'P2', 'R-006, R-010', '');
add(S3, `${on(base, 3)}
5. Panel collapsed with ⌄`,
  'Tap ^',
  `The panel expands: the toggle row is back with ⌄
The toggle is still on`,
  'P2', 'R-011', '');
add(S3, `${open(base, 3)}
4. Panel collapsed with ⌄`,
  `1. Tap ✕
2. Open the Filter room again`,
  'Step 2: the panel is expanded with the toggle row shown and the toggle off',
  'P2', 'R-012', '');

// --- Favorite hint (runs before any favourite is added: one-way state)
add(S4, open(fresh, 4), 'Tap the style 「Vlogger 05」 (or the first style)',
  `The style applies to photo P-1
The hint bubble disappears`,
  'P1', 'R-022', 'Q-3: 「apply filter」 is read as tapping a style; check also that the bubble is still shown before the tap');
add(S4, `${open(fresh, 4)}
5. Hint bubble dismissed by tapping a style`,
  `1. Tap ✕
2. Open the Filter room again`,
  'Step 2: the hint bubble 「Long-press any style to add it to Favorites」 shows again',
  'P1', 'R-024', '');
add(S4, open(fresh, 4),
  `1. Tap the hint bubble's close button
2. Tap ✕
3. Open the Filter room again`,
  `Step 1: the bubble disappears and no style is applied
Step 3: the bubble shows again`,
  'P2', 'R-024, R-026', 'Q-4: assumption, the close button hides it for this entry only');
add(S4, open(fresh, 4), 'Long-press the style 「Vlogger 05」',
  `The style is added to Favorites (the app's usual feedback)
「Vlogger 05」 is listed under 「Favorites」
The hint bubble disappears`,
  'P1', 'R-025', 'Q-10: long-press in the Batch Edit Filter room opens delete mode; a long-press on 「Custom Filter」 keeps its own behaviour');
add(S4, hasFav,
  `1. Open the Filter room (${room})
2. Tap ✕
3. Close the app and launch it again
4. Open the Filter room again`,
  'Steps 1 and 4: no hint bubble shows',
  'P1', 'R-023', 'One-way: runs after every row needing the hint (TC-001, TC-017 – TC-019, TC-023)');
add(S4, `${hasFav}
4. Every favourite removed again`,
  'Open the Filter room again',
  `No hint bubble shows
「Favorites」 is still the first category`,
  'P3', 'R-023, R-030', 'Q-5: assumption, the bubble never returns after a first favourite');

// --- Favorites category
add(S5, open(fresh, 4), 'Tap 「Favorites」',
  `「Favorites」 is shown and selected although it holds no style
Record what the empty Favorites strip shows (「Custom Filter」 only, a message or nothing)`,
  'P1', 'R-030, R-031', 'Q-2: the spec does not draw an empty Favorites');
add(S5, on(hasFav, 4),
  'Tap 「Favorites」',
  `「Favorites」 is the first category and lists the favourite styles
Their thumbnails show photo P-1 with each style`,
  'P2', 'R-006, R-030', '');

// --- Leaving the room
add(S6, `${on(base, 3)}
5. Style 「Vlogger 05」 selected`,
  'Tap ✕',
  `The Filter room closes to the Edit Room
Photo P-1 has no filter`,
  'P2', 'R-014', '');
if (android) add(S6, `${on(base, 3)}
5. Style 「Vlogger 05」 selected
6. Panel collapsed with ⌄`,
  `1. Press system Back
2. Open the Filter room again`,
  `Step 1: the Filter room closes as with ✕ (photo P-1 has no filter)
Step 2: toggle off, panel expanded`,
  'P2', 'R-003, R-012, R-014', 'Q-12: the spec draws no system Back; assumption, same as ✕');

// --- Other entries
add(S7, `${base}
3. Batch Edit Room open with 3 photos (Launcher 「Edit」 › 「Batch」)`,
  'Tap 「Filter」',
  `Record whether the toggle row, ⌄, the hint bubble and an always-shown 「Favorites」 appear here
Whatever appears behaves as in the Edit Room Filter room (TC-001, TC-004)`,
  'P3', 'R-001, R-021, R-030', 'Q-9: the spec names only 「the filter room」; any difference is recorded as a Fail (question)');

// Number the rows in file order
const q = (s: string) => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const lines = ['ID,Section,Precondition,Action,Expected Result,Priority,Spec Ref,Notes,Change,Change Reason'];
rows.forEach((r, i) => {
  const id = `TC-${String(i + 1).padStart(3, '0')}`;
  lines.push([id, ...r, 'new', 'New table (REQ-001)'].map(q).join(','));
});
writeFileSync(out, '\ufeff' + lines.join('\n') + '\n');
console.log(`${rows.length} rows → ${out}`);
