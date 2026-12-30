// Saves made on the hub's pages and their way back (user, 2026-12-29; lib/hub-saves.ts): the hub saves a table from a
// reader on another computer in its own folder and journals it, a working computer fetches and applies it whole (the
// same bytes, the same times), the hub's pages say which computers took it, a computer that holds its own newer work
// keeps it and says so (and leaves those files out of its pushes), a file of many marks takes only the changed mark,
// and a fetched entry cannot write outside what its kind of save writes.
// Two sides on this Mac: a hub copy and working copies, each a copy of the scripts with a home of its own, so nothing
// of the repo, ~/spec-agent-v2-hub or ~/.spec-agent-v2 is written to.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, symlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const repo = join(import.meta.dirname, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'hub-saves-')));
process.env.SPEC_AGENT_V2_SETTINGS = join(tmp, 'unit-state', 'settings.json'); process.env.SPEC_AGENT_V2_HUB_FILE = join(tmp, 'no-hub.json');
const { applyEntry, diff, patch, unsafe, openSave, readJournal, noteAck, savesView, scopeOf, RULES } = await import('../lib/hub-saves.ts');
const json = (f: string) => JSON.parse(readFileSync(f, 'utf8'));
const put = (f: string, text: string) => { mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, text); };

test('one mark of many: only what the hub changed is set, and only where this computer still has what the hub had', () => {
  const was = { _note: 'n', android: [{ title: 'Alpha', since: '2026-12-01' }], ios: [{ title: 'Beta', since: '2026-12-02' }] };
  const now = { _note: 'n', android: [{ title: 'Alpha', since: '2026-12-01' }, { title: 'Gamma', since: '2026-12-29', note: 'by hand' }], ios: [{ title: 'Beta', since: '2026-12-02' }] };
  const ops = diff(was, now);
  assert.deepEqual(ops, [{ p: ['android', { by: 'title', id: 'Gamma' }], now: now.android[1] }]);
  // this computer has a mark of its own the hub never saw: it stays, the hub's is added
  const mine = { _note: 'n', android: [{ title: 'Alpha', since: '2026-12-01' }, { title: 'Delta', since: '2026-12-20' }] };
  const r = patch(mine, ops) as { value: any };
  assert.deepEqual(r.value.android.map((x: any) => x.title), ['Alpha', 'Delta', 'Gamma']);
  assert.deepEqual(patch(r.value, ops), r, 'applied twice: nothing more');
  // the same mark changed here to something else: this computer's stands, the whole entry is a conflict
  const changed = diff({ a: { since: '1', state: 'na' } }, { a: { since: '1' } });
  assert.deepEqual(changed, [{ p: ['a', 'state'], was: 'na' }]);
  assert.deepEqual(patch({ a: { since: '1', state: 'other' } }, changed), { conflict: 'a › state' });
  assert.deepEqual(patch({ a: { since: '1', state: 'other' } }, changed, true), { value: { a: { since: '1' } } }, 'a person chose the hub\'s');
  assert.deepEqual(patch({}, changed), { value: {} }, 'what the hub removed is not here either');
  // a file that is new on the hub, into one this computer already has: mark by mark, and this computer's note stands
  const fresh = diff({}, { _note: 'hub', android: [{ title: 'Gamma', since: '2026-12-29' }] });
  assert.deepEqual(patch({ _note: 'mine', android: [{ title: 'Delta', since: '2026-12-20' }] }, fresh), { value: { _note: 'mine', android: [{ title: 'Delta', since: '2026-12-20' }, { title: 'Gamma', since: '2026-12-29' }] } });
  assert.deepEqual(patch({}, fresh), { value: { _note: 'hub', android: [{ title: 'Gamma', since: '2026-12-29' }] } });
  // the last mark of a platform taken off on the hub: this computer's other mark stays, an emptied list goes
  const off = diff({ ios: [{ title: 'Beta', since: '1' }], android: [{ title: 'Alpha', since: '1' }] }, { ios: [{ title: 'Beta', since: '1' }] });
  assert.deepEqual(patch({ android: [{ title: 'Alpha', since: '1' }, { title: 'Delta', since: '2' }] }, off), { value: { android: [{ title: 'Delta', since: '2' }] } });
  assert.deepEqual(patch({ android: [{ title: 'Alpha', since: '1' }], pc: [] }, off), { value: { pc: [] } });
  // a list of plain values: what was added and removed, not the list as a whole; a reordered one is one value
  assert.deepEqual(diff({ skip: ['a', 'b'] }, { skip: ['a', 'c'] }), [{ p: ['skip', { el: 'b' }], was: true }, { p: ['skip', { el: 'c' }], now: true }]);
  assert.deepEqual(patch({ skip: ['z', 'b'] }, diff({ skip: ['a', 'b'] }, { skip: ['a', 'c'] })), { value: { skip: ['z', 'c'] } });
  assert.deepEqual(diff({ steps: ['b', 'a'] }, { steps: ['a', 'b', 'c'].reverse() }), [{ p: ['steps'], was: ['b', 'a'], now: ['c', 'b', 'a'] }]);
  // a change that names __proto__ sets nothing
  assert.ok('conflict' in patch({}, [{ p: ['__proto__', 'x'], now: 1 }])); assert.equal(({} as any).x, undefined);
});

