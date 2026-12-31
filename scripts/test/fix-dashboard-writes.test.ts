// The Dashboard's and the AT pages' writes after the 2026-12-29 review: what a refused or undone write leaves behind,
// and the reason a page gives for a control that is off. The page script is run here as the browser runs it: the
// functions are taken out of the templates and called with a stand-in for fetch and for the page around them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const SCRIPTS = join(dirname(fileURLToPath(import.meta.url)), '..');
const tpl = (name: string) => readFileSync(join(SCRIPTS, name), 'utf8');
const BOARDS = tpl('boards-page.tpl'), AT = tpl('at-page.tpl'), SHARED = tpl('page-shared.js.tpl');
/** One top-level statement of a template's script, from the line that opens with `start` to the first line that is `end`. */
const cut = (src: string, start: string, end = '') => { const a = src.indexOf(`\n${start}`); assert.ok(a >= 0, `the template has no line opening with ${start}`);
  const b = end ? src.indexOf(`\n${end}\n`, a + 1) + end.length + 1 : src.indexOf('\n', a + 1); assert.ok(b > a); return src.slice(a + 1, b); };
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
// what pages.ts answers a background request once the sign-in has ended
const ENDED = () => json(401, { error: 'Your sign-in has ended. Reload this page and enter the passcode again.', signin: true });
/** A page with the shared script loaded and `answer` as the server. */
function page(answer: (url: string) => Response, more: Record<string, unknown> = {}) {
  const btn = { hidden: true, onclick: null as null | (() => void) }, opened: string[] = [], alerts: string[] = [];
  const window = { fetch: async (url: string) => answer(url), open: (u: string) => opened.push(u) };
  const ctx = vm.createContext({ window, Response, Intl, JSON, console, alert: (m: string) => alerts.push(m), fetch: (...a: [string]) => window.fetch(...a), ...more });
  vm.runInContext(SHARED, ctx);
  return { ctx, btn, opened, alerts, window, run: (code: string) => vm.runInContext(code, ctx) };
}

// ---- the AT pages on the hub
// (Until 2026-12-29 the button was off on the hub and on every computer but the pages', and this test held the reason it
// gave: 「The hub saves nothing…」 / 「Only the computer running these pages can confirm.」 The user then asked for every
// button to save from any computer and on the hub, so the rule it holds now is that no such reason is left to give.
// What the button does there, end to end: any-computer-marks.test.ts.)
test('Confirm AT is never off for who reads the page: no 「hub saves nothing」, no 「only this computer」, on the hub or from another computer', () => {
  for (const old of ['confirmWhy', 'The hub saves nothing', '中樞不儲存任何變更', 'Only the computer running these pages can confirm', '只有執行這些頁面的電腦可以確認', 'Only this computer can confirm.'])
    assert.ok(!AT.includes(old), `the AT pages no longer hold ${old}`);
  // the button as drawn: whatever D.local and D.hub say, it is a button that can be pressed, with the one title
  const draw = (D: object, L = 'en') => { const act = { innerHTML: '' };
    vm.runInNewContext(cut(AT, "  $('act').innerHTML = "), { D, confirmed: false, $: () => act, cbEsc: String, tx: (en: string, zh: string) => L === 'zh' ? zh : en }); return act.innerHTML; };
  const html = draw({ local: true, hub: false });
  assert.equal(html, '<button type="button" id="confirm" title="The checklist is accepted: the table leaves Agentic runs and stays under Regression (AT).">Confirm AT</button>');
  for (const D of [{ local: false, hub: true }, { local: true, hub: true }, { local: false, hub: false }, {}]) assert.equal(draw(D), html);
  assert.match(draw({ hub: true }, 'zh'), /^<button type="button" id="confirm" title="清單已確認[^"]*">確認 AT<\/button>$/);
  assert.doesNotMatch(html, /disabled|aria-describedby/);
});

