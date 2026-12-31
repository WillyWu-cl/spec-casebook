// The forecast of a run's tokens and phone time (scripts/effort.ts, lib/effort.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { estimate, isHeavy, readModel, weeklyTokens } from '../lib/effort.ts';
import { estimateSpec } from '../lib/spec-effort.ts';
import { toCsv } from '../lib/csv.ts';

const model = { ...readModel(), heavyPoints: 5, tokensPerPoint: 1000, minutesPerCase: 2, spec: { ...readModel().spec, casesPerScenario: 1, casesPerRoute: 4 } };
const row = (ID: string, Action: string) => ({ ID, Action });
const rows = [row('A', '1. Tap 「Save」'), row('B', '1. Copy the saved video to the computer'), row('C', '1. Start a screen recording')];

test('a case that needs evidence from outside the screen is heavy', () => {
  assert.deepEqual(rows.map(isHeavy), [false, true, true]);
  assert.equal(isHeavy(row('D', 'Sign out of the app (dialog, catalog)')), false, 'log inside a word is not a log');
});
test('tokens follow the points, time the cases', () => {
  const e = estimate(rows, model, 1_100_000);
  assert.deepEqual([e.cases, e.heavy, e.points, e.tokens, e.weekPct], [3, ['B', 'C'], 11, 11000, 1]);
  assert.equal(e.hours, 0.1);
});
test('a person\'s judgement wins over the words', () => {
  const e = estimate(rows, model, 1e6, { heavy: new Set(['A']), light: new Set(['B', 'C']) });
  assert.deepEqual([e.heavy, e.points], [['A'], 7]);
});
test('the weekly allowance comes from the shared calibration', () => {
  assert.equal(Math.round(weeklyTokens({ basis: 'x', fiveHourPct: 300, seat: 1, basisWeightedTokens: 36e6, weekPerFiveHour: 0.2 }, 6.25)), 375e6);
  assert.throws(() => weeklyTokens(null, 6.25), /usage-calibration/);
});

const scope = [
  { source: 'Entry and recovery', normal: [2, 3, 4], heavy: [0, 0, 0] },
  { source: 'File checks', normal: [0, 0, 0], heavy: [1, 2, 2], extraMinutes: [0, 5, 12] },
];

test('a spec estimate separates scope, execution variance and additional non-overlapping wait', () => {
  const m: typeof model = { ...model, tokenRange: [0.5, 2], timeRange: [0.5, 1.5] };
  const f = estimateSpec(scope, 'android', m, 100_000);
  assert.deepEqual([f.low.cases, f.likely.cases, f.high.cases], [3, 5, 6]);
  assert.deepEqual([f.low.tokens, f.likely.tokens, f.high.tokens], [7000, 13000, 14000]);
  assert.equal(f.likely.hours, 15 / 60);
  assert.equal(f.likely.weekPct, 13);
  assert.deepEqual([f.planning.low.tokens, f.planning.high.tokens], [3500, 28000]);
  assert.deepEqual([f.planning.low.hours, f.planning.high.hours], [3 / 60, 30 / 60]);
  assert.ok(Math.abs(f.planning.low.weekPct - 3.5) < 1e-10);
  assert.ok(Math.abs(f.planning.high.weekPct - 28) < 1e-10);
});

test('a known scenario mix uses the same model as its table without counting heavy cases twice', () => {
  const f = estimateSpec([{ source: 'Preview', normal: [1, 1, 1], heavy: [2, 2, 2] }], 'ios', model, 1e6);
  const e = estimate(rows, model, 1e6);
  for (const k of ['cases', 'points', 'tokens', 'hours', 'weekPct'] as const) assert.equal(f.likely[k], e[k]);
});

