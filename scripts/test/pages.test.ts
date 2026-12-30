// The pages server's own upkeep: what it clears from disk, and which drafts the navigation page offers.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { listBoards, planned, roadmapInfo } from '../lib/boards.ts';
import { LIBRARY } from '../lib/library.ts';
import { products as productFolders } from '../lib/profile.ts';
import { roadmapConfig, roadmapSources } from '../lib/roadmap.ts';
import { housekeeping } from '../lib/housekeeping.ts';
import { attempts, hasSession, passcodeMatches, safeNext, sessionOf } from '../lib/passcode.ts';
import { cloneGroup, duplicates, logPulls, removeUnzipped, unpack } from '../lib/runs-storage.ts';

test('housekeeping clears only old page files', () => {
  const temp = mkdtempSync(join(tmpdir(), 'pages-temp-')), thumbs = mkdtempSync(join(tmpdir(), 'pages-thumbs-')), now = Date.now();
  const file = (dir: string, name: string, hoursOld: number) => { const p = join(dir, name), t = new Date(now - hoursOld * 3_600_000); writeFileSync(p, 'x'); utimesSync(p, t, t); return p; };
  const oldPage = file(temp, 'coverage-pdr-ai-mini-drama-android-123.html', 2), oldJobs = file(temp, 'coverage-jobs-55.json', 2);
  const fresh = file(temp, 'coverage-pdr-ai-mini-drama-ios-456.html', 0.1), other = file(temp, 'something-else.html', 99);
  const oldThumb = file(thumbs, 'a.jpg', 31 * 24), usedThumb = file(thumbs, 'b.jpg', 29 * 24);
  assert.deepEqual(housekeeping(temp, thumbs, now), { files: 3, bytes: 3 });
  assert.deepEqual([oldPage, oldJobs, oldThumb].map(existsSync), [false, false, false]);
  assert.deepEqual([fresh, other, usedThumb].map(existsSync), [true, true, true]);
  rmSync(temp, { recursive: true }); rmSync(thumbs, { recursive: true });
});

test('every listed table can be opened', () => {
  for (const product of listBoards()) for (const f of product.features as any[]) {
    assert.match(f.id, /^[a-z0-9-]+\/[a-z0-9-]+$/);
    for (const p of f.platforms) assert.ok(p.version || p.drafts.length, `${f.id} ${p.platform} has neither a table nor a draft`);
  }
});

test('passcode: sessions, tries and where sign-in may lead', () => {
  const code = 'abcd-2345';
  assert.match(code, /^[a-z2-9]{4}-[a-z2-9]{4}$/);
  assert.ok(passcodeMatches(` ${code.toUpperCase()} `, code), 'spaces and capitals from copying do not matter');
  assert.ok(!passcodeMatches('wrong', code));
  const s = sessionOf(code);
  assert.ok(hasSession(`a=1; spec_agent_v2_session=${s}`, s));
  assert.ok(!hasSession('spec_agent_v2_session=nope', s) && !hasSession(undefined, s));
  assert.equal(safeNext('/pdr/x/ios/cases/?a=1'), '/pdr/x/ios/cases/?a=1');
  for (const bad of ['//evil.example', 'http://evil.example', '/\\\\evil.example', null]) assert.equal(safeNext(bad), '/');
  const t = attempts(3, 1000);
  t.failed('a', 0); t.failed('a', 0); assert.ok(!t.locked('a', 0));
  t.failed('a', 0); assert.ok(t.locked('a', 500) && !t.locked('b', 500) && !t.locked('a', 1500));
});

