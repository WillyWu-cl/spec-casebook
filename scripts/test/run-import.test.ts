// Results recorded outside the run log, imported into a run folder (lib/run-import.ts; run-log.ts import; 2026-12-30).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { readRecords } from '../lib/csv.ts';
import { planImport, readMapping, readRows } from '../lib/run-import.ts';

const tmp = mkdtempSync(join(tmpdir(), 'run-import-'));
const put = (f: string, text: string) => { mkdirSync(dirname(join(tmp, f)), { recursive: true }); writeFileSync(join(tmp, f), text); return join(tmp, f); };
const IDS = ['TC-001', 'TC-002', 'TC-003', 'TC-004', 'TC-005'];

test('columns are found by name, the usual result spellings are read, and Not run rows are left alone', () => {
  const p = planImport([{ 'Case ID': 'tc-001', Status: 'PASSED', Notes: 'list shows 3 items', Time: '2026-12-29T02:03:04Z' }, { 'Case ID': 'TC-002', Status: 'N/A', Notes: '' },
    { 'Case ID': 'TC-003', Status: 'failed', Notes: 'Step 1: star stays grey', Disposition: 'defect' }], IDS, { now: '2026-12-30T00:00:00.000Z' });
  assert.deepEqual(p.problems, []);
  assert.deepEqual(p.entries.map(e => [e.id, e.result, e.disposition, e.actual, e.at]), [['TC-001', 'Pass', '', 'list shows 3 items', '2026-12-29T02:03:04.000Z'], ['TC-003', 'Fail', 'defect', 'Step 1: star stays grey', '2026-12-30T00:00:00.000Z']]);
  assert.deepEqual(p.tally, { Pass: 1, 'Not run': 1, Fail: 1 });
});