// ---- an undone delete of a To do comment
test('Undo of a comment the pages computer deleted gives it back to the browser that wrote it', async () => {
  // this computer's state folder is read once, from HOME, when the library is first loaded
  process.env.HOME = mkdtempSync(join(tmpdir(), 'fix-dashboard-'));
  const { addComment, deleteComment, readThread, threadFile } = await import('../lib/summary.ts');
  assert.ok(threadFile('pdr', 'android').startsWith(process.env.HOME!), 'the thread is written under the scratch HOME');
  const A = 'a'.repeat(20), B = 'b'.repeat(20);
  const c = addComment('pdr', 'android', { by: 'Writer', text: 'mine', token: A });
  const del = deleteComment('pdr', 'android', c.id, B, true);                     // the pages computer: any comment
  const { k, ...sent } = del;                                                      // what pages.ts sends the page: no key
  const back = addComment('pdr', 'android', { by: sent.by, text: sent.text, token: B, restore: sent });   // its Undo
  assert.deepEqual([back.id, back.at, back.k], [c.id, c.at, c.k]);
  assert.throws(() => deleteComment('pdr', 'android', c.id, B, false), /Only the browser/);
  assert.equal(deleteComment('pdr', 'android', c.id, A, false).id, c.id);          // the writer still can
  // an id that was never deleted is signed by the browser that sends it
  const own = addComment('pdr', 'android', { text: 'not an undo', token: B, restore: { id: 'zzzzzz01', at: c.at } });
  assert.notEqual(own.k, c.k);
  deleteComment('pdr', 'android', own.id, B, false);
  // the writer's own Undo, and a comment that was never deleted, are signed as before
  const d = addComment('pdr', 'android', { text: 'two', token: A }), gone = deleteComment('pdr', 'android', d.id, A, false);
  assert.equal(addComment('pdr', 'android', { text: gone.text, token: A, restore: gone }).k, d.k);
  assert.notEqual(addComment('pdr', 'android', { text: 'three', token: B }).k, d.k);
  assert.equal(readThread('pdr', 'android').comments.length, 2);
});

// ---- a sign-in that ended
test('a refused request after the sign-in ended shows 「Sign in again」 and says to press it, not to reload', async () => {
  let answer = ENDED;
  const p = page(() => answer());
  p.ctx.btn = p.btn; p.ctx.L = 'en';
  p.run('cbSignin(btn, () => L)');
  const r = await p.window.fetch('/summary/comment'), j = await r.json() as { error: string; signin: boolean };
  assert.equal(r.status, 401); assert.equal(j.signin, true); assert.equal(p.btn.hidden, false);
  assert.doesNotMatch(j.error, /reload/i);
  assert.match(j.error, /Sign in again/); assert.match(j.error, /What you typed is kept/);
  p.ctx.L = 'zh';
  assert.match((await (await p.window.fetch('/x')).json() as { error: string }).error, /重新登入.*已輸入的內容會保留/);
  // the button opens the sign-in in another tab, so this page and what is typed on it stay
  p.btn.onclick!(); assert.deepEqual(p.opened, ['/']);
  // the next answer that is not a 401 takes the button away, and is handed on untouched
  const fine = json(200, { ok: 1 }); answer = () => fine;
  assert.equal(await p.window.fetch('/x'), fine); assert.equal(p.btn.hidden, true);
  // a 401 that is not the sign-in's, or not JSON, is handed on as it came
  const other = json(401, { error: 'no' }), text = new Response('nope', { status: 401 });
  answer = () => other; assert.equal(await p.window.fetch('/x'), other); assert.equal(p.btn.hidden, false);
  answer = () => text; assert.equal(await p.window.fetch('/x'), text);
});

test('Dashboard: Post comment refused after the sign-in ended keeps the text and names the button', async () => {
  assert.match(BOARDS, /\ncbSignin\(\$\('signin'\), \(\) => L\);\n/);
  assert.ok(!BOARDS.includes('window.fetch ='), 'the Dashboard has no wrapper of its own beside the shared one');
  const p = page(ENDED, { VIEW: { prod: 'pdr', plat: 'android' }, D: {} });
  p.ctx.btn = p.btn; p.run(`cbSignin(btn, () => 'en'); ${cut(BOARDS, 'async function sumPost(path, at, body) {', '}')}`);
  await assert.rejects(p.run(`sumPost('/summary/comment', { product: 'pdr', platform: 'android' }, { by: 'x', text: 'typed', token: 't' })`),
    (e: Error) => !/reload/i.test(e.message) && /Sign in again/.test(e.message) && /What you typed is kept/.test(e.message));
  assert.equal(p.btn.hidden, false);
  // the handlers show that sentence and leave the field as it is: nothing clears #ctext on a failure
  assert.match(cut(BOARDS, "  catch (err) { b.disabled = false; alert(tx(`Not posted: "), /^\s*catch \(err\) \{ b\.disabled = false; alert\([^;]*\); \}\s*$/);
});

