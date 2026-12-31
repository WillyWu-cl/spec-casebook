// The Dashboard's and the AT pages' marks from any computer and on the hub (user, 2026-12-29: 「save should be made to
// work on any computer like the pm question save, same for other buttons」; which of the hub-refused buttons: 「All of
// them」). AT mark, Not AT-capable, Confirm AT (regression.json), Skip (skipped.json), Link job (at.json), a CS issue's
// version and category (cs-corrections.json) and an escaped bug's tags (escapes.<platform>.json):
//  - the pages: every one of those writes sends the reader's name, nothing says 「Only this computer」 or 「The hub saves
//    nothing」 any more, Confirm AT is a button that can be pressed, and the hub's state is said in a sentence;
//  - two sides on this Mac (a hub copy and working copies, each a copy of the scripts with a home of its own, so
//    nothing of the repo, ~/spec-agent-v2-hub or ~/.spec-agent-v2 is written to): each kind of file is saved on the hub
//    from another computer, journaled under the name typed, fetched by a working computer that holds marks of its own
//    in the same file (both stay), acknowledged on the hub's pages, and survives the pushes that follow.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { createServer, request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';

const repo = join(import.meta.dirname, '..', '..'), SCRIPTS = join(repo, 'scripts');
const tpl = (name: string) => readFileSync(join(SCRIPTS, name), 'utf8');
const BOARDS = tpl('boards-page.tpl'), AT = tpl('at-page.tpl'), SHARED = tpl('page-shared.js.tpl');
/** One top-level statement of a template's script, from the line that opens with `start` to the first line that is `end`. */
const cut = (src: string, start: string, end = '') => { const a = src.indexOf(`\n${start}`); assert.ok(a >= 0, `the template has no line opening with ${start}`);
  const b = end ? src.indexOf(`\n${end}\n`, a + 1) + end.length + 1 : src.indexOf('\n', a + 1); assert.ok(b > a); return src.slice(a + 1, b); };
const json = (f: string) => JSON.parse(readFileSync(f, 'utf8'));

// ---- the pages ------------------------------------------------------------------------------------------------------
/** The shared script in a page of its own: localStorage, and what the page defines around it. */
function page(more: Record<string, unknown> = {}) {
  const store = new Map<string, string>();
  const ctx = vm.createContext({ Intl, Date, JSON, String, Number, Object, Array, Math, Map, Set, Error, Promise, console,
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) }, window: { fetch: async () => new Response('{}') }, ...more });
  vm.runInContext(SHARED, ctx);
  return { ctx, store, run: (code: string) => vm.runInContext(code, ctx) };
}

