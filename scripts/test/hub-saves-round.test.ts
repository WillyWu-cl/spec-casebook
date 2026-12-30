// The round trip of a save made on the hub, where the first version of it let work be lost (reviewed 2026-12-29;
// lib/hub-saves.ts). Each test is one of those cases:
//   - a save a checkout took is looked at again: files that git put back are applied again before the next push, and a
//     checkout's own later work still goes to the hub;
//   - a table's AT mark and its job link are one mark: opposite decisions made the same day are a conflict, never a mix;
//   - a push that could not read the hub's journal leaves the files a hub save could own out;
//   - taking the hub's version never puts an older save over a newer one, and a conflict a later save settled clears;
//   - a checkout that is only behind is told so, and `keep` does not put its earlier table over the hub's;
//   - on the hub a Save that is not one is refused before anything is written, a write that failed is put back and
//     not journaled, and a body that does not arrive does not hold other writes;
//   - what answers at the hub's address is not believed as it is; an apply that was cut off is finished;
//   - an acknowledgement is not taken from another sender; a save a push replaced on the hub is named and put back.
// Two sides on this Mac, as in hub-saves.test.ts: copies of the scripts with a home of their own.
import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, symlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { createServer, request } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const repo = join(import.meta.dirname, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'hub-round-')));
process.env.SPEC_AGENT_V2_SETTINGS = join(tmp, 'unit-state', 'settings.json'); process.env.SPEC_AGENT_V2_HUB_FILE = join(tmp, 'no-hub.json');
const { applyEntry, diff, finishApply, journaled, misshapen, noteAck, openSave, pushHold, readJournal, restoreSave, savesView, scopeOf, RULES, SAVE_GLOBS } = await import('../lib/hub-saves.ts');
const json = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const put = (f: string, text: string) => { mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, text); };
const sha1 = (b: Buffer | string) => createHash('sha1').update(b).digest('hex');
const csvOf = (rows: string[][]) => [COLS, ...rows].map(r => r.map(c => /[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n') + '\n';
const ROW = (action: string, id = 'TC-001') => [id, 'S', 'App open', action, 'Opens', 'P1', 'PM', ''];
const V1 = { version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', cases: 1 };
const manifest = (version: number, at: string, history: object[]) => JSON.stringify({ feature: 'zz/demo', platform: 'android', title: 'Demo', version, approved_at: at, draft: `d${version}`, spec_files: [], spec_set_sha256: 'x', cases: 1, history }, null, 2) + '\n';

function checkout(name: string, hub: boolean, port: number, more: Record<string, string> = {}) {
  const home = join(tmp, name), root = join(home, hub ? 'spec-agent-v2-hub' : 'work'), dir = join(root, 'library', 'zz', 'demo', 'android');
  mkdirSync(join(home, '.spec-agent-v2'), { recursive: true }); mkdirSync(root);
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'cases.csv'), csvOf([ROW('Tap')])); writeFileSync(join(dir, 'requirements.md'), '# Demo\n');
  writeFileSync(join(dir, 'manifest.json'), manifest(1, V1.approved_at, [V1]));
  writeFileSync(join(root, 'library', 'zz', 'product.json'), '{"name":"ZZ"}\n');
  const old = new Date('2026-12-01T00:00:00Z'); for (const f of ['cases.csv', 'requirements.md', 'manifest.json']) utimesSync(join(dir, f), old, old);
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: '', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '', SPEC_AGENT_V2_SUPERVISED: '0', SPEC_AGENT_V2_COMPUTER: name, JENKINS_USER: '', JENKINS_TOKEN: '', ...(hub ? { SPEC_AGENT_V2_HUB_SERVE: '1' } : {}), ...more };
  return { home, root, dir, env, name };
}
type Side = ReturnType<typeof checkout>;
type Answer = { status: number; text: string; json: any };
const J = { 'content-type': 'application/json' }, REMOTE = { 'x-spec-agent-v2-remote': '1' };
const ask = (port: number, method: string, path: string, headers: Record<string, string> = {}, body = '') => new Promise<Answer>((ok, no) => {
  const r = request({ host: '127.0.0.1', port, method, path, headers: { ...(body ? { 'content-length': String(Buffer.byteLength(body)) } : {}), ...headers } }, up => {
    const parts: Buffer[] = []; up.on('data', x => parts.push(x)); up.on('end', () => { const text = Buffer.concat(parts).toString('utf8'); let j: any = null; try { j = JSON.parse(text); } catch {} ok({ status: up.statusCode ?? 0, text, json: j }); });
  });
  r.on('error', no); r.end(body);
});
async function serve(c: Side, hub: boolean, port: number) {
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'pages.ts'), ...(hub ? ['--hub'] : []), '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], env: c.env, cwd: c.root });
  let out = ''; const on = (b: Buffer) => { out += b; }; proc.stdout.on('data', on); proc.stderr.on('data', on);
  await new Promise<void>((ok, no) => { const t = setInterval(() => { if (/Spec Agent v2 pages: http/.test(out)) { clearInterval(t); ok(); } }, 50); proc.on('exit', () => { clearInterval(t); no(new Error('pages.ts ended: ' + out)); }); });
  return { log: () => out, stop: async () => { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); } };
}
const lib = (c: Side, code: string) => { const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: c.root, env: c.env, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout); };
const fetchSaves = (c: Side, opt = '{}') => lib(c, `import { fetchHubSaves } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(await fetchHubSaves(${opt})));`);
const held = (c: Side): string[] => lib(c, `import { conflictPaths } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(conflictPaths()));`);
const push = (c: Side, hub: Side, more = '') => lib(c, `import { pushOnce } from './scripts/lib/hub.ts'; import { conflictPaths, SAVE_GLOBS } from './scripts/lib/hub-saves.ts';
  console.log(JSON.stringify(pushOnce({ to: ${JSON.stringify(hub.root)}, tokens: false, exclude: conflictPaths()${more} })));`);
