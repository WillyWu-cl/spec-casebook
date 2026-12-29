import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test, type TestContext } from 'node:test';
import { beginCodexRun, closeCodexRun } from '../lib/run-accounting.ts';
import { CODEX_LEDGER, CODEX_SCOPE, readCodexScope, runUsage } from '../lib/codex-usage.ts';
import { loadRun, wrapupSteps } from '../lib/run-finish.ts';
import { activity, increments, readSnaps, WEEK } from '../lib/usage-estimate.ts';

const at = (minutes: number) => new Date(Date.UTC(2026, 11, 24, 0, minutes)).toISOString();
function folder(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), 'run-accounting-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('start with the current Codex task, freeze after wrap-up, and never extend the interval on a later report', t => {
  const parent = folder(t), dir = join(parent, 'first'), file = join(parent, 'rollout-2026-12-24T00-00-00-team.jsonl');
  mkdirSync(dir);
  const event = (type: string, minutes: number) => JSON.stringify({ type: 'event_msg', timestamp: at(minutes), payload: { type } });
  writeFileSync(file, [event('task_started', 0), event('task_complete', 1), event('task_started', 5)].join('\n'));
  beginCodexRun(dir, 'other', [file]);
  assert.equal(readCodexScope(dir), null);
  beginCodexRun(dir, 'team', [file]);
  const second = join(parent, 'second'); mkdirSync(second);
  beginCodexRun(second, 'team', [file]);
  assert.equal(readCodexScope(second), null);
  writeFileSync(join(dir, 'results.csv'), 'ID,Result,Recorded At\nTC-001,Pass,' + at(10) + '\n');
  const run = loadRun(dir);
  closeCodexRun(run, at(11));
  assert.deepEqual(readCodexScope(dir), { root: 'team', start: at(5) });
  for (const step of wrapupSteps(run)) run.wrapup.steps[step.id] = { at: at(12), state: 'done', note: '' };
  closeCodexRun(run, at(13));
  const saved = readFileSync(join(dir, CODEX_SCOPE), 'utf8');
  closeCodexRun(run, at(25));
  assert.equal(readFileSync(join(dir, CODEX_SCOPE), 'utf8'), saved);
  assert.equal(readCodexScope(dir)?.through, at(13));
  beginCodexRun(second, 'team', [file]);
  assert.equal(Date.parse(readCodexScope(second)!.start), Date.parse(at(13)) + 1);
});

test('carried failures and preblocked cases receive no token or time charge for setup', t => {
  const dir = folder(t);
  const rows = [
    { ID: 'TC-002', Segment: 'B', 'Recorded At': at(1), Actual: 'Not run by policy: needs video', Carried: '' },
    { ID: 'TC-003', Segment: 'C', 'Recorded At': at(2), Actual: 'Known failure', Carried: 'Bug 1' },
    { ID: 'TC-001', Segment: 'A', 'Recorded At': at(5), Actual: 'Observed', Carried: '' },
  ];
  writeFileSync(join(dir, 'activity.log'), at(0) + ' start\n');
  const msg = (id: string, minute: number) => JSON.stringify({ id, model: 'gpt-6', ts: at(minute), input: 10, cacheRead: 20, cacheWrite: 0, output: 3 });
  writeFileSync(join(dir, CODEX_LEDGER), [msg('setup', 0), msg('setup', 0), msg('case', 4), msg('after', 6)].join('\n'));
  assert.deepEqual(runUsage(dir, rows).rows.map(r => [r.segment, r.messages]), [['A', 2], ['wrap-up', 1]]);
  assert.ok(activity(dir, rows, 'R2').spans.every(sp => sp.seg === 'A'));
});

test('Claude snapshots exclude explicit and legacy Codex readings, with account changes starting a new baseline', t => {
  const dir = folder(t);
  const data = [
    { weeklyPct: 10 }, { note: 'Codex A53 setup', weeklyPct: 20 }, { provider: 'codex', weeklyPct: 21 },
    { weeklyPct: 12 }, { weeklyPct: null }, { weeklyPct: 45 }, { weeklyPct: 46 },
    { note: 'Claude R3 setup start', weeklyPct: 54 }, { weeklyPct: 57 }, { baseline: true, weeklyPct: 60 }, { weeklyPct: 64 }
  ];
  writeFileSync(join(dir, 'usage.jsonl'), data.map((s, i) => JSON.stringify({ at: at(i), fiveHourPct: null, proMultiplier: 6.25, ...s })).join('\n'));
  const { snaps, readings } = readSnaps(dir);
  assert.deepEqual(readings.map(s => s.weeklyPct), [10, 12, 45, 46, 54, 57, 60, 64]);
  assert.deepEqual(increments(snaps, 'weekly', WEEK).map(i => i.pct), [2, 1, 3, 4]);
});
