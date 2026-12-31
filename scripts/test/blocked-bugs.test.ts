// A Blocked case and the eBug it is blocked behind (a tester's wish, 2026-12-31): one missing control gave 1 Fail and
// 2 Blocked, all on one existing ticket, and only the Fail showed it. The Results data now gives a Blocked row its
// eBugs like a Fail's, each with its status in eCL and where that leaves the case; the Dashboard counts the ticket
// once, whatever the number of failed and blocked rows that name it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { bugState } from '../lib/closed-bugs.ts';

// a checkout of its own (the library's root is where the scripts are): the scripts copied, a library of one feature
const root = mkdtempSync(join(tmpdir(), 'blocked-bugs-'));
cpSync(join(import.meta.dirname, '..'), join(root, 'scripts'), { recursive: true, filter: f => !f.includes(`${join('scripts', 'test')}`) });
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
const put = (f: string, text: string) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), text); };
const env = { ...process.env, SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_SETTINGS: join(root, 'state', 'settings.json'), SPEC_AGENT_V2_HUB_FILE: join(root, 'absent.json'), HOME: root, USERPROFILE: root };
const T = 'library/x/favs/mac', RUN = '2026-12-30-r1';
const IDS = ['TC-044', 'TC-045', 'TC-085', 'TC-090', 'TC-102', 'TC-103'];
put(`${T}/cases.csv`, 'ID,Section,Action,Expected Result\n' + IDS.map(id => `${id},List,a,x`).join('\n') + '\n');
put(`${T}/manifest.json`, JSON.stringify({ feature: 'x/favs', platform: 'mac', title: 'Favorites', version: 1, approved_at: '2026-12-30T00:00:00Z', draft: '20261229-100000', spec_files: [], spec_set_sha256: '', cases: IDS.length, history: [] }));
// the missing Local filter: TC-044 fails on it, TC-045 and TC-102 cannot start (one put down to `defect`, one in the
// tester's own words); TC-085 is blocked behind another ticket, named only in its recorded reason; TC-090 is blocked
// by test data: the ticket it failed on in an earlier round is not what blocks it now
put(`${T}/runs/${RUN}/results.csv`, 'ID,Section,Result,Disposition,Actual,Evidence,Recorded At\n' + [
  ['TC-044', 'Fail', 'defect', 'No Local switch beside the language selector.'], ['TC-045', 'Blocked', 'defect', 'No Local to turn on first.'],
  ['TC-085', 'Blocked', '', 'The download never fails here: see VDE261101P0007.'], ['TC-090', 'Blocked', 'test-data', 'The quota of two fonts is used up.'],
  ['TC-102', 'Blocked', '無法執行', 'No Local in the font list; the entry is covered by TC-044.'], ['TC-103', 'Pass', '', 'seen']]
  .map(([id, r, as, a]) => `${id},List,${r},${as},${a},,2026-12-30T02:00:00Z`).join('\n') + '\n');
put(`${T}/runs/${RUN}/blocked-reasons.json`, JSON.stringify({ 'TC-045': { group: 'upstream', note: 'Blocked behind TC-044: the Local switch is missing.' } }));
// the existing ticket, with the rows blocked behind it in brackets as a draft's Report step writes them; one of them
// named again by the hand-written links
put(`${T}/ebugs/${RUN}/dedupe.txt`, '# existing tickets; nothing new to file\nVDE261218P0061\tLocal filter is missing\tTC-044 (TC-045 blocked behind it)\n');
put(`${T}/ebugs/case-bugs.json`, JSON.stringify({ 'TC-102': ['vde261218p0061'], 'TC-045': ['VDE261218P0061'], 'TC-090': ['VDE261218P0061'] }));
put(`${T}/ebugs/${RUN}/notes.md`, `Read from runs/${RUN}.\n`);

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
const status = (s: Record<string, string>) => put('.spec-agent-v2/ebug-status.json', JSON.stringify(Object.fromEntries(Object.entries(s).map(([code, st]) => [code, { status: st, at: Date.now(), closed: 0 }]))));
test.after(() => rmSync(root, { recursive: true, force: true }));