test('the hub\'s state in a sentence: who took a save, who has not, who kept its own; and on a working computer the save it could not take', () => {
  const p = page(), lines = (S: unknown, L = 'en') => { p.ctx.S = S; return p.run(`cbHubLines(S, ${JSON.stringify(L)})`) as { id: string; text: string; warn: boolean }[]; };
  const save = (more: object) => ({ id: 'aaaaaaaaaaaa', at: '2026-12-29T02:00:00Z', by: 'Mei', kind: 'at-mark', label: 'AT mark of zz/demo android: in AT', taken: [], waiting: [], conflicts: [], ...more });
  for (const none of [undefined, { hub: true, saves: [] }, { hub: false, conflicts: [] }]) assert.equal(lines(none).length, 0);
  let [l] = lines({ hub: true, saves: [save({ taken: ['mac-a', 'mac-b'], waiting: ['mac-c'] })] });
  assert.equal(l.text, 'AT mark of zz/demo android: in AT. Saved on the hub 12-29 10:00 Taipei time by Mei: taken by 2 computers (mac-a, mac-b); not yet taken by mac-c.');
  assert.equal(l.warn, false);
  [l] = lines({ hub: true, saves: [save({ by: '' })] });
  assert.match(l.text, /Saved on the hub 12-29 10:00 Taipei time: no working computer has asked for it yet\.$/);
  [l] = lines({ hub: true, saves: [save({ taken: ['mac-a'], conflicts: [{ computer: 'mac-c', why: 'its own regression.json' }, { computer: 'mac-d', why: 'kept its own' }] })] });
  assert.match(l.text, /taken by 1 computer \(mac-a\); conflict on mac-c, which keeps its own \(its own regression\.json\); mac-d kept its own\.$/); assert.equal(l.warn, true);
  // a hub that asks other computers for its passcode: none of them can fetch the save, and the line says that, not 「not yet taken」
  [l] = lines({ hub: true, closed: true, saves: [save({ taken: ['hub-mac'], waiting: ['mac-c'] })] });
  assert.match(l.text, /: taken by 1 computer \(hub-mac\); other computers cannot fetch it, because this hub asks them for its passcode\.$/); assert.doesNotMatch(l.text, /not yet taken/);
  assert.match(lines({ hub: true, closed: true, saves: [save({})] }, 'zh')[0].text, /：其他電腦無法取回：這個 Hub 要求它們輸入通行碼。$/);
  // files of the save that a later push put back to before it: said, in the warning colour, with the way to put it back
  [l] = lines({ hub: true, saves: [save({ taken: ['mac-a'], replaced: ['library/zz/demo/android/cases.csv', 'library/zz/demo/android/manifest.json'] })] });
  assert.match(l.text, /taken by 1 computer \(mac-a\); a later push put 2 of its files back to what they were before this save \(on the hub, node scripts\/hub\.ts saves restore aaaaaaaaaaaa puts it back\)\.$/); assert.equal(l.warn, true);
  assert.match(lines({ hub: true, saves: [save({ replaced: ['x'] })] }, 'zh')[0].text, /把其中 1 個檔案改回儲存前的內容（在 Hub 上執行 node scripts\/hub\.ts saves restore aaaaaaaaaaaa 可還原）。$/);
  // Cases and Design say the same in their own line
  for (const f of [join(repo, 'templates', 'table.html'), join(repo, 'scripts', 'design-page.tpl')]) { const t = readFileSync(f, 'utf8').replace(/\s+/g, '');
    assert.ok(t.includes('if(h.closed)parts.push(cbHubClosed(L));elseif(v.waiting.length)'), f); assert.ok(t.includes('if(back)parts.push(cbHubReplaced(v,L));'), f); assert.ok(t.includes('warn:v.conflicts.length>0||back'), f); }
  [l] = lines({ hub: true, saves: [save({ taken: ['mac-a'], waiting: ['mac-c'] })] }, 'zh');
  assert.equal(l.text, 'AT mark of zz/demo android: in AT。12-29 10:00 台北時間 已在 Hub 儲存（Mei）：1 台電腦已取回（mac-a）；尚未取回：mac-c。');
  // a working computer: nothing was applied, and the command that settles it is named
  const mine = { hub: false, conflicts: [{ id: 'bbbbbbbbbbbb', at: '2026-12-29T02:00:00Z', by: 'Mei', kind: 'skip', label: 'Skipped on zz android: Small item', state: 'conflict', why: 'x' }] };
  [l] = lines(mine);
  assert.match(l.text, /^A save made on the hub 12-29 10:00 Taipei time by Mei was not applied to this computer \(Skipped on zz android: Small item\): .*keeps its own and nothing of the save was written\. To choose one of the two, run node scripts\/hub\.ts saves on this computer\.$/);
  assert.deepEqual([l.warn, l.id], [true, 'bbbbbbbbbbbb']);
  assert.match(lines(mine, 'zh')[0].text, /沒有套用到這台電腦（Skipped on zz android: Small item）.*node scripts\/hub\.ts saves。$/);
  // the one name a browser keeps, the same key as the answers and the table's Save
  p.run(`cbByKeep('  Mei  ')`); assert.equal(p.store.get('spec-agent-v2-q-by'), 'Mei'); assert.equal(p.run('cbBy()'), 'Mei');
});