test('the way back writes only what its kind of save writes: no path outside, no 「..」, no link, no other bytes', () => {
  const root = join(tmp, 'safe'), f = 'library/zz/demo/regression.json';
  mkdirSync(join(root, 'library', 'zz', 'demo'), { recursive: true }); mkdirSync(join(tmp, 'outside'), { recursive: true });
  const data = Buffer.from('{\n  "android": {\n    "since": "2026-12-29"\n  }\n}\n'), sha1 = (b: Buffer) => createHash('sha1').update(b).digest('hex');
  const entry = (path: string, kind = 'at-mark', more: object = {}) => ({ id: 'aaaaaaaaaaaa', seq: 1, at: '2026-12-29T00:00:00Z', kind, by: 'x', label: 'l', files: [{ path, was: null, now: sha1(data), data: data.toString('base64'), ...more }] }) as any;
  for (const bad of ['/etc/hosts', '../outside/x.json', 'library/../../x', 'scripts/pages.ts', 'library/zz/demo/../../../x', 'C:\\x', 'library\\zz\\demo\\regression.json', 'hub.json', '.git/config']) {
    assert.notEqual(unsafe(root, bad), '', bad); assert.equal(applyEntry(entry(bad), root).state, 'refused', bad);
  }
  // inside library/, but not a file this kind of save writes
  for (const [kind, path] of [['at-mark', 'library/zz/demo/android/cases.csv'], ['table', 'library/zz/demo/android/runs/r1/results.csv'], ['table', 'library/zz/product.json'], ['skip', 'library/zz/demo/regression.json'], ['table', 'library/zz/demo/android/history/x.sh'], ['nope', f]])
    assert.equal(applyEntry(entry(path, kind), root).state, 'refused', `${kind} ${path}`);
  assert.equal(existsSync(join(root, 'library', 'zz', 'demo', 'android')), false, 'nothing was made');
  // bytes that are not the ones the entry names
  assert.match(applyEntry(entry(f, 'at-mark', { now: 'f'.repeat(40) }), root).why!, /not what the entry says/);
  // a link on the way, or as the file itself
  symlinkSync(join(tmp, 'outside'), join(root, 'library', 'zz', 'linked'));
  assert.match(applyEntry(entry('library/zz/linked/regression.json'), root).why!, /a link/);
  symlinkSync(join(tmp, 'outside', 'target.json'), join(root, 'library', 'zz', 'demo', 'at.json'));
  assert.match(applyEntry(entry('library/zz/demo/at.json', 'at-source'), root).why!, /a link/);
  assert.equal(existsSync(join(tmp, 'outside', 'regression.json')), false); assert.equal(existsSync(join(tmp, 'outside', 'target.json')), false);
  // and the honest one is applied, once
  assert.deepEqual(applyEntry(entry(f), root), { state: 'taken', files: [f] });
  assert.equal(readFileSync(join(root, f), 'utf8'), data.toString()); assert.equal(applyEntry(entry(f), root).state, 'same');
  // every pattern stays under library/
  for (const list of Object.values(RULES)) for (const [re] of list) assert.match(re.source, /^\^library\\?\//);
});

test('an entry is applied whole or not at all, and the hub journals one write at a time', async () => {
  const hub = join(tmp, 'j-hub'), work = join(tmp, 'j-work'), state = join(tmp, 'j-state'), T = 'library/zz/demo/android';
  for (const r of [hub, work]) { put(join(r, T, 'cases.csv'), 'ID\nTC-001\n'); put(join(r, T, 'manifest.json'), '{"version":1}\n'); put(join(r, T, 'cases.html'), `<p>${r}</p>`); }
  const meta = { by: 'Mei', feature: 'zz/demo', platform: 'android', label: () => `v${json(join(hub, T, 'manifest.json')).version}` };
  // two writes asked at once: the second looks at the files only after the first is closed
  const order: string[] = [];
  const first = await openSave('table', meta, scopeOf('table', { feature: 'zz/demo', platform: 'android' }, hub), { root: hub, state });
  const second = openSave('table', { ...meta, by: 'Ann' }, scopeOf('table', { feature: 'zz/demo', platform: 'android' }, hub), { root: hub, state }).then(s => { order.push('second opened'); return s; });
  put(join(hub, T, 'cases.csv'), 'ID\nTC-001\nTC-002\n'); put(join(hub, T, 'manifest.json'), '{"version":2}\n'); put(join(hub, T, 'history', 'v1.csv'), 'ID\nTC-001\n'); put(join(hub, T, 'cases.html'), '<p>v2</p>');
  put(join(hub, T, 'runs', 'r1', 'results.csv'), 'not part of a Save');
  await new Promise(ok => setTimeout(ok, 30)); order.push('first closing');
  const e1 = first.close()!;
  assert.deepEqual([e1.seq, e1.by, e1.label, e1.files.map(f => f.path)], [1, 'Mei', 'v2', [`${T}/cases.csv`, `${T}/cases.html`, `${T}/history/v1.csv`, `${T}/manifest.json`]]);
  const s2 = await second; assert.deepEqual(order, ['first closing', 'second opened']);
  assert.equal(s2.close(), null, 'nothing changed: no entry'); assert.equal(first.close(), null, 'closed once');
  assert.deepEqual(readJournal(0, state).entries.map(e => e.id), [e1.id]); assert.deepEqual(readJournal(1, state).entries, []);
  // a working copy that edited cases.csv meanwhile: nothing of the entry is written, not the files it could have taken either
  const own = 'ID\nTC-001\nTC-009\n'; put(join(work, T, 'cases.csv'), own);
  const c = applyEntry(e1, work);
  assert.equal(c.state, 'conflict'); assert.match(c.why!, /not what the hub's save started from: library\/zz\/demo\/android\/cases\.csv/);
  assert.equal(readFileSync(join(work, T, 'cases.csv'), 'utf8'), own); assert.equal(json(join(work, T, 'manifest.json')).version, 1); assert.equal(existsSync(join(work, T, 'history')), false);
  assert.equal(readFileSync(join(work, T, 'cases.html'), 'utf8'), `<p>${work}</p>`);
  // a person takes the hub's: the same bytes and times as the hub's files
  assert.equal(applyEntry(e1, work, { force: true }).state, 'taken');
  for (const f of e1.files) { assert.equal(readFileSync(join(work, f.path), 'utf8'), readFileSync(join(hub, f.path), 'utf8'), f.path); assert.equal(Math.round(statSync(join(work, f.path)).mtimeMs), Math.round(statSync(join(hub, f.path)).mtimeMs), f.path); }
  // the hub's pages: who took it, who has not, who is in conflict; an id the journal does not have is not kept
  put(join(hub, 'pushes', 'mac-b.json'), JSON.stringify({ computer: 'mac-b', at: '2026-12-29T00:00:00Z', scope: 'everything' }));
  assert.equal(noteAck({ computer: 'mac-a', entries: { [e1.id]: { state: 'taken' }, ffffffffffff: { state: 'taken' } } }, state), true);
  assert.equal(noteAck({ computer: 'mac-c', entries: { [e1.id]: { state: 'conflict', why: 'its own' } } }, state), true);
  assert.equal(noteAck({ computer: '../x', entries: {} }, state), false);
  const v = savesView({ feature: 'zz/demo', platform: 'android' }, { state, folder: hub });
  assert.deepEqual(v.map(x => [x.label, x.by, x.taken, x.waiting, x.conflicts]), [['v2', 'Mei', ['mac-a'], ['mac-b'], [{ computer: 'mac-c', why: 'its own' }]]]);
  assert.deepEqual(savesView({ feature: 'zz/other' }, { state, folder: hub }), []);
});

test('Design\'s decisions and scope: the plan of both platforms and a run\'s findings are journaled, and a decision is set beside this computer\'s own', async () => {
  const hub = join(tmp, 'd-hub'), work = join(tmp, 'd-work'), state = join(tmp, 'd-state'), F = 'library/zz/demo';
  const { journaled } = await import('../lib/hub-saves.ts'), { jsonRowsText } = await import('../lib/library.ts');
  const findings = (a: string, b: string) => jsonRowsText({ settled_at: '2026-12-20', screens: { s1: { 'text:title': { kind: 'text', verdict: a }, 'gap:cta': { kind: 'gap', verdict: b } } } });
  for (const r of [hub, work]) { put(join(r, F, 'android/design/plan.json'), jsonRowsText({ skip: ['s9'], screens: [{ id: 's1' }] })); put(join(r, F, 'ios/design/plan.json'), jsonRowsText({ skip: [], screens: [{ id: 's1' }] })); }
  put(join(hub, F, 'android/runs/R1/design/findings.json'), findings('unreviewed', 'unreviewed'));
  // this computer decided another item of the same screen meanwhile
  put(join(work, F, 'android/runs/R1/design/findings.json'), findings('unreviewed', 'ok'));
  put(join(hub, F, 'android/runs/R1/screenshots/a.png'), 'png');
  const e = await journaled('design', { by: 'Ann', feature: 'zz/demo', platform: 'android', label: 'Design check' }, scopeOf('design', { feature: 'zz/demo', also: ['zz/demo'] }, hub), () => {
    put(join(hub, F, 'android/runs/R1/design/findings.json'), findings('bug', 'unreviewed'));
    put(join(hub, F, 'android/design/plan.json'), jsonRowsText({ skip: ['s9', 's2'], screens: [{ id: 's1' }] })); put(join(hub, F, 'ios/design/plan.json'), jsonRowsText({ skip: ['s2'], screens: [{ id: 's1' }] }));
    put(join(hub, F, 'android/runs/R1/screenshots/b.png'), 'png'); return 'done';
  }, { root: hub, state });
  assert.equal(e, 'done');
  const [entry] = readJournal(0, state).entries;
  assert.deepEqual(entry.files.map(f => f.path.replace(`${F}/`, '')), ['android/design/plan.json', 'android/runs/R1/design/findings.json', 'ios/design/plan.json']);
  assert.deepEqual(applyEntry(entry, work).state, 'taken');
  const got = json(join(work, F, 'android/runs/R1/design/findings.json')).screens.s1;
  assert.deepEqual([got['text:title'].verdict, got['gap:cta'].verdict], ['bug', 'ok'], 'the hub\'s decision, and this computer\'s own');
  assert.equal(readFileSync(join(work, F, 'android/runs/R1/design/findings.json'), 'utf8'), findings('bug', 'ok'), 'written one screen per line, as design.ts writes it');
  assert.equal(readFileSync(join(work, F, 'ios/design/plan.json'), 'utf8'), readFileSync(join(hub, F, 'ios/design/plan.json'), 'utf8'));
  // the same decision made otherwise on this computer: its own stands, nothing of the entry is written
  const other = join(tmp, 'd-other'); put(join(other, F, 'android/runs/R1/design/findings.json'), findings('n/a', 'unreviewed')); put(join(other, F, 'android/design/plan.json'), jsonRowsText({ skip: ['s9'], screens: [{ id: 's1' }] }));
  const c = applyEntry(entry, other); assert.equal(c.state, 'conflict'); assert.match(c.why!, /findings\.json \(screens › s1 › text:title › verdict\)/);
  assert.deepEqual(json(join(other, F, 'android/design/plan.json')).skip, ['s9']);
});

// ---- the two sides, through their servers ---------------------------------------------------------------------------
const csvOf = (rows: string[][]) => [COLS, ...rows].map(r => r.map(c => /[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n') + '\n';
/** A checkout with an approved table (version 1). `hub`: <home>/spec-agent-v2-hub on a computer marked as the hub. */
function checkout(name: string, hub: boolean, port: number) {
  const home = join(tmp, name), root = join(home, hub ? 'spec-agent-v2-hub' : 'work'), dir = join(root, 'library', 'zz', 'demo', 'android');
  mkdirSync(join(home, '.spec-agent-v2'), { recursive: true }); mkdirSync(root);
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'cases.csv'), csvOf([['TC-001', 'S', 'App open', 'Tap', 'Opens', 'P1', 'PM', '']]));
  writeFileSync(join(dir, 'requirements.md'), '# Demo\n');
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ feature: 'zz/demo', platform: 'android', title: 'Demo', version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', spec_files: [], spec_set_sha256: 'x', cases: 1, history: [] }, null, 2) + '\n');
  writeFileSync(join(root, 'library', 'zz', 'product.json'), '{"name":"ZZ"}\n');
  // as files that came by git or rsync: older than anything saved in the test
  const old = new Date('2026-12-01T00:00:00Z'); for (const f of ['cases.csv', 'requirements.md', 'manifest.json']) utimesSync(join(dir, f), old, old);
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: '', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '', SPEC_AGENT_V2_SUPERVISED: '0', SPEC_AGENT_V2_COMPUTER: name, ...(hub ? { SPEC_AGENT_V2_HUB_SERVE: '1' } : {}) };
  return { home, root, dir, env, name };
}
type Answer = { status: number; text: string; json: any };
const J = { 'content-type': 'application/json' }, REMOTE = { 'x-spec-agent-v2-remote': '1' };
const ask = (port: number, method: string, path: string, headers: Record<string, string> = {}, body = '') => new Promise<Answer>((ok, no) => {
  const r = request({ host: '127.0.0.1', port, method, path, headers: { ...(body ? { 'content-length': String(Buffer.byteLength(body)) } : {}), ...headers } }, up => {
    const parts: Buffer[] = []; up.on('data', x => parts.push(x)); up.on('end', () => { const text = Buffer.concat(parts).toString('utf8'); let j: any = null; try { j = JSON.parse(text); } catch {} ok({ status: up.statusCode ?? 0, text, json: j }); });
  });
  r.on('error', no); r.end(body);
});
async function serve(c: ReturnType<typeof checkout>, hub: boolean, port: number) {
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'pages.ts'), ...(hub ? ['--hub'] : []), '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], env: c.env, cwd: c.root });
  let out = ''; const on = (b: Buffer) => { out += b; }; proc.stdout.on('data', on); proc.stderr.on('data', on);
  await new Promise<void>((ok, no) => { const t = setInterval(() => { if (/Spec Agent v2 pages: http/.test(out)) { clearInterval(t); ok(); } }, 50); proc.on('exit', () => { clearInterval(t); no(new Error('pages.ts ended: ' + out)); }); });
  return { log: () => out, stop: async () => { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); } };
}
// run a line of the lib in a checkout, as that computer
const lib = (c: ReturnType<typeof checkout>, code: string) => { const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: c.root, env: c.env, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout); };
const fetchSaves = (c: ReturnType<typeof checkout>, opt = '{}') => lib(c, `import { fetchHubSaves } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(await fetchHubSaves(${opt})));`);
const push = (c: ReturnType<typeof checkout>, hub: ReturnType<typeof checkout>) => lib(c, `import { pushOnce } from './scripts/lib/hub.ts'; import { conflictPaths } from './scripts/lib/hub-saves.ts';
  console.log(JSON.stringify(pushOnce({ to: ${JSON.stringify(hub.root)}, tokens: false, exclude: conflictPaths() })));`);
