// Existing tickets in the Dashboard's eBug figures (wish, 2026-12-30): a run whose 7 failures repeated 3 tickets
// already in eCL, with nothing new filed, showed 「–」 under eBugs. The data now counts the existing tickets a table's
// results are linked to, each once by BugCode and apart from the ones its runs filed; a total over tables counts a
// ticket once; the To do facts carry them without making a summary saved before this out of date.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { sumBugs } from '../lib/boards.ts';
import { changesSince, fingerprint, isStale, type Facts, type Summary, type TableFacts } from '../lib/summary.ts';

// a checkout of its own (the library's root is where the scripts are): the scripts copied, a library of two features
const root = mkdtempSync(join(tmpdir(), 'existing-bugs-'));
cpSync(join(import.meta.dirname, '..'), join(root, 'scripts'), { recursive: true, filter: f => !f.includes(`${join('scripts', 'test')}`) });
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
const put = (f: string, text: string) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), text); };
const env = { ...process.env, SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_SETTINGS: join(root, 'state', 'settings.json'), SPEC_AGENT_V2_HUB_FILE: join(root, 'absent.json'), HOME: root, USERPROFILE: root };
const node = (code: string): any => {
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: root, env, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};
const lib = (f: string) => JSON.stringify(join(root, 'scripts', 'lib', f));
const boards = (feature: string): any => node(`import { listBoards } from ${lib('boards.ts')}; console.log(JSON.stringify(listBoards()));`)
  .find((p: any) => p.id === 'x').features.find((f: any) => f.id === feature).platforms.find((p: any) => p.platform === 'mac');
const table = (feature: string, title: string, ids: string[], mui: string[] = []) => {
  const T = `library/${feature}/mac`;
  put(`${T}/cases.csv`, 'ID,Section,Action,Expected Result\n' + [...ids.map(id => `${id},List,a,x`), ...mui.map(id => `${id},MUI,a,x`)].join('\n') + '\n');
  put(`${T}/manifest.json`, JSON.stringify({ feature, platform: 'mac', title, version: 1, approved_at: '2026-12-30T00:00:00Z', draft: '20261229-100000', spec_files: [], spec_set_sha256: '', cases: ids.length, history: [] }));
  return T;
};
const results = (T: string, run: string, rows: [string, string, string?][]) => put(`${T}/runs/${run}/results.csv`, 'ID,Section,Result,Disposition,Actual,Evidence,Recorded At\n' + rows.map(([id, r, sec]) => `${id},${sec ?? 'List'},${r},,seen,,2026-12-30T02:00:00Z`).join('\n') + '\n');
test.after(() => rmSync(root, { recursive: true, force: true }));

// 89 cases, 7 Fail on 3 tickets that were already in eCL, nothing filed: the wish's own figures
const FAV = table('x/favs', 'Favorites', Array.from({ length: 89 }, (_, i) => `TC-${String(i + 1).padStart(3, '0')}`));
const FAILED = ['TC-032', 'TC-033', 'TC-044', 'TC-075', 'TC-076', 'TC-086', 'TC-087'];
results(FAV, '2026-12-30-r1', Array.from({ length: 89 }, (_, i) => `TC-${String(i + 1).padStart(3, '0')}`).map(id => [id, FAILED.includes(id) ? 'Fail' : 'Pass'] as [string, string]));
put(`${FAV}/ebugs/2026-12-30-r1/dedupe.txt`, [
  '# existing tickets the failures repeat; nothing new to file',
  `VDE261218P0051\tLast unfavorited font stays in Favorites\t${FAILED[0]}, ${FAILED[1]}`,
  `VDE261218P0061\tLocal filter is missing\t${FAILED[2]}`,
  `VDE261218P0052\tFavorites reorder only on re-entry\t${FAILED.slice(3).join(', ')}`,
  // the same ticket named again for a case it already holds: still one ticket
  `VDE261218P0052\tFavorites reorder only on re-entry\t${FAILED[3]}`].join('\n') + '\n');

