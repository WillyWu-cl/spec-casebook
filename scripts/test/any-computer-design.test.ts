// Design's Save from any computer and on the hub (user, 2026-12-29: 「save should be made to work on any computer like
// the pm question save, same for other buttons」; of the hub-refused buttons, Design decisions and scope included:
// 「All of them」). What is tried here:
// - design.ts records a choice under the name it is given (--by), never as 「user」 for somebody else;
// - the Design page's own server takes a Save from a reader who is not at its computer and passes the name on, with
//   the other protections as they were (a page of another site, something that is not a design block);
// - two sides on this Mac, a hub copy and working copies (each a copy of the scripts with a home of its own, so
//   nothing of the repo, ~/spec-agent-v2-hub or ~/.spec-agent-v2 is written to): decisions (a run's
//   design/findings.json) and scope (design/plan.json of both platforms) saved on the hub's page are in the hub's
//   folder at once, are journaled, reach a working computer whole, are shown as taken on the hub's page; a computer
//   whose own decision differs keeps it and both pages say so; pushes afterwards leave every side with the same files;
// - the page script: a name is asked for where the reader is not the owner, sent with both Saves, and the line about
//   the hub's saves reads right in both languages.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import vm from 'node:vm';

const repo = join(import.meta.dirname, '..', '..');
const F = 'zz/demo', DAY = /\d{4}-\d\d-\d\d/.source;
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'any-computer-design-')));
const put = (p: string, data: unknown) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, typeof data === 'string' ? data : JSON.stringify(data, null, 1)); };
const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const IDS = ['copy:1:11', 'copy:1:12', 'size:1:13', 'extra:join an organization'];
const frame = (id: string, name: string, x: number) => ({ id, parent: '1:1', type: 'FRAME', name, abs: [x, 0, 375, 812] });
const SCREENS = [frame('1:10', 'Home', 0), frame('1:20', 'Offline', 400), frame('1:30', 'Empty', 800)];
const findings = () => ({ settled_at: null, screens: { '1:10': Object.fromEntries(IDS.map(id => [id, { kind: id.split(':')[0], verdict: 'question' }])) } });