test('the hub\'s saves behind one button: how many, a list of who has each, and the warning colour when one needs a person', () => {
  const part = () => ({ textContent: '', innerHTML: '', warn: false, classList: { toggle(_: string, on: boolean) { sum.warn = on; } }, focus() {} }), sum = part(), box = part(), on: Record<string, (e: any) => void> = {}, away: ((e: any) => void)[] = [];
  const el = { dataset: {} as Record<string, string>, hidden: true, open: false, querySelector: (q: string) => q === 'summary' ? sum : box, contains: () => false, addEventListener: (k: string, f: any) => { on[k] = f; } };
  const p = page({ el, document: { addEventListener: (_: string, f: any) => { away.push(f); } } });
  const draw = (S: unknown, L = 'en') => { p.ctx.S = S; p.run(`cbHubBox(el, S, ${JSON.stringify(L)})`); };
  draw({ hub: true, saves: [] }); assert.deepEqual([el.hidden, sum.textContent, box.innerHTML], [true, '', ''], 'nothing to say: no button');
  const save = (more: object) => ({ id: 'a', at: '2026-12-29T02:00:00Z', by: 'Mei <x>', label: 'Cases of zz/demo ios', taken: [], waiting: [], conflicts: [], ...more });
  draw({ hub: true, saves: [save({ taken: ['mac-a.office.example', 'mac-b'], waiting: ['mac-c'] }), save({ by: '' })] });
  assert.deepEqual([el.hidden, sum.textContent, sum.warn], [false, 'Hub saves 2', false]);
  assert.match(box.innerHTML, /^<ul><li><b>Cases of zz\/demo ios<\/b><small>12-29 10:00 Taipei time · Mei &lt;x&gt;<\/small><p>Taken by <span title="mac-a\.office\.example">mac-a<\/span>, <span title="mac-b">mac-b<\/span><\/p><p>Not yet: <span title="mac-c">mac-c<\/span><\/p><\/li><li>/);
  assert.match(box.innerHTML, /<p>No working computer has asked for it yet<\/p><\/li><\/ul>$/);
  // drawn again only when it changed, so an open panel stays; Escape and a press outside close it
  el.open = true; box.innerHTML = 'kept'; draw({ hub: true, saves: [save({ taken: ['mac-a.office.example', 'mac-b'], waiting: ['mac-c'] }), save({ by: '' })] }); assert.deepEqual([box.innerHTML, el.open], ['kept', true]);
  on.keydown({ key: 'Escape' }); assert.equal(el.open, false); el.open = true; away[0]({ target: null }); assert.equal(el.open, false);
  // at the left end of a wrapped bar the panel moves right, onto the page
  const at = (left: number) => { Object.assign(box, { style: { right: 'x' }, getBoundingClientRect: () => ({ left }) }); el.open = true; on.toggle({}); el.open = false; return (box as any).style.right; };
  assert.deepEqual([at(-240), at(300)], ['-252px', '']);
  // a conflict, a file put back, a hub nobody can fetch from
  draw({ hub: true, closed: true, saves: [save({ waiting: ['mac-c'], conflicts: [{ computer: 'mac-d', why: 'x' }], replaced: ['f'] })] });
  assert.equal(sum.warn, true); assert.match(box.innerHTML, /asks them for its passcode/); assert.match(box.innerHTML, /<p class="cb-warn">Conflict on mac-d, which keeps its own \(x\)<\/p><p class="cb-warn">a later push put 1 /); assert.doesNotMatch(box.innerHTML, /Not yet/);
  // a working computer: only what it could not take, with the command
  draw({ hub: false, conflicts: [save({})] }); assert.deepEqual([sum.textContent, sum.warn], ['1 hub save not applied', true]); assert.match(box.innerHTML, /run node scripts\/hub\.ts saves on this computer/);
  draw({ hub: false, conflicts: [save({})] }, 'zh'); assert.equal(sum.textContent, '1 筆 Hub 儲存未套用');
  draw({ hub: false, conflicts: [] }); assert.equal(el.hidden, true); assert.equal(away.length, 1, 'the listeners are added once');
});

test('AT pages: Confirm AT can be pressed on the hub and from another computer, says nothing about not saving, and sends the name', () => {
  for (const old of ['The hub saves nothing', '中樞不儲存任何變更', 'Only the computer running these pages can confirm', '只有執行這些頁面的電腦可以確認', 'confirmWhy', 'confirm-why'])
    assert.ok(!AT.includes(old), `the AT pages no longer say ${old}`);
  const act = cut(AT, "  $('act').innerHTML = ");
  assert.doesNotMatch(act, /disabled|D\.local/, 'the button is not turned off by who reads the page');
  assert.match(act, /<button type="button" id="confirm" title=/);
  assert.match(AT, /fetch\('\/regression', \{[^\n]*state: 'at', note: 'Checklist accepted \(AT pages\)', by: cbBy\(\) \}\)/);
  // the hub's state is behind one button in the top bar (user, 2026-12-30), the same on the Dashboard
  for (const src of [AT, BOARDS]) { assert.ok(src.includes('<details class="cb-hub" id="hub" hidden><summary></summary><div></div></details>')); assert.match(src, /\nfunction render\(\) \{\n(?:[^\n]*\n){3,4}  cbHubBox\(\$\('hub'\), D\.saves, L\);\n/); assert.doesNotMatch(src, /hubline|hubrow/); }
});

test('Dashboard: every mark sends the reader\'s name, and no control says it belongs to this computer', async () => {
  for (const old of ['this computer only', 'never the hub', 'The hub saves nothing', 'Only this computer', 'id="eby"'])
    assert.ok(!BOARDS.includes(old), `the Dashboard no longer says ${old}`);
  const sent: Record<string, any> = {}, els: Record<string, any> = {};
  const p = page({ $: (id: string) => els[id] ?? null, tx: (en: string) => en, VIEW: { prod: 'zz', plat: 'android', tab: 'runs' }, QUAL: {}, D: { remote: true, hub: false }, GAI: 'gai', L: 'en', render: () => {}, toast: () => {}, alert: () => {},
    CSS: { escape: String }, document: { querySelector: () => null, activeElement: null } });
  // (the server answers a mark with the Dashboard's data for that reader)
  p.ctx.fetch = async (url: string, o: { body: string }) => { sent[url] = JSON.parse(o.body); return new Response('{"products":[],"remote":true}', { status: 200, headers: { 'content-type': 'application/json' } }); };
  p.run([cut(BOARDS, 'const signedAs = '), cut(BOARDS, 'const markBy = '), cut(BOARDS, 'async function setAt(feature, platform, state) {', '}'), cut(BOARDS, 'async function setSkip(product, platform, title, on, note) {', '}'),
    cut(BOARDS, 'async function postEscape(body, done) {', '}'), cut(BOARDS, 'async function fixCs(sel) {', '  catch (e) { alert(tx(`Not saved: ${e.message}`, `未儲存：${e.message}`)); QUAL_KEY = \'\'; render(); } }'), 'var QUAL_KEY = ""'].join('\n'));
  p.run(`cbByKeep('Mei')`); await p.run(`setAt('zz/demo', 'android', 'na')`); await p.run(`setSkip('zz', 'android', 'Item', true, 'why')`);
  await p.run(`postEscape({ code: 'PDRAND-000001', reason: 'case' })`); await p.run(`fixCs({ dataset: { csfix: 'k', r: 'weekly', f: 'category' }, value: 'purchase' })`);
  assert.deepEqual(Object.fromEntries(Object.entries(sent).map(([k, v]) => [k, v.by])), { '/regression': 'Mei', '/skipped': 'Mei', '/escapes/tag': 'Mei', '/cs/correct': 'Mei' });
  assert.match(BOARDS, /fetch\('\/at\/source', \{[^\n]*jenkins: url, by: markBy\(\) \}\)/);
  // the name set on Settings goes, or none
  p.run(`cbByKeep(''); D = { remote: false, hub: false }`); await p.run(`setAt('zz/demo', 'android', 'at')`); assert.equal(sent['/regression'].by, '');
  p.run(`cbByKeep('Owner'); D = { remote: false, hub: true }`); await p.run(`setAt('zz/demo', 'android', 'at')`); assert.equal(sent['/regression'].by, 'Owner');

});

// ---- the two sides, through their servers ---------------------------------------------------------------------------
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'any-marks-')));
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];
const READING = { read_at: '2026-12-28T00:00:00Z', by: 'agent', report: 'weekly', week: '2026W52', period: { from: '2026-12-21', to: '2026-12-27' }, source: 'Weekly report', platforms: ['android'], unit: 'tickets',
  items: ['export-stops', 'login-loop'].map(key => ({ key, title: { en: key, zh: key }, platform: 'android', versions: [], flagged: false, category: 'issue', counts: { cs: 3 } })) };
