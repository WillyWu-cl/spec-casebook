// The scopes of a push and what a dry run says first (lib/hub.ts › SCOPES, LISTED; 2026-12-30): one table without the
// feature's spec originals, one run with the table it ran, a dry run that names each file as new or newer with its
// size, and the same list with the hub not asked at all.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const tmp = mkdtempSync(join(tmpdir(), 'hub-scopes-'));
process.env.SPEC_AGENT_V2_SETTINGS = join(tmp, 'state', 'settings.json');
process.env.SPEC_AGENT_V2_HUB_FILE = join(tmp, 'hub.json');
process.env.SPEC_AGENT_V2_NO_HUB = '1';
const { listLines, pushLine, pushOnce } = await import('../lib/hub.ts');

const work = join(tmp, 'work'), folder = join(tmp, 'hub');
const put = (root: string, f: string, text: string) => { mkdirSync(dirname(join(root, f)), { recursive: true }); writeFileSync(join(root, f), text); };
const F = 'library/x/favs', RUN = `${F}/mac/runs/2026-12-29-r1`;
put(work, `${F}/specs/2026-12-20/original.pdf`, 'P'.repeat(5_000)); put(work, `${F}/specs/2026-12-20/extracted/text.md`, 'spec text');
put(work, `${F}/requests.md`, 'REQ-1'); put(work, `${F}/mac/drafts/20261220-100000/draft.csv`, 'ID,Action\nTC-001,a\n');
put(work, `${F}/mac/drafts/20261220-100000/spec.json`, '{"title":"Favs"}'); put(work, `${F}/mac/drafts/20261220-100000/requirements.md`, 'analysis');
put(work, `${F}/mac/drafts/20261220-100000/phases.json`, '{"phases":[]}');
put(work, `${RUN}/results.csv`, 'ID,Result\nTC-001,Pass\n'); put(work, `${RUN}/screenshots/TC-001.png`, 'S'.repeat(2_000)); put(work, `${F}/mac/runs/RUN-PLAN-R1.md`, 'plan');
put(work, `${F}/pc/drafts/20261220-110000/draft.csv`, 'ID,Action\nTC-001,a\n'); put(work, 'at/mac/x/favs/test_favs.py', 'py'); put(work, 'at/pc/x/favs/test_favs.py', 'py');
const at = (f: string) => join(folder, f);

test('an offline dry run lists every file the scope holds, with sizes, and asks no hub', () => {
  const p = pushOnce({ from: work, scope: 'x/favs', offline: true, list: true });
  assert.equal(p.ok, true); assert.equal(p.dryRun, true); assert.equal(p.offline, true);
  assert.equal(p.items?.length, 13); assert.ok(p.items!.every(i => i.state === 'new'));
  assert.equal(p.items!.find(i => i.path.endsWith('original.pdf'))?.bytes, 5_000);
  assert.match(pushLine(p), /^this push holds 13 files \(.*\)\. The hub was not asked/);
  const lines = listLines(p);
  assert.ok(!lines.some(l => /new on the hub/.test(l)));                                    // nothing was compared, so no new / newer
  assert.ok(lines.some(l => /^\s+5 KB\s+2 files\s+library\/x\/favs\/specs\/2026-12-20\/$/.test(l)));
  assert.ok(lines.some(l => /^\s+2 KB\s+2 files\s+library\/x\/favs\/mac\/runs\/2026-12-29-r1\/$/.test(l)));
  assert.ok(lines.some(l => /^\s+\d KB\s+library\/x\/favs\/requests\.md$/.test(l)));
  assert.equal(readdirSync(tmp).filter(n => n === 'hub').length, 0);                          // nothing was made where a hub's files go
  // a light one leaves the originals out; nothing named needs a hub in hub.json
  const light = pushOnce({ from: work, scope: 'x/favs', tier: 'light', offline: true, list: true });
  assert.ok(!light.items!.some(i => /\.(pdf|png)$/.test(i.path))); assert.match(pushLine(light), /small files only/);
});

test('a table\'s scope sends that platform\'s folder and AT folder: no spec originals, no other platform', () => {
  const dry = pushOnce({ from: work, to: folder, scope: 'x/favs/mac', dryRun: true, list: true });
  assert.equal(dry.ok, true); assert.ok(!existsSync(folder) || !existsSync(at(F)));          // a dry run moves nothing
  assert.deepEqual(dry.items!.map(i => i.path).sort(), ['at/mac/x/favs/test_favs.py', `${F}/mac/drafts/20261220-100000/draft.csv`, `${F}/mac/drafts/20261220-100000/phases.json`,
    `${F}/mac/drafts/20261220-100000/requirements.md`, `${F}/mac/drafts/20261220-100000/spec.json`, `${F}/mac/runs/RUN-PLAN-R1.md`, `${RUN}/results.csv`, `${RUN}/screenshots/TC-001.png`].sort());
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/favs/tv' }).ok, false); assert.equal(pushOnce({ from: work, to: folder, scope: 'x/favs/mac/runs' }).ok, false);
  assert.equal(pushOnce({ from: work, to: join(tmp, 'other-hub'), scope: 'x/favs/mac' }).ok, true);
  assert.ok(existsSync(join(tmp, 'other-hub', RUN, 'results.csv'))); assert.ok(!existsSync(join(tmp, 'other-hub', F, 'specs'))); assert.ok(!existsSync(join(tmp, 'other-hub', F, 'pc')));
  assert.ok(existsSync(join(tmp, 'other-hub', 'at/mac/x/favs/test_favs.py'))); assert.ok(!existsSync(join(tmp, 'other-hub', 'at/pc')));
});