const hubCli = (c: ReturnType<typeof checkout>, ...args: string[]) => spawnSync(process.execPath, [join(c.root, 'scripts', 'hub.ts'), ...args], { cwd: c.root, env: c.env, encoding: 'utf8' });
const TABLE_FILES = ['cases.csv', 'manifest.json', 'cases.xlsx', 'cases.html', 'history/v1.csv', 'history/v1-requirements.md'];
const pageD = (html: string) => { const a = html.indexOf('const D='), b = html.indexOf(';\nconst FIELDS=', a); assert.ok(a >= 0 && b > a, 'the page holds its data'); return new Function(`return ${html.slice(a + 'const D='.length, b)}`)() as any; };

test('a table saved on the hub from another computer reaches the working computers; one with its own newer work keeps it', { timeout: 180_000 }, async () => {
  const port = 5300 + Math.floor(Math.random() * 20);
  const hub = checkout('hub', true, port), a = checkout('mac-a', false, port), b = checkout('mac-b', false, port), c = checkout('mac-c', false, port);
  const server = await serve(hub, true, port);
  try {
    const P = '/zz/demo/android/cases', hubFile = (f: string) => join(hub.dir, f);
    // the hub's page can save, for a reader on another computer too, and says whose pages these are
    const d = pageD((await ask(port, 'GET', `${P}/`, { accept: 'text/html', ...REMOTE })).text);
    assert.deepEqual([d.save, 'save_off' in d, d.hub, d.remote, d.hub_state], [true, false, true, true, { hub: true, saves: [] }]);
    const own = (await ask(port, 'GET', `${P}/data.json`)).json;
    assert.deepEqual([own.save, own.hub, own.remote], [true, true, false]);
    const v0 = (await ask(port, 'GET', `${P}/__check?v=x&data=1`)).json.v;

    // mac-c does its own work meanwhile: a row of its own, newer than the table everyone started from
    const mine = csvOf([['TC-001', 'S', 'App open', 'Tap', 'Opens', 'P1', 'PM', ''], ['TC-050', 'S', 'App open', 'Hold', 'Menu', 'P2', 'PM', 'mac-c']]);
    writeFileSync(join(c.dir, 'cases.csv'), mine);

    // Save on the hub, from a request that is not this computer's
    const rows = [{ ...Object.fromEntries(COLS.map(k => [k, d.rows[0][k] ?? ''])), Action: 'Tap twice' }];
    const body = (base: object, by?: string) => JSON.stringify({ rows, decisions: [], summary: '', notes: [], base, ...(by ? { by } : {}) });
    const saved = await ask(port, 'POST', `${P}/save`, { ...J, ...REMOTE }, body({ version: 1, src: d.src }, 'Mei'));
    assert.deepEqual([saved.status, saved.json.version, saved.json.hub, saved.json.csv], [200, 2, true, 'library/zz/demo/android/cases.csv']);
    assert.match(readFileSync(hubFile('cases.csv'), 'utf8'), /Tap twice/);
    assert.deepEqual([json(hubFile('manifest.json')).version, json(hubFile('manifest.json')).approved_by], [2, 'Mei']);
    // the stale-Save rule holds on the hub's own files: the page of before is refused, nothing is journaled for it
    assert.equal((await ask(port, 'POST', `${P}/save`, { ...J, ...REMOTE }, body({ version: 1, src: d.src }, 'Late'))).status, 409);
    // the other protections stay: not as a form, not from a page of another site
    assert.equal((await ask(port, 'POST', `${P}/save`, { 'content-type': 'text/plain' }, body({ version: 2, src: saved.json.src }))).status, 415);
    assert.equal((await ask(port, 'POST', `${P}/save`, { ...J, 'sec-fetch-site': 'cross-site' }, body({ version: 2, src: saved.json.src }))).status, 403);
    assert.equal(json(hubFile('manifest.json')).version, 2);

    // the journal: one entry, the files of that Save and no others
    const journal = (await ask(port, 'GET', '/__saves?after=0')).json;
    assert.deepEqual(journal.entries.map((e: any) => [e.kind, e.by, e.label, e.feature]), [['table', 'Mei', 'Cases of zz/demo android: saved as version 2', 'zz/demo']]);
    const paths: string[] = journal.entries[0].files.map((f: any) => f.path.replace('library/zz/demo/', '')).sort();
    assert.deepEqual(paths.filter(f => !/^android\/history\/edit-[\d-]+-decisions\.json$/.test(f)), ['README.md', ...TABLE_FILES.map(f => `android/${f}`)].sort());
    assert.equal(paths.length, TABLE_FILES.length + 2, 'and the working copy\'s decisions log');
    let line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual(line.map((s: any) => [s.by, s.taken, s.conflicts]), [['Mei', [], []]]);

    // mac-a fetches: the same table as the hub's, file for file, with the hub's times
    const got = fetchSaves(a);
    assert.deepEqual([got.ok, got.taken.length, got.conflicts.length], [true, 1, 0]);
    for (const f of TABLE_FILES) {
      assert.ok(readFileSync(join(a.dir, f)).equals(readFileSync(hubFile(f))), `${f} is the hub's`);
      assert.equal(Math.round(statSync(join(a.dir, f)).mtimeMs), Math.round(statSync(hubFile(f)).mtimeMs), `${f} has the hub's time`);
    }
    assert.equal(readFileSync(join(a.root, 'library', 'zz', 'demo', 'README.md'), 'utf8'), readFileSync(join(hub.root, 'library', 'zz', 'demo', 'README.md'), 'utf8'));
    assert.deepEqual(fetchSaves(a).taken, [], 'asked again: nothing more to take');

    // the acknowledgement is on the hub's page, and the page is told its data changed
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual([line[0].taken, line[0].waiting, line[0].conflicts], [['mac-a'], [], []]);
    const chk = (await ask(port, 'GET', `${P}/__check?v=${v0}&data=1`)).json;
    assert.notEqual(chk.v, v0); assert.deepEqual(chk.data.hub_state.saves[0].taken, ['mac-a']);
    assert.equal((await ask(port, 'GET', `${P}/__check?v=${chk.v}&data=1`)).status, 204);

    // mac-c: its own newer work stands, nothing of the entry is applied, and it says so
    const kept = fetchSaves(c);
    assert.deepEqual([kept.ok, kept.taken.length, kept.conflicts.length], [true, 0, 1]);
    assert.equal(readFileSync(join(c.dir, 'cases.csv'), 'utf8'), mine); assert.equal(json(join(c.dir, 'manifest.json')).version, 1);
    assert.equal(existsSync(join(c.dir, 'history')), false); assert.equal(existsSync(join(c.dir, 'cases.xlsx')), false);
    const status = hubCli(c); assert.equal(status.status, 0, status.stderr);
    assert.match(status.stdout, /CONFLICT, nothing applied: Cases of zz\/demo android: saved as version 2, saved on the hub by Mei/);
    assert.match(status.stdout, /saves take [0-9a-f]{12}/);
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual([line[0].taken, line[0].conflicts.map((x: any) => x.computer)], [['mac-a'], ['mac-c']]);
    assert.match(line[0].conflicts[0].why, /not what the hub's save started from/);
    assert.match(line[0].conflicts[0].why, /^its file is not/, 'read on the hub, the reason is about that computer, not 「this computer」');
    // `hub.ts` on the hub names the save and where each computer stands
    const onHub = hubCli(hub); assert.equal(onHub.status, 0, onHub.stderr);
    assert.match(onHub.stdout, /Saved on its pages[^\n]*\n[^\n]*Cases of zz\/demo android: saved as version 2, by Mei: taken by mac-a; CONFLICT on mac-c \(/);
    // on mac-c's own pages the table says the same (the page's data, where the pages show hub state)
    const cp = 5320 + Math.floor(Math.random() * 20), cs = await serve(c, false, cp);
    try {
      const cd = (await ask(cp, 'GET', `${P}/data.json`)).json;
      assert.deepEqual([cd.hub, cd.hub_state.hub, cd.hub_state.conflicts.map((x: any) => [x.by, x.state])], [false, false, [['Mei', 'conflict']]]);
    } finally { await cs.stop(); }

    // rsync pushes (-a -u): from the computer that applied it, from one that has not asked yet (mac-b, whose files are
    // the old table with newer times, as after a git checkout), and from the one in conflict
    const hubCsv = readFileSync(hubFile('cases.csv'), 'utf8'), hubMan = readFileSync(hubFile('manifest.json'), 'utf8');
    assert.equal(push(a, hub).ok, true);
    const later = new Date(Date.now() + 60_000); for (const f of ['cases.csv', 'manifest.json']) utimesSync(join(b.dir, f), later, later);
    // (`hub.ts push` asks the hub first, then sends: the two steps here)
    assert.deepEqual(fetchSaves(b).taken.length, 1); assert.equal(push(b, hub).ok, true);
    // mac-c's own file is the newest of all by its time: only leaving a conflict's files out keeps rsync from putting
    // its rows under the hub's manifest
    utimesSync(join(c.dir, 'cases.csv'), later, later);
    assert.equal(push(c, hub).ok, true);
    assert.equal(readFileSync(hubFile('cases.csv'), 'utf8'), hubCsv, 'the hub still holds the table saved there'); assert.equal(readFileSync(hubFile('manifest.json'), 'utf8'), hubMan);
    for (const w of [a, b]) for (const f of TABLE_FILES) assert.ok(readFileSync(join(w.dir, f)).equals(readFileSync(hubFile(f))), `${w.name} ${f}`);
    assert.equal(readFileSync(join(c.dir, 'cases.csv'), 'utf8'), mine, 'mac-c still holds its own');
    // the hub's tidy and the readings it folds in leave the save alone
    const tidy = hubCli(hub, 'tidy', '--quiet'); assert.equal(tidy.status, 0, tidy.stderr);
    assert.equal(readFileSync(hubFile('cases.csv'), 'utf8'), hubCsv); assert.equal((await ask(port, 'GET', '/__saves?after=0')).json.entries.length, 1);

    // a person settles mac-c's conflict: the hub's version, whole
    const id = kept.conflicts[0].id, take = hubCli(c, 'saves', 'take', id);
    assert.equal(take.status, 0, take.stderr); assert.match(take.stdout, /taken from the hub/);
    for (const f of TABLE_FILES) assert.ok(readFileSync(join(c.dir, f)).equals(readFileSync(hubFile(f))), `mac-c ${f}`);
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual([line[0].taken, line[0].conflicts], [['mac-a', 'mac-b', 'mac-c'], []]);
  } finally { await server.stop(); }
});

test('the marks: saved on the hub from any computer, journaled, and merged into a file that holds this computer\'s own', { timeout: 120_000 }, async () => {
  const port = 5325 + Math.floor(Math.random() * 20);
  const hub = checkout('hub2', true, port), w = checkout('mac-w', false, port);
  const server = await serve(hub, true, port);
  try {
    const b = (await ask(port, 'GET', '/boards.json', REMOTE)).json;
    assert.deepEqual([b.local, b.edit, b.remote, b.hub, b.saves], [false, true, true, true, { hub: true, saves: [] }]);
    // this computer skipped an item of its own that the hub never saw
    writeFileSync(join(w.root, 'library', 'zz', 'skipped.json'), JSON.stringify({ _note: 'n', android: [{ title: 'Own item of mac-w', since: '2026-12-20' }] }, null, 2) + '\n');
    let r = await ask(port, 'POST', '/skipped', { ...J, ...REMOTE }, JSON.stringify({ product: 'zz', platform: 'android', title: 'Small settings item', on: true, note: 'by hand', by: 'Ann' }));
    assert.equal(r.status, 200, r.text);
    r = await ask(port, 'POST', '/regression', { ...J, ...REMOTE }, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: 'na', note: 'needs a person' }));
    assert.equal(r.status, 200, r.text);
    assert.equal(json(join(hub.root, 'library', 'zz', 'demo', 'regression.json')).android.state, 'na');
    // still nothing for a page of another site, and JSON only
    assert.equal((await ask(port, 'POST', '/regression', { ...J, 'sec-fetch-site': 'cross-site' }, '{}')).status, 403);
    assert.equal((await ask(port, 'POST', '/skipped', { 'content-type': 'text/plain' }, '{}')).status, 415);
    const entries = (await ask(port, 'GET', '/__saves')).json.entries;
    assert.deepEqual(entries.map((e: any) => [e.kind, e.by, e.files.map((f: any) => f.path)]), [['skip', 'Ann', ['library/zz/skipped.json']], ['at-mark', 'someone on another computer', ['library/zz/demo/regression.json']]]);
    assert.deepEqual((await ask(port, 'GET', '/zz/demo/android/at/data.json')).json.saves.saves.map((s: any) => s.kind), ['at-mark']);
    const got = fetchSaves(w); assert.deepEqual([got.taken.length, got.conflicts.length], [2, 0]);
    assert.deepEqual(json(join(w.root, 'library', 'zz', 'skipped.json')).android.map((s: any) => s.title), ['Own item of mac-w', 'Small settings item']);
    assert.equal(readFileSync(join(w.root, 'library', 'zz', 'demo', 'regression.json'), 'utf8'), readFileSync(join(hub.root, 'library', 'zz', 'demo', 'regression.json'), 'utf8'));
    // the mark taken off on the hub: the file goes there and here
    r = await ask(port, 'POST', '/regression', J, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: null }));
    assert.equal(r.status, 200); assert.equal(fetchSaves(w).taken.length, 1);
    assert.equal(existsSync(join(w.root, 'library', 'zz', 'demo', 'regression.json')), false);
    // a mark this computer set its own way meanwhile: a conflict; the person keeps this computer's, and it goes to the hub
    writeFileSync(join(w.root, 'library', 'zz', 'demo', 'regression.json'), JSON.stringify({ android: { since: '2026-01-01', state: 'na', note: 'mine' } }, null, 2) + '\n');
    assert.equal((await ask(port, 'POST', '/regression', J, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: 'at' }))).status, 200);
    const clash = fetchSaves(w); assert.deepEqual([clash.taken.length, clash.conflicts.length], [0, 1]);
    assert.equal(json(join(w.root, 'library', 'zz', 'demo', 'regression.json')).android.note, 'mine');
    assert.equal(push(w, hub).ok, true); assert.equal('state' in json(join(hub.root, 'library', 'zz', 'demo', 'regression.json')).android, false, 'left out of the push while in conflict');
    const keep = hubCli(w, 'saves', 'keep', clash.conflicts[0].id); assert.equal(keep.status, 0, keep.stderr);
    assert.equal(push(w, hub).ok, true); assert.equal(json(join(hub.root, 'library', 'zz', 'demo', 'regression.json')).android.note, 'mine');
    assert.deepEqual((await ask(port, 'GET', '/zz/demo/android/at/data.json')).json.saves.saves[0].conflicts, [{ computer: 'mac-w', why: 'kept its own' }]);
    // the acknowledgement route takes JSON from a computer's name only, and the journal is the hub's alone
    assert.equal((await ask(port, 'POST', '/__saves/ack', J, JSON.stringify({ computer: 'a b', entries: {} }))).status, 400);
    assert.equal((await ask(port, 'POST', '/__saves/ack', { 'content-type': 'text/plain' }, '{}')).status, 415);
    // what the hub holds, asked by a pushing computer for the files git wrote there (2026-12-30; lib/hub.ts › PULLED):
    // each file's content as git names it, for files under library/ and at/ only, and nothing is changed by asking
    const blobOf = (f: string) => { const x = readFileSync(f); return createHash('sha1').update(`blob ${x.length}\0`).update(x).digest('hex'); };
    const CSV = 'library/zz/demo/android/cases.csv', held = { [CSV]: { blob: blobOf(join(hub.dir, 'cases.csv')) }, 'library/zz/none.md': null };
    const cp = await ask(port, 'POST', '/__copies', { ...J, ...REMOTE }, JSON.stringify({ paths: [CSV, 'library/zz/none.md', '../.spec-agent-v2/settings.json', 'scripts/pages.ts', 'library/../hub.json'] }));
    assert.equal(cp.status, 200, cp.text); assert.deepEqual(cp.json, held);
    assert.equal((await ask(port, 'POST', '/__copies', J, '{"paths":"library"}')).status, 400);
    assert.equal((await ask(port, 'POST', '/__copies', { 'content-type': 'text/plain' }, '{}')).status, 415);
    assert.equal((await ask(port, 'POST', '/__copies', { ...J, 'sec-fetch-site': 'cross-site' }, '{"paths":[]}')).status, 403);
    assert.deepEqual(lib(w, `import { askCopies } from './scripts/lib/hub.ts'; console.log(JSON.stringify(askCopies(${JSON.stringify([CSV, 'library/zz/none.md'])})));`), { copies: held });
    // and the file a person kept is one a push sends though git wrote it there, while it is still what was kept
    const kept = () => lib(w, `import { keptPaths } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(keptPaths()));`);
    assert.deepEqual(kept(), ['library/zz/demo/regression.json']);
    writeFileSync(join(w.root, 'library', 'zz', 'demo', 'regression.json'), JSON.stringify({ android: { since: '2026-01-02', state: 'na', note: 'changed since' } }, null, 2) + '\n');
    assert.deepEqual(kept(), []);
  } finally { await server.stop(); }
});