const hubCli = (c: Side, ...args: string[]) => spawnSync(process.execPath, [join(c.root, 'scripts', 'hub.ts'), ...args], { cwd: c.root, env: c.env, encoding: 'utf8' });
const P = '/zz/demo/android/cases';
/** A Save on the hub's page from a reader on another computer: the page's rows with one Action changed. */
async function saveOnHub(port: number, action: string, by: string) {
  const d = (await ask(port, 'GET', `${P}/data.json`, REMOTE)).json;
  const rows = d.rows.map((r: Record<string, string>) => ({ ...Object.fromEntries(COLS.map(k => [k, r[k] ?? ''])), Action: action }));
  const r = await ask(port, 'POST', `${P}/save`, { ...J, ...REMOTE }, JSON.stringify({ rows, decisions: [], summary: '', notes: [], base: { version: d.version, src: d.src }, by }));
  assert.equal(r.status, 200, r.text); return r.json;
}
const journal = async (port: number) => (await ask(port, 'GET', '/__saves?after=0')).json.entries as any[];
const later = (c: Side, files: string[], ms = 0) => { const at = new Date(Date.now() + ms); for (const f of files) utimesSync(join(c.dir, f), at, at); };
const wait = (ms: number) => new Promise(ok => setTimeout(ok, ms));
const TABLE = ['cases.csv', 'manifest.json', 'cases.xlsx', 'cases.html', 'history/v1.csv'];

