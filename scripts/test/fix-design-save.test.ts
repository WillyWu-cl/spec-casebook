// A Save on the Design page that left a line out must not be reported as saved (2026-12-29), and the Results page
// must not keep a refusal as a run's cases. Tried on a copy of the scripts with a small feature of its own (zz/demo):
// design.ts finds the library beside its own folder, so nothing here is written to the real library. The page script
// is tried by running the functions cut out of the templates (no browser is needed for what they decide).
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import vm from 'node:vm';

const repo = join(import.meta.dirname, '..', '..');
const F = 'zz/demo';
let root = '', FEAT = '', IOS = '', AND = '', FIND = '';
const put = (p: string, data: unknown) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, typeof data === 'string' ? data : JSON.stringify(data, null, 1)); };
const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'));
const env = () => ({ ...process.env, HOME: join(root, 'home'), USERPROFILE: join(root, 'home'), SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_HUB_FILE: join(root, 'no-hub.json') });
const design = (platform: string, cmd: string, input: string, ...flags: string[]) => {
  const r = spawnSync(process.execPath, [join(root, 'scripts', 'design.ts'), F, platform, cmd, ...flags], { cwd: root, encoding: 'utf8', input, env: env() });
  return { status: r.status, out: r.stdout, err: r.stderr };
};

// every shape of item id design.ts builds: `<kind>:<Figma node>` (an instance's node holds `;`), `spacing:<a>-<b>`,
// `<kind>:<screen>`, and the two that carry the app's own text: `extra:<label>` and `unspecced:<name>[#n]`
const IDS = ['copy:1:11', 'missing:I5:2;1:3', 'spacing:1:1j-1:1d', 'state:1:10', 'keyboard:1:10', 'unspecced:btn_close', 'unspecced:log in#2', 'unspecced:16,48',
  'extra:join an organization', 'extra:status: ok', 'extra:status', 'extra:a | b', 'extra:#/# done: bug: fixed'];
const frame = (id: string, name: string, x: number) => ({ id, parent: '1:1', type: 'FRAME', name, abs: [x, 0, 375, 812] });
const SCREENS = [frame('1:10', 'Home', 0), frame('1:20', 'Offline', 400), frame('1:30', 'Empty', 800)];

before(() => {
  root = mkdtempSync(join(tmpdir(), 'fix-design-save-'));
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  mkdirSync(join(root, 'home'), { recursive: true });
  FEAT = join(root, 'library', 'zz', 'demo'); IOS = join(FEAT, 'ios'); AND = join(FEAT, 'android'); FIND = join(IOS, 'runs', 'r1', 'design', 'findings.json');
  const ex = join(FEAT, 'specs', '2026-01-01', 'extracted'), out = join(ex, 'figma-source', 'design', 'out');
  put(join(root, 'library', 'zz', 'product.json'), { name: 'Test' });
  put(join(FEAT, 'specs', '2026-01-01', 'spec-set.json'), { feature: F, folder: '2026-01-01', received_at: '2026-01-01T00:00:00Z', spec_set_sha256: 'x', files: [] });
  put(join(ex, 'figma-frames.json'), { files: { design: { fileKey: 'KEY123', page: '0:1' } } });
  put(join(out, 'screens.json'), SCREENS.map(s => ({ board: '1:1', id: s.id, name: s.name, box: s.abs, abs: s.abs })));
  put(join(out, '1-1.json'), { board: { id: '1:1', name: 'Board', box: [0, 0, 1200, 812] }, nodes: [{ id: '1:1', parent: null, type: 'FRAME', name: 'Board', abs: [0, 0, 1200, 812] }, ...SCREENS] });
  put(join(out, 'arrows.json'), []);
  put(join(ex, 'inventory.json'), { screens: SCREENS.map(s => ({ id: s.id, board: 'Board', name: s.name, box: s.abs })), controls: [], arrows: [] });
  for (const t of [IOS, AND]) {
    put(join(t, 'cases.csv'), 'ID,Section,Precondition,Action,Expected Result,Priority,Spec Ref,Notes\nTC-001,Home,Signed in,Tap Start,It opens,High,R-001,\n');
    put(join(t, 'requirements.md'), '- R-001 Start opens the composer.\n');
  }
  for (const p of ['ios', 'android']) { const r = design(p, 'plan', ''); assert.equal(r.status, 0, r.out + r.err); }
  // the twin's plan lacks a screen this one has (its own Design differs there)
  const twin = read(join(AND, 'design', 'plan.json')); twin.screens = twin.screens.filter((s: any) => s.id !== '1:30'); put(join(AND, 'design', 'plan.json'), twin);
  put(join(IOS, 'runs', 'r1', 'design', 'compare.json'), { build: 'b1', screens: [{ id: '1:10', name: 'Home', board_name: 'Board', png: 'x.png', candidates: IDS.map(id => ({ id, kind: id.split(':')[0], severity: 'minor' })) }] });
  put(FIND, { settled_at: null, screens: { '1:10': Object.fromEntries(IDS.map(id => [id, { kind: id.split(':')[0], verdict: 'question' }])) } });
});
after(() => rmSync(root, { recursive: true, force: true }));