test('a run\'s push carries the table it ran, saved or not, and nothing else of the feature', () => {
  // not saved yet: the drafts' rows and titles, so the hub can list the table
  assert.equal(pushOnce({ from: work, to: folder, run: RUN }).ok, true);
  for (const f of [`${RUN}/results.csv`, `${RUN}/screenshots/TC-001.png`, `${F}/mac/runs/RUN-PLAN-R1.md`, `${F}/mac/drafts/20261220-100000/draft.csv`, `${F}/mac/drafts/20261220-100000/spec.json`, `${F}/mac/drafts/20261220-100000/phases.json`]) assert.ok(existsSync(at(f)), f);
  for (const f of [`${F}/specs`, `${F}/requests.md`, `${F}/pc`, `${F}/mac/drafts/20261220-100000/requirements.md`, 'at']) assert.ok(!existsSync(at(f)), f);
  // saved: its cases.csv and manifest.json go with the run; a later draft's working rows do not
  put(work, `${F}/mac/cases.csv`, 'ID,Action\nTC-001,a\n'); put(work, `${F}/mac/manifest.json`, '{"version":1}'); put(work, `${F}/mac/drafts/20261229-090000/draft.csv`, 'ID,Action\nTC-001,b\n');
  put(work, `${F}/mac/drafts/20261229-090000/phases.json`, '{}');
  assert.equal(pushOnce({ from: work, to: folder, run: RUN }).ok, true);
  assert.equal(readFileSync(at(`${F}/mac/manifest.json`), 'utf8'), '{"version":1}'); assert.ok(existsSync(at(`${F}/mac/cases.csv`)));
  assert.ok(existsSync(at(`${F}/mac/drafts/20261229-090000/phases.json`))); assert.ok(!existsSync(at(`${F}/mac/drafts/20261229-090000/draft.csv`)));
});

test('a dry run names each file as new on the hub or newer here, with its size, and the list is cut unless all are asked for', () => {
  // the hub has the run from the test above; here one result changed, one screenshot is new
  put(work, `${RUN}/results.csv`, 'ID,Result\nTC-001,Fail\n'); utimesSync(join(work, `${RUN}/results.csv`), new Date(), new Date(Date.now() + 60_000));
  put(work, `${RUN}/screenshots/TC-002.png`, 'S'.repeat(3_000));
  const dry = pushOnce({ from: work, to: folder, run: RUN, dryRun: true, list: true });
  assert.equal(dry.ok, true); assert.equal(dry.files, 2);
  assert.deepEqual(dry.items!.map(i => [i.path, i.state, i.bytes]).sort(), [[`${RUN}/results.csv`, 'update', 22], [`${RUN}/screenshots/TC-002.png`, 'new', 3_000]]);
  assert.equal(readFileSync(at(`${RUN}/results.csv`), 'utf8'), 'ID,Result\nTC-001,Pass\n');     // nothing moved
  const lines = listLines(dry);
  assert.equal(lines[0], '  1 new on the hub, 1 newer here than the hub\'s copy');
  assert.ok(lines.some(l => /^\s+newer\s+1 KB\s+library\/x\/favs\/mac\/runs\/2026-12-29-r1\/results\.csv$/.test(l)));
  assert.ok(lines.some(l => /^\s+new\s+3 KB\s+library\/x\/favs\/mac\/runs\/2026-12-29-r1\/screenshots\/TC-002\.png$/.test(l)));
  assert.equal(listLines(dry, { max: 1 }).at(-1), '    ... and 1 more (every name: --all)');
  assert.ok(!listLines(dry, { max: 1, all: true }).some(l => /more \(every name/.test(l)));
  assert.equal(pushOnce({ from: work, to: folder, run: RUN, dryRun: true }).items, undefined);  // not asked to list: the figures only
  assert.deepEqual(listLines({ ok: false, to: '', local: false, dryRun: true, tier: 'full', error: 'x' }), []);
});

test('the command prints the list on a dry run, offline too, and points to --offline when no hub answers', () => {
  const env = { ...process.env, SPEC_AGENT_V2_HUB_FILE: join(tmp, 'absent.json') };
  const hub = (...a: string[]) => spawnSync(process.execPath, [join(import.meta.dirname, '..', 'hub.ts'), 'push', ...a], { env, encoding: 'utf8' });
  const none = hub('--dry-run');
  assert.equal(none.status, 1); assert.match(none.stdout, /names no hub to send to/); assert.match(none.stdout, /node scripts\/hub\.ts push --offline/);
  const off = hub('--offline', '--light');
  assert.equal(off.status, 0); assert.match(off.stdout, /^Hub: this push holds \d+ files/); assert.match(off.stdout, /\n  Files:\n/);
});