test('page startup and local discovery expose only whether a passcode is set', t => {
  const root = mkdtempSync(join(tmpdir(), 'pages-discovery-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  // A temporary checkout has no actual hub, cached readings, thumbnails or library to refresh.
  cpSync(join(import.meta.dirname, '..'), join(root, 'scripts'), { recursive: true });
  writeFileSync(join(root, 'package.json'), '{"type":"module"}');
  const code = 'fixture-private-value';
  // Exercise the LAN startup path but bind only to an ephemeral loopback port.
  const probe = `
    import { Server } from 'node:http';
    const listen = Server.prototype.listen;
    Server.prototype.listen = function () {
      this.once('listening', async () => {
        const r = await fetch('http://127.0.0.1:' + this.address().port + '/__hub');
        console.log(await r.text());
        process.exit(r.ok ? 0 : 1);
      });
      return listen.call(this, 0, '127.0.0.1');
    };
    await import('./scripts/pages.ts');
  `;
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', probe, 'pages.ts', '--lan', '--passcode', code, '--port', '0'],
    { cwd: root, encoding: 'utf8', timeout: 10_000, env: { ...process.env, HOME: root, USERPROFILE: root, TMPDIR: root,
      SPEC_AGENT_V2_SUPERVISED: '0', SPEC_AGENT_V2_HUB_FILE: join(root, 'none.json'), SPEC_AGENT_V2_SETTINGS: join(root, 'settings.json') } });
  assert.ok(!result.stdout.includes(code) && !result.stderr.includes(code));
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Other computers need a passcode/);
  const status = JSON.parse(result.stdout.trim().split('\n').at(-1)!);
  assert.equal(status.passcodeRequired, true);
  assert.ok(!('passcode' in status));
});

test('run storage: an unzipped copy goes only when the zips hold all of it, and comes back', () => {
  const run = mkdtempSync(join(tmpdir(), 'pages-run-')), pull = join(run, 'logs', 'p1'), un = join(pull, 'unzipped');
  mkdirSync(un, { recursive: true });
  writeFileSync(join(un, 'a.txt'), 'hello log');
  execFileSync('zip', ['-q', '-j', join(pull, 'Logs.zip'), join(un, 'a.txt')]);
  assert.deepEqual(logPulls(run).map(p => p.safe), [true]);
  writeFileSync(join(un, 'b.txt'), 'only here');
  assert.deepEqual(logPulls(run).map(p => p.safe), [false], 'a file the zips lack keeps the folder');
  removeUnzipped(logPulls(run)[0]);
  assert.ok(existsSync(join(un, 'b.txt')));
  rmSync(join(un, 'b.txt'));
  removeUnzipped(logPulls(run)[0]);
  assert.ok(!existsSync(un));
  assert.equal(unpack(run), 1);
  assert.equal(readFileSync(join(un, 'a.txt'), 'utf8'), 'hello log');
  rmSync(run, { recursive: true });
});

test('run storage: identical files become clones with their bytes and times', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pages-dup-')), body = 'x'.repeat(70_000), a = join(dir, 'a.png'), b = join(dir, 'b.png'), c = join(dir, 'c.png');
  writeFileSync(a, body); writeFileSync(b, body); writeFileSync(c, 'y'.repeat(70_000));
  const t = new Date(1_700_000_000_000); utimesSync(b, t, t);
  const groups = duplicates(dir);
  assert.deepEqual(groups.map(g => g.files), [[a, b]]);
  assert.equal(cloneGroup(groups[0]), 70_000);
  assert.equal(readFileSync(b, 'utf8'), body);
  rmSync(dir, { recursive: true });
});

