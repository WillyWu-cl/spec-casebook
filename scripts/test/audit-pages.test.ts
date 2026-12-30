// Who may write through the pages server (2026-12-28): nothing is changed for a page of another site, the Dashboard's
// writes are taken as JSON only, the hub saves none of the marks kept in the library (from its own computer either)
// and tells its pages so in every place they get their data from, and a tab that cannot open says why in the bar.
// Tried on a copy of the scripts with a home of its own, as answers.test.ts does.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { crossSite, sentAsJson } from '../lib/local.ts';

const repo = join(import.meta.dirname, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];

test('crossSite: a request another site made the browser send, and only that', () => {
  const h = (headers: Record<string, string>) => crossSite({ headers });
  // no browser at all (curl, a script, another server), and the page itself
  assert.equal(h({ host: '127.0.0.1:4386' }), false);
  assert.equal(h({ host: '127.0.0.1:4386', origin: 'http://127.0.0.1:4386' }), false);
  assert.equal(h({ host: '192.168.1.20:4386', origin: 'http://192.168.1.20:4386' }), false);   // opened through the LAN or hub address
  assert.equal(h({ host: 'Hub.Local', origin: 'http://hub.local' }), false);
  assert.equal(h({ host: '127.0.0.1:4487', origin: 'http://192.168.1.20:4386', 'sec-fetch-site': 'same-origin' }), false);
  // another site, another port of this computer, a sandboxed or file page
  assert.equal(h({ host: '127.0.0.1:4386', origin: 'http://evil.example' }), true);
  assert.equal(h({ host: '127.0.0.1:4386', origin: 'http://127.0.0.1:3000' }), true);
  assert.equal(h({ host: '127.0.0.1:4386', origin: 'null' }), true);
  assert.equal(h({ host: '127.0.0.1:4386', 'sec-fetch-site': 'cross-site' }), true);
  assert.equal(h({ host: 'localhost:4386', 'sec-fetch-site': 'same-site' }), true);   // an <img> on localhost:3000 sends no Origin
  assert.equal(h({ host: '127.0.0.1:4386', origin: 'http://evil.example', 'sec-fetch-site': 'none' }), true);
  assert.equal(sentAsJson({ headers: { 'content-type': 'application/json; charset=utf-8' } }), true);
  assert.equal(sentAsJson({ headers: { 'content-type': 'text/plain' } }), false);
  assert.equal(sentAsJson({ headers: {} }), false);
});

// a checkout in <home>/spec-agent-v2-hub with one approved table and one draft with phases; `hub` marks the computer as the hub
function checkout(hub: boolean, port: number) {
  const home = realpathSync(mkdtempSync(join(tmpdir(), 'audit-pages-'))), root = join(home, 'spec-agent-v2-hub'), dir = join(root, 'library', 'zz', 'demo', 'android');
  mkdirSync(root); mkdirSync(join(home, '.spec-agent-v2'));
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  mkdirSync(join(dir, 'drafts', 'd1'), { recursive: true });
  writeFileSync(join(dir, 'cases.csv'), [COLS, ['TC-001', 'S', 'App open', 'Tap', 'Opens', 'P1', 'PM', '']].map(r => r.join(',')).join('\n') + '\n');
  writeFileSync(join(dir, 'requirements.md'), '# Demo\n');
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ feature: 'zz/demo', platform: 'android', title: 'Demo', version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', spec_files: [], spec_set_sha256: 'x', cases: 1, history: [] }));
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: hub ? '' : '1', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '', SPEC_AGENT_V2_SUPERVISED: '0', ...(hub ? { SPEC_AGENT_V2_HUB_SERVE: '1' } : {}) };
  return { home, root, env };
}
type Answer = { status: number; text: string; json: any };
const ask = (port: number, method: string, path: string, headers: Record<string, string> = {}, body = '') => new Promise<Answer>((ok, no) => {
  const r = request({ host: '127.0.0.1', port, method, path, headers: { ...(body ? { 'content-length': String(Buffer.byteLength(body)) } : {}), ...headers } }, up => {
    const parts: Buffer[] = []; up.on('data', x => parts.push(x)); up.on('end', () => { const text = Buffer.concat(parts).toString('utf8'); let json: any = null; try { json = JSON.parse(text); } catch {} ok({ status: up.statusCode ?? 0, text, json }); });
  });
  r.on('error', no); r.end(body);
});
async function pages(hub: boolean, f: (port: number, c: ReturnType<typeof checkout>) => Promise<void>) {
  const port = 4700 + Math.floor(Math.random() * 280), c = checkout(hub, port);   // below 5060: fetch refuses the SIP ports
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'pages.ts'), ...(hub ? ['--hub'] : []), '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], env: c.env, cwd: c.root });
  try {
    await new Promise<void>((ok, no) => { let out = ''; const on = (b: Buffer) => { out += b; if (/Spec Agent v2 pages: http/.test(out)) ok(); }; proc.stdout.on('data', on); proc.stderr.on('data', on); proc.on('exit', () => no(new Error('pages.ts ended: ' + out))); });
    await f(port, c);
  } finally { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); rmSync(c.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); }
}
const J = { 'content-type': 'application/json' };
const skip = JSON.stringify({ product: 'zz', platform: 'android', title: 'An item', on: true }), mark = JSON.stringify({ feature: 'zz/demo', platform: 'android', state: 'at' });