test('a working computer\'s pages: Save and the marks from another computer, under the name typed and never the owner\'s', { timeout: 120_000 }, async () => {
  const port = 5340 + Math.floor(Math.random() * 9), w = checkout('solo', false, 1);   // hub.json names a port nothing answers on
  const server = await serve(w, false, port);
  try {
    const P = '/zz/demo/android/cases', d = (await ask(port, 'GET', `${P}/data.json`, REMOTE)).json;
    assert.deepEqual([d.save, 'save_off' in d, d.hub, d.remote], [true, false, false, true]);
    assert.equal((await ask(port, 'GET', '/__saves')).status, 404, 'no journal on a working computer');
    assert.equal((await ask(port, 'POST', '/__copies', J, '{"paths":[]}')).status, 404, 'and only the hub says what it holds');
    const rows = [{ ...Object.fromEntries(COLS.map(k => [k, d.rows[0][k] ?? ''])), Action: 'Tap twice' }];
    const save = (base: object, headers: object, by?: string) => ask(port, 'POST', `${P}/save`, { ...J, ...headers } as Record<string, string>, JSON.stringify({ rows, decisions: [], summary: '', notes: [], base, ...(by ? { by } : {}) }));
    let r = await save({ version: 1, src: d.src }, REMOTE, 'Mei');
    assert.deepEqual([r.status, r.json.version, r.json.hub, r.json.csv], [200, 2, undefined, 'library/zz/demo/android/cases.csv']);
    assert.equal(json(join(w.dir, 'manifest.json')).approved_by, 'Mei');
    // Mei goes on with the same working copy: the same version again, as the owner's second Save always was
    rows[0].Action = 'Tap two times';
    r = await save({ version: 2, src: r.json.src }, REMOTE, 'Mei'); assert.deepEqual([r.status, r.json.version], [200, 2]);
    // another writer through the same page makes the next version, and Mei's table is kept in history/ (2026-12-29:
    // every reader's Save became 「version 2」 again, each replacing the one before with no copy and the name gone)
    rows[0].Action = 'Tap three times';
    r = await save({ version: 2, src: r.json.src }, REMOTE);
    assert.deepEqual([r.status, r.json.version, json(join(w.dir, 'manifest.json')).approved_by], [200, 3, 'someone on another computer']);
    assert.match(readFileSync(join(w.dir, 'history', 'v2.csv'), 'utf8'), /Tap two times/);
    // the owner at this computer saves as before: under no name, and is told the file's place on this disk
    rows[0].Action = 'Tap';
    r = await save({ version: 3, src: r.json.src }, {});
    assert.deepEqual([r.status, r.json.version, r.json.csv, 'approved_by' in json(join(w.dir, 'manifest.json'))], [200, 4, join(w.dir, 'cases.csv'), false]);
    assert.match(readFileSync(join(w.dir, 'history', 'v3.csv'), 'utf8'), /Tap three times/);
    assert.deepEqual(json(join(w.dir, 'manifest.json')).history.map((h: any) => [h.version, h.approved_by ?? '']), [[2, 'Mei'], [3, 'someone on another computer'], [4, '']]);
    // a Save from another computer that does not say what it started from is refused before anything is written, and
    // so is one whose parts are not what a Save holds (it stopped after cases.csv and manifest.json were replaced)
    const csv = readFileSync(join(w.dir, 'cases.csv'), 'utf8'), raw = (b: object, h: object = REMOTE) => ask(port, 'POST', `${P}/save`, { ...J, ...h } as Record<string, string>, JSON.stringify(b));
    assert.equal((await raw({ rows, decisions: [], summary: '', notes: [] })).status, 400);
    assert.equal((await raw({ rows: [{ ID: 'TC-001', Section: 'X' }], decisions: [], summary: '', notes: [{ text: 5 }], base: { version: 4, src: r.json.src } })).status, 400);
    assert.equal((await raw({ rows: [{ Section: 'no id' }], base: { version: 4, src: r.json.src } })).status, 400);
    assert.equal((await raw({ rows: ['x'], base: { version: 4, src: r.json.src } }, {})).status, 400);
    assert.deepEqual([readFileSync(join(w.dir, 'cases.csv'), 'utf8'), json(join(w.dir, 'manifest.json')).version], [csv, 4], 'nothing was written');
    // a body sent in chunks names no length: it is counted as it arrives, and one over the limit is refused
    const big = await new Promise<number>((ok, no) => { const q = request({ host: '127.0.0.1', port, method: 'POST', path: `${P}/save`, headers: { ...J, ...REMOTE, 'transfer-encoding': 'chunked' } }, up => { up.resume(); ok(up.statusCode ?? 0); });
      q.on('error', () => ok(-1)); const chunk = Buffer.alloc(1 << 20, 32); let n = 0; const more = () => { while (n++ < 26) if (!q.write(chunk)) { q.once('drain', more); return; } q.end(); }; more(); });
    assert.ok(big === 413 || big === -1, `a 26 MB chunked Save: ${big}`);
    assert.equal(json(join(w.dir, 'manifest.json')).version, 4);
    assert.equal((await ask(port, 'POST', '/regression', { ...J, ...REMOTE }, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: 'at' }))).status, 200);
    assert.ok(json(join(w.root, 'library', 'zz', 'demo', 'regression.json')).android.since);
    assert.equal(existsSync(join(w.home, '.spec-agent-v2', 'hub-saves')), false, 'nothing is journaled off the hub');
  } finally { await server.stop(); }
});