type Side = { name: string; home: string; root: string; env: NodeJS.ProcessEnv };
const lib = (c: Side) => join(c.root, 'library', 'zz', 'demo');
const FIND = (c: Side) => join(lib(c), 'ios', 'runs', 'r1', 'design', 'findings.json');
const PLAN = (c: Side, p = 'ios') => join(lib(c), p, 'design', 'plan.json');
/** A checkout: a copy of the scripts with a home of its own. `hub`: <home>/spec-agent-v2-hub on a computer marked as the hub. */
function side(name: string, hub: boolean, port: number): Side {
  const home = join(tmp, name), root = join(home, hub ? 'spec-agent-v2-hub' : 'work');
  mkdirSync(join(home, '.spec-agent-v2'), { recursive: true }); mkdirSync(root);
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: '', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '', SPEC_AGENT_V2_SUPERVISED: '0', SPEC_AGENT_V2_COMPUTER: name, ...(hub ? { SPEC_AGENT_V2_HUB_SERVE: '1' } : {}) };
  return { name, home, root, env };
}
const design = (c: Side, platform: string, cmd: string, input: string, ...flags: string[]) => {
  const r = spawnSync(process.execPath, [join(c.root, 'scripts', 'design.ts'), F, platform, cmd, ...flags], { cwd: c.root, encoding: 'utf8', input, env: c.env });
  return { status: r.status, out: r.stdout, err: r.stderr };
};
/** The feature every side starts from: a Design of three screens, a plan for both platforms and one run with findings. */
function feature(c: Side) {
  const FEAT = lib(c), ex = join(FEAT, 'specs', '2026-01-01', 'extracted'), out = join(ex, 'figma-source', 'design', 'out');
  put(join(c.root, 'library', 'zz', 'product.json'), { name: 'Test' });
  put(join(FEAT, 'specs', '2026-01-01', 'spec-set.json'), { feature: F, folder: '2026-01-01', received_at: '2026-01-01T00:00:00Z', spec_set_sha256: 'x', files: [] });
  put(join(ex, 'figma-frames.json'), { files: { design: { fileKey: 'KEY123', page: '0:1' } } });
  put(join(out, 'screens.json'), SCREENS.map(s => ({ board: '1:1', id: s.id, name: s.name, box: s.abs, abs: s.abs })));
  put(join(out, '1-1.json'), { board: { id: '1:1', name: 'Board', box: [0, 0, 1200, 812] }, nodes: [{ id: '1:1', parent: null, type: 'FRAME', name: 'Board', abs: [0, 0, 1200, 812] }, ...SCREENS] });
  put(join(out, 'arrows.json'), []);
  put(join(ex, 'inventory.json'), { screens: SCREENS.map(s => ({ id: s.id, board: 'Board', name: s.name, box: s.abs })), controls: [], arrows: [] });
  for (const p of ['ios', 'android']) {
    put(join(FEAT, p, 'cases.csv'), 'ID,Section,Precondition,Action,Expected Result,Priority,Spec Ref,Notes\nTC-001,Home,Signed in,Tap Start,It opens,High,R-001,\n');
    put(join(FEAT, p, 'requirements.md'), '- R-001 Start opens the composer.\n');
    put(join(FEAT, p, 'manifest.json'), { feature: F, platform: p, title: 'Demo', version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', spec_files: [], spec_set_sha256: 'x', cases: 1, history: [] });
    const r = design(c, p, 'plan', ''); assert.equal(r.status, 0, r.out + r.err);
  }
  put(join(FEAT, 'ios', 'runs', 'r1', 'design', 'compare.json'), { build: 'b1', screens: [{ id: '1:10', name: 'Home', board_name: 'Board', png: 'x.png', candidates: IDS.map(id => ({ id, kind: id.split(':')[0], severity: 'minor' })) }] });
  put(FIND(c), findings());
}
// the same library on another side, file for file with the same times, as after a pull or a push
const sameAs = (from: Side, to: Side) => cpSync(join(from.root, 'library'), join(to.root, 'library'), { recursive: true, preserveTimestamps: true });

type Answer = { status: number; text: string; json: any };
const REMOTE = { 'x-spec-agent-v2-remote': '1' }, TEXT = { 'content-type': 'text/plain' }, BY = (n: string) => ({ 'x-spec-agent-v2-by': encodeURIComponent(n) });
const ask = (port: number, method: string, path: string, headers: Record<string, string> = {}, body = '') => new Promise<Answer>((ok, no) => {
  const r = request({ host: '127.0.0.1', port, method, path, headers: { ...(body ? { 'content-length': String(Buffer.byteLength(body)) } : {}), ...headers } }, up => {
    const parts: Buffer[] = []; up.on('data', x => parts.push(x)); up.on('end', () => { const text = Buffer.concat(parts).toString('utf8'); let j: any = null; try { j = JSON.parse(text); } catch {} ok({ status: up.statusCode ?? 0, text, json: j }); });
  });
  r.on('error', no); r.end(body);
});
async function start(c: Side, argv: string[], ready: RegExp) {
  const proc = spawn(process.execPath, argv, { stdio: ['ignore', 'pipe', 'pipe'], env: c.env, cwd: c.root });
  let out = ''; const on = (b: Buffer) => { out += b; }; proc.stdout.on('data', on); proc.stderr.on('data', on);
  await new Promise<void>((ok, no) => { const t = setInterval(() => { if (ready.test(out)) { clearInterval(t); ok(); } }, 50); proc.on('exit', () => { clearInterval(t); no(new Error(`${argv[1]} ended: ${out}`)); }); });
  return { log: () => out, stop: async () => { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); } };
}
const pages = (c: Side, hub: boolean, port: number) => start(c, [join(c.root, 'scripts', 'pages.ts'), ...(hub ? ['--hub'] : []), '--port', String(port)], /Spec Agent v2 pages: http/);
const run = (c: Side, code: string) => { const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: c.root, env: c.env, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout); };
const fetchSaves = (c: Side) => run(c, `import { fetchHubSaves } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(await fetchHubSaves({})));`);
const push = (c: Side, hub: Side) => run(c, `import { pushOnce } from './scripts/lib/hub.ts'; import { conflictPaths } from './scripts/lib/hub-saves.ts';
  console.log(JSON.stringify(pushOnce({ to: ${JSON.stringify(hub.root)}, tokens: false, exclude: conflictPaths() })));`);
const hubCli = (c: Side, ...args: string[]) => spawnSync(process.execPath, [join(c.root, 'scripts', 'hub.ts'), ...args], { cwd: c.root, env: c.env, encoding: 'utf8' });

let seed: Side;
before(() => { seed = side('seed', false, 1); feature(seed); });
after(() => rmSync(tmp, { recursive: true, force: true }));