test('a working computer: its own page writes, another site\'s page does not, and a closed tab says why', { timeout: 90_000 }, async () => {
  await pages(false, async (port, c) => {
    const own = `http://127.0.0.1:${port}`, marked = join(c.root, 'library', 'zz', 'demo', 'regression.json');
    const b = (await ask(port, 'GET', '/boards.json')).json;
    assert.deepEqual([b.local, b.edit], [true, true]);
    // another site, another port of this computer, a form's plain text: refused, nothing written
    assert.equal((await ask(port, 'POST', '/regression', { ...J, host: `127.0.0.1:${port}`, origin: 'http://evil.example' }, mark)).status, 403);
    assert.equal((await ask(port, 'POST', '/regression', { ...J, 'sec-fetch-site': 'cross-site' }, mark)).status, 403);
    assert.equal((await ask(port, 'POST', '/regression', { 'content-type': 'text/plain' }, mark)).status, 415);
    assert.equal((await ask(port, 'POST', '/zz/demo/android/cases/save', { 'content-type': 'text/plain', host: `127.0.0.1:${port}`, origin: own }, '{"rows":[]}')).status, 415);
    assert.equal((await ask(port, 'POST', '/zz/demo/android/cases/save', { ...J, host: `127.0.0.1:${port}`, origin: 'http://evil.example' }, '{"rows":[]}')).status, 403);
    assert.equal(existsSync(marked), false);
    // the page itself (a browser names its own address), and a script that names none
    const mine = await ask(port, 'POST', '/regression', { ...J, host: `127.0.0.1:${port}`, origin: own, 'sec-fetch-site': 'same-origin' }, mark);
    assert.deepEqual([mine.status, mine.json.edit], [200, true]); assert.equal(existsSync(marked), true);
    assert.equal((await ask(port, 'POST', '/regression', J, JSON.stringify({ feature: 'zz/demo', platform: 'android', state: null }))).status, 200);

    // no run plan: Progress is a name that takes focus and gives its reason as text of the bar, in both languages,
    // with no file names and no hover title
    const tab = (await ask(port, 'GET', '/zz/demo/android/cases/__tabs')).json.plan as string;
    assert.match(tab, /^<span class="off"[^>]* role="link" aria-disabled="true" tabindex="0" aria-describedby="cb-why-plan">/);
    assert.match(tab, /<span class="cb-why" id="cb-why-plan" role="tooltip"><span data-en="No run is planned[^"]*" data-zh="[^"]*尚未規劃執行[^"]*">/);
    assert.doesNotMatch(tab, /RUN-PLAN|phases\.json|--plan| title=/);
    // a run plan is handed over by another start of the script only, not by a link or an image on a page
    writeFileSync(join(c.root, 'library', 'zz', 'demo', 'android', 'drafts', 'd1', 'phases.json'), '{}');
    const hand = `/__hub?${new URLSearchParams({ feature: 'zz/demo', platform: 'android', plan: join(c.root, 'plan.md'), planDraft: 'd1' })}`;
    assert.equal((await ask(port, 'GET', hand)).status, 200);
    assert.match((await ask(port, 'GET', '/zz/demo/android/cases/__tabs')).json.plan, /^<span class="off"/);
    assert.equal((await ask(port, 'GET', hand, { 'x-spec-agent-v2-hand-over': '1', 'sec-fetch-site': 'cross-site' })).status, 200);
    assert.match((await ask(port, 'GET', '/zz/demo/android/cases/__tabs')).json.plan, /^<span class="off"/);
    await ask(port, 'GET', hand, { 'x-spec-agent-v2-hand-over': '1' });
    assert.match((await ask(port, 'GET', '/zz/demo/android/cases/__tabs')).json.plan, /^<a data-cb-tab="plan"/);

    // the Cases page still opens through the server, and here its data says Save works
    const page = await ask(port, 'GET', '/zz/demo/android/cases/', { accept: 'text/html' });
    assert.equal(page.status, 200); assert.match(page.text, /class="cb-tabs"/); assert.match(page.text, /"save":true/);
    assert.match((await ask(port, 'GET', '/zz/demo/android/cases/__check?v=x&data=1')).text, /"save":true/);
  });
});