test('the Dashboard remembers the Version menu per product, platform and tab, and carries an older single choice over', () => {
  const tpl = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  const a = tpl.indexOf('const dashRead ='), b = tpl.indexOf('// read again at every use', a);
  assert.ok(a >= 0 && b > a);
  const dashRead = new Function(`${tpl.slice(a, b)}; return dashRead;`)() as (raw: string | null) => { tab: string; vers: Record<string, string> };
  assert.deepEqual(dashRead(null), { tab: '', vers: {} });
  for (const junk of ['not json', 'null', '[]', '7', '{"vers":[1]}']) assert.deepEqual(dashRead(junk), { tab: '', vers: {} }, junk);
  // saved before 2026-12-28: one version, with the view it was chosen on
  assert.deepEqual(dashRead('{"tab":"runs","ver":"next2","prod":"pdr","plat":"android"}'), { tab: 'runs', vers: { 'pdr/android/runs': 'next2' } });
  assert.deepEqual(dashRead('{"tab":"next","ver":"","prod":"pdr","plat":"ios"}'), { tab: 'next', vers: {} });
  assert.deepEqual(dashRead('{"tab":"next","vers":{"pdr/android/next":"next2","pdr/ios/next":"","phd/ios/runs":7},"ver":"all","prod":"pdr","plat":"ios"}'),
    { tab: 'next', vers: { 'pdr/android/next': 'next2' } });
  // each place that sets the version goes through the memory: none writes VIEW.ver for another product or tab
  assert.doesNotMatch(tpl, /VIEW\.prod = \$\('prods'\)\.value; VIEW\.ver = ''/);
  assert.match(tpl, /\n  landVer\(\);\n/);
  // the memory itself, with a browser's storage stood in for (and one that refuses every write)
  const c = tpl.indexOf('const keepVer ='), end = tpl.indexOf('\n', c);
  const mk = (store: { getItem(k: string): string | null; setItem(k: string, v: string): void }) => new Function('localStorage', `${tpl.slice(a, end)}
    // 「next」 is the To do section (a section of its own since 2026-12-29, no longer a tab): the full list of one
    // product and platform; todo('', '') is its page of every product and platform
    const at = (prod, plat, tab) => { if (tab === 'next') { VIEW.prod = TODO_SEC; Object.assign(TODO, { prod, plat }); } else Object.assign(VIEW, { prod, plat, tab }); };
    return { go(prod, plat, tab) { at(prod, plat, tab); keep(); landVer(); return VIEW.ver; },
      todo(prod, plat) { VIEW.prod = TODO_SEC; Object.assign(TODO, { prod, plat }); keep(); landVer(); return VIEW.ver; },
      view() { return { prod: VIEW.prod, tab: VIEW.tab }; },
      choose(v) { setVer(v); keepVer(); }, open(prod, plat, tab, ver) { at(prod, plat, tab); setVer(ver); landVer(); return VIEW.ver; } };`)(store);
  const data = new Map<string, string>(), real = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
  const refusing = { getItem: (): string | null => { throw new Error('denied'); }, setItem: (): void => { throw new Error('denied'); } };
  for (const store of [real, refusing]) {
    const d = mk(store);
    assert.equal(d.go('pdr', 'android', 'next'), '');
    d.choose('next2');
    assert.equal(d.go('pdr', 'ios', 'next'), '', 'another platform keeps its default');
    assert.equal(d.go('pdr', 'android', 'runs'), '', 'another tab keeps its own');
    d.choose('16.9.0');
    assert.equal(d.go('phd', 'android', 'next'), '', 'another product keeps its default');
    assert.equal(d.go('pdr', 'android', 'next'), 'next2');
    assert.equal(d.go('pdr', 'android', 'runs'), '16.9.0');
    // a ver= in the address wins for the visit and is not remembered; leaving and coming back shows the choice again
    assert.equal(d.open('pdr', 'android', 'next', 'all'), 'all');
    d.go('pdr', 'android', 'at');
    assert.equal(d.go('pdr', 'android', 'next'), 'next2');
    d.choose('');
    assert.equal(d.go('pdr', 'android', 'runs'), '16.9.0');
    assert.equal(d.go('pdr', 'android', 'next'), '', 'the default chosen again leaves no entry');
    // To do's page of every product and platform (2026-12-29) keeps a choice of its own, apart from each full list's
    assert.equal(d.todo('', ''), '');
    d.choose('all');
    assert.equal(d.go('pdr', 'android', 'next'), '', 'one product and platform keeps its own');
    assert.equal(d.go('phd', 'ios', 'next'), '', 'so does another');
    assert.equal(d.go('pdr', 'android', 'runs'), '16.9.0', 'a product\'s tab is not touched');
    assert.equal(d.todo('', ''), 'all');
    d.choose('');
  }
  // a browser that has nothing kept, or was last on To do, opens on the To do section; one last on a product's tab
  // opens on that tab of the product the Dashboard starts with
  assert.deepEqual(mk({ getItem: () => null, setItem: () => {} }).view(), { prod: 'todo', tab: 'runs' });
  assert.deepEqual(mk({ getItem: () => '{"tab":"next"}', setItem: () => {} }).view(), { prod: 'todo', tab: 'runs' });
  assert.deepEqual(mk({ getItem: () => '{"tab":"at"}', setItem: () => {} }).view(), { prod: 'pdr', tab: 'at' });
  assert.deepEqual(JSON.parse(data.get('spec-agent-v2-dash')!), { tab: 'next', vers: { 'pdr/android/runs': '16.9.0' } });
  // a second window that still shows the default never erases what another window chose
  const w1 = mk(real), w2 = mk(real);
  w1.go('pdr', 'ios', 'next'); w2.go('pdr', 'ios', 'next'); w2.choose('next3'); w1.go('pdr', 'ios', 'runs');
  assert.equal(w1.go('pdr', 'ios', 'next'), 'next3');
});