test('design.ts: a choice is recorded under the name given with --by, and as 「user」 without one', () => {
  const c = side('cli', false, 1); sameAs(seed, c);
  let r = design(c, 'ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: bug\n`, '--strict');
  assert.equal(r.status, 0, r.out + r.err); assert.match(read(FIND(c)).screens['1:10']['copy:1:11'].decided, new RegExp(`^user ${DAY}$`));
  r = design(c, 'ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:12: ok: fine\n`, '--strict', '--by', '  Mei   Lin ');
  assert.equal(r.status, 0, r.out + r.err);
  const f = read(FIND(c)).screens['1:10'];
  assert.match(f['copy:1:12'].decided, new RegExp(`^Mei Lin ${DAY}$`)); assert.match(f['copy:1:11'].decided, /^user /, 'an earlier decision keeps who made it');
  // scope: the review mark names who reviewed, on both platforms' plans
  r = design(c, 'ios', 'scope', `DESIGN SCOPE ${F} both\nexclude 1:20: other feature\nreviewed\n`, '--strict', '--by', 'someone at the hub');
  assert.equal(r.status, 0, r.out + r.err);
  for (const p of ['ios', 'android']) assert.equal(read(PLAN(c, p)).scope_review.by, 'someone at the hub', p);
  r = design(c, 'ios', 'scope', `DESIGN SCOPE ${F} both\ninclude 1:20\nreviewed\n`, '--strict');
  assert.equal(r.status, 0, r.out + r.err); assert.equal(read(PLAN(c)).scope_review.by, 'user');
  // a name too long for a line of a file is cut, an empty one is the owner's
  r = design(c, 'ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 size:1:13: bug\n`, '--by', 'x'.repeat(200));
  assert.equal(r.status, 0); assert.equal(read(FIND(c)).screens['1:10']['size:1:13'].decided.split(' ')[0].length, 60);
  // A run in a block is a run of this table by its name (2026-12-29: it was taken as a path when one existed, so a
  // line from any reader wrote design/findings.json into a folder elsewhere on the disk, absolute or through 「..」)
  const outside = join(tmp, 'outside-run'); mkdirSync(outside, { recursive: true });
  const was = readFileSync(FIND(c), 'utf8');
  for (const run of [outside, '../../../../../scripts', '..', 'r1/../r1', 'nope']) {
    r = design(c, 'ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: ok: fine\n${run} 1:10 copy:1:11: bug: pwn\n`, '--strict');
    assert.equal(r.status, 1, `${run}: ${r.out}${r.err}`); assert.match(r.err, /is not a run of this table/);
  }
  assert.equal(readFileSync(FIND(c), 'utf8'), was, 'nothing of those blocks was written');
  assert.equal(existsSync(join(outside, 'design')), false); assert.equal(existsSync(join(c.root, 'scripts', 'design', 'findings.json')), false);
  // by hand (no --strict) the line is left out and the rest is written, as for any line that cannot be read
  r = design(c, 'ios', 'decide', `DESIGN DECISIONS ${F} ios\n${outside} 1:10 copy:1:11: bug: pwn\n`);
  assert.equal(r.status, 0); assert.equal(existsSync(join(outside, 'design')), false);
});

test('the Design page\'s own server: a Save from a reader who is not at its computer is taken, under the name typed', { timeout: 60_000 }, async () => {
  const c = side('alone', false, 1); sameAs(seed, c);
  const port = 5350 + Math.floor(Math.random() * 5);
  const s = await start(c, [join(c.root, 'scripts', 'design-page.ts'), F, 'ios', '--serve', String(port)], /Design \(live\): http/);
  try {
    const own = (await ask(port, 'GET', '/data.json')).json, far = (await ask(port, 'GET', '/data.json', REMOTE)).json;
    assert.deepEqual([own.live, own.save, own.remote, own.hub, 'save_off' in own], [true, true, false, false, false]);
    assert.deepEqual([far.save, far.remote, far.hub], [true, true, false], 'the reader on another computer can save too, and is told to name itself');
    const html = (await ask(port, 'GET', '/', REMOTE)).text; assert.match(html, /"save":true,"remote":true,"hub":false\}/);
    const post = (cmd: string, block: string, h: Record<string, string> = {}) => ask(port, 'POST', `/apply/${cmd}`, { ...TEXT, ...h }, block);
    // refused until 2026-12-29 (「Save works only on the computer running the page.」)
    let r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: bug`, { ...REMOTE, ...BY('林美 Mei') });
    assert.deepEqual([r.status, r.json.by, r.json.hub], [200, '林美 Mei', undefined], r.text);
    assert.match(read(FIND(c)).screens['1:10']['copy:1:11'].decided, new RegExp(`^林美 Mei ${DAY}$`));
    // no name typed: never the owner's
    r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:12: bug`, REMOTE);
    assert.equal(r.status, 200, r.text); assert.match(read(FIND(c)).screens['1:10']['copy:1:12'].decided, new RegExp(`^someone on another computer ${DAY}$`));
    r = await post('scope', `DESIGN SCOPE ${F} both\nexclude 1:30: cannot be brought about\nreviewed`, { ...REMOTE, ...BY('Mei') });
    assert.equal(r.status, 200, r.text); assert.equal(read(PLAN(c)).scope_review.by, 'Mei'); assert.equal(read(PLAN(c)).skip_reasons['1:30'], 'cannot be brought about');
    // the owner at this computer is 「user」 as before, whatever name its browser remembers
    r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 size:1:13: bug`, BY('Mei'));
    assert.deepEqual([r.status, r.json.by], [200, undefined]); assert.match(read(FIND(c)).screens['1:10']['size:1:13'].decided, /^user /);
    // the protections that stay: a page of another site, something that is not a block, a name that is not text
    const was = readFileSync(FIND(c), 'utf8');
    assert.equal((await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: ok: x`, { ...REMOTE, 'sec-fetch-site': 'cross-site' })).status, 403);
    assert.equal((await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: ok: x`, { origin: 'http://evil.example' })).status, 403);
    assert.equal((await post('decide', 'rm -rf', REMOTE)).status, 400);
    assert.equal((await post('decide', `DESIGN DECISIONS ${F} ios\nnonsense`, REMOTE)).status, 500, 'a line left out still fails the whole save');
    assert.equal(readFileSync(FIND(c), 'utf8'), was);
    r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: bug`, { ...REMOTE, 'x-spec-agent-v2-by': '%E0%A4%A' });   // not URI-encoded text
    assert.equal(r.status, 200); assert.match(read(FIND(c)).screens['1:10']['copy:1:11'].decided, /^someone on another computer /);
  } finally { await s.stop(); }
});