test('AT pages: a top-bar notice once the sign-in has ended, from the shared script', async () => {
  assert.match(AT, /<nav class="cb-tabs"[^\n]*<button type="button" class="cb-upd" id="signin" hidden data-en="Signed out · Sign in again" data-zh="已登出 · 重新登入">/);
  assert.match(AT, /\ncbSignin\(\$\('signin'\), \(\) => L\);\n/);
  // on the page as served: the shared script comes before the call, and the page's own update reads through it
  const { withShared } = await import('../lib/page-shared.ts'), html = withShared(AT);
  assert.ok(html.indexOf('function cbSignin(') > 0 && html.indexOf('function cbSignin(') < html.indexOf("cbSignin($('signin')"));
  const p = page(ENDED, { D: {}, D_V: 'v1', cbKeep: () => { throw new Error('drew a refusal as data'); }, render: () => {} });
  p.ctx.btn = p.btn;
  p.run(`cbSignin(btn, () => 'en'); let REFRESHING = false, REFRESH_AGAIN = false; ${cut(AT, 'async function refresh() {', '}')}`);
  await p.run('refresh()');
  assert.equal(p.btn.hidden, false);
});

// ---- a CS eBug's menus
test('a CS eBug menu whose save is refused is drawn again from what is stored; a refused Add keeps the code typed', async () => {
  for (const answer of [ENDED, () => json(400, { error: 'No such reason.' }), () => { throw new TypeError('Failed to fetch'); }]) {
    const seen: string[] = [];
    const p = page(answer, { VIEW: { prod: 'pdr', plat: 'ios' }, QUAL: {}, $: () => null, signedAs: () => 'me', markBy: () => 'me', tx: (en: string) => en, cbEsc: String, toast: () => {}, document: { querySelector: () => null } });
    // renderRel redraws #list only when its key changed: an empty key is what makes it draw
    p.ctx.render = () => seen.push(p.run('QUAL_KEY'));
    p.run(`var QUAL_KEY = 'the key of what is on screen'; ${cut(BOARDS, 'async function postEscape(body, done) {', '}')}\n${cut(BOARDS, 'const tagEscape = async sel => {', '  return ok; };')}`);
    // the menu: the list is drawn again, so the <select> shows what is stored, not the choice that was refused
    assert.equal(await p.run(`tagEscape({ dataset: { esc: 'PDRIOS-1', f: 'reason' }, value: 'case' })`), false);
    assert.deepEqual(seen, [''], 'the list is redrawn, menus included');
    assert.equal(p.alerts.length, 1); assert.match(p.alerts[0], /^Not saved: /);
    assert.deepEqual(p.run('QUAL'), {}, 'nothing is taken as saved');
    // 「Add a CS eBug」 and 「Take off the list」 go through postEscape itself: nothing is redrawn, so the form keeps
    // the code typed into it for another try (a redraw of #list emptied it)
    p.run(`QUAL_KEY = 'the key of what is on screen'`); seen.length = 0;
    assert.equal(await p.run(`postEscape({ code: 'PDRIOS-123456', version: '16.9.0', source: 'cs' })`), false);
    assert.deepEqual(seen, [], 'no redraw'); assert.equal(p.run('QUAL_KEY'), 'the key of what is on screen');
    assert.equal(p.alerts.length, 2);
  }
  // the form's handler and Take off the list call postEscape, the menus tagEscape
  assert.match(BOARDS, /\n  postEscape\(\{ code, version, source: 'cs' \}, /);
  assert.match(BOARDS, /if \(e\.target\.dataset\?\.esc\) \{ tagEscape\(e\.target\); return; \}/);
});