test('To do lists a step under each person its owner names, and under the kind of work when nobody is named (2026-12-29)', () => {
  const tpl = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  const a = tpl.indexOf('const ROLES = ['), b = tpl.indexOf('\n', tpl.indexOf('const byWhen =', a));
  assert.ok(a >= 0 && b > a);
  const { stepPeople, forWho, byWhen, TODO } = new Function(`const TODO = { who: '' }; ${tpl.slice(a, b)}; return { stepPeople, forWho, byWhen, TODO };`)() as {
    stepPeople(s: object): string[]; forWho(s: object): boolean; byWhen<T>(l: T[]): T[]; TODO: { who: string } };
  assert.deepEqual(stepPeople({ owner: 'Ethan / Allen', who: 'QA' }), ['Ethan', 'Allen']);
  assert.deepEqual(stepPeople({ owner: 'Sam Chang，Ethan、Allen', who: 'RD' }), ['Sam Chang', 'Ethan', 'Allen']);
  assert.deepEqual(stepPeople({ who: 'PM' }), ['PM'], 'a summary from before owners were named');
  const shared = { owner: 'Ethan / Allen', who: 'QA' }, qa = { owner: 'QA', who: 'QA' };
  assert.ok(forWho(shared) && forWho(qa), 'everyone: every step');
  TODO.who = 'allen'; assert.ok(forWho(shared), 'whatever the case of the name in the address'); assert.ok(!forWho(qa));
  TODO.who = 'QA'; assert.ok(forWho(qa)); assert.ok(!forWho(shared), 'a named step is not also listed under its kind of work');
  // the steps to do now keep the agent's order; the planned ones follow by the date each must meet
  const l = [{ id: 1, when: 'plan', by: '2027-01-18' }, { id: 2, when: 'now' }, { id: 3, when: 'plan', by: '2027-01-06' }, { id: 4 }];
  assert.deepEqual(byWhen(l).map(x => x.id), [2, 4, 3, 1]);
});