test('a hub that asks other computers for its passcode asks it of the journal too, as of answers', { timeout: 60_000 }, async () => {
  const port = 5310 + Math.floor(Math.random() * 30), hub = checkout('hub3', true, port);
  writeFileSync(join(hub.home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: true, passcode: 'fixture-only', passcodeChosen: true } }));
  const server = await serve(hub, true, port);
  try {
    assert.equal((await ask(port, 'GET', '/__saves', REMOTE)).status, 401);
    assert.equal((await ask(port, 'POST', '/__saves/ack', { ...J, ...REMOTE }, JSON.stringify({ computer: 'mac-a', entries: {} }))).status, 401);
    assert.equal((await ask(port, 'POST', '/__copies', { ...J, ...REMOTE }, '{"paths":[]}')).status, 401, 'and of what it holds: a push from another computer then holds the files git wrote back');
    assert.equal((await ask(port, 'POST', '/zz/demo/android/cases/save', { ...J, ...REMOTE }, JSON.stringify({ rows: [] }))).status, 401, 'and a Save from a reader who has not signed in');
    assert.equal((await ask(port, 'GET', '/__saves')).status, 200);   // this computer needs none
    // and its pages say that no other computer can fetch what is saved here (`closed`), instead of 「not yet taken」
    assert.equal((await ask(port, 'GET', '/boards.json')).json.saves.closed, true);
    assert.equal((await ask(port, 'GET', '/zz/demo/android/cases/data.json')).json.hub_state.closed, true);
  } finally { await server.stop(); }
});

process.on('exit', () => { try { rmSync(tmp, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch {} });