test('a word that is not the log\'s stops the import until it is given a meaning; the word stays in the row', () => {
  const rows = [{ ID: 'TC-001', Result: 'Cosmetic', Actual: 'icon is 20 px, the spec says 24' }, { ID: 'TC-002', Result: 'Cosmetic', Actual: 'x' }, { ID: 'TC-003', Result: 'Remark', Actual: 'tooltip appears late' }, { ID: 'TC-004', Result: 'Pass', Actual: 'ok' }];
  const stopped = planImport(rows, IDS);
  assert.equal(stopped.problems.length, 1);
  assert.match(stopped.problems[0], /2 result word\(s\) are not this repo's .*「Cosmetic」 on 2 rows, 「Remark」 on 1 row.*--map "Cosmetic=<Result>\[:<disposition>\]" --map "Remark=<Result>\[:<disposition>\]"/);
  // a result it maps to that needs a disposition still needs one
  assert.match(planImport(rows, IDS, { map: readMapping(['Cosmetic=ui-difference', 'Remark=Observation']) }).problems[0], /2 Cosmetic row\(s\) need a disposition .*TC-001, TC-002.*--map "Cosmetic=UI Difference:<disposition>"/);
  const p = planImport(rows, IDS, { map: readMapping(['Cosmetic = UI Difference:defect', 'remark=observation']) });
  assert.deepEqual(p.problems, []); assert.deepEqual(p.tally, { 'UI Difference': 2, Observation: 1, Pass: 1 });
  assert.deepEqual(p.entries.map(e => [e.id, e.result, e.disposition, e.actual]), [['TC-001', 'UI Difference', 'defect', 'Recorded as 「Cosmetic」. icon is 20 px, the spec says 24'], ['TC-002', 'UI Difference', 'defect', 'Recorded as 「Cosmetic」. x'],
    ['TC-003', 'Observation', '', 'Recorded as 「Remark」. tooltip appears late'], ['TC-004', 'Pass', '', 'ok']]);
  assert.throws(() => readMapping(['Cosmetic=Maybe']), /the Result one of Pass, Fail, UI Difference, Observation/); assert.throws(() => readMapping(['x=Fail:bug']), /the disposition is one of defect/);
});

test('UI Difference and Observation are the log\'s own words, in English or Chinese: a UI Difference needs its disposition, an Observation none', () => {
  const rows: Record<string, string>[] = [{ ID: 'TC-001', Result: 'UI Difference', Actual: 'icon is 20 px, the spec says 24', Disposition: 'defect' }, { ID: 'TC-002', Result: '介面差異', Actual: 'label wraps' }, { ID: 'TC-003', Result: '觀察', Actual: 'tooltip appears late' }, { ID: 'TC-004', Result: 'observation', Actual: 'list scrolls slowly' }, { ID: 'TC-005', Result: '通過', Actual: 'ok' }];
  assert.match(planImport(rows, IDS).problems[0], /1 介面差異 row\(s\) need a disposition .*TC-002.*--map "介面差異=UI Difference:<disposition>"/);
  const p = planImport(rows, IDS, { map: readMapping(['介面差異=UI Difference:question']) });
  assert.deepEqual(p.problems, []);
  assert.deepEqual(p.entries.map(e => [e.id, e.result, e.disposition, e.actual]), [['TC-001', 'UI Difference', 'defect', 'icon is 20 px, the spec says 24'], ['TC-002', 'UI Difference', 'question', 'label wraps'],
    ['TC-003', 'Observation', '', 'tooltip appears late'], ['TC-004', 'Observation', '', 'list scrolls slowly'], ['TC-005', 'Pass', '', 'ok']]);   // their own word is the log's: nothing to keep in the text
});

test('ids the table lacks, repeated ids, a Fail with no disposition and missing columns stop it; a missing evidence file does not', () => {
  const p = planImport([{ ID: 'TC-001', Result: 'Fail', Actual: 'a' }, { ID: 'TC-009', Result: 'Pass', Actual: 'b' }, { ID: 'TC-002', Result: 'Pass', Actual: 'c', Evidence: 'gone.png' }, { ID: 'TC-002', Result: 'Pass', Actual: 'd' }], IDS, { find: () => undefined });
  assert.equal(p.problems.length, 3);
  assert.match(p.problems[0], /1 id\(s\) are not in the run's table: TC-009/); assert.match(p.problems[1], /1 id\(s\) appear more than once: TC-002/); assert.match(p.problems[2], /1 Fail row\(s\) need a disposition .*--map "Fail=Fail:<disposition>"/);
  assert.match(p.notes.join('\n'), /1 evidence file\(s\) named and not found, left out: TC-002: gone\.png/);
  assert.match(planImport([{ Name: 'x', Result: 'Pass' }], IDS).problems[0], /no case id column .*the file has: Name, Result/);
  assert.deepEqual(planImport([], IDS).problems, ['the file holds no rows']);
  assert.match(planImport([{ ID: 'TC-001', Result: 'Pass' }], IDS).notes[0], /1 row\(s\) have no text for Actual/);
});

test('evidence: the files a row names and the shots named by its case id, under names with no spaces', () => {
  const shots = ['/s/TC-001.png', '/s/TC-001 after click.png', '/s/TC-0011.png', '/s/favs_tc-002_2.jpg', '/s/other.png'];
  const p = planImport([{ ID: 'TC-001', Result: 'Pass', Actual: 'a', Screenshots: 'extra shot.png; /s/TC-001.png' }, { ID: 'TC-002', Result: 'Pass', Actual: 'b' }, { ID: 'TC-003', Result: 'Pass', Actual: 'c', Screenshots: 'extra shot.png' }], IDS,
    { shots, find: n => n === 'extra shot.png' ? '/elsewhere/extra shot.png' : n.startsWith('/s/') ? n : undefined });
  assert.deepEqual(p.entries[0].evidence, [{ from: '/elsewhere/extra shot.png', to: 'screenshots/extra_shot.png' }, { from: '/s/TC-001.png', to: 'screenshots/TC-001.png' }, { from: '/s/TC-001 after click.png', to: 'screenshots/TC-001_after_click.png' }]);
  assert.deepEqual(p.entries[1].evidence, [{ from: '/s/favs_tc-002_2.jpg', to: 'screenshots/favs_tc-002_2.jpg' }]);
  assert.deepEqual(p.entries[2].evidence, [{ from: '/elsewhere/extra shot.png', to: 'screenshots/extra_shot.png' }]);   // the same file twice keeps one name
});

test('a JSON file is read as rows, arrays joined', () => {
  const f = put('in/results.json', JSON.stringify({ results: [{ id: 'TC-001', status: 'pass', notes: 'ok', screenshots: ['a.png', 'b.png'] }] }));
  assert.deepEqual(readRows(f), [{ id: 'TC-001', status: 'pass', notes: 'ok', screenshots: 'a.png; b.png' }]);
  assert.throws(() => readRows(put('in/bad.json', '{"x":1}')), /not an array of results/);
});

test('the command makes the run folder from the table, records the rows, copies the evidence and writes nothing when stopped', () => {
  const table = 'library/x/favs/mac', run = join(tmp, table, 'runs', '2026-12-29-r1');
  put(`${table}/drafts/20261220-100000/draft.csv`, 'ID,Section,Action,Expected Result,Change\nTC-001,List,Open the list,It shows,\nTC-002,List,Press the star,It fills,\nTC-003,List,Old row,Gone,removed\n');
  const src = put('out/their-results.csv', 'Case,Status,Comment,Screenshot\nTC-001,Passed,the list opens,TC-001 list.png\nTC-002,Cosmetic,star is 20 px not 24,\n');
  put('out/TC-001 list.png', 'PNG1'); put('out/shots/TC-002.png', 'PNG2');
  const log = (...a: string[]) => spawnSync(process.execPath, [join(import.meta.dirname, '..', 'run-log.ts'), run, 'import', ...a], { cwd: tmp, encoding: 'utf8', env: { ...process.env, SPEC_AGENT_V2_NO_HUB: '1' } });
  const stopped = log(src);
  assert.equal(stopped.status, 1); assert.match(stopped.stderr, /Not imported, nothing written\. 1 thing\(s\) to settle first:\n  - 1 result word\(s\) are not this repo's/); assert.ok(!existsSync(run));
  const dry = log(src, '--map', 'Cosmetic=UI Difference:defect', '--shots', join(tmp, 'out/shots'), '--dry');
  assert.equal(dry.status, 0); assert.match(dry.stdout, /Would record 2 of 2 cases .*1 Pass, 1 UI Difference; 2 evidence file\(s\)/); assert.ok(!existsSync(run));
  const done = log(src, '--map', 'Cosmetic=UI Difference:defect', '--shots', join(tmp, 'out/shots'));
  assert.equal(done.status, 0, done.stderr); assert.match(done.stdout, /2 of 2 cases recorded .*\(new, from .*draft\.csv\): 1 Pass, 1 UI Difference; 2 evidence file\(s\), 2 copied/);
  const rows = readRecords(readFileSync(join(run, 'results.csv'), 'utf8'));
  assert.deepEqual(rows.map(r => [r.ID, r.Result, r.Disposition, r.Actual, r.Evidence, r.Action]), [['TC-001', 'Pass', '', 'the list opens', 'screenshots/TC-001_list.png', 'Open the list'],
    ['TC-002', 'UI Difference', 'defect', 'Recorded as 「Cosmetic」. star is 20 px not 24', 'screenshots/TC-002.png', 'Press the star']]);
  assert.equal(readFileSync(join(run, 'screenshots/TC-001_list.png'), 'utf8'), 'PNG1'); assert.equal(readFileSync(join(run, 'screenshots/TC-002.png'), 'utf8'), 'PNG2');
  assert.match(readFileSync(join(run, 'run-state.md'), 'utf8'), /^# Run state — imported results\n\nTable: .*draft\.csv\nStarted: 2\d{3}-/);
  // again, into the run that exists: its rows are kept, the new result replaces the old, and the summary reads it
  const again = log(put('out/second.csv', 'ID,Result,Actual\nTC-002,Pass,star is 24 px on the new build\n'));
  assert.equal(again.status, 0, again.stderr);
  const after = readRecords(readFileSync(join(run, 'results.csv'), 'utf8'));
  assert.deepEqual(after.map(r => [r.ID, r.Result, r.Evidence]), [['TC-001', 'Pass', 'screenshots/TC-001_list.png'], ['TC-002', 'Pass', '']]);
  assert.match(readFileSync(join(run, 'run-state.md'), 'utf8'), /· imported 1 results from /);
  // a run folder with no table to make it from is refused
  const lost = spawnSync(process.execPath, [join(import.meta.dirname, '..', 'run-log.ts'), join(tmp, 'nowhere/runs/r1'), 'import', src], { cwd: tmp, encoding: 'utf8', env: { ...process.env, SPEC_AGENT_V2_NO_HUB: '1' } });
  assert.equal(lost.status, 2); assert.match(lost.stderr, /no table was found to make it from/);
});