/** A checkout with an approved table on both platforms and a saved CS report. `hub`: <home>/spec-agent-v2-hub on a computer marked as the hub. */
function checkout(name: string, hub: boolean, port: number) {
  const home = join(tmp, name), root = join(home, hub ? 'spec-agent-v2-hub' : 'work'), lib = join(root, 'library', 'zz'), feat = join(lib, 'demo');
  mkdirSync(join(home, '.spec-agent-v2', 'cs'), { recursive: true }); mkdirSync(root);
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  const old = new Date('2026-12-01T00:00:00Z');
  for (const pl of ['android', 'ios']) { const dir = join(feat, pl); mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'cases.csv'), [COLS, ['TC-001', 'S', 'App open', 'Tap', 'Opens', 'P1', 'PM', '']].map(r => r.join(',')).join('\n') + '\n');
    writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ feature: 'zz/demo', platform: pl, title: 'Demo', version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', spec_files: [], spec_set_sha256: 'x', cases: 1, history: [] }, null, 2) + '\n');
    for (const f of ['cases.csv', 'manifest.json']) utimesSync(join(dir, f), old, old); }
  writeFileSync(join(lib, 'product.json'), JSON.stringify({ name: 'ZZ', cs: { reports: [{ id: 'weekly', subject: 'Weekly report', platforms: ['android'], unit: 'tickets' }] } }) + '\n');
  writeFileSync(join(home, '.spec-agent-v2', 'cs', 'zz.json'), JSON.stringify({ readings: [READING] }));
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: '', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '', SPEC_AGENT_V2_CS_DIR: '', SPEC_AGENT_V2_SUPERVISED: '0', SPEC_AGENT_V2_COMPUTER: name, ...(hub ? { SPEC_AGENT_V2_HUB_SERVE: '1' } : {}) };
  return { home, root, lib, feat, env, name };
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
const post = (port: number, path: string, body: object, headers: Record<string, string> = REMOTE) => ask(port, 'POST', path, { ...J, ...headers }, JSON.stringify(body));
async function serve(c: Side, hub: boolean, port: number) {
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'pages.ts'), ...(hub ? ['--hub'] : []), '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], env: c.env, cwd: c.root });
  let out = ''; const on = (b: Buffer) => { out += b; }; proc.stdout.on('data', on); proc.stderr.on('data', on);
  await new Promise<void>((ok, no) => { const t = setInterval(() => { if (/Spec Agent v2 pages: http/.test(out)) { clearInterval(t); ok(); } }, 50); proc.on('exit', () => { clearInterval(t); no(new Error('pages.ts ended: ' + out)); }); });
  return { log: () => out, stop: async () => { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); } };
}
// run a line of the lib in a checkout, as that computer
const lib = (c: Side, code: string) => { const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: c.root, env: c.env, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return JSON.parse(r.stdout); };
const fetchSaves = (c: Side) => lib(c, `import { fetchHubSaves } from './scripts/lib/hub-saves.ts'; console.log(JSON.stringify(await fetchHubSaves({})));`);
const push = (c: Side, hub: Side) => lib(c, `import { pushOnce } from './scripts/lib/hub.ts'; import { conflictPaths } from './scripts/lib/hub-saves.ts';
  console.log(JSON.stringify(pushOnce({ to: ${JSON.stringify(hub.root)}, tokens: false, exclude: conflictPaths() })));`);