test('a Blocked case shows the eBug it is blocked behind, with its reason and the ticket\'s status', () => {
  const of = (d: any, id: string) => d.latest.cases.find((c: any) => c.id === id);
  let d = results();
  assert.deepEqual(d.latest.tally, { Fail: 1, Blocked: 4, Pass: 1 });   // a Blocked case stays Blocked
  for (const id of ['TC-044', 'TC-045', 'TC-102']) assert.deepEqual(of(d, id).ebugs.map((b: any) => [b.code, b.kind, b.status, b.state]), [['VDE261218P0061', 'known', '', 'open']], id);
  assert.equal(of(d, 'TC-045').ebugs[0].title, 'Local filter is missing');
  assert.equal(of(d, 'TC-045').why, 'Blocked behind TC-044: the Local switch is missing.');
  // a ticket named only in the recorded reason is shown as named, like a Fail's; no eBug where none is named
  assert.deepEqual(of(d, 'TC-085').ebugs.map((b: any) => [b.code, b.kind]), [['VDE261101P0007', 'mentioned']]);
  // blocked by test data: the ticket linked to it from an earlier failure is not shown as what blocks it
  assert.deepEqual(of(d, 'TC-090').ebugs, []); assert.deepEqual(of(d, 'TC-103').ebugs, []);
  // the run's own view carries the same links
  assert.deepEqual(d.runs[0].cases.find((c: any) => c.id === 'TC-102').ebugs.map((b: any) => b.code), ['VDE261218P0061']);

  // eCL says a TR holds the fix: the three cases can be checked again; Blocked is still Blocked
  status({ VDE261218P0061: 'TRCreated', VDE261101P0007: 'Assigned' });
  d = results();
  assert.deepEqual(of(d, 'TC-045').ebugs.map((b: any) => [b.status, b.state]), [['TRCreated', 'fixed']]);
  assert.deepEqual(of(d, 'TC-085').ebugs.map((b: any) => [b.status, b.state]), [['Assigned', 'open']]);
  assert.equal(of(d, 'TC-045').result, 'Blocked');
  rmSync(join(root, '.spec-agent-v2', 'ebug-status.json'));
});

test('the Dashboard counts the ticket once, whatever the number of failed and blocked rows that name it', () => {
  const p = boards();
  assert.deepEqual([p.latest.fail, p.latest.blocked, p.latest.pass], [1, 4, 1]);
  const { list, ...fn } = p.bugs.fn;
  assert.deepEqual(fn, { filed: 0, open: 0, known: 1, known_open: 1 });
  assert.deepEqual(list, [['VDE261218P0061', 1, 1]]);   // the one named only in a reason is not a link: Results shows it, no figure counts it
});

test('where an eBug\'s status leaves the cases that wait on it', () => {
  for (const s of ['RDResolved', 'BuildResolved', 'TRCreated', 'Close']) assert.equal(bugState(s), 'fixed', s);
  for (const s of ['NAB', 'Cancelled', 'Wont Fix', 'NotReproducible', 'CreatorClose', 'External issue']) assert.equal(bugState(s), 'ended', s);
  for (const s of ['', 'NewCreated', 'Assigned', 'NeedCodeReview', 'QANeedRework', 'Propose Wont Fix', 'ProposeNAB', 'NeedMoreInfo', 'Postpone']) assert.equal(bugState(s), 'open', s);
});

test('Results draws a blocked case\'s eBugs and filters by eBug (the template names what the data carries)', () => {
  const page = readFileSync(join(import.meta.dirname, '..', 'results-page.tpl'), 'utf8');
  assert.match(page, /if \(c\.result === 'Blocked'\) \{ const why = c\.why \|\| \(c\.ebugs\.length \? firstSentence\(c\.actual\) : ''\)/);
  assert.match(page, /<select id="bug" aria-label="eBug" hidden>/);
  assert.match(page, /bug === 'retest' \? retest\(c\) : c\.ebugs\.some\(b => b\.code\.toUpperCase\(\) === bug\)/);
  assert.match(page, /\['ebug', bug\]/);                              // kept in the address
  assert.match(page, /受阻於/); assert.match(page, /可補測/);          // both languages
});