test('the hub: a mark is saved there from any computer, kept for the working computers, and no copy of a page\'s data says Save is off', { timeout: 90_000 }, async () => {
  await pages(true, async (port, c) => {
    // (until 2026-12-29 the hub refused every one of these with 「The hub saves nothing」)
    const R = { 'x-spec-agent-v2-remote': '1' }, b = (await ask(port, 'GET', '/boards.json', R)).json;
    assert.deepEqual([b.local, b.edit, b.remote, b.hub], [false, true, true, true]);
    assert.deepEqual([(await ask(port, 'GET', '/boards.json')).json.local, (await ask(port, 'GET', '/quality.json?prod=zz&plat=android', R)).json.can_set], [true, true]);
    writeFileSync(join(c.root, 'library', 'zz', 'product.json'), '{"name":"ZZ"}');
    for (const [path, body] of [['/skipped', skip], ['/regression', mark]]) {
      const r = await ask(port, 'POST', path, { ...J, ...R }, body);
      assert.equal(r.status, 200, `${path} ${r.text}`); assert.equal(r.json.hub, true);
    }
    assert.equal(JSON.parse(readFileSync(join(c.root, 'library', 'zz', 'skipped.json'), 'utf8')).android[0].title, 'An item');
    assert.ok(JSON.parse(readFileSync(join(c.root, 'library', 'zz', 'demo', 'regression.json'), 'utf8')).android.since);
    // a request that cannot be carried out is refused for what is wrong with it, never for where it came from
    for (const [path, body] of [['/at/source', JSON.stringify({ feature: 'zz/demo', platform: 'android', jenkins: 'not a url or folder!' })], ['/cs/correct', JSON.stringify({ product: 'zz', platform: 'android', report: 'r', key: 'k', version: '1' })],
      ['/escapes/tag', JSON.stringify({ product: 'zz', platform: 'android', code: 'ZZZ000000-0001', reason: 'x' })]]) {
      const r = await ask(port, 'POST', path, { ...J, ...R }, body);
      assert.equal(r.status, 400, path); assert.doesNotMatch(r.json.error, /hub saves nothing|Only this computer/i, path);
    }
    for (const f of ['cs-corrections.json', 'escapes.android.json']) assert.equal(existsSync(join(c.root, 'library', 'zz', f)), false, f);
    // each saved mark is in the journal the working computers fetch, the refused ones are not
    const saves = (await ask(port, 'GET', '/__saves')).json.entries;
    assert.deepEqual(saves.map((e: any) => [e.kind, e.by]), [['skip', 'someone on another computer'], ['at-mark', 'someone on another computer']]);
    assert.equal((await ask(port, 'GET', '/boards.json')).json.saves.saves.length, 2);
    assert.equal((await ask(port, 'GET', '/zz/demo/android/at/data.json')).json.local, true);   // 「Confirm AT」 may be pressed
    // the page, its data.json and the in-place update's data all say Save works; the version is the shared one
    const T = '/zz/demo/android/cases';
    assert.doesNotMatch((await ask(port, 'GET', `${T}/`, { accept: 'text/html' })).text, /"save":false|save_off/);
    assert.equal((await ask(port, 'GET', `${T}/data.json`)).json.save, true);
    const chk = (await ask(port, 'GET', `${T}/__check?v=x&data=1`)).json;
    assert.equal(chk.data.save, true);
    assert.equal((await ask(port, 'GET', `${T}/__check?v=${chk.v}&data=1`)).status, 204);
  });
});