test('a save a checkout took is looked at again: files git put back are applied again before the push, its own later work still goes, and a save a push replaced on the hub is named and put back', { timeout: 180_000 }, async () => {
  const port = 5430 + Math.floor(Math.random() * 8), hub = checkout('hub', true, port), a = checkout('mac-a', false, port), b = checkout('mac-b', false, port);
  // mac-a's checkout is a git repository with the table committed, as a real one is
  const git = (...args: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { cwd: a.root, env: a.env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  git('init', '-q'); git('add', 'library'); git('commit', '-q', '-m', 'the table, version 1');
  const server = await serve(hub, true, port);
  try {
    await saveOnHub(port, 'Tap twice', 'Mei');
    const [e] = await journal(port), hubFile = (f: string) => readFileSync(join(hub.dir, f));
    assert.equal(fetchSaves(a).taken.length, 1);
    // the taken files are uncommitted changes in that checkout, and it says so with the way out
    const said = hubCli(a, 'saves'); assert.equal(said.status, 0, said.stderr);
    assert.match(said.stdout, /taken from the hub .*are uncommitted changes in this checkout/); assert.match(said.stdout, /git stash/);
    // git puts the committed files back and removes the new ones; their times are now, newer than the hub's
    git('checkout', '--', 'library'); git('clean', '-fdq', 'library');
    assert.match(readFileSync(join(a.dir, 'cases.csv'), 'utf8'), /,Tap,/); assert.equal(json(join(a.dir, 'manifest.json')).version, 1); assert.equal(existsSync(join(a.dir, 'history')), false);
    later(a, ['cases.csv', 'manifest.json'], 60_000);
    // `hub.ts push` asks first, then sends: the save is back before anything is sent
    const again = fetchSaves(a);
    assert.deepEqual([again.ok, again.taken.length, again.conflicts.length], [true, 1, 0]); assert.match(again.notes.join('\n'), /went back to before it/);
    for (const f of TABLE) assert.ok(readFileSync(join(a.dir, f)).equals(hubFile(f)), `mac-a ${f} is the hub's again`);
    assert.equal(push(a, hub).ok, true);
    assert.deepEqual([json(join(hub.dir, 'manifest.json')).version, /Tap twice/.test(hubFile('cases.csv').toString())], [2, true], 'the hub still holds the table saved there');
    assert.deepEqual(fetchSaves(a).taken, [], 'and nothing more to do');
    // mac-a's own later work on top of the save is its own: not a conflict, not put back, and it reaches the hub
    writeFileSync(join(a.dir, 'cases.csv'), csvOf([ROW('Tap twice'), ROW('Hold', 'TC-002')])); later(a, ['cases.csv'], 120_000);
    const own = fetchSaves(a); assert.deepEqual([own.taken.length, own.conflicts.length, held(a)], [0, 0, []]);
    assert.equal(push(a, hub).ok, true); assert.match(hubFile('cases.csv').toString(), /TC-002/);

    // mac-b never asked (older code, or a hub it cannot ask): its old files, newer by their time, go over the save
    writeFileSync(join(hub.dir, 'cases.csv'), Buffer.from(e.files.find((f: any) => f.path.endsWith('/cases.csv')).data, 'base64'));
    later(b, ['cases.csv', 'manifest.json'], 180_000);
    assert.equal(push(b, hub).ok, true); assert.equal(json(join(hub.dir, 'manifest.json')).version, 1, 'rsync took the newer file');
    // the hub names it, on its pages' data and in hub.ts, and puts the save back
    const line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves[0];
    assert.deepEqual(line.replaced.sort(), ['library/zz/demo/android/cases.csv', 'library/zz/demo/android/manifest.json']);
    assert.match(hubCli(hub).stdout, /REPLACED by a push since: [^\n]*saves restore [0-9a-f]{12}/);
    const back = hubCli(hub, 'saves', 'restore', e.id); assert.equal(back.status, 0, back.stdout + back.stderr);
    assert.deepEqual([json(join(hub.dir, 'manifest.json')).version, /Tap twice/.test(hubFile('cases.csv').toString())], [2, true]);
    assert.equal('replaced' in (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves[0], false);
  } finally { await server.stop(); }
});

test('a table\'s AT mark and its job link are one mark each: opposite decisions of the same day are a conflict, never a mix of the two', { timeout: 120_000 }, async () => {
  // told as one value per platform, whatever fields changed
  assert.deepEqual(diff({ android: { since: '2026-12-29' } }, { android: { since: '2026-12-29', state: 'na' }, ios: { since: '2026-12-29' } }, [], [], 1),
    [{ p: ['android'], was: { since: '2026-12-29' }, now: { since: '2026-12-29', state: 'na' } }, { p: ['ios'], now: { since: '2026-12-29' } }]);
  const port = 5440 + Math.floor(Math.random() * 8), hub = checkout('hub2', true, port), w = checkout('mac-w', false, port);
  const server = await serve(hub, true, port);
  try {
    const F = (c: Side, f: string) => join(c.root, 'library', 'zz', 'demo', f), today = new Date().toISOString().slice(0, 10);
    // this computer marked the table 「in AT」 today (no `state`); on the hub someone marks it 「Not AT-capable」
    const mine = JSON.stringify({ android: { since: today } }, null, 2) + '\n'; writeFileSync(F(w, 'regression.json'), mine);
    assert.equal((await ask(port, 'POST', '/regression', { ...J, ...REMOTE }, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: 'na', note: 'needs a person', by: 'Mei' }))).status, 200);
    // and this computer linked one folder of the suite, the hub another
    const link = JSON.stringify({ android: { suite: 'core', folder: 'mine' } }, null, 2) + '\n'; writeFileSync(F(w, 'at.json'), link);
    assert.equal((await ask(port, 'POST', '/at/source', { ...J, ...REMOTE }, JSON.stringify({ feature: 'zz/demo', platform: 'android', jenkins: 'theirs', by: 'Mei' }))).status, 200);
    const got = fetchSaves(w);
    assert.deepEqual([got.taken.length, got.conflicts.map((c: any) => c.kind).sort()], [0, ['at-mark', 'at-source']]);
    assert.match(got.conflicts.find((c: any) => c.kind === 'at-mark').why, /regression\.json \(android\)/);
    assert.equal(readFileSync(F(w, 'regression.json'), 'utf8'), mine, 'its own mark, untouched'); assert.equal(readFileSync(F(w, 'at.json'), 'utf8'), link);
    // neither goes to the hub while a person has not chosen
    later(w, [], 0); const at = new Date(Date.now() + 60_000); for (const f of ['regression.json', 'at.json']) utimesSync(F(w, f), at, at);
    assert.equal(push(w, hub).ok, true); assert.deepEqual([json(F(hub, 'regression.json')).android.state, json(F(hub, 'at.json')).android.folder], ['na', 'theirs']);
    // the hub's, taken: the whole mark is the hub's
    const take = hubCli(w, 'saves', 'take', got.conflicts.find((c: any) => c.kind === 'at-source').id); assert.equal(take.status, 0, take.stderr);
    assert.deepEqual(json(F(w, 'at.json')), json(F(hub, 'at.json')));
    // a mark taken off on this computer's own page after it took the hub's is its own decision, not a file that went back
    assert.equal(hubCli(w, 'saves', 'take', got.conflicts.find((c: any) => c.kind === 'at-mark').id).status, 0);
    assert.equal(json(F(w, 'regression.json')).android.state, 'na');
    const wp = 5448 + Math.floor(Math.random() * 4), ws = await serve(w, false, wp);
    try { assert.equal((await ask(wp, 'POST', '/regression', J, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: 'at' }))).status, 200); } finally { await ws.stop(); }
    const kept = json(F(w, 'regression.json'));
    const after = fetchSaves(w); assert.deepEqual([after.taken.length, after.conflicts.length], [0, 0]); assert.deepEqual(json(F(w, 'regression.json')), kept);
  } finally { await server.stop(); }
});