test('scenarios and entry routes become cases by the measured factors, routes as heavy as the scope', () => {
  const m = { ...model, spec: { ...model.spec, casesPerScenario: 1.5, casesPerRoute: 4 } };
  const f = estimateSpec([{ source: 'Main path', normal: [6, 6, 6], heavy: [2, 2, 2] }, { source: 'Entry routes', routes: [1, 2, 3] }], 'android', m, 1e6);
  assert.deepEqual([f.low.cases, f.likely.cases, f.high.cases], [16, 20, 24]);
  assert.deepEqual([f.likely.scenarios, f.likely.routes, f.likely.heavy, f.likely.points], [8, 2, 5, 40]);
  assert.ok(Math.abs(f.codex.weekPct - 20 * m.capacity.codex.pctPer100Cases / 100) < 1e-9);
  assert.equal(estimateSpec([{ source: 'Entry routes', routes: [1, 1, 1] }], 'ios', m, 1e6).likely.cases, 4);
  assert.throws(() => estimateSpec([{ source: 'Nothing', routes: [0, 0, 0] }], 'ios', m, 1e6));
});

test('incomplete, ambiguous or malformed spec scopes are not turned into zero-cost forecasts', () => {
  const group = scope[0];
  for (const invalid of [null, [], [null], [group, group], [{ ...group, source: ' ' }], [{ ...group, cases: 3 }],
    ...[[0, 0, 1], [1, 3, 2], [-1, 0, 2], [0.5, 1, 2], [1, 2], ['1', 2, 3], null].map(normal => [{ ...group, normal }])])
    assert.throws(() => estimateSpec(invalid, 'android', model, 1e6));
  assert.throws(() => estimateSpec(scope, 'pc', model, 1e6), /phone platform/);
  assert.throws(() => estimateSpec([group, { ...scope[1], heavy: [0, 1, 2], extraMinutes: [1, 2, 3] }], 'android', model, 1e6), /extra wait/);
});

test('spec CLI accepts stdin and a local file without a feature folder or case table', () => {
  const json = JSON.stringify(scope), path = join(mkdtempSync(join(tmpdir(), 'spec-effort-')), 'scope.json');
  writeFileSync(path, '\uFEFF' + json);
  const run = (...args: string[]) => spawnSync(process.execPath, ['scripts/effort.ts', ...args], { input: json, encoding: 'utf8' });
  const r = run('spec', 'android', '--scope', '-', '--json');
  assert.equal(r.status, 0, r.stderr);
  const f = JSON.parse(r.stdout);
  assert.equal(f.stage, 'spec');
  const real = readModel();
  assert.equal(f.likely.scenarios, 5);
  assert.equal(f.likely.cases, Math.round(5 * real.spec.casesPerScenario));
  assert.equal(f.likely.tokens, f.likely.points * real.tokensPerPoint);
  assert.ok(f.planning.high.weekPct > f.likely.weekPct);
  assert.ok(!('lastRun' in f));
  const text = run('spec', 'ios', '--scope', path);
  assert.equal(text.status, 0, text.stderr);
  assert.match(text.stdout, /Planning range.*weighted tokens/);
  assert.equal(readFileSync(path, 'utf8'), '\uFEFF' + json);
  assert.equal(run('spec', 'android', '--scope', '-', '--csv', path).status, 2);
  assert.equal(run('zz/none', 'android', '--scope', '-').status, 2);
  assert.equal(run('spec', 'android').status, 2);
  const bad = spawnSync(process.execPath, ['scripts/effort.ts', 'spec', 'android', '--scope', '-'], { input: '{', encoding: 'utf8' });
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /Invalid JSON/);
});
test('the command leaves MUI and removed rows out and refuses unknown cases', () => {
  const csv = join(mkdtempSync(join(tmpdir(), 'effort-')), 'cases.csv');
  writeFileSync(csv, toCsv([['ID', 'Section', 'Action', 'Change'], ['TC-001', 'Main', '1. Tap', 'new'], ['TC-002', 'MUI', '1. Read every language', 'new'], ['TC-003', 'Main', '1. Tap', 'removed']]));
  const run = (...a: string[]) => spawnSync(process.execPath, ['scripts/effort.ts', 'zz/none', 'android', '--csv', csv, ...a], { encoding: 'utf8' });
  const o = JSON.parse(run('--json').stdout);
  assert.deepEqual([o.cases, o.muiLeftOut, o.lastRun], [1, 1, null]);
  assert.equal(run('--cases', 'TC-009').status, 2);
  assert.equal(run('--heavy', 'TC-001', '--light', 'TC-001').status, 2);
});
