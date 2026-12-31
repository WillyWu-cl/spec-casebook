// UI Difference and Observation as results of the run log (lib/results.ts; user, 2026-12-30): a UI Difference behaves
// like a Fail (a disposition, its steps named, carried forward on its eBug, counted in its own column), an Observation
// like a Pass with a note.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { readRecords } from '../lib/csv.ts';
import { JUDGED, NEEDS_DISPOSITION, RESULTS, isFinding, resultOf } from '../lib/results.ts';
import { checkResults } from '../lib/run-finish.ts';
import { decide } from '../lib/carry-forward.ts';

test('the log\'s results, and how one may be typed', () => {
  assert.deepEqual(RESULTS, ['Pass', 'Fail', 'UI Difference', 'Observation', 'Blocked', 'Inconclusive', 'Not run']);
  assert.deepEqual(NEEDS_DISPOSITION, ['Fail', 'UI Difference', 'Blocked']); assert.ok(JUDGED.includes('Observation') && !JUDGED.includes('Inconclusive'));
  for (const [typed, is] of [['ui-difference', 'UI Difference'], ['UI_Difference', 'UI Difference'], ['ui diff', 'UI Difference'], ['OBSERVATION', 'Observation'], ['obs', 'Observation'], ['not-run', 'Not run'], ['pass', 'Pass']]) assert.equal(resultOf(typed), is, typed);
  assert.equal(resultOf('Cosmetic'), undefined); assert.equal(resultOf(''), undefined);
  assert.ok(isFinding('UI Difference') && isFinding('Fail') && !isFinding('Observation') && !isFinding('Blocked'));
});

test('finish holds a UI Difference to what it holds a Fail to, and an Observation to its text only', () => {
  const row = (ID: string, Result: string, more: Record<string, string> = {}) => ({ ID, Result, Disposition: '', Actual: 'seen', 'Expected Result': 'It shows', ...more });
  assert.deepEqual(checkResults([row('TC-001', 'Observation'), row('TC-002', 'UI Difference', { Disposition: 'defect' }), row('TC-003', 'Pass')]), []);
  assert.deepEqual(checkResults([row('TC-001', 'UI Difference')]), ['TC-001: UI Difference without a disposition']);
  assert.deepEqual(checkResults([row('TC-001', 'Observation', { Actual: '' })]), ['TC-001: Observation with an empty Actual']);
  const steps = { 'Expected Result': 'Step 1: the list opens\nStep 2: the star fills', Disposition: 'defect' };
  assert.match(checkResults([row('TC-001', 'UI Difference', { ...steps, Actual: 'Step 2: the star is 20 px, not 24.' })])[0], /TC-001: UI Difference whose Actual does not name Step 1/);
  assert.deepEqual(checkResults([row('TC-001', 'UI Difference', { ...steps, Actual: 'Step 1: the list opens. Step 2: the star is 20 px, not 24.' })]), []);
  assert.deepEqual(checkResults([row('TC-001', 'Observation', { ...steps, Actual: 'Both steps as expected; the list took 3 s to draw.' })]), []);   // an Observation names no step
  assert.match(checkResults([row('TC-001', 'Cosmetic')])[0], /result 「Cosmetic」 is not one of Pass, Fail, UI Difference, Observation, Blocked, Inconclusive, Not run/);
});

test('a UI Difference on a defect is carried forward while its eBug is open, as a Fail is; an Observation is run again', () => {
  const now = { Action: 'Press the star', 'Expected Result': 'It fills', Result: 'Not run' };
  const prev = (Result: string, Disposition: string) => ({ run: '2026-12-20-r1', row: { ...now, Result, Disposition, Actual: 'seen' } });
  const links = new Map([['TC-001', [{ code: 'DRI261220P0001' }]], ['TC-002', [{ code: 'DRI261220P0001' }]], ['TC-003', [{ code: 'DRI261220P0001' }]]]);
  const d = decide([{ ID: 'TC-001', ...now }, { ID: 'TC-002', ...now }, { ID: 'TC-003', ...now }],
    new Map([['TC-001', prev('UI Difference', 'defect')], ['TC-002', prev('Observation', '')], ['TC-003', prev('UI Difference', 'question')]]) as any, links as any, () => 'Assigned');
  assert.deepEqual(d.map(x => [x.id, x.carry]), [['TC-001', true], ['TC-002', false], ['TC-003', false]]);
  assert.match(d[1].why, /last record Observation/); assert.match(d[2].why, /last record UI Difference \(question\)/);
});