test('existing tickets are counted once each, apart from filed ones, and open until eCL says otherwise', () => {
  const p = boards('x/favs');
  assert.equal(p.latest.fail, 7);
  const { list, ...fn } = p.bugs.fn;
  assert.deepEqual(fn, { filed: 0, open: 0, known: 3, known_open: 3 });
  assert.deepEqual(list.map((b: any) => b[0]).sort(), ['VDE261218P0051', 'VDE261218P0052', 'VDE261218P0061']);
  assert.ok(list.every((b: any) => b[1] === 1 && b[2] === 1));
  assert.equal(p.bugs.ui.known + p.bugs.mui.known, 0);
  assert.equal(p.bugs.checked, 0);   // never read from eCL: the page says so and offers Refresh eBugs
});

test('what eCL said at the last refresh decides which existing tickets are open', () => {
  const at = Date.now();
  put('.spec-agent-v2/ebug-status.json', JSON.stringify({ VDE261218P0051: { status: 'Propose Wont Fix', at, closed: 0 }, VDE261218P0052: { status: 'Need Rework', at, closed: 0 }, VDE261218P0061: { status: 'Close', at, closed: at + 1000 } }));
  const p = boards('x/favs');
  assert.deepEqual([p.bugs.fn.known, p.bugs.fn.known_open, p.bugs.fn.filed], [3, 2, 0]);
  assert.equal(p.bugs.checked, at);
  // the one closed after the failure was recorded is counted as fixed: its case leaves Fail (lib/closed-bugs.ts)
  assert.equal(p.latest.fail, 6); assert.equal(p.latest.fixed, 1);
  rmSync(join(root, '.spec-agent-v2', 'ebug-status.json'));
});

test('a ticket the table filed is never existing, and one only MUI rows name is an MUI bug', () => {
  const T = table('x/mixed', 'Mixed', ['TC-001', 'TC-002', 'TC-003'], ['TC-090']);
  results(T, '2026-12-30-r1', [['TC-001', 'Fail'], ['TC-002', 'Fail'], ['TC-003', 'Pass'], ['TC-090', 'Fail', 'MUI']]);
  put(`${T}/ebugs/2026-12-30-r1/filed_bugcodes.json`, JSON.stringify({ bugs: [{ bugcode: 'VDE261230P0001', iss: 'ISS-MIX-01', short: 'PDR 25.1.0 - [AIFound] Mixed: A', desc: 'x', status: 'NewCreated' }] }));
  put(`${T}/ebugs/2026-12-30-r1/dedupe.txt`, [
    'VDE261230P0001\tfiled from this run, named again by a later round\tTC-001',
    'VDE261218P0052\tan existing ticket\tTC-002',
    'VDE261101P0007\tan existing ticket only the MUI row repeats\tTC-090'].join('\n') + '\n');
  // the hand-written links name the first existing ticket again: no second count
  put(`${T}/ebugs/case-bugs.json`, JSON.stringify({ 'TC-002': ['vde261218p0052'] }));
  const p = boards('x/mixed');
  assert.deepEqual([p.bugs.fn.filed, p.bugs.fn.open, p.bugs.fn.known, p.bugs.fn.known_open], [1, 1, 1, 1]);
  assert.deepEqual(p.bugs.fn.list.map((b: any) => `${b[0]}:${b[1]}`).sort(), ['VDE261218P0052:1', 'VDE261230P0001:0']);
  assert.deepEqual([p.bugs.mui.filed, p.bugs.mui.known, p.bugs.mui.known_open], [0, 1, 1]);
});