test('decide: an id with spaces, colons or a verdict word in it is saved under that id, for every kind of id', () => {
  const lines = [...IDS.filter(id => !['extra:status: ok', 'extra:status', 'extra:#/# done: bug: fixed'].includes(id)).map(id => `r1 1:10 ${id}: bug`),
    'r1 1:10 extra:join an organization: eBug',
    'r1 1:10 extra:status: ok: n/a: the label says OK: ok',      // id `extra:status: ok`, a reason that ends in a verdict word
    'r1 1:10 extra:status: ok',                                  // the shorter id beside it: an id the screen has wins over a split of it
    'r1 1:10 extra:#/# done: bug: fixed: ok: it is the count',
    'r1 1:10 copy:9:99: ok: an id not in this run, one word: taken as before'];
  const r = design('ios', 'decide', `DESIGN DECISIONS ${F} ios\n${lines.join('\n')}\n`, '--strict');
  assert.equal(r.status, 0, r.out + r.err); assert.equal(r.err, ''); assert.match(r.out, new RegExp(`^${lines.length} decision\\(s\\) written`));
  const f = read(FIND).screens['1:10'];
  for (const id of ['copy:1:11', 'missing:I5:2;1:3', 'spacing:1:1j-1:1d', 'state:1:10', 'keyboard:1:10', 'unspecced:btn_close', 'unspecced:log in#2', 'unspecced:16,48', 'extra:join an organization', 'extra:a | b'])
    assert.equal(f[id].verdict, 'bug', id);
  assert.equal(f['extra:join an organization'].ebug, true);
  // the longest id the screen has: `extra:status: ok` n/a with its reason, not `extra:status` ok with reason 「n/a: …」
  assert.deepEqual([f['extra:status: ok'].verdict, f['extra:status: ok'].why], ['n/a', 'the label says OK: ok']);
  assert.equal(f['extra:status'].verdict, 'ok', '「extra:status: ok」 alone is the item 「extra:status」 set to ok');
  assert.deepEqual([f['extra:#/# done: bug: fixed'].verdict, f['extra:#/# done: bug: fixed'].why], ['ok', 'it is the count']);
  assert.equal(f['copy:9:99'].verdict, 'ok');
  assert.deepEqual(Object.keys(f).sort(), [...IDS, 'copy:9:99'].sort(), 'no entry under a cut-off id');
});