test('To do is a section of the first menu, not a tab, and an address from when it was a tab opens the same view (2026-12-29)', () => {
  const tpl = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  // first in the menu, before the products; GAI last
  assert.match(tpl, /const SECS = \[\[TODO_SEC, tx\('To do', '待辦事項'\)\], \.\.\.PRODS, \[GAI, 'GAI'\]\];/);
  // a product's tab row holds the five product tabs and ends with the link to its To do list
  assert.match(tpl, /\$\('tabs'\)\.innerHTML = \[\['runs', /);
  assert.doesNotMatch(tpl, /\['next', tx\('To do'/);
  assert.match(tpl, /<div class="nav2"><div class="tabs" id="tabs" role="tablist"><\/div><span class="tdl" id="todolink" hidden><\/span><\/div>/);
  assert.match(tpl, /id="brand" href="\/\?prod=todo"/);
  // the way back from To do (user, 2026-12-30): a full list to its own product and platform, the page of every one to the view left
  const bk = tpl.slice(tpl.indexOf('let BACK = null;'), tpl.indexOf('\n}\n', tpl.indexOf('function backRow(')) + 3);
  const back = (kept: object | null, of = '', plat = '', prod = 'todo') => new Function('sessionStorage', 'cbEsc', `const TABS = ['runs', 'at', 'live', 'rel', 'wish'], GAI = 'gai', L = 'en', VIEW = { prod: '${prod}', plat: 'android', tab: 'runs' }, PICK = {}, TODO = { prod: '${of}', plat: '${plat}' }, el = { hidden: false, innerHTML: '', dataset: {} };
    const inTodo = () => VIEW.prod === 'todo', $ = () => el, tx = en => en, platName = p => ({ pc: 'PC', ios: 'iOS' })[p] ?? '';
    ${bk}
    backRow(id => ({ pdr: 'PowerDirector', promeo: 'Promeo', gai: 'GAI' })[id]); return [el.hidden, el.innerHTML];`)({ getItem: () => JSON.stringify(kept), setItem: () => {} }, String) as [boolean, string];
  assert.deepEqual(back(null), [true, ''], 'nothing left yet: no way back to show');
  assert.deepEqual(back({ prod: 'promeo', plat: 'pc', tab: 'at' }), [false, '<a class="cb-link" href="?prod=promeo&plat=pc&tab=at">‹ Back to Promeo PC</a>']);
  assert.deepEqual(back({ prod: 'promeo', plat: 'pc', tab: 'at' }, 'pdr', 'ios'), [false, '<a class="cb-link" href="?prod=pdr&plat=ios&tab=at">‹ Back to PowerDirector iOS</a>']);
  assert.deepEqual(back(null, 'pdr', 'ios'), [false, '<a class="cb-link" href="?prod=pdr&plat=ios&tab=runs">‹ Back to PowerDirector iOS</a>'], 'opened by its address');
  assert.deepEqual(back({ prod: 'gai', plat: 'pc', tab: 'runs' }), [false, '<a class="cb-link" href="?prod=gai">‹ Back to GAI</a>']);
  assert.deepEqual(back({ prod: 'pdr', plat: 'ios', tab: 'at' }, '', '', 'pdr'), [true, ''], 'a product\'s own view has none');
  // what an address opens, with the section, product and tab the browser was on before it
  const decl = /const TODO_SEC = 'todo', TABS = \[[^\]]+\];/.exec(tpl)![0];
  const src = tpl.slice(tpl.indexOf('const fromUrl ='), tpl.indexOf('\nfromUrl();'));
  const open = (search: string, was: { prod: string; tab: string } = { prod: 'pdr', tab: 'runs' }, more = '') => new Function('location', `
    ${decl} const GAI = 'gai', TODO = { prod: '', plat: '', who: '' }, VIEW = { tab: ${JSON.stringify(was.tab)}, ver: '', prod: ${JSON.stringify(was.prod)}, plat: 'android' };
    const PLATS = ['pc', 'mac', 'android', 'ios'], PICK = { plat: 'ios', fell: 'mac' };
    const inTodo = () => VIEW.prod === TODO_SEC, KB = {}, REL_VIEWS = new Map(), readRelease = () => ({}), SORTS = [['recent']], $ = () => ({ value: '' }), setVer = v => { VIEW.ver = v; };
    let GAI_ST = '', CR = 'm', VER_OF = '', SORT = 'recent';
    ${src}
    fromUrl(); return [VIEW.prod, VIEW.plat, VIEW.tab, TODO.prod, TODO.plat, TODO.who${more}].join(' ');`)({ search }) as string;
  assert.equal(open('?prod=todo'), 'todo android runs   ');
  assert.equal(open('?prod=todo&of=phd&plat=ios&who=Willy'), 'todo android runs phd ios Willy');
  assert.equal(open('?prod=todo&of=phd'), 'todo android runs   ', 'a full list needs its product and its platform');
  // from before 2026-12-29
  assert.equal(open('?prod=pdr&plat=android&tab=next'), 'todo android runs pdr android ');
  assert.equal(open('?prod=all&plat=all&tab=next&who=Ethan'), 'todo android runs   Ethan');
  assert.equal(open('?tab=next'), 'todo android runs   ');
  assert.equal(open('?prod=pdr&plat=all&tab=next'), 'todo android runs   ', 'no product filter any more');
  // a product's tab is never read as To do, whatever the browser was on
  const onTodo = { prod: 'todo', tab: 'runs' };
  assert.equal(open('?tab=at', onTodo), 'pdr android at   ');
  assert.equal(open('?prod=phd&plat=ios&tab=wish', onTodo), 'phd ios wish   ');
  assert.equal(open('?prod=phd&plat=ios', onTodo), 'phd ios runs   ');
  assert.equal(open('?prod=gai', onTodo), 'gai android runs   ');
  assert.equal(open('', onTodo), 'todo android runs   ', 'no address: where the browser was');
  // The platform an address names is the reader's choice, whatever the page fell to before; while the page shows a
  // platform it fell to, the address carries the choice as want= (a reload, Back or a copied link keeps it).
  const pick = ', PICK.plat, PICK.fell';
  assert.equal(open('?prod=pdr&plat=mac&tab=runs', undefined, pick), 'pdr mac runs    ios ', 'a platform named is chosen: nothing fallen to');
  assert.equal(open('?prod=promeo&plat=pc&want=android&tab=runs', undefined, pick), 'promeo pc runs    android pc');
  assert.equal(open('?prod=promeo&plat=pc&want=web&tab=runs', undefined, pick), 'promeo pc runs    ios ', 'an unknown want is no choice');
  assert.equal(open('?prod=todo&of=phd&plat=ios', undefined, pick), 'todo android runs phd ios  ios mac', 'To do leaves the choice alone');
});

// The roadmap of a product with no table (user, 2026-12-29: the desktop and web products' Kanbans). A product of the
// test's own, library/zzboards/ (removed afterwards), stands for one read from two tabs.
test('a product with a roadmap and no table is listed after the ones with features; its roadmap note names each platform\'s tab (2026-12-29)', t => {
  const ZZ = join(LIBRARY, 'zzboards');
  t.after(() => rmSync(ZZ, { recursive: true, force: true }));
  rmSync(ZZ, { recursive: true, force: true }); mkdirSync(join(ZZ, 'some-feature'), { recursive: true });
  writeFileSync(join(ZZ, 'product.json'), JSON.stringify({ name: 'Board test', roadmap: { sheet_id: 'sheetA', tab: 'mobile', gid: '11', sources: [{ sheet_id: 'sheetB', tab: 'desk', gid: '22', platforms: ['pc', 'mac'] }] } }));
  writeFileSync(join(ZZ, 'releases.json'), JSON.stringify({ read: '2026-12-29', releases: [{ platform: 'pc', version: '3.1.0', gm: '2027-02-01', gm_from: 'fcs' }] }));
  writeFileSync(join(ZZ, 'some-feature', 'release.json'), JSON.stringify({ pc: { version: '25.0.10.4', items: ['An item'] }, mac: '17.2', ios: { version: 'v17.2.0' }, android: { version: 'soon' } }));
  // the note: the product's own keys are its first tab's, `by` the tab that gives each platform
  const info = roadmapInfo('zzboards')!;
  assert.equal(info.tab, 'mobile'); assert.equal(info.read, '2026-12-29');
  assert.equal(info.url, 'https://docs.google.com/spreadsheets/d/sheetA/edit?gid=11#gid=11');
  assert.deepEqual(Object.keys(info.by).sort(), ['android', 'ios', 'mac', 'pc']);
  assert.deepEqual([info.by.ios, info.by.android].map(x => x.tab), ['mobile', 'mobile']);
  assert.deepEqual(info.by.pc, { tab: 'desk', url: 'https://docs.google.com/spreadsheets/d/sheetB/edit?gid=22#gid=22' });
  assert.deepEqual(info.by.mac, info.by.pc);
  // a table is placed by the roadmap's own reading of a version: two parts padded, a fourth part kept
  assert.deepEqual(planned('zzboards/some-feature', 'pc'), { version: '25.0.10.4', items: ['An item'] });
  assert.deepEqual(['mac', 'ios', 'android'].map(p => planned('zzboards/some-feature', p)?.version ?? null), ['17.2.0', '17.2.0', null]);
  // why a tab was not read is kept on this computer per platform: read back in a process with a state folder of its own
  const home = mkdtempSync(join(tmpdir(), 'pages-roadmap-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const probe = `
    import { markChecked } from './scripts/lib/roadmap.ts';
    import { roadmapInfo } from './scripts/lib/boards.ts';
    markChecked('zzboards', undefined, { pc: 'desk: HTTP 404', mac: 'desk: HTTP 404' });
    const one = roadmapInfo('zzboards');
    markChecked('zzboards', 'mobile: no header row; desk: HTTP 404', { ios: 'mobile: no header row', android: 'mobile: no header row', pc: 'desk: HTTP 404', mac: 'desk: HTTP 404' });
    console.log(JSON.stringify({ one, all: roadmapInfo('zzboards') }));`;
  const ran = spawnSync(process.execPath, ['--input-type=module', '-e', probe], { cwd: join(import.meta.dirname, '..', '..'), encoding: 'utf8', timeout: 20_000, env: { ...process.env, HOME: home, USERPROFILE: home } });
  assert.equal(ran.status, 0, ran.stderr);
  const { one, all } = JSON.parse(ran.stdout.trim().split('\n').at(-1)!);
  assert.equal(one.error, '', 'one tab failed: the read as a whole did not');
  assert.equal(one.by.pc.error, 'desk: HTTP 404'); assert.equal(one.by.mac.error, 'desk: HTTP 404');
  assert.ok(!('error' in one.by.ios) && !('error' in one.by.android), 'the tab that was read has no error');
  assert.match(one.checked, /^\d{4}-\d\d-\d\dT/);
  assert.equal(all.error, 'mobile: no header row; desk: HTTP 404');
  assert.deepEqual([all.by.ios.error, all.by.pc.error], ['mobile: no header row', 'desk: HTTP 404']);
  // the list: every product folder with a roadmap is there, the ones with no table or draft after the others and
  // with no feature (so no To do summary is made of them); never a folder a test made for itself
  const boards = listBoards() as any[], ids = boards.map(p => p.id);
  assert.ok(!ids.includes('zzboards'), 'a test\'s own folder is not a product of the Dashboard');
  for (const id of productFolders().filter(id => !/^zz/.test(id) && roadmapConfig(id))) assert.ok(ids.includes(id), `${id} has a roadmap and is listed`);
  const bare = boards.findIndex(p => !p.features.length);
  if (bare >= 0) assert.ok(boards.slice(bare).every(p => !p.features.length), 'the products with no table come last');
  for (const p of boards) {
    assert.ok(p.features.length || p.roadmap, `${p.id} is listed for its tables or its roadmap`);
    assert.ok(Array.isArray(p.releases) && Array.isArray(p.at_suites));
    for (const s of roadmapSources(p.id)) for (const pl of s.platforms) assert.equal(p.roadmap.by[pl].tab, s.tab, `${p.id} ${pl}`);
  }
});

// The platform menu (user, 2026-12-29): a platform is offered for a table, for roadmap rows, or on CS issues for
// customer-support data; the lines are the page's own, cut out of render().
test('the platform menu offers a platform with roadmap rows and no table, and a product with only a roadmap opens on it (2026-12-29)', () => {
  const tpl = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  const a = tpl.indexOf('  const nPlat = pl =>'), b = tpl.indexOf('\n  landVer();', a), plats = /PLATS = (\[[^\]]+\])/.exec(tpl)![1];
  assert.ok(a >= 0 && b > a);
  type Pick = { plat: string; fell: string | null };
  const run = new Function('D', 'VIEW', 'mine', 'PICK', `const PLATS = ${plats}, leaveFrom = () => {}; ${tpl.slice(a, b)}; return { plat: VIEW.plat, offered: PLATS.filter(okPlat) };`) as
    (D: object, VIEW: { prod: string; plat: string; tab: string }, mine: { p: { platform: string } }[], PICK: Pick) => { plat: string; offered: string[] };
  // one draw of a page just opened (nothing chosen or fallen to before)
  const gate = (D: object, VIEW: { prod: string; plat: string; tab: string }, mine: { p: { platform: string } }[]) => run(D, VIEW, mine, { plat: '', fell: null });
  const rows = (...pl: string[]) => pl.map(platform => ({ platform, version: '1.0.0', gm: '2027-01-01' })), tables = (...pl: string[]) => pl.map(platform => ({ p: { platform } }));
  const TABS = ['runs', 'at', 'live', 'rel', 'wish'];
  // tables on two platforms, roadmap rows on a third: all three offered on every tab, and the third stays chosen
  const mixed = { products: [{ id: 'zed', releases: rows('pc', 'android') }], cs: {} };
  for (const tab of TABS) assert.deepEqual(gate(mixed, { prod: 'zed', plat: 'pc', tab }, tables('android', 'android', 'ios')), { plat: 'pc', offered: ['pc', 'android', 'ios'] }, tab);
  assert.equal(gate(mixed, { prod: 'zed', plat: 'mac', tab: 'runs' }, tables('android', 'android', 'ios')).plat, 'android', 'nothing on Mac: the platform with the most tables');
  // no table at all: the first platform of the menu with roadmap rows, on every tab
  const bare = { products: [{ id: 'zed', releases: rows('mac', 'pc') }], cs: { zed: ['ios', 'android'] } };
  for (const tab of TABS) assert.equal(gate(bare, { prod: 'zed', plat: 'android', tab }, []).plat, tab === 'rel' ? 'android' : 'pc', tab);
  assert.deepEqual(gate(bare, { prod: 'zed', plat: 'mac', tab: 'at' }, []), { plat: 'mac', offered: ['pc', 'mac'] });
  assert.deepEqual(gate(bare, { prod: 'zed', plat: 'mac', tab: 'rel' }, []).offered, ['pc', 'mac', 'android', 'ios'], 'CS issues adds the platforms with customer-support data');
  // neither a table nor a roadmap row: customer-support data on CS issues, else no platform
  const cs = { products: [], cs: { zed: ['ios', 'mac'] } };
  assert.deepEqual(gate(cs, { prod: 'zed', plat: 'android', tab: 'rel' }, []), { plat: 'ios', offered: ['mac', 'ios'] });
  assert.deepEqual(gate(cs, { prod: 'zed', plat: 'android', tab: 'runs' }, []), { plat: '', offered: [] });
  // roadmap rows come before customer-support data when nothing is chosen
  assert.equal(gate(bare, { prod: 'zed', plat: '', tab: 'rel' }, []).plat, 'pc');
  // The reader's own choice survives a product that lacks it: Android, then a product with only a PC roadmap (shown on
  // PC, on every tab), then a product with tables on Android and a roadmap on PC: Android again, not the PC roadmap.
  const PICK: Pick = { plat: '', fell: null }, VIEW = { prod: 'zed', plat: 'android', tab: 'runs' }, onlyPc = { products: [{ id: 'zed', releases: rows('pc') }], cs: {} };
  assert.equal(run(mixed, VIEW, tables('android', 'ios'), PICK).plat, 'android');
  assert.equal(run(onlyPc, VIEW, [], PICK).plat, 'pc');
  VIEW.tab = 'at'; assert.equal(run(onlyPc, VIEW, [], PICK).plat, 'pc');
  assert.equal(run(mixed, VIEW, tables('android', 'ios'), PICK).plat, 'android');
  // a platform chosen while on the fallen-to product is a choice like any other
  assert.equal(run(onlyPc, VIEW, [], PICK).plat, 'pc');
  VIEW.plat = 'pc'; PICK.fell = null;   // as an address naming PC does on a fresh page
  assert.equal(run(mixed, VIEW, tables('android', 'ios'), PICK).plat, 'pc');
});

test('a release its sheet gives no GM date shows its date as FCS (2026-12-29)', () => {
  const tpl = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  const line = (name: string) => tpl.split('\n').find(l => l.trimStart().startsWith(`const ${name} = `))!;
  assert.ok(line('gmWord') && line('gmHtml'));
  const D = { products: [{ id: 'zed', releases: [{ platform: 'pc', version: '8.27.0', gm: '2027-01-21', gm_from: 'fcs' }, { platform: 'pc', version: '8.26.0', gm: '2026-12-24' }, { platform: 'mac', version: '8.27.0', gm: '2027-02-01' }] }] };
  const page = (plat: string, lang = 'en') => new Function('D', 'VIEW', 'L', `${line('gmWord')}
    const tx = (en, zh) => L === 'zh' ? zh : en, cbEsc = s => s, relOf = v => D.products[0].releases.find(r => r.platform === VIEW.plat && r.version === v);
    ${line('gmHtml')}
    return { gmWord, gmHtml };`)(D, { prod: 'zed', plat }, lang) as { gmWord(v: string): string; gmHtml(v: string): string };
  assert.deepEqual(['8.27.0', '8.26.0', '9.9.9'].map(page('pc').gmWord), ['FCS', 'GM', 'GM']);
  assert.equal(page('mac').gmWord('8.27.0'), 'GM', 'each platform by its own rows');
  assert.equal(page('pc').gmHtml('8.27.0'), '<span title="FCS date on the Kanban roadmap: the sheet gives this release no GM date">FCS <b>2027-01-21</b></span>');
  assert.equal(page('pc', 'zh').gmHtml('8.27.0'), '<span title="Kanban 路線圖上的 FCS 日期：表單未提供此版本的 GM 日期">FCS <b>2027-01-21</b></span>');
  assert.equal(page('pc').gmHtml('8.26.0'), '<span title="GM date on the Kanban roadmap">GM <b>2026-12-24</b></span>');
  assert.equal(page('pc').gmHtml('9.9.9'), '');
  // a page with no product list yet (the first draw of another page's helpers) still says GM
  assert.equal(new Function('D', 'VIEW', `${line('gmWord')} return gmWord('1.0.0');`)({}, {}), 'GM');
});