// the command itself, in a checkout of its own
const root = mkdtempSync(join(tmpdir(), 'results-'));
cpSync(join(import.meta.dirname, '..'), join(root, 'scripts'), { recursive: true, filter: f => !f.includes(join('scripts', 'test')) });
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
const put = (f: string, text: string) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), text); };
const env = { ...process.env, SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_SETTINGS: join(root, 'state', 'settings.json'), SPEC_AGENT_V2_HUB_FILE: join(root, 'absent.json'), HOME: root, USERPROFILE: root };
const T = 'library/x/favs/mac', RUN = join(root, T, 'runs', '2026-12-30-r1');
put(`${T}/cases.csv`, 'ID,Section,Action,Expected Result\nTC-001,List,a,x\nTC-002,List,b,x\nTC-003,List,c,x\nTC-004,List,d,x\nTC-005,List,e,x\n');
put(`${T}/manifest.json`, JSON.stringify({ feature: 'x/favs', platform: 'mac', title: 'Favorites', version: 1, approved_at: '2026-12-30T00:00:00Z', draft: '20261220-100000', spec_files: [], spec_set_sha256: '', cases: 5, history: [] }));
const log = (...a: string[]) => spawnSync(process.execPath, [join(root, 'scripts', 'run-log.ts'), RUN, ...a], { cwd: root, env, encoding: 'utf8' });
test.after(() => rmSync(root, { recursive: true, force: true }));

test('set records them as typed with a hyphen, asks a UI Difference for its disposition, and the Dashboard counts each in its own column', () => {
  assert.equal(log('init', join(root, T, 'cases.csv')).status, 0);
  const refused = log('set', 'TC-002', 'ui-difference', 'Icon is 20 px; the Design shows 24.');
  assert.notEqual(refused.status, 0); assert.match(refused.stderr, /UI Difference needs --as <defect\|spec-addition\|question\|observability\|test-data>/);
  assert.match(log('set', 'TC-002', 'ui-difference', 'Icon is 20 px; the Design shows 24.', '--as', 'defect').stdout, /^TC-002: UI Difference \(defect\)/);
  assert.match(log('set', 'TC-003', 'Observation', 'The star fills as expected; the tooltip takes 2 s to appear.').stdout, /^TC-003: Observation\n/);
  assert.match(log('set', 'TC-001', 'pass', 'The list opens.').stdout, /^TC-001: Pass/); assert.match(log('set', 'TC-004', 'Blocked', 'No account.', '--as', 'test-data').stdout, /^TC-004: Blocked/);
  assert.match(log('set', 'TC-005', 'Cosmetic', 'x').stderr, /Result must be one of Pass, Fail, UI Difference, Observation, Blocked, Inconclusive, Not run \(got 「Cosmetic」/);
  const rows = readRecords(readFileSync(join(RUN, 'results.csv'), 'utf8'));
  assert.deepEqual(rows.map(r => [r.ID, r.Result, r.Disposition]), [['TC-001', 'Pass', ''], ['TC-002', 'UI Difference', 'defect'], ['TC-003', 'Observation', ''], ['TC-004', 'Blocked', 'test-data'], ['TC-005', 'Not run', '']]);
  const sum = log('summary').stdout;
  assert.match(sum, /"UI Difference":1/); assert.match(sum, /UI Difference\s+defect\s+TC-002 Icon is 20 px/); assert.match(sum, /Observation\s+-\s+TC-003 The star fills/);
  // the Dashboard's data: one each, nothing under other, and four of the five cases run
  const b = spawnSync(process.execPath, ['--input-type=module', '-e', `import { listBoards } from ${JSON.stringify(join(root, 'scripts', 'lib', 'boards.ts'))}; console.log(JSON.stringify(listBoards()));`], { cwd: root, env, encoding: 'utf8' });
  assert.equal(b.status, 0, b.stderr);
  const p = JSON.parse(b.stdout).find((x: any) => x.id === 'x').features[0].platforms[0];
  assert.deepEqual(p.latest, { pass: 1, fail: 0, ui: 1, obs: 1, blocked: 1, other: 0, fixed: 0, ruled: 0 }); assert.equal(p.ran_cases, 4);
});