test('a total over tables counts a ticket once: filed by one and linked from another is filed', () => {
  const favs = boards('x/favs').bugs.fn, mixed = boards('x/mixed').bugs.fn;
  // VDE261218P0052 is existing in both tables: 3 + 1 existing are 3 tickets
  assert.deepEqual(sumBugs([favs, mixed]), { filed: 1, open: 1, known: 3, known_open: 3 });
  assert.deepEqual(sumBugs([{ filed: 1, open: 1, known: 0, known_open: 0, list: [['A', 0, 1]] }, { filed: 0, open: 0, known: 1, known_open: 1, list: [['A', 1, 1]] }]), { filed: 1, open: 1, known: 0, known_open: 0 });
  // figures with no list (a summary's saved facts) add up as they are
  assert.deepEqual(sumBugs([{ filed: 2, open: 1 }, null, { filed: 1, open: 0, known: 2, known_open: 1 }]), { filed: 3, open: 1, known: 2, known_open: 1 });
});

test('the To do facts carry existing tickets per table and, each once, per version; no list is saved', () => {
  const f: Facts = node(`import { summaryFacts } from ${lib('summary.ts')}; console.log(JSON.stringify(summaryFacts('x', 'mac')));`);
  assert.equal(f.existing_counted, true);
  const tables = f.versions.flatMap(v => v.tables), favs = tables.find(t => t.feature === 'x/favs')!, mixed = tables.find(t => t.feature === 'x/mixed')!;
  assert.deepEqual(favs.bugs, { open: 0, filed: 0, known: 3, known_open: 3 });
  assert.deepEqual(mixed.bugs, { open: 1, filed: 1, known: 1, known_open: 1 });
  assert.deepEqual(mixed.mui_bugs, { open: 0, filed: 0, known: 1, known_open: 1 });
  assert.deepEqual(favs.design_bugs, { open: 0, filed: 0 });   // none: reads as before
  assert.deepEqual(f.versions.find(v => v.tables.includes(favs))!.existing_bugs, { linked: 4, open: 4 });   // 3 + 1 + the MUI one, the shared ticket once
});

const row = (over: Partial<TableFacts> = {}): TableFacts => ({ feature: 'x/one', title: 'One', cases: 10, ran: 10, pass: 3, fail: 7, blocked: 0, not_run: 0, last_run: '2026-12-30', tested_on: '1.2.0', running: false,
  drafts: 0, questions_open: 0, answers_to_apply: 0, notes_open: 0, bugs: { open: 0, filed: 0 }, design_bugs: { open: 0, filed: 0 }, mui_bugs: { open: 0, filed: 0 }, mui: 'none', design: 'none', at: 'waiting', blocked_why: [], ...over });
const facts = (t: TableFacts[], over: Partial<Facts> = {}): Facts => ({ product: 'x', product_name: 'X', platform: 'mac', today: '2026-12-30',
  versions: [{ version: '1.2.0', gm: '2027-01-16', stage: 'next', ongoing: true, uncovered_items: [], tables: t }], at: { tables: [], suite: null, candidates: [] }, ...over });

test('a summary saved before existing tickets were counted is not out of date for that alone; one saved since follows them', () => {
  const now = facts([row({ bugs: { open: 0, filed: 0, known: 3, known_open: 3 } })], { existing_counted: true });
  const old = { facts: facts([row()]) } as Summary;
  assert.equal(isStale(old, now), false);
  const saved = { facts: now } as Summary, closed = facts([row({ bugs: { open: 0, filed: 0, known: 3, known_open: 2 } })], { existing_counted: true });
  assert.equal(isStale(saved, now), false);
  assert.equal(isStale(saved, closed), true);
  assert.deepEqual(changesSince(now, closed).map(c => c.en), ['One: open existing eBugs 3/3 → 2/3']);
  // a table with no existing ticket has the fingerprint it always had
  assert.equal(fingerprint(facts([row()])), fingerprint(facts([row()], { existing_counted: true })));
});

test('the Dashboard draws existing tickets (the template names what the data carries)', () => {
  const dash = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  assert.match(dash, /b\?\.known \?\? 0/); assert.match(dash, /新開 \$\{num\(filed\)\}/); assert.match(dash, /既有 \$\{num\(known\)\}/);
  assert.match(dash, /const pair = k => \{ const b = sumBugs\(t\.map\(k\)\)/);
  assert.match(dash, /v\.existing_bugs\?\.open \?\? 0/);
});