test('decisions and scope saved on the hub\'s page reach the working computers; one with its own decision keeps it', { timeout: 240_000 }, async () => {
  const port = 5356 + Math.floor(Math.random() * 6);
  const hub = side('hub', true, port), a = side('mac-a', false, port), c = side('mac-c', false, port);
  for (const s of [hub, a, c]) sameAs(seed, s);
  const server = await pages(hub, true, port);
  try {
    const P = '/zz/demo/ios/design';
    // the hub's page can save, says whose pages these are and who is asking
    const d = (await ask(port, 'GET', `${P}/data.json`, REMOTE)).json;
    assert.deepEqual([d.live, d.save, 'save_off' in d, d.hub, d.remote, d.hub_state], [true, true, false, true, true, { hub: true, saves: [] }]);
    assert.equal((await ask(port, 'GET', `${P}/data.json`)).json.remote, false);
    const v0 = (await ask(port, 'GET', `${P}/__check?v=x&data=1`)).json.v;

    // mac-c decides the same item its own way meanwhile
    const cr = design(c, 'ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: ok: the copy changed on purpose\n`);
    assert.equal(cr.status, 0, cr.out + cr.err); const mine = readFileSync(FIND(c), 'utf8');

    // ---- decisions (runs/<run>/design/findings.json): saved on the hub at once, under the reader's name
    const post = (cmd: string, block: string, h: Record<string, string> = {}) => ask(port, 'POST', `${P}/apply/${cmd}`, { ...TEXT, ...h }, block);
    let r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: bug\nr1 1:10 copy:1:11: eBug\nr1 1:10 extra:join an organization: n/a: another feature's text`, { ...REMOTE, ...BY('Mei') });
    assert.deepEqual([r.status, r.json.hub, r.json.by], [200, true, 'Mei'], r.text);
    let hf = read(FIND(hub)).screens['1:10'];
    assert.deepEqual([hf['copy:1:11'].verdict, hf['copy:1:11'].ebug, hf['extra:join an organization'].verdict], ['bug', true, 'n/a']);
    assert.match(hf['copy:1:11'].decided, new RegExp(`^Mei ${DAY}$`), 'never the hub owner\'s 「user」');
    // the protections stay on the hub too, and a refused save is not journaled
    assert.equal((await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:12: bug`, { ...REMOTE, 'sec-fetch-site': 'cross-site' })).status, 403);
    assert.equal((await post('decide', `DESIGN DECISIONS ${F} ios\nnonsense`, REMOTE)).status, 500);
    let journal = (await ask(port, 'GET', '/__saves?after=0')).json;
    assert.deepEqual(journal.entries.map((e: any) => [e.kind, e.by, e.label, e.feature, e.files.map((f: any) => f.path)]),
      [['design', 'Mei', 'Design check of zz/demo ios: decisions', 'zz/demo', ['library/zz/demo/ios/runs/r1/design/findings.json']]]);
    let line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual(line.map((s: any) => [s.by, s.kind, s.taken, s.conflicts]), [['Mei', 'design', [], []]]);

    // mac-a asks the hub: the hub's decisions, whole, in its own checkout
    let got = fetchSaves(a);
    assert.deepEqual([got.ok, got.taken.length, got.conflicts.length], [true, 1, 0], JSON.stringify(got));
    assert.deepEqual(read(FIND(a)), read(FIND(hub))); assert.deepEqual(fetchSaves(a).taken, [], 'asked again: nothing more to take');
    // … and the hub's page says who took it; the open page is told its data changed
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual([line[0].taken, line[0].conflicts], [['mac-a'], []]);
    const chk = (await ask(port, 'GET', `${P}/__check?v=${v0}&data=1`)).json;
    assert.notEqual(chk.v, v0); assert.deepEqual(chk.data.hub_state.saves[0].taken, ['mac-a']);

    // mac-c holds its own decision on that item: it keeps it, nothing of the entry is applied, and it says so
    const kept = fetchSaves(c);
    assert.deepEqual([kept.ok, kept.taken.length, kept.conflicts.length], [true, 0, 1], JSON.stringify(kept));
    assert.equal(readFileSync(FIND(c), 'utf8'), mine, 'not even the other item of that save');
    const status = hubCli(c); assert.equal(status.status, 0, status.stderr);
    assert.match(status.stdout, /CONFLICT, nothing applied: Design check of zz\/demo ios: decisions, saved on the hub by Mei/);
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual([line[0].taken, line[0].conflicts.map((x: any) => x.computer)], [['mac-a'], ['mac-c']]);
    // on mac-c's own Design page the data names the conflict (where the page shows hub state)
    const cp = 5364 + Math.floor(Math.random() * 6), cs = await pages(c, false, cp);
    try {
      const cd = (await ask(cp, 'GET', `${P}/data.json`)).json;
      assert.deepEqual([cd.save, cd.hub, cd.remote, cd.hub_state.hub, cd.hub_state.conflicts.map((x: any) => [x.by, x.kind, x.state, x.label])],
        [true, false, false, false, [['Mei', 'design', 'conflict', 'Design check of zz/demo ios: decisions']]]);
      // a working computer's pages take a Save from another computer as well, under the name typed, with no journal
      const wr = await ask(cp, 'POST', `${P}/apply/decide`, { ...TEXT, ...REMOTE, ...BY('Ken') }, `DESIGN DECISIONS ${F} ios\nr1 1:10 size:1:13: bug`);
      assert.deepEqual([wr.status, wr.json.by, wr.json.hub], [200, 'Ken', undefined], wr.text);
      assert.match(read(FIND(c)).screens['1:10']['size:1:13'].decided, /^Ken /); assert.equal((await ask(cp, 'GET', '/__saves')).status, 404);
    } finally { await cs.stop(); }

    // ---- scope (design/plan.json of this platform and its twin): one save, both files, one entry
    r = await post('scope', `DESIGN SCOPE ${F} both\nexclude 1:20: other feature\nreviewed`, { ...REMOTE, ...BY('Mei') });
    assert.equal(r.status, 200, r.text);
    for (const p of ['ios', 'android']) { const pl = read(PLAN(hub, p)); assert.deepEqual([pl.skip_reasons['1:20'], pl.scope_review.by], ['other feature', 'Mei'], p); }
    journal = (await ask(port, 'GET', '/__saves?after=1')).json;
    assert.deepEqual(journal.entries.map((e: any) => [e.kind, e.by, e.label, e.files.map((f: any) => f.path).sort()]),
      [['design', 'Mei', 'Design check of zz/demo ios: scope', ['library/zz/demo/android/design/plan.json', 'library/zz/demo/ios/design/plan.json']]]);
    // the android Design page of the hub shows the same save (a scope is both platforms')
    assert.equal((await ask(port, 'GET', '/zz/demo/android/design/data.json')).json.hub_state.saves[0].label, 'Design check of zz/demo ios: scope');
    got = fetchSaves(a);
    assert.deepEqual([got.ok, got.taken.length, got.conflicts.length], [true, 1, 0], JSON.stringify(got));
    for (const p of ['ios', 'android']) { const pl = read(PLAN(a, p)), hp = read(PLAN(hub, p));
      assert.deepEqual([pl.skip, pl.skip_reasons, pl.scope_review], [hp.skip, hp.skip_reasons, hp.scope_review], p); }
    // mac-c never touched its plans: the scope is taken there though its decisions stay in conflict
    const c2 = fetchSaves(c);
    assert.deepEqual([c2.taken.map((m: any) => m.label), c2.conflicts.length], [['Design check of zz/demo ios: scope'], 0], JSON.stringify(c2));
    assert.equal(read(PLAN(c)).scope_review.by, 'Mei');
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual(line.map((s: any) => [s.label.split(': ')[1], s.taken, s.conflicts.map((x: any) => x.computer)]), [['scope', ['mac-a', 'mac-c'], []], ['decisions', ['mac-a'], ['mac-c']]]);

    // ---- rsync pushes (-a -u) afterwards: from the computer that took both, and from the one in conflict (whose
    // findings are left out of its push). The hub still holds what was saved there, and mac-a holds the same.
    const hubFind = readFileSync(FIND(hub), 'utf8'), hubPlan = readFileSync(PLAN(hub), 'utf8');
    assert.equal(push(a, hub).ok, true); assert.equal(push(c, hub).ok, true);
    assert.equal(readFileSync(FIND(hub), 'utf8'), hubFind, 'the hub still holds the decisions saved there'); assert.equal(readFileSync(PLAN(hub), 'utf8'), hubPlan);
    assert.deepEqual(read(FIND(a)), read(FIND(hub)));
    const tidy = hubCli(hub, 'tidy', '--quiet'); assert.equal(tidy.status, 0, tidy.stderr);
    assert.equal(readFileSync(FIND(hub), 'utf8'), hubFind); assert.equal((await ask(port, 'GET', '/__saves?after=0')).json.entries.length, 2);

    // a person settles mac-c's conflict with the hub's version
    const take = hubCli(c, 'saves', 'take', kept.conflicts[0].id);
    assert.equal(take.status, 0, take.stderr + take.stdout);
    // (a decision is taken whole: the hub's verdict and name do not stand beside mac-c's own reason; lib/hub-saves.ts takeWhole)
    const ci = read(FIND(c)).screens['1:10'], hi = read(FIND(hub)).screens['1:10'];
    assert.deepEqual(ci['copy:1:11'], hi['copy:1:11']);
    assert.deepEqual(ci['extra:join an organization'], hi['extra:join an organization']); assert.match(ci['size:1:13'].decided, /^Ken /, 'its own other decision stays');
    line = (await ask(port, 'GET', `${P}/data.json`)).json.hub_state.saves;
    assert.deepEqual(line[1].conflicts, []);
  } finally { await server.stop(); }
});

// ---- the page script (no browser is needed for what it decides) ------------------------------------------------------
const tpl = readFileSync(join(repo, 'scripts', 'design-page.tpl'), 'utf8');
const cut = (from: string, to: string) => { const a = tpl.indexOf(from), b = tpl.indexOf(to, a + from.length); assert.ok(a >= 0 && b > a, `not in the template: ${from} … ${to}`); return tpl.slice(a, b); };
const T = vm.runInNewContext(`${cut('const T = {', '\nconst t = k =>')}; T`) as Record<string, Record<string, any>>;
/** The part of the page script that decides who saves and what the hub line says, run on its own. */
function pageWho(D: object, opt: { L?: string; protocol?: string; kept?: string; answer?: string | null } = {}) {
  const els: Record<string, any> = {}, el = (id: string) => els[id] ??= { id, value: '', hidden: false, textContent: '', title: '', classList: { names: new Set<string>(), add(n: string) { this.names.add(n); }, remove(n: string) { this.names.delete(n); }, toggle(n: string, on: boolean) { on ? this.names.add(n) : this.names.delete(n); } } };
  const store: Record<string, string> = opt.kept ? { 'spec-agent-v2-q-by': opt.kept } : {}, asked: string[] = [], said: string[] = [], L = opt.L ?? 'en';
  const ctx: any = { D, L, $: el, t: (k: string) => T[L][k] ?? T.en[k], location: { protocol: opt.protocol ?? 'http:' }, document: { activeElement: null },
    localStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } }, prompt: (q: string) => { asked.push(q); return opt.answer ?? null; }, alert: (m: string) => { said.push(m); }, cbWhenZ: (a: string) => `[${a}]` };
  vm.runInNewContext(`${cut('const canSave = ', '// the verdicts a decision can be saved with')
    .split('\n').filter(l => !/^(let st = |const folded|const DKEY|let DEC = |\/\/ )/.test(l)).join('\n')}\nthis.api = { canSave, named, whoNow, hubLine, saveInfo, copyWhy };`, ctx);
  return { ...ctx.api as { canSave: boolean; named: () => boolean; whoNow: () => string | null; hubLine: () => { text: string; warn?: boolean }; saveInfo: () => void; copyWhy: () => string }, els, store, asked, said };
}

test('Design page: the owner saves under no name; a reader on another computer or on the hub is asked for one', () => {
  // the owner at the pages computer: no field, nothing sent, nothing asked
  let p = pageWho({ live: true, save: true, remote: false, hub: false }, { kept: 'Mei' });
  p.saveInfo();
  assert.deepEqual([p.canSave, p.named(), p.whoNow(), p.els.pinfo.hidden, p.asked.length], [true, false, '', true, 0]);
  // another computer: the name set on Settings is sent, and no field is shown (user, 2026-12-30)
  p = pageWho({ live: true, save: true, remote: true, hub: false }, { kept: 'Mei' });
  p.saveInfo();
  assert.deepEqual([p.named(), p.els.pinfo.hidden, p.els.rinfo.hidden], [true, true, true]);
  assert.equal(p.whoNow(), 'Mei'); assert.equal(p.asked.length, 0);
  // the hub, the reader at the hub computer included
  p = pageWho({ live: true, save: true, remote: false, hub: true }, { kept: 'Ken Wu' });
  assert.deepEqual([p.named(), p.whoNow(), p.asked.length], [true, 'Ken Wu', 0]);
  assert.doesNotMatch(tpl, /id="[pr](?:who|by)"/);
  // none set: asked once at Save; given, it is kept; not given, nothing is sent
  p = pageWho({ live: true, save: true, remote: true }, { answer: ' Ann ' });
  assert.deepEqual([p.whoNow(), p.store['spec-agent-v2-q-by'], p.asked], ['Ann', 'Ann', ['Your name (this Save is recorded under it; kept in Settings):']]);
  p = pageWho({ live: true, save: true, remote: true }, { answer: null, L: 'zh' });
  assert.equal(p.whoNow(), null, 'Save stops'); assert.deepEqual(p.said, [T.zh.saveNameNeed]); assert.equal(p.asked[0], T.zh.saveNameAsk); assert.notEqual(T.zh.saveNameAsk, T.en.saveNameAsk);
  // a file opened from disk has nobody to send a name to
  p = pageWho({ remote: true, hub: true }, { protocol: 'file:' });
  assert.deepEqual([p.canSave, p.named(), p.whoNow()], [false, false, '']); assert.match(p.copyWhy(), /^This is a file opened from disk/);
  // both Saves stop without a name and send it, URI-encoded, beside the block
  assert.match(tpl, /const by = whoNow\(\); if \(by === null\) return;\n    \$\('copy'\)\.disabled = true;/);
  assert.match(tpl, /const by = whoNow\(\); if \(by === null\) return;\n    \$\('pcopy'\)\.disabled = true;/);
  assert.match(tpl, /await post\('decide', lines\.join\('\\n'\), by\)/); assert.match(tpl, /await post\('scope', block, by\)/);
  assert.match(cut('const post = async', '\n'), /headers: \{ 'content-type': 'text\/plain', \.\.\.\(by \? \{ 'x-spec-agent-v2-by': encodeURIComponent\(by\) \} : \{\}\) \}/);
  for (const k of ['p', 'r']) assert.match(tpl, new RegExp(`id="${k}info" hidden><span class="hubl" id="${k}hub" role="status" hidden>`));
  // an in-place update no longer keeps an old 「cannot save」
  assert.match(tpl, /\n  D = d; render\(\);/); assert.doesNotMatch(tpl, /D\.save = save/);
});

test('Design page: the line about a save made on the hub, on the hub and on a working computer, in both languages', () => {
  const save = { id: 'a1', at: '2026-12-29T03:00:00Z', by: 'Mei', kind: 'design', label: 'Design check of zz/demo ios: decisions', taken: ['mac-a', 'mac-b'], waiting: ['mac-d'], conflicts: [{ computer: 'mac-c', why: 'kept its own' }] };
  let p = pageWho({ live: true, save: true, hub: true, hub_state: { hub: true, saves: [save, { ...save, label: 'older' }] } });
  assert.deepEqual({ ...p.hubLine() }, { text: 'Decisions saved on the hub [2026-12-29T03:00:00Z] by Mei: taken by 2 computers (mac-a, mac-b); not yet taken by mac-d; conflict on mac-c, which keeps its own (kept its own)', warn: true });
  p.saveInfo(); assert.deepEqual([p.els.phub.hidden, p.els.rhub.hidden, p.els.pinfo.hidden, p.els.phub.textContent === p.hubLine().text, p.els.phub.classList.names.has('conf')], [false, false, false, true, true]);
  p = pageWho({ live: true, save: true, hub: true, hub_state: { hub: true, saves: [{ ...save, label: 'Design check of zz/demo ios: scope', taken: [], waiting: [], conflicts: [] }] } });
  assert.deepEqual({ ...p.hubLine() }, { text: 'Scope saved on the hub [2026-12-29T03:00:00Z] by Mei: no working computer has asked for it yet', warn: false });
  p = pageWho({ live: true, save: true, hub: true, hub_state: { hub: true, saves: [{ ...save, conflicts: [{ computer: 'mac-c', why: 'x is not what the hub\'s save started from' }], waiting: [] }] } }, { L: 'zh' });
  assert.equal(p.hubLine().text, '決定已於 [2026-12-29T03:00:00Z] 在 Hub 儲存（Mei）：2 台電腦已取回（mac-a, mac-b）；mac-c 有衝突，保留了自己的版本（x is not what the hub\'s save started from）');
  // nothing saved on the hub yet: no line, and the row is not there
  p = pageWho({ live: true, save: true, hub: false, remote: false, hub_state: { hub: false, conflicts: [] } });
  p.saveInfo(); assert.deepEqual([p.hubLine().text, p.els.phub.hidden, p.els.pinfo.hidden], ['', true, true]);
  // a working computer that could not take a hub save: what happened and what to run
  const mine = { id: 'a1', at: '2026-12-29T03:00:00Z', by: 'Mei', kind: 'design', label: 'Design check of zz/demo ios: decisions', state: 'conflict', why: 'x' };
  p = pageWho({ live: true, save: true, hub: false, hub_state: { hub: false, conflicts: [mine] } });
  const l = p.hubLine(); assert.equal(l.warn, true);
  assert.match(l.text, /^Decisions saved on the hub \[2026-12-29T03:00:00Z\] by Mei could not be applied to this computer: .* keeps its own\. To choose one of the two, run node scripts\/hub\.ts saves on this computer\.$/);
  p.saveInfo(); assert.deepEqual([p.els.pinfo.hidden, p.els.phub.hidden], [false, false], 'the owner sees the line');
  p = pageWho({ live: true, save: true, hub_state: { hub: false, conflicts: [mine] } }, { L: 'zh' });
  assert.match(p.hubLine().text, /node scripts\/hub\.ts saves/); assert.notEqual(p.hubLine().text, l.text);
  // every sentence a reader sees has its 中文
  for (const k of ['noSaveFile', 'saveNameAsk', 'saveNameNeed', 'hubKeptOwn', 'hubNobody']) { assert.equal(typeof T.zh[k], 'string', k); assert.notEqual(T.zh[k], T.en[k], k); }
  for (const k of ['hubSaved', 'hubTaken', 'hubWaiting', 'hubConflict', 'hereConflict']) { assert.equal(typeof T.zh[k], 'function', k); assert.notEqual(T.zh[k](1, 'a', 'b'), T.en[k](1, 'a', 'b'), k); }
  // drawn on every render, so an acknowledgement that arrives with new data shows
  assert.match(tpl, /renderUsage\(\); saveInfo\(\);/);
});
