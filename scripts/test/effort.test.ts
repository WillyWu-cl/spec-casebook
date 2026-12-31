// The forecast of a run's tokens and phone time (scripts/effort.ts, lib/effort.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { estimate, isHeavy, readModel, weeklyTokens } from '../lib/effort.ts';
import { toCsv } from '../lib/csv.ts';

const model = { ...readModel(), heavyPoints: 5, tokensPerPoint: 1000, minutesPerCase: 2 };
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
test('the command leaves MUI and removed rows out and refuses unknown cases', () => {
  const csv = join(mkdtempSync(join(tmpdir(), 'effort-')), 'cases.csv');
  writeFileSync(csv, toCsv([['ID', 'Section', 'Action', 'Change'], ['TC-001', 'Main', '1. Tap', 'new'], ['TC-002', 'MUI', '1. Read every language', 'new'], ['TC-003', 'Main', '1. Tap', 'removed']]));
  const run = (...a: string[]) => spawnSync(process.execPath, ['scripts/effort.ts', 'zz/none', 'android', '--csv', csv, ...a], { encoding: 'utf8' });
  const o = JSON.parse(run('--json').stdout);
  assert.deepEqual([o.cases, o.muiLeftOut, o.lastRun], [1, 1, null]);
  assert.equal(run('--cases', 'TC-009').status, 2);
  assert.equal(run('--heavy', 'TC-001', '--light', 'TC-001').status, 2);
});