test('decide --strict (the page): a line that cannot be read fails the save and nothing is written', () => {
  const before = readFileSync(FIND, 'utf8');
  for (const bad of ['r1 1:10 unspecced:btn_close: question: my reason', 'nonsense line', 'r1 1:10 : bug']) {
    const r = design('ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: ok: fine\n${bad}\n`, '--strict');
    assert.equal(r.status, 1, bad); assert.ok(r.err.includes(`skipped: ${bad}`), r.err); assert.match(r.err, /Nothing was saved: 1 line/);
    assert.equal(readFileSync(FIND, 'utf8'), before, 'the good line beside it is not written either');
  }
  // by hand, as before: the rest is applied and the line is a note
  const r = design('ios', 'decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: ok: fine\nnonsense line\n`);
  assert.equal(r.status, 0); assert.match(r.err, /skipped: nonsense line/); assert.equal(read(FIND).screens['1:10']['copy:1:11'].verdict, 'ok');
});

test('scope --strict (the page): a line this plan cannot take fails the save; one the twin plan lacks is a note', () => {
  const plan = () => readFileSync(join(IOS, 'design', 'plan.json'), 'utf8'), twin = () => readFileSync(join(AND, 'design', 'plan.json'), 'utf8');
  const p0 = plan(), t0 = twin();
  for (const [bad, note] of [['exclude 9:9: test reason', '9:9 is not a screen or board'], ['exclude 1:20', 'exclude 1:20 (an exclusion needs a reason)'], ['nonsense', 'nonsense']]) {
    const r = design('ios', 'scope', `DESIGN SCOPE ${F} both\nexclude 1:10: other feature\n${bad}\n`, '--strict');
    assert.equal(r.status, 1, bad); assert.ok(r.err.includes(`skipped: ${note}`), r.err); assert.match(r.err, /Nothing was saved/);
    assert.equal(plan(), p0, 'this plan is not written'); assert.equal(twin(), t0, 'nor the twin');
  }
  // 1:30 is in this plan and not in the twin's: saved here, and the twin's skip comes back
  const r = design('ios', 'scope', `DESIGN SCOPE ${F} both\nexclude 1:30: cannot be brought about\n`, '--strict');
  assert.equal(r.status, 0, r.out + r.err); assert.match(r.out, /ios: 1 change[\s\S]*android: 0 change/); assert.match(r.err, /skipped: 1:30 is not a screen or board of the android plan/);
  assert.equal(JSON.parse(plan()).skip_reasons['1:30'], 'cannot be brought about');
});

test('the Design page server: a skipped line answers an error, a twin-only skip is named, a good block saves', async () => {
  const port = 5230 + Math.floor(Math.random() * 20);
  const proc = spawn(process.execPath, [join(root, 'scripts', 'design-page.ts'), F, 'ios', '--serve', String(port)], { cwd: root, stdio: ['ignore', 'pipe', 'inherit'], env: env() });
  try {
    const at = await new Promise<string>((ok, no) => { let out = ''; proc.stdout.on('data', b => { out += b; const m = out.match(/http:\/\/127\.0\.0\.1:\d+/); if (m) ok(m[0]); }); proc.on('exit', () => no(new Error('design-page.ts ended'))); });
    const post = async (cmd: string, block: string) => { const r = await fetch(`${at}/apply/${cmd}`, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: block }); return { status: r.status, ...(await r.json() as any) }; };
    put(FIND, { settled_at: null, screens: { '1:10': Object.fromEntries(IDS.map(id => [id, { kind: id.split(':')[0], verdict: 'question' }])) } });
    const before = readFileSync(FIND, 'utf8');
    let r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 copy:1:11: bug\nr1 1:10 unspecced:btn_close: question: my reason`);
    assert.equal(r.status, 500); assert.match(r.error, /skipped: r1 1:10 unspecced:btn_close: question: my reason/); assert.match(r.error, /Nothing was saved/);
    assert.equal(readFileSync(FIND, 'utf8'), before);
    r = await post('decide', `DESIGN DECISIONS ${F} ios\nr1 1:10 extra:join an organization: bug`);
    assert.equal(r.status, 200, JSON.stringify(r)); assert.match(r.out, /^1 decision\(s\) written/); assert.deepEqual(r.skipped, []);
    assert.equal(read(FIND).screens['1:10']['extra:join an organization'].verdict, 'bug');
    const p0 = readFileSync(join(IOS, 'design', 'plan.json'), 'utf8');
    r = await post('scope', `DESIGN SCOPE ${F} both\nexclude 9:9: test reason`);
    assert.equal(r.status, 500); assert.match(r.error, /skipped: 9:9 is not a screen or board/); assert.equal(readFileSync(join(IOS, 'design', 'plan.json'), 'utf8'), p0);
    // (a save rebuilds the twin's plan from the source, so the screen is taken out of it again)
    const twin = read(join(AND, 'design', 'plan.json')); twin.screens = twin.screens.filter((s: any) => s.id !== '1:30'); put(join(AND, 'design', 'plan.json'), twin);
    r = await post('scope', `DESIGN SCOPE ${F} both\ninclude 1:30`);
    assert.equal(r.status, 200, JSON.stringify(r)); assert.deepEqual(r.skipped, ['1:30 is not a screen or board of the android plan']);
  } finally { proc.kill(); }
});

// ---- the page scripts ------------------------------------------------------------------------------------------------
const tpl = (f: string) => readFileSync(join(repo, 'scripts', f), 'utf8');
const cut = (text: string, from: string, to: string) => { const a = text.indexOf(from), b = text.indexOf(to, a + from.length); assert.ok(a >= 0 && b > a, `not in the template: ${from} … ${to}`); return text.slice(a, b); };

// the page's own script still parses (a comment put at the end of a one-line handler cuts the rest of the line off)
const parses = (f: string) => { const scripts = [...tpl(f).matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1].replace('__DATA__', '{}')).filter(x => x.includes('const T = '));
  assert.equal(scripts.length, 1, `${f}: the page script`); new vm.Script(scripts[0], { filename: f }); };
test('the Design and Results page scripts parse', () => { parses('design-page.tpl'); parses('results-page.tpl'); });

test('Design page: a reason alone on an item with no verdict is dropped, not counted and not sent', () => {
  const page = tpl('design-page.tpl');
  const tidy = cut(page, 'const DECV = ', '$(\'copy\').onclick') .split('\n').filter(l => /^(const DECV|const decTidy|const decSends|  if |for \(const \[kk, x\])/.test(l)).join('\n');
  const build = cut(page, '  const whyOf = d =>', '  if (canSave) {').split('\n').filter(l => !/^  (const bad|if \(bad\.length\))/.test(l)).join('\n');
  const lines = (DEC: Record<string, any>) => { const ctx: any = { DEC, lines: [] as string[] }; vm.runInNewContext(`${tidy}\n${build}\nkeys = Object.keys(DEC);`, ctx); return { lines: [...ctx.lines] as string[], keys: [...ctx.keys] as string[] }; };   // copied out of the other realm
  // kept by a page before the fix: a reason typed after OK, then OK pressed again on a question item
  let r = lines({ 'r1|1:10|unspecced:x': { b: 'question', why: 'my reason' }, 'r1|1:10|copy:1:11': { b: 'unreviewed', why: 'x', v: 'ok' }, 'r1|1:10|copy:1:12': { b: 'bug', why: 'still wrong' } });
  assert.deepEqual(r.keys, ['r1|1:10|copy:1:11', 'r1|1:10|copy:1:12'], 'the Save button counts two');
  assert.deepEqual(r.lines, ['r1 1:10 copy:1:11: ok: x', 'r1 1:10 copy:1:12: bug: still wrong']);
  // pressing the chosen verdict again on a question item (v gone): the page's tidy drops the reason with it
  const ctx: any = { DEC: { k: { b: 'question', why: 'typed' }, k2: { b: 'info', why: 'typed', ebug: true } } };
  vm.runInNewContext(`${tidy.split('\n').slice(0, -1).join('\n')}\ndecTidy('k', 'question'); decTidy('k2', 'info');`, ctx);
  assert.equal(JSON.stringify(ctx.DEC), '{}');
  // an item that has a saved reason (w0) shows its field whatever the verdict: what is typed there before a verdict
  // is pressed stays, is not counted, is not sent, and is not cleared by a Save of the other decisions
  const typed = { b: 'question', w0: 'saved reason', why: 'saved reason, and more' };
  const c2: any = { DEC: { q: { ...typed }, u: { b: 'unreviewed', w0: 'a', why: 'ab' }, sent: { b: 'bug', v: 'ok', why: 'fine' }, eb: { b: 'bug', ebug: true }, back: { b: 'question', why: 'typed' } } };
  vm.runInNewContext(`${tidy.split('\n').slice(0, -1).join('\n')}\nfor (const k of Object.keys(DEC)) decTidy(k, DEC[k].b);
    n = Object.values(DEC).filter(decSends).length; left = JSON.stringify(Object.fromEntries(Object.entries(DEC).filter(([, d]) => !decSends(d))));`, c2);
  assert.equal(c2.n, 2, 'the Save button counts the two that can be saved');
  assert.deepEqual(JSON.parse(c2.left), { q: typed, u: { b: 'unreviewed', w0: 'a', why: 'ab' } });
  r = lines({ 'r1|1:10|copy:1:13': { ...typed }, 'r1|1:10|copy:1:14': { ...typed, v: 'n/a' } });
  assert.deepEqual(r.keys, ['r1|1:10|copy:1:13', 'r1|1:10|copy:1:14']);
  assert.deepEqual(r.lines, ['r1 1:10 copy:1:14: n/a: saved reason, and more'], 'sent once a verdict is pressed');
  assert.match(page, /const n = Object\.values\(DEC\)\.filter\(decSends\)\.length, b = \$\('copy'\);/);
  // an id holding the key's own separator comes back whole
  r = lines({ 'r1|1:10|extra:a | b': { b: 'question', v: 'bug', ebug: true }, 'r1|1:10|extra:join an organization': { b: 'question', v: 'n/a' } });
  assert.deepEqual(r.lines, ['r1 1:10 extra:a | b: bug', 'r1 1:10 extra:a | b: eBug', 'r1 1:10 extra:join an organization: n/a']);
});

test('Design page: Save shows what the server left out, and both languages have the sentence', () => {
  const page = tpl('design-page.tpl');
  assert.match(page, /const j = await post\('scope', block, by\); if \(j\.skipped\?\.length\) alert\(`\$\{t\('savedBut'\)\}\\n\$\{j\.skipped\.join\('\\n'\)\}`\); SC = \{\}/);
  assert.equal(page.split('savedBut: ').length - 1, 2, 'English and 中文');
  // the page's choices are cleared only after post() came back: a refusal throws before `DEC = {}` / `SC = {}`
  // (what is cleared is what was sent: a reason being typed on an item with no verdict stays)
  assert.match(page, /try \{ await post\('decide', lines\.join\('\\n'\), by\); DEC = Object\.fromEntries\(Object\.entries\(DEC\)\.filter\(\(\[, d\]\) => !decSends\(d\)\)\); saveDec\(\); location\.reload\(\); \} catch \(e\) \{ alert\(/);
  assert.match(cut(page, 'const post = async', '$(\'pcopy\').onclick'), /if \(!r\.ok \|\| j\.error\) throw new Error/);
});

test('Results page: a refusal is not kept as a run\'s cases, and the run is asked for again', async () => {
  const page = tpl('results-page.tpl');
  const code = cut(page, 'async function ensure(r)', '// Progress shows a run that has a phase');
  let answer: { ok: boolean; status: number; body: string } = { ok: false, status: 401, body: '{"error":"Sign in again.","signin":true}' }, asked = 0;
  const ctx: any = { loaded: {}, encodeURIComponent, fetch: async () => { asked++; const a = answer; return { ok: a.ok, status: a.status, json: async () => JSON.parse(a.body) }; } };
  vm.runInNewContext(`${code}\nthis.have = have; this.ensure = ensure; this.failOf = () => fail;`, ctx);
  const run: any = { id: 'r2' };
  assert.equal(await ctx.have(run), false); assert.equal(run.cases, undefined); assert.deepEqual(ctx.loaded, {}); assert.equal(ctx.failOf(), run);
  answer = { ok: false, status: 502, body: 'Bad gateway' };       // not JSON: no exception leaves have()
  assert.equal(await ctx.have(run), false); assert.equal(asked, 2, 'asked again');
  answer = { ok: false, status: 404, body: '[]' };                // results-page.ts for a run that is gone
  assert.equal(await ctx.have(run), false); assert.equal(run.cases, undefined);
  answer = { ok: true, status: 200, body: '{"error":"x"}' };      // an object is never a list of cases
  assert.equal(await ctx.have(run), false);
  answer = { ok: true, status: 200, body: '[{"id":"TC-001"}]' };
  assert.equal(await ctx.have(run), true); assert.deepEqual(run.cases, [{ id: 'TC-001' }]); assert.equal(ctx.failOf(), null); assert.equal(asked, 5);
  await ctx.have(run); assert.equal(asked, 5, 'kept once read');
  // every caller goes through have(), stays on the run shown and says so
  assert.equal(page.split('await ensure(').length - 1, 1, 'only have() calls ensure()');
  assert.match(page, /\$\('run'\)\.onchange = async e => \{ const r = ALL\(\)\[\+e\.target\.value\];\n  if \(!await have\(r\)\) \{ header\(\); return; \}/);
  assert.match(page, /\$\('note'\)\.hidden = !gone && !fail;/);
  assert.equal(page.split('runFail: n =>').length - 1, 2, 'English and 中文');
});

// Until 2026-12-29 the hub's page and a page on another computer copied their blocks and said why (save_off); every
// served page saves now (user: 「save should be made to work on any computer like the pm question save, same for other
// buttons」), so only a file opened from disk copies, and it says that truthfully.
test('Design page: only a file opened from disk copies, and its buttons say why, in both languages', () => {
  const page = tpl('design-page.tpl');
  const T = vm.runInNewContext(`${cut(page, 'const T = {', '\nconst t = k =>')}; T`) as Record<string, Record<string, any>>;
  const why = (D: object, protocol: string, L: string) => vm.runInNewContext(`${cut(page, 'const canSave = ', '\n')}\n${cut(page, 'const copyWhy = ', '\n')}; [canSave, copyWhy()]`, { D, location: { protocol }, t: (k: string) => T[L][k] ?? T.en[k] }) as [boolean, string];
  // served: the owner's page, another computer's, the hub's. None copies, none has a reason not to save
  for (const D of [{ live: true, save: true }, { live: true, save: true, remote: true }, { live: true, save: true, hub: true, remote: true }, { live: true, save: true, save_off: 'hub' }])
    assert.deepEqual([...why(D, 'http:', 'en')], [true, ''], JSON.stringify(D));
  // the file design-page.ts writes (no `live`), and a served page's HTML kept on disk
  for (const D of [{}, { live: true, save: true }]) {
    const [can, text] = why(D, 'file:', 'en');
    assert.equal(can, false); assert.match(text, /^This is a file opened from disk, with no server to save to, so this copies the block/);
  }
  assert.equal(typeof T.zh.noSaveFile, 'string'); assert.notEqual(T.zh.noSaveFile, T.en.noSaveFile); assert.equal(why({}, 'file:', 'zh')[1], T.zh.noSaveFile);
  // the sentences of the reversed rule are gone, in every language
  assert.doesNotMatch(page, /noSaveHub|noSaveRemote|save_off|The hub saves nothing|Save works only on the computer|Hub 不儲存/);
  // both buttons, and the comparison's copy of the decisions button
  assert.match(page, /b\.textContent = canSave \? t\('save'\)\(n\) : t\('copy'\)\(n\); b\.title = copyWhy\(\);/);
  assert.match(page, /d\.textContent = b\.textContent; d\.title = b\.title; \}/);
  assert.match(page, /b\.disabled = canSave && !n && \(left \|\| D\.review\); b\.title = copyWhy\(\);/);
});