test('a push that could not read the hub\'s journal leaves the files a hub save could own out, and sends the rest', { timeout: 120_000 }, async () => {
  // every pattern of RULES has its rsync pattern
  const samples = ['library/zz/demo/android/cases.csv', 'library/zz/demo/android/manifest.json', 'library/zz/demo/android/requirements.md', 'library/zz/demo/android/control-trace.json', 'library/zz/demo/android/cases.zh-Hant.csv',
    'library/zz/demo/android/cases.zh-Hant.prints.json', 'library/zz/demo/android/questions.zh-Hant.json', 'library/zz/demo/android/new-case-notes.json', 'library/zz/demo/android/cases.xlsx', 'library/zz/demo/android/cases.html',
    'library/zz/demo/README.md', 'library/zz/demo/release.json', 'library/zz/demo/android/history/v1.csv', 'library/zz/demo/android/drafts/d1/decisions.json', 'library/zz/demo/android/design/plan.json',
    'library/zz/demo/android/runs/r1/design/findings.json', 'library/zz/demo/regression.json', 'library/zz/demo/at.json', 'library/zz/skipped.json', 'library/zz/cs-corrections.json', 'library/zz/escapes.android.json'];
  const glob = (g: string) => new RegExp(`^${g.replace(/[.]/g, '\\.').replace(/\*/g, '[^/]*')}$`), all = Object.values(RULES).flat();
  for (const s of samples) { assert.ok(all.some(([re]) => re.test(s)), `${s} is a file a save writes`); assert.ok(SAVE_GLOBS.some(g => glob(g).test(s)), `${s} is held back`); }
  for (const [re] of all) assert.ok(samples.some(s => re.test(s)), `a sample for ${re.source}`);
  for (const s of ['library/zz/demo/android/runs/r1/results.csv', 'library/zz/demo/android/runs/r1/screenshots/a.png', 'library/zz/product.json']) assert.equal(SAVE_GLOBS.some(g => glob(g).test(s)), false, s);
  // what the push does with how the asking went
  const none = { taken: [], conflicts: [], refused: [] };
  assert.deepEqual(pushHold({ ok: true, safe: true, ...none }), { hold: [], line: '' });
  assert.equal(pushHold({ ok: false, safe: false, why: 'the hub\'s pages cannot be reached from this computer', ...none }).hold, SAVE_GLOBS);
  assert.match(pushHold({ ok: false, safe: false, why: 'another fetch from this computer is still going', ...none }).line, /are not sent this time/);
  assert.deepEqual(pushHold({ ok: false, safe: true, why: 'the hub\'s pages do not have this yet (they follow origin/main)', ...none }).hold, [], 'a hub with no journal has no save to replace');
  const closed = pushHold({ ok: false, safe: false, why: 'the hub asks other computers for its passcode', ...none });
  assert.deepEqual(closed.hold, []); assert.match(closed.line, /can be replaced by this checkout's file/);

  const port = 5452 + Math.floor(Math.random() * 6), hub = checkout('hub3', true, port), a = checkout('mac-a3', false, port);
  const server = await serve(hub, true, port);
  await saveOnHub(port, 'Tap twice', 'Mei');
  await server.stop();
  // the hub's pages are down; mac-a has its own edited rows and a run's results, both newer than anything on the hub
  writeFileSync(join(a.dir, 'cases.csv'), csvOf([ROW('Tap'), ROW('Hold', 'TC-050')])); later(a, ['cases.csv', 'manifest.json'], 60_000);
  put(join(a.dir, 'runs', 'r1', 'results.csv'), 'TC-001,pass\n'); put(join(a.root, 'library', 'zz', 'demo', 'regression.json'), '{"android":{"since":"2026-12-29"}}\n');
  const got = fetchSaves(a); assert.deepEqual([got.ok, got.safe], [false, false]); assert.match(got.why, /cannot be reached|did not answer/);
  const sent = push(a, hub, ', hold: SAVE_GLOBS'); assert.equal(sent.ok, true);
  assert.match(readFileSync(join(hub.dir, 'cases.csv'), 'utf8'), /Tap twice/, 'the table saved on the hub is whole'); assert.equal(json(join(hub.dir, 'manifest.json')).version, 2);
  assert.equal(existsSync(join(hub.root, 'library', 'zz', 'demo', 'regression.json')), false);
  assert.equal(readFileSync(join(hub.dir, 'runs', 'r1', 'results.csv'), 'utf8'), 'TC-001,pass\n', 'the run\'s results went');
});

test('taking the hub\'s version never puts an older save over a newer one, and a conflict a later save settled is one no longer', { timeout: 180_000 }, async () => {
  // a mark the hub set twice while this computer had its own: once this computer holds what the later save made, the earlier is settled
  const root = join(tmp, 'm-work'), f = 'library/zz/demo/regression.json', text = (o: object) => JSON.stringify(o, null, 2) + '\n';
  const mark = (seq: number, was: object, now: object) => ({ id: `${seq}`.repeat(12), seq, at: '2026-12-29T00:00:00Z', kind: 'at-mark', by: 'x', label: 'l',
    files: [{ path: f, was: sha1(text(was)), now: sha1(text(now)), data: Buffer.from(text(now)).toString('base64'), ops: diff(was, now, [], [], 1), fmt: 2 }] }) as any;
  put(join(root, f), text({ android: { since: '3' } }));
  const e1 = mark(1, { android: { since: '1' } }, { android: { since: '2' } }), e2 = mark(2, { android: { since: '2' } }, { android: { since: '3' } });
  assert.equal(applyEntry(e1, root).state, 'conflict'); assert.equal(applyEntry(e2, root).state, 'same');
  assert.equal(applyEntry(e1, root, { settled: () => true }).state, 'same');

  const port = 5460 + Math.floor(Math.random() * 8), hub = checkout('hub4', true, port), c = checkout('mac-c', false, port);
  const server = await serve(hub, true, port);
  try {
    const own = csvOf([ROW('Tap'), ROW('Hold', 'TC-050')]); writeFileSync(join(c.dir, 'cases.csv'), own);
    await saveOnHub(port, 'Tap twice', 'Mei'); await saveOnHub(port, 'Tap thrice', 'Ken');
    const [older, newer] = await journal(port); assert.deepEqual([older.label, newer.label].map(l => l.slice(-9)), ['version 2', 'version 3']);
    const got = fetchSaves(c); assert.deepEqual([got.taken.length, got.conflicts.length], [0, 2]);
    // the newest is taken: the older one, which the newer covers, is no conflict any more, and nothing is held back
    let r = hubCli(c, 'saves', 'take', newer.id); assert.equal(r.status, 0, r.stderr);
    assert.match(readFileSync(join(c.dir, 'cases.csv'), 'utf8'), /Tap thrice/); assert.equal(json(join(c.dir, 'manifest.json')).version, 3);
    assert.doesNotMatch(r.stdout, /CONFLICT/); assert.deepEqual(held(c), []);
    assert.ok(existsSync(join(c.dir, 'history', 'v1.csv')), 'what only the older save brought is here too');
    // taking the older one now changes nothing: this checkout already holds what came after it
    r = hubCli(c, 'saves', 'take', older.id); assert.equal(r.status, 0, r.stderr);
    assert.match(readFileSync(join(c.dir, 'cases.csv'), 'utf8'), /Tap thrice/); assert.equal(json(join(c.dir, 'manifest.json')).version, 3);
    for (const f of ['cases.csv', 'manifest.json']) assert.ok(readFileSync(join(c.dir, f)).equals(readFileSync(join(hub.dir, f))), f);
    const line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual(line.map((s: any) => [s.taken, s.conflicts]), [[['mac-c'], []], [['mac-c'], []]]);
    // two saves back (git put the committed version 1 in place of version 3): the newest is put back, not the one between
    writeFileSync(join(c.dir, 'cases.csv'), csvOf([ROW('Tap')])); writeFileSync(join(c.dir, 'manifest.json'), manifest(1, V1.approved_at, [V1])); later(c, ['cases.csv', 'manifest.json'], 60_000);
    const back = fetchSaves(c); assert.deepEqual([back.taken.length, back.conflicts.length], [1, 0]);
    for (const f of ['cases.csv', 'manifest.json']) assert.ok(readFileSync(join(c.dir, f)).equals(readFileSync(join(hub.dir, f))), `${f} is version 3 again`);
    // the older one first, on another computer: it leads on to the newer, never back
    const d = checkout('mac-d', false, port); writeFileSync(join(d.dir, 'cases.csv'), own);
    assert.equal(fetchSaves(d).conflicts.length, 2);
    r = hubCli(d, 'saves', 'take', older.id); assert.equal(r.status, 0, r.stderr);
    assert.match(readFileSync(join(d.dir, 'cases.csv'), 'utf8'), /Tap thrice/); assert.deepEqual(held(d), []);
  } finally { await server.stop(); }
});

test('a checkout that is only behind is told so, and keep does not put its earlier table over the hub\'s', { timeout: 180_000 }, async () => {
  const port = 5470 + Math.floor(Math.random() * 8), hub = checkout('hub5', true, port), a = checkout('mac-a5', false, port), b = checkout('mac-b5', false, port);
  // mac-a saved version 2 on its own and sent it (never committed): the hub's save starts from a table mac-b never had
  const V2 = { version: 2, approved_at: '2026-12-20T00:00:00Z', draft: 'd2', cases: 1 };
  writeFileSync(join(a.dir, 'cases.csv'), csvOf([ROW('Tap A')])); writeFileSync(join(a.dir, 'manifest.json'), manifest(2, V2.approved_at, [V1, V2]));
  assert.equal(push(a, hub).ok, true);
  const server = await serve(hub, true, port);
  try {
    await saveOnHub(port, 'Tap twice', 'Mei'); const [e] = await journal(port);
    const got = fetchSaves(b);
    assert.deepEqual([got.taken.length, got.conflicts.length, got.conflicts[0].behind], [0, 1, true]);
    assert.match(got.conflicts[0].why, /^behind: this checkout's table is version 1, an earlier version of the one saved on the hub \(version 3\)/);
    const status = hubCli(b); assert.match(status.stdout, /BEHIND, nothing applied/); assert.doesNotMatch(status.stdout, /CONFLICT/);
    assert.match(status.stdout, /Pull the newer table, or take the hub's: node scripts\/hub\.ts saves take/);
    // keep is refused: version 1 does not go over version 3, and the files stay out of the push
    const keep = hubCli(b, 'saves', 'keep', e.id); assert.equal(keep.status, 0, keep.stderr);
    assert.match(keep.stdout, /not kept: behind/); assert.doesNotMatch(keep.stdout, /This checkout's files stand/);
    later(b, ['cases.csv', 'manifest.json'], 60_000); assert.equal(push(b, hub).ok, true);
    assert.deepEqual([json(join(hub.dir, 'manifest.json')).version, /Tap twice/.test(readFileSync(join(hub.dir, 'cases.csv'), 'utf8'))], [3, true]);
    // a table this checkout saved itself is its own work, not 「behind」
    const mine = checkout('mac-m5', false, port); writeFileSync(join(mine.dir, 'manifest.json'), manifest(2, '2026-12-21T00:00:00Z', [V1, { ...V2, approved_at: '2026-12-21T00:00:00Z' }]));
    const m = fetchSaves(mine); assert.deepEqual([m.conflicts.length, m.conflicts[0].behind], [1, undefined]);
    // the hub's, taken
    const take = hubCli(b, 'saves', 'take', e.id); assert.equal(take.status, 0, take.stderr);
    assert.equal(json(join(b.dir, 'manifest.json')).version, 3); assert.deepEqual(held(b), []);
  } finally { await server.stop(); }
});

test('on the hub: a Save that is not one is refused before anything is written, a failed write is put back and not journaled, and a body that does not arrive holds no other write', { timeout: 120_000 }, async () => {
  // a write that says it failed: the files are as before it, nothing is journaled
  const root = join(tmp, 'f-hub'), state = join(tmp, 'f-state'), T = 'library/zz/demo/android';
  put(join(root, T, 'cases.csv'), 'ID\nTC-001\n'); put(join(root, T, 'manifest.json'), '{"version":1}\n');
  const s = await openSave('table', { by: 'x', label: 'l' }, scopeOf('table', { feature: 'zz/demo', platform: 'android' }, root), { root, state });
  put(join(root, T, 'cases.csv'), 'ID\nHALF\n'); put(join(root, T, 'history', 'v1.csv'), 'ID\nTC-001\n');
  assert.equal(s.close(false), null);
  assert.equal(readFileSync(join(root, T, 'cases.csv'), 'utf8'), 'ID\nTC-001\n'); assert.equal(existsSync(join(root, T, 'history', 'v1.csv')), false);
  assert.deepEqual(readJournal(0, state).entries, []);
  await assert.rejects(journaled('at-mark', { by: 'x', label: 'l' }, { files: ['library/zz/demo/regression.json'] }, () => { put(join(root, 'library/zz/demo/regression.json'), '{}\n'); throw new Error('stopped'); }, { root, state }), /stopped/);
  assert.equal(existsSync(join(root, 'library/zz/demo/regression.json')), false); assert.deepEqual(readJournal(0, state).entries, []);

  const port = 5480 + Math.floor(Math.random() * 8), hub = checkout('hub6', true, port, { SPEC_AGENT_V2_SAVE_WAIT_MS: '2500' });
  const server = await serve(hub, true, port);
  try {
    const d = (await ask(port, 'GET', `${P}/data.json`, REMOTE)).json, base = { version: 1, src: d.src }, before = readFileSync(join(hub.dir, 'cases.csv'), 'utf8');
    const save = (b: object) => ask(port, 'POST', `${P}/save`, { ...J, ...REMOTE }, JSON.stringify(b));
    assert.equal((await save({ rows: [{ ID: 'TC-001', Section: 'HACK' }], decisions: [], summary: '', notes: [{ text: 5 }], base })).status, 400);
    assert.equal((await save({ rows: [{ ID: 'TC-001', Section: 'HACK' }], decisions: [], summary: '', notes: [] })).status, 400, 'no base: it could go over a newer table unseen');
    assert.equal((await ask(port, 'POST', `${P}/save`, J, JSON.stringify({ rows: [{ ID: 'TC-001' }] }))).status, 400, 'on the hub from its own computer too');
    assert.deepEqual([readFileSync(join(hub.dir, 'cases.csv'), 'utf8'), json(join(hub.dir, 'manifest.json')).version, (await journal(port)).length], [before, 1, 0]);
    // a Save whose body never ends: another reader's mark is saved meanwhile, and the Save is given up
    const slow = request({ host: '127.0.0.1', port, method: 'POST', path: `${P}/save`, headers: { ...J, ...REMOTE, 'transfer-encoding': 'chunked' } });
    const ended = new Promise<number>(ok => { slow.on('response', up => { up.resume(); ok(up.statusCode ?? 0); }); slow.on('error', () => ok(-1)); });
    slow.write('{"rows":['); await wait(300);
    const t0 = Date.now(), mark = await ask(port, 'POST', '/skipped', { ...J, ...REMOTE }, JSON.stringify({ product: 'zz', platform: 'android', title: 'Small item', on: true, by: 'Ann' }));
    assert.equal(mark.status, 200, mark.text); assert.ok(Date.now() - t0 < 2000, `the mark waited ${Date.now() - t0} ms`);
    assert.equal(await ended, 408); slow.destroy();
    assert.deepEqual((await journal(port)).map(e => e.kind), ['skip']);
    // a body in chunks over the limit is refused, whatever length it does not name
    const big = await new Promise<number>(ok => { const q = request({ host: '127.0.0.1', port, method: 'POST', path: `${P}/save`, headers: { ...J, ...REMOTE, 'transfer-encoding': 'chunked' } }, up => { up.resume(); ok(up.statusCode ?? 0); });
      q.on('error', () => ok(-1)); const chunk = Buffer.alloc(1 << 20, 32); let n = 0; const more = () => { while (n++ < 26) if (!q.write(chunk)) { q.once('drain', more); return; } q.end(); }; more(); });
    assert.ok(big === 413 || big === -1, `a 26 MB chunked Save: ${big}`); assert.equal(json(join(hub.dir, 'manifest.json')).version, 1);
    // and a Save that is one still goes through
    assert.equal((await saveOnHub(port, 'Tap twice', 'Mei')).version, 2);
  } finally { await server.stop(); }
});

test('what answers at the hub\'s address is not believed as it is, and an apply that was cut off is finished', { timeout: 60_000 }, async () => {
  const root = join(tmp, 'x-work'), f = 'library/zz/demo/regression.json', data = Buffer.from('{\n  "android": {\n    "since": "2026-12-29"\n  }\n}\n');
  mkdirSync(join(root, 'library', 'zz', 'demo', 'android'), { recursive: true });
  const entry = (more: object = {}, file: object = {}) => ({ id: 'aaaaaaaaaaaa', seq: 1, at: '2026-12-29T00:00:00Z', kind: 'at-mark', by: 'x', label: 'l', files: [{ path: f, was: null, now: sha1(data), data: data.toString('base64'), ...file }], ...more }) as any;
  for (const bad of [entry({ kind: 'constructor' }), entry({ kind: '__proto__' }), entry({ files: 'nope' }), entry({ files: [null] }), entry({ files: [{ path: 5 }] }), entry({ id: '../x' }), entry({ seq: 'one' }), entry({}, { was: 7 }), entry({}, { ops: 'x' }), null, 'entry']) {
    assert.notEqual(misshapen(bad), ''); assert.equal(applyEntry(bad, root).state, 'refused');
  }
  assert.equal(existsSync(join(root, f)), false);
  // a feature's README comes only with that table's files, and never for a folder that is no feature's table
  const readme = { id: 'bbbbbbbbbbbb', seq: 2, at: '', kind: 'table', by: '', label: '', files: [{ path: 'library/zz/profile/README.md', was: null, now: sha1('x'), data: Buffer.from('x').toString('base64') }] } as any;
  assert.match(applyEntry(readme, root).why!, /came without the table it belongs to/);
  // a time ahead of now is not taken: the file would be 「newer」 than the hub's for good
  assert.equal(applyEntry(entry({}, { mtime: Date.now() + 10 * 365 * 86_400_000 }), root).state, 'taken');
  assert.ok(statSync(join(root, f)).mtimeMs <= Date.now() + 1000); assert.deepEqual(readdirSync(join(root, 'library', 'zz', 'demo')).sort(), ['android', 'regression.json'], 'nothing is left beside it');
  // an apply the process did not finish: the files still waiting beside their places are moved in, the removals done
  const state = join(tmp, 'x-state'), T = 'library/zz/demo/android';
  put(join(root, T, 'cases.csv'), 'new rows\n'); put(join(root, T, 'manifest.json'), 'old\n'); put(join(root, T, 'manifest.json.hubsave.tmp'), 'new\n'); put(join(root, T, 'gone.json'), 'x');
  put(join(state, 'hub-saves-apply.json'), JSON.stringify({ root, id: 'cccccccccccc', steps: [{ rel: `${T}/cases.csv`, put: true }, { rel: `${T}/manifest.json`, put: true }, { rel: `${T}/gone.json`, put: false }, { rel: '../outside', put: false }] }));
  assert.equal(finishApply(state, join(tmp, 'another-checkout')), null); assert.equal(finishApply(state, root), 'cccccccccccc');
  assert.deepEqual([readFileSync(join(root, T, 'manifest.json'), 'utf8'), readFileSync(join(root, T, 'cases.csv'), 'utf8'), readdirSync(join(root, T)).sort()], ['new\n', 'new rows\n', ['cases.csv', 'manifest.json']]);
  assert.equal(existsSync(join(state, 'hub-saves-apply.json')), false); assert.equal(finishApply(state, root), null);

  // a stand-in for the hub that answers two entries no checkout can read and one honest one: the honest one is taken
  const good = { ...entry(), id: 'dddddddddddd', seq: 3 };
  const fake = createServer((req, res) => { res.writeHead(req.url?.startsWith('/__saves') && req.method === 'GET' ? 200 : 404, J);
    res.end(JSON.stringify(/after=0/.test(req.url ?? '') ? { epoch: 'e1', first: 1, max: 3, more: false, entries: [entry({ kind: 'constructor' }), { ...entry({ files: 'nope' }), id: 'eeeeeeeeeeee', seq: 2 }, good] } : { epoch: 'e1', first: 1, max: 3, more: false, entries: [] })); });
  await new Promise<void>(ok => fake.listen(0, '127.0.0.1', ok));
  try {
    const w = checkout('mac-x', false, (fake.address() as AddressInfo).port);
    // (not spawnSync: the stand-in answers from this process)
    const fetchLater = () => new Promise<any>((ok, no) => { const pr = spawn(process.execPath, ['--input-type=module', '-e', `import { fetchHubSaves } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(await fetchHubSaves({})));`], { cwd: w.root, env: w.env, stdio: ['ignore', 'pipe', 'inherit'] });
      let out = ''; pr.stdout.on('data', x => { out += x; }); pr.on('exit', () => { try { ok(JSON.parse(out)); } catch (e) { no(e); } }); });
    const got = await fetchLater(); assert.deepEqual([got.ok, got.taken.map((m: any) => m.id), got.refused.length], [true, ['dddddddddddd'], 2]);
    assert.equal(readFileSync(join(w.root, f), 'utf8'), data.toString());
    const next = await fetchLater(); assert.deepEqual([next.ok, next.taken.length, next.refused.length], [true, 0, 0], 'and they are not asked for again');
  } finally { fake.close(); }
});

test('an acknowledgement is what a computer says: one name is not taken over from another address, and names long unheard of make room', async () => {
  const hub = join(tmp, 'k-hub'), state = join(tmp, 'k-state'), T = 'library/zz/demo/android';
  put(join(hub, T, 'cases.csv'), 'ID\nTC-001\n'); put(join(hub, T, 'manifest.json'), '{"version":1}\n');
  await journaled('table', { by: 'Mei', feature: 'zz/demo', platform: 'android', label: 'v2' }, scopeOf('table', { feature: 'zz/demo', platform: 'android' }, hub), () => { put(join(hub, T, 'cases.csv'), 'ID\nTC-002\n'); put(join(hub, T, 'manifest.json'), '{"version":2}\n'); }, { root: hub, state });
  const [e] = readJournal(0, state).entries, view = () => savesView({}, { state, folder: hub })[0];
  assert.equal(noteAck({ computer: 'work', entries: { [e.id]: { state: 'taken' } } }, state, '10.0.0.5'), true);
  // someone else, under that name: not taken, and what the computer said stands
  assert.equal(noteAck({ computer: 'work', entries: {} }, state, '10.0.0.66'), false); assert.deepEqual(view().taken, ['work']);
  assert.equal(noteAck({ computer: 'work', entries: { [e.id]: { state: 'conflict', why: 'x' } } }, state, '10.0.0.5'), true); assert.deepEqual(view().conflicts.map(c => c.computer), ['work']);
  // 200 names do not shut a new one out: the one heard of longest ago goes; names unheard of for 45 days go at once
  const acks = json(join(state, 'hub-saves', 'acks.json'));
  for (let i = 0; i < 199; i++) acks[`pc-${i}`] = { at: new Date(Date.now() - (i + 1) * 3_600_000).toISOString(), entries: {} };
  acks.ancient = { at: '2026-01-01T00:00:00Z', entries: {} };
  writeFileSync(join(state, 'hub-saves', 'acks.json'), JSON.stringify(acks));
  assert.equal(noteAck({ computer: 'new-one', entries: { [e.id]: { state: 'taken' } } }, state, '10.0.0.7'), true);
  const now = json(join(state, 'hub-saves', 'acks.json'));
  assert.deepEqual(['new-one' in now, 'ancient' in now, 'work' in now, Object.keys(now).length <= 200], [true, false, true, true]);
  // the hub's own file of a save, back at what it was before it: named, and put back
  writeFileSync(join(hub, T, 'manifest.json'), '{"version":1}\n');
  assert.deepEqual(view().replaced, [`${T}/manifest.json`]);
  assert.equal(restoreSave(e.id, { state, folder: hub }).state, 'taken'); assert.equal(json(join(hub, T, 'manifest.json')).version, 2); assert.equal('replaced' in view(), false);
  assert.equal(restoreSave('ffffffffffff', { state, folder: hub }).state, 'refused');
});

process.on('exit', () => { try { rmSync(tmp, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch {} });
