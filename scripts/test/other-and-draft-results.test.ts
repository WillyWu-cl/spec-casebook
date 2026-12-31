// Results that are neither Pass, Fail nor Blocked, and the results of a table not saved yet (2026-12-30): the
// Dashboard's data names the other results and keeps a draft's results apart from `latest`; the Results page's data
// reads the draft's rows and says so.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

// a checkout of its own (the library's root is where the scripts are): the scripts copied, a library of one feature
const root = mkdtempSync(join(tmpdir(), 'other-draft-'));
cpSync(join(import.meta.dirname, '..'), join(root, 'scripts'), { recursive: true, filter: f => !f.includes(`${join('scripts', 'test')}`) });
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
const put = (f: string, text: string) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), text); };
const env = { ...process.env, SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_SETTINGS: join(root, 'state', 'settings.json'), SPEC_AGENT_V2_HUB_FILE: join(root, 'absent.json'), HOME: root, USERPROFILE: root };
const T = 'library/x/favs/mac', DRAFT = '20261220-100000';
const ROWS = 'ID,Section,Action,Expected Result,Change\nTC-001,List,a,x,\nTC-002,List,b,x,\nTC-003,List,c,x,\nTC-004,List,d,x,\nTC-005,List,e,x,\nTC-006,List,f,x,removed\nTC-007,MUI,g,x,\n';
put(`${T}/drafts/${DRAFT}/draft.csv`, ROWS); put(`${T}/drafts/${DRAFT}/spec.json`, '{"title":"Favorites"}');
put(`${T}/runs/2026-12-29-r1/results.csv`, 'ID,Section,Result,Disposition,Actual,Evidence,Recorded At\n' + [['TC-001', 'Pass'], ['TC-002', 'Cosmetic'], ['TC-003', 'Remark'], ['TC-004', 'Blocked'], ['TC-005', 'Not run'], ['TC-006', 'Pass']]
  .map(([id, r]) => `${id},List,${r},,seen,,2026-12-29T02:00:00Z`).join('\n') + '\n');
const boards = (): any => {
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', `import { listBoards } from ${JSON.stringify(join(root, 'scripts', 'lib', 'boards.ts'))}; console.log(JSON.stringify(listBoards()));`], { cwd: root, env, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout).find((p: any) => p.id === 'x').features.find((f: any) => f.id === 'x/favs').platforms.find((p: any) => p.platform === 'mac');
};
const results = (): any => {
  const out = join(root, 'results.html'), r = spawnSync(process.execPath, [join(root, 'scripts', 'results-page.ts'), 'x/favs', 'mac', '--out', out], { cwd: root, env, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  const html = readFileSync(out, 'utf8'), at = html.indexOf('{"feature":"x/favs"');
  assert.ok(at > 0, 'the page carries its data');
  return JSON.parse(html.slice(at, html.indexOf('\n', at)).replace(/;?\s*(<\/script>.*)?$/, ''));
};
test.after(() => rmSync(root, { recursive: true, force: true }));

test('a table not saved yet: its results are counted against the draft, apart from latest, with the other words named', () => {
  const p = boards();
  assert.equal(p.version, null); assert.equal(p.latest, null); assert.equal(p.cases, null);
  assert.deepEqual(p.draft_results, { pass: 1, fail: 0, ui: 0, obs: 0, blocked: 1, other: 2, others: { Cosmetic: 1, Remark: 1 }, fixed: 0, ruled: 0, draft: DRAFT });   // the removed row's Pass is not counted
  assert.equal(p.draft_cases, 5);                                                                        // no MUI row, no removed row
  const d = results();
  assert.equal(d.draft, DRAFT); assert.equal(d.title, 'Favorites');
  assert.deepEqual(d.latest.tally, { Pass: 1, Cosmetic: 1, Remark: 1, Blocked: 1 });
  assert.deepEqual(d.runs[0].tally, { Pass: 2, Cosmetic: 1, Remark: 1, Blocked: 1, 'Not run': 1 });   // the run's own view shows every record
});

test('once saved, the table\'s own results are latest, a draft\'s are no longer shown, and other results stay named', () => {
  put(`${T}/cases.csv`, ROWS.split('\n').filter(l => !/removed/.test(l)).join('\n'));
  put(`${T}/manifest.json`, JSON.stringify({ feature: 'x/favs', platform: 'mac', title: 'Favorites', version: 1, approved_at: '2026-12-30T00:00:00Z', draft: DRAFT, spec_files: [], spec_set_sha256: '', cases: 6, history: [] }));
  const p = boards();
  assert.equal(p.version, 1); assert.equal(p.draft_results, undefined); assert.equal(p.draft_cases, undefined);
  assert.deepEqual(p.latest, { pass: 1, fail: 0, ui: 0, obs: 0, blocked: 1, other: 2, others: { Cosmetic: 1, Remark: 1 }, fixed: 0, ruled: 0 });
  const d = results(); assert.equal(d.draft, undefined); assert.equal(d.latest.n, 4);
});

test('the pages draw other results and a draft\'s results (the templates name what the data carries)', () => {
  const dash = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8'), res = readFileSync(join(import.meta.dirname, '..', 'results-page.tpl'), 'utf8');
  assert.match(dash, /p\.draft_results/); assert.match(dash, /res=other/); assert.match(dash, /t\?\.others/);
  assert.match(res, /res === 'other' \? isOther\(c\.result\)/); assert.match(res, /D\.draft &&/);
});