const hubCli = (c: Side, ...args: string[]) => spawnSync(process.execPath, [join(c.root, 'scripts', 'hub.ts'), ...args], { cwd: c.root, env: c.env, encoding: 'utf8' });
// the five files the marks live in, under library/zz/
const FILES = ['demo/regression.json', 'demo/at.json', 'skipped.json', 'cs-corrections.json', 'escapes.android.json'];
/** What a file says, without the times and the note to its reader: the marks alone. */
const marks = (c: Side, f: string) => { const strip = (x: any): any => Array.isArray(x) ? x.map(strip) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([k]) => k !== 'at' && k !== '_note').map(([k, v]) => [k, strip(v)])) : x;
  return existsSync(join(c.lib, f)) ? strip(json(join(c.lib, f))) : null; };

test('every kind of mark: saved on the hub from another computer under the name typed, taken by a working computer beside its own marks, and kept through the pushes', { timeout: 240_000 }, async () => {
  const port = 5380 + Math.floor(Math.random() * 8);
  const hub = checkout('hub', true, port), w = checkout('mac-w', false, port), x = checkout('mac-x', false, port);
  const server = await serve(hub, true, port);
  try {
    // mac-w holds marks of its own the hub never saw, one in each of the five files, set as that computer sets them
    lib(w, `import { setRegression } from './scripts/lib/regression.ts'; import { setSkipped } from './scripts/lib/skipped.ts'; import { setAtSource } from './scripts/lib/at-results.ts';
      import { setCorrection } from './scripts/lib/cs.ts'; import { setTag } from './scripts/lib/quality.ts';
      setRegression('zz/demo', 'ios', 'na', { since: '2026-12-20', note: 'mine' }); setSkipped('zz', 'android', 'Own item of mac-w', true, { since: '2026-12-20' });
      setAtSource('zz/demo', 'ios', { folder: 'own_folder' }); setCorrection('zz', 'weekly', 'login-loop', { category: 'service' }, 'Wen'); setTag('zz', 'android', 'PDRAND-000001', { source: 'forum', by: 'Wen' });
      console.log('1');`);
    const own = Object.fromEntries(FILES.map(f => [f, marks(w, f)]));
    for (const f of FILES) assert.ok(own[f], `mac-w has its ${f}`);

    // the hub's Dashboard: every mark may be set, by a reader on another computer too, and nothing has been saved yet
    const b0 = (await ask(port, 'GET', '/boards.json', REMOTE)).json;
    assert.deepEqual([b0.edit, b0.remote, b0.hub, b0.saves], [true, true, true, { hub: true, saves: [] }]);
    const q0 = (await ask(port, 'GET', '/quality.json?prod=zz&plat=android', REMOTE)).json;
    assert.deepEqual([q0.can_set, q0.remote], [true, true]);
    const at0 = (await ask(port, 'GET', '/zz/demo/android/at/data.json', REMOTE)).json;
    assert.deepEqual([at0.local, at0.hub, at0.saves], [true, true, { hub: true, saves: [] }], 'Confirm AT may be pressed on the hub\'s AT pages');
    assert.deepEqual([at0.remote, (await ask(port, 'GET', '/zz/demo/android/at/data.json')).json.remote], [true, false], 'the AT data says whether its reader is on another computer');

    // one write of each kind, as the pages send them from another computer
    let r = await post(port, '/regression', { feature: 'zz/demo', platform: 'android', state: 'at', note: 'Checklist accepted (AT pages)', by: 'Mei' });   // Confirm AT / Mark as AT
    assert.equal(r.status, 200, r.text); assert.equal(r.json.remote, true);
    r = await post(port, '/skipped', { product: 'zz', platform: 'android', title: 'Small settings item', on: true, note: 'by hand', by: 'Mei' });
    assert.equal(r.status, 200, r.text);
    r = await post(port, '/at/source', { feature: 'zz/demo', platform: 'android', jenkins: 'ai_demo', by: 'Mei' });                                        // Link job, by its suite folder
    assert.equal(r.status, 200, r.text);
    // a job's address from a reader on another computer is one this checkout already names (2026-12-29: any address
    // was saved and read at once, with this computer's Jenkins user and API token when they are in the environment)
    const asked: string[] = [], other = createServer((q, a) => { asked.push(`${q.url} ${q.headers.authorization ?? '-'}`); a.end('{}'); });
    await new Promise<void>(ok => other.listen(0, '127.0.0.1', ok));
    try {
      r = await post(port, '/at/source', { feature: 'zz/demo', platform: 'android', jenkins: `http://127.0.0.1:${(other.address() as import('node:net').AddressInfo).port}/job/x`, by: 'Mei' });
      assert.equal(r.status, 400, r.text); assert.match(r.json.error, /not a Jenkins this product's suites or this computer's credentials name/);
      assert.deepEqual(asked, [], 'and nothing was asked of it');
      assert.equal(JSON.parse(readFileSync(join(hub.root, 'library', 'zz', 'demo', 'at.json'), 'utf8')).android.folder, 'ai_demo', 'the link stays as it was');
    } finally { other.close(); }
    r = await post(port, '/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'export-stops', category: 'purchase', by: 'Mei' });
    assert.equal(r.status, 200, r.text); assert.equal(r.json.can_set, true);
    r = await post(port, '/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'export-stops', version: '16.9.0', by: 'Mei' });
    assert.equal(r.status, 200, r.text);
    r = await post(port, '/escapes/tag', { product: 'zz', platform: 'android', code: 'PDRAND-000002', reason: 'case' });                                   // no name typed
    assert.equal(r.status, 200, r.text);
    // saved at once in the hub's own folder
    assert.deepEqual(marks(hub, 'demo/regression.json').android.note, 'Checklist accepted (AT pages)');
    assert.deepEqual(marks(hub, 'skipped.json').android.map((s: any) => s.title), ['Small settings item']);
    assert.equal(marks(hub, 'demo/at.json').android.folder, 'ai_demo');
    assert.deepEqual(marks(hub, 'cs-corrections.json').reports.weekly['export-stops'], { versions: ['16.9.0'], category: 'purchase', by: 'Mei' });
    assert.deepEqual(marks(hub, 'escapes.android.json').tags['PDRAND-000002'], { reason: 'case', table: '', by: 'someone on another computer' }, 'never the owner\'s name');
    // the other protections stay as they are
    assert.equal((await post(port, '/cs/correct', {}, { 'sec-fetch-site': 'cross-site' })).status, 403);
    assert.equal((await ask(port, 'POST', '/escapes/tag', { 'content-type': 'text/plain' }, '{}')).status, 415);
    assert.equal((await post(port, '/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'no-such-issue', category: 'purchase', by: 'Mei' })).status, 400);

    // the journal: one entry per write, each of its own kind and file, under the name typed
    const entries = (await ask(port, 'GET', '/__saves?after=0')).json.entries;
    assert.deepEqual(entries.map((e: any) => [e.kind, e.by, e.files.map((f: any) => f.path.replace('library/zz/', ''))]), [
      ['at-mark', 'Mei', ['demo/regression.json']], ['skip', 'Mei', ['skipped.json']], ['at-source', 'Mei', ['demo/at.json']],
      ['cs', 'Mei', ['cs-corrections.json']], ['cs', 'Mei', ['cs-corrections.json']], ['escape', 'someone on another computer', ['escapes.android.json']]]);
    // and the hub's pages say so: the Dashboard all of them, a table's AT pages its own two
    let b = (await ask(port, 'GET', '/boards.json')).json;
    assert.deepEqual(b.saves.saves.map((s: any) => [s.kind, s.taken, s.conflicts]), ['escape', 'cs', 'cs', 'at-source', 'skip', 'at-mark'].map(k => [k, [], []]));
    assert.deepEqual((await ask(port, 'GET', '/zz/demo/android/at/data.json')).json.saves.saves.map((s: any) => s.kind), ['at-source', 'at-mark']);
    assert.deepEqual((await ask(port, 'GET', '/zz/demo/ios/at/data.json')).json.saves.saves.map((s: any) => s.kind), [], 'the other platform\'s table has none');

    // mac-w asks the hub: each mark is set beside its own, in the same file
    const got = fetchSaves(w);
    assert.deepEqual([got.ok, got.taken.length, got.conflicts.length], [true, 6, 0]);
    const reg = marks(w, 'demo/regression.json'); assert.deepEqual([reg.ios, reg.android.note], [own['demo/regression.json'].ios, 'Checklist accepted (AT pages)']);
    assert.deepEqual(marks(w, 'skipped.json').android.map((s: any) => s.title).sort(), ['Own item of mac-w', 'Small settings item']);
    const src = marks(w, 'demo/at.json'); assert.deepEqual([src.ios, src.android], [own['demo/at.json'].ios, marks(hub, 'demo/at.json').android]);
    const fix = marks(w, 'cs-corrections.json').reports.weekly; assert.deepEqual(fix, { 'export-stops': { versions: ['16.9.0'], category: 'purchase', by: 'Mei' }, 'login-loop': { category: 'service', by: 'Wen' } });
    assert.deepEqual(Object.keys(marks(w, 'escapes.android.json').tags).sort(), ['PDRAND-000001', 'PDRAND-000002']);
    assert.deepEqual(fetchSaves(w).taken, [], 'asked again: nothing more to take');
    // 「mark them saved」: the hub's pages name the computer that took each
    b = (await ask(port, 'GET', '/boards.json')).json;
    assert.deepEqual(b.saves.saves.map((s: any) => s.taken), Array(6).fill(['mac-w']));
    assert.deepEqual((await ask(port, 'GET', '/zz/demo/android/at/data.json')).json.saves.saves.map((s: any) => s.taken), [['mac-w'], ['mac-w']]);

    // the pushes that follow. mac-w's files hold its marks and the hub's, newer than the hub's: the hub takes them
    assert.equal(push(w, hub).ok, true);
    for (const f of FILES) assert.equal(readFileSync(join(hub.lib, f), 'utf8'), readFileSync(join(w.lib, f), 'utf8'), `${f}: the hub and mac-w hold the same`);
    const merged = Object.fromEntries(FILES.map(f => [f, readFileSync(join(hub.lib, f), 'utf8')]));
    // mac-x has not asked yet and pushes: the hub keeps everything. Then it asks and pushes again: it has the hub's
    // marks, with the hub's times, so its older files do not go over the hub's newer ones
    assert.equal(push(x, hub).ok, true);
    assert.equal(fetchSaves(x).taken.length, 6);
    assert.equal(marks(x, 'demo/regression.json').android.note, 'Checklist accepted (AT pages)'); assert.equal(marks(x, 'cs-corrections.json').reports.weekly['export-stops'].category, 'purchase');
    assert.equal(push(x, hub).ok, true); assert.equal(push(w, hub).ok, true);
    for (const f of FILES) { assert.equal(readFileSync(join(hub.lib, f), 'utf8'), merged[f], `${f}: the hub still holds every mark`); assert.equal(readFileSync(join(w.lib, f), 'utf8'), merged[f]); }
    // the hub's tidy leaves the marks and the journal as they are
    const tidy = hubCli(hub, 'tidy', '--quiet'); assert.equal(tidy.status, 0, tidy.stderr);
    for (const f of FILES) assert.equal(readFileSync(join(hub.lib, f), 'utf8'), merged[f]);
    assert.equal((await ask(port, 'GET', '/__saves?after=0')).json.entries.length, 6);
    b = (await ask(port, 'GET', '/boards.json')).json;
    assert.deepEqual(b.saves.saves.map((s: any) => s.taken), Array(6).fill(['mac-w', 'mac-x']));

    // a mark taken off on the hub goes on the working computers too, and theirs stays
    r = await post(port, '/skipped', { product: 'zz', platform: 'android', title: 'Small settings item', on: false, by: 'Mei' }); assert.equal(r.status, 200, r.text);
    r = await post(port, '/at/source', { feature: 'zz/demo', platform: 'android', jenkins: '', by: 'Mei' }); assert.equal(r.status, 200, r.text);
    r = await post(port, '/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'export-stops', category: 'auto', version: 'auto', by: 'Mei' }); assert.equal(r.status, 200, r.text);
    assert.equal(fetchSaves(w).taken.length, 3);
    assert.deepEqual(marks(w, 'skipped.json').android.map((s: any) => s.title), ['Own item of mac-w']);
    assert.deepEqual(marks(w, 'demo/at.json'), own['demo/at.json']); assert.deepEqual(marks(w, 'cs-corrections.json').reports.weekly, { 'login-loop': { category: 'service', by: 'Wen' } });

    // the same escaped bug tagged another way on mac-w meanwhile: its own stands, nothing is written, and its pages say so
    lib(w, `import { setTag } from './scripts/lib/quality.ts'; setTag('zz', 'android', 'PDRAND-000002', { reason: 'scope', by: 'Wen' }); console.log('1');`);
    r = await post(port, '/escapes/tag', { product: 'zz', platform: 'android', code: 'PDRAND-000002', reason: 'agent', by: 'Mei' }); assert.equal(r.status, 200, r.text);
    const clash = fetchSaves(w); assert.deepEqual([clash.taken.length, clash.conflicts.length], [0, 1]);
    assert.equal(marks(w, 'escapes.android.json').tags['PDRAND-000002'].reason, 'scope');
    const wp = 5392 + Math.floor(Math.random() * 8), ws = await serve(w, false, wp);
    try {
      const wb = (await ask(wp, 'GET', '/boards.json')).json;
      assert.deepEqual([wb.hub, wb.remote, wb.saves.hub, wb.saves.conflicts.map((c: any) => [c.kind, c.by, c.state])], [false, false, false, [['escape', 'Mei', 'conflict']]]);
      const [line] = vm.runInNewContext(`${SHARED}\ncbHubLines(S, 'en')`, { S: wb.saves, Intl, localStorage: { getItem: () => null }, window: {} }) as { text: string; warn: boolean }[];
      assert.match(line.text, /^A save made on the hub .* by Mei was not applied to this computer \(Escaped bug PDRAND-000002 of zz android: [^)]*\): .*node scripts\/hub\.ts saves on this computer\.$/);
    } finally { await ws.stop(); }
    b = (await ask(port, 'GET', '/boards.json')).json;
    assert.deepEqual([b.saves.saves[0].kind, b.saves.saves[0].conflicts.map((c: any) => c.computer)], ['escape', ['mac-w']]);
  } finally { await server.stop(); }
});

test('a working computer\'s own pages: every mark from another computer, under the name typed and never the owner\'s, with nothing journaled', { timeout: 120_000 }, async () => {
  const port = 5402 + Math.floor(Math.random() * 8), w = checkout('solo', false, 1);   // hub.json names a port nothing answers on
  const server = await serve(w, false, port);
  try {
    const b = (await ask(port, 'GET', '/boards.json', REMOTE)).json;
    assert.deepEqual([b.local, b.edit, b.remote, b.hub, b.saves], [false, true, true, false, { hub: false, conflicts: [] }]);
    assert.deepEqual([(await ask(port, 'GET', '/boards.json')).json.remote, (await ask(port, 'GET', '/zz/demo/android/at/data.json', REMOTE)).json.local], [false, true]);
    for (const [path, body] of [
      ['/regression', { feature: 'zz/demo', platform: 'android', state: 'na', note: 'needs a person', by: 'Mei' }],
      ['/skipped', { product: 'zz', platform: 'ios', title: 'Small item', on: true, by: 'Mei' }],
      ['/at/source', { feature: 'zz/demo', platform: 'android', jenkins: 'ai_demo', by: 'Mei' }],
      ['/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'export-stops', category: 'howto', by: 'Mei' }],
      ['/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'login-loop', version: 'none' }],
      ['/escapes/tag', { product: 'zz', platform: 'android', code: 'PDRAND-000003', reason: 'agent', by: 'Mei' }],
      ['/escapes/tag', { product: 'zz', platform: 'android', code: 'PDRAND-000004', reason: 'case' }]] as [string, object][]) {
      const r = await post(port, path, body); assert.equal(r.status, 200, `${path}: ${r.text}`);
    }
    assert.equal(marks(w, 'demo/regression.json').android.state, 'na'); assert.equal(marks(w, 'skipped.json').ios[0].title, 'Small item'); assert.equal(marks(w, 'demo/at.json').android.folder, 'ai_demo');
    assert.deepEqual(marks(w, 'cs-corrections.json').reports.weekly, { 'export-stops': { category: 'howto', by: 'Mei' }, 'login-loop': { versions: [], by: 'someone on another computer' } });
    const tags = marks(w, 'escapes.android.json').tags; assert.deepEqual([tags['PDRAND-000003'].by, tags['PDRAND-000004'].by], ['Mei', 'someone on another computer']);
    // the owner at this computer, with no name typed, is still the Dashboard's own write
    assert.equal((await post(port, '/cs/correct', { product: 'zz', platform: 'android', report: 'weekly', key: 'login-loop', category: 'other' }, {})).status, 200);
    assert.equal(marks(w, 'cs-corrections.json').reports.weekly['login-loop'].by, 'Dashboard');
    // a page of another site still cannot, and nothing is journaled off the hub
    assert.equal((await post(port, '/skipped', { product: 'zz', platform: 'ios', title: 'Other', on: true }, { 'sec-fetch-site': 'cross-site' })).status, 403);
    assert.equal(existsSync(join(w.home, '.spec-agent-v2', 'hub-saves')), false);
    // the pages as served say nothing about saving being off
    for (const path of ['/', '/zz/demo/android/at/']) { const html = (await ask(port, 'GET', path, { accept: 'text/html', ...REMOTE })).text;
      assert.ok(html.includes('cbHubLines'), `${path} is served with the shared script`);
      for (const old of ['The hub saves nothing', 'Only the computer running these pages', 'Only this computer']) assert.ok(!html.includes(old), `${path}: ${old}`); }
  } finally { await server.stop(); }
});

process.on('exit', () => { try { rmSync(tmp, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); } catch {} });
