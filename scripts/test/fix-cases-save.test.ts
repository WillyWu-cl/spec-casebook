// The Cases page's Save and in-place updates (audit fixes of 2026-12-29): a draft changed on disk after the page saved
// is not taken for the page's own Save, an answer typed into an empty box survives a redraw, a page that cannot save
// (a file opened from disk) says why, what the server adds to a page's data goes into every copy of it (since
// 2026-12-29 that every served page can save, whose pages these are and what became of a save on the hub; before, why
// Save was off), a Save's answer that is not JSON gives a sentence, a draft revised after
// its approval is not 「saved」, a Save moves the key edits are kept under, a scripts change does not cut a write,
// and a write to a page that is not running is refused as JSON.
// The page script is tried by taking its functions out of the template; the servers on a copy of the scripts with a
// home of its own (as audit-pages.test.ts does), so nothing here is written to.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { stripTypeScriptTypes } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const repo = join(import.meta.dirname, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];
const tpl = readFileSync(join(repo, 'templates', 'table.html'), 'utf8'), pagesTs = readFileSync(join(repo, 'scripts', 'pages.ts'), 'utf8');
// a piece of source from where `from` starts to just before `to`
const cut = (text: string, from: string, to: string) => { const a = text.indexOf(from), b = text.indexOf(to, a + from.length); assert.ok(a >= 0 && b > a, `not found: ${from} … ${to}`); return text.slice(a, b); };
const row = (id: string, action: string) => ({ ID: id, Section: 'S', Precondition: 'App open', Action: action, 'Expected Result': 'Opens', Priority: 'P1', 'Spec Ref': 'PM', Notes: '' });

test('in-place update after a Save: the page\'s own Save moves the version, a draft changed on disk does not pass as it', () => {
  const ownSave = new Function('COLS', `${cut(tpl, 'const diskRows=', '\nfunction applyData')}; return ownSave;`)(COLS) as (d: any, ver: number, src: string, mine: string) => false | 'rows' | 'version';
  const page = JSON.stringify([row('TC-001', 'Tap twice')]);   // the page's rows after its edit
  // a draft's Save does not rewrite draft.csv: the rows on disk are the draft's, src is the one the page has
  assert.equal(ownSave({ version: 2, src: 'aaaa', rows: [row('TC-001', 'Tap')] }, 2, 'aaaa', page), 'version');
  // the draft was rewritten on disk since: not the page's Save, so Reload shows and the page keeps the src it had
  assert.equal(ownSave({ version: 2, src: 'bbbb', rows: [row('TC-001', 'Tap'), row('TC-002', 'Swipe')] }, 2, 'aaaa', page), false);
  // a working copy's Save wrote the page's rows; and a version nobody saved from here
  assert.equal(ownSave({ version: 2, src: 'cccc', rows: [{ ...row('TC-001', ' Tap twice '), Change: 'modified' }] }, 2, 'aaaa', page), 'rows');
  assert.equal(ownSave({ version: 3, src: 'aaaa', rows: [row('TC-001', 'Tap')] }, 2, 'aaaa', page), false);
  // the handler uses it, and no longer takes the new src for rows the page does not show
  const on = cut(tpl, 'SPEC_AGENT_V2.onData=d=>{', '\n  };');
  assert.match(on, /ownSave\(d,savedVer,D\.src\?\?'',JSON\.stringify\(finalRows\(\)\)\)/);
  assert.match(on, /if\(!own\)return false/); assert.doesNotMatch(on, /editSrc=/);
});

// A small stand-in for the DOM, enough for the patcher of pages.ts (QUIET_JS): text and element nodes
type N = { nodeType: number; tagName?: string; id?: string; nodeValue?: string; childNodes: N[]; parentNode?: N | null; value?: string; attrs?: Map<string, string>; [k: string]: any };
function node(tag: string | null, text = '', kids: N[] = [], attrs: Record<string, string> = {}): N {
  const n: N = { nodeType: tag ? 1 : 3, childNodes: [], parentNode: null,
    get lastChild() { return n.childNodes.at(-1); }, get children() { return n.childNodes.filter(x => x.nodeType === 1); },
    get textContent() { return n.nodeType === 3 ? n.nodeValue! : n.childNodes.map(x => x.textContent).join(''); },
    remove() { const p = n.parentNode; if (p) p.childNodes.splice(p.childNodes.indexOf(n), 1); n.parentNode = null; },
    appendChild(x: N) { x.remove(); n.childNodes.push(x); x.parentNode = n; }, insertBefore(x: N, at: N) { x.remove(); n.childNodes.splice(n.childNodes.indexOf(at), 0, x); x.parentNode = n; },
    isEqualNode(o: N) { return n.nodeType === o.nodeType && n.tagName === o.tagName && n.textContent === o.textContent && JSON.stringify([...n.attributes]) === JSON.stringify([...o.attributes]); },
    get attributes() { return [...n.attrs!].map(([name, value]) => ({ name, value })); }, getAttribute: (k: string) => n.attrs!.get(k) ?? null, hasAttribute: (k: string) => n.attrs!.has(k),
    setAttribute(k: string, v: string) { n.attrs!.set(k, v); }, removeAttribute(k: string) { n.attrs!.delete(k); } };
  if (tag) { n.tagName = tag; n.id = attrs.id ?? ''; n.attrs = new Map(Object.entries(attrs)); if (tag === 'TEXTAREA') n.value = text; if (text) n.appendChild(node(null, text)); for (const k of kids) n.appendChild(k); } else n.nodeValue = text;
  return n;
}
test('a redraw in the background keeps the text of an answer typed into an empty box', () => {
  const quiet = cut(pagesTs, 'const QUIET_JS = `', '`;\n');
  const patch = new Function('document', `${cut(quiet, 'const same=', 'const morph=')}; return patch;`)({ activeElement: null }) as (o: N, m: N) => void;
  // the box was drawn empty (no text node), the reader typed into it, and the panel is drawn again with what was typed
  const box = node('TEXTAREA', '', [], { 'data-qa': 'Q-3' }); box.value = 'typed answer for Q-3';
  const shown = node('DIV', '', [node('B', 'old'), box]);
  patch(shown, node('DIV', '', [node('B', 'new'), node('TEXTAREA', 'typed answer for Q-3', [], { 'data-qa': 'Q-3' })]));
  assert.equal(box.value, 'typed answer for Q-3'); assert.equal(shown.childNodes[1], box, 'the same box, not a new one');
  assert.equal(shown.childNodes[0].textContent, 'new');
  // a box that had text when drawn goes on taking the new text, and one emptied by the redraw is emptied
  const full = node('TEXTAREA', 'first'); patch(full, node('TEXTAREA', 'second')); assert.equal(full.value, 'second');
  const gone = node('TEXTAREA', 'first'); gone.value = 'typed'; patch(gone, node('TEXTAREA', '', [], { rows: '2' })); assert.equal(gone.value, '');
});

test('what the server adds to a page\'s data goes in as its last members, wherever the same names sit and whatever the rows say', () => {
  const js = stripTypeScriptTypes(cut(pagesTs, 'const addJson = ', '\nconst notAvailable = '));
  const { addJson, addPage } = new Function(`${js}; return { addJson, addPage };`)() as { addJson: (t: string, members: string) => string; addPage: (h: string, members: string) => string };
  // a row may quote the names, and Design's data may hold them deeper
  const cases = JSON.stringify({ mode: 'review', save: true, hub: 'a row field', rows: [{ Notes: 'the body says "hub":false}' }] });
  const design = JSON.stringify({ screens: [{ hub: true, note: '{"hub":true' }], live: true, save: true });
  const members = '"hub":true,"hub_state":{"hub":true,"saves":[]},"remote":true';
  for (const text of [cases, design]) {
    const d = JSON.parse(addJson(text, members));
    assert.deepEqual([d.hub, d.hub_state, d.remote, d.save], [true, { hub: true, saves: [] }, true, true]);
    assert.deepEqual({ ...d, hub: undefined, hub_state: undefined, remote: undefined }, { ...JSON.parse(text), hub: undefined, hub_state: undefined, remote: undefined }, 'nothing else changed');
  }
  assert.deepEqual(JSON.parse(addJson('{}', '"hub":false')), { hub: false }); assert.equal(addJson(cases, ''), cases);
  // the page: the data is the literal after 「const D=」 / 「let D =」, and text before or after it is not touched
  for (const [open, text] of [['const D=', cases], ['let D = ', design]]) {
    const html = `<script>const note='"hub":false';\n${open}${text.replace(/</g, '\\u003c')};\nconst after={"hub":false};</script>`, out = addPage(html, members);
    const got = new Function(`${out.replace(/<\/?script>/g, '')}; return [D, note, after];`)() as [any, string, any];
    assert.deepEqual([got[0].hub, got[0].remote, got[1], got[2].hub], [true, true, '"hub":false', false]);
  }
  assert.equal(addPage('<p>Not available.</p>', members), '<p>Not available.</p>');
  // nothing in the server turns Save off any more, and no page is told the hub or another computer cannot save
  assert.doesNotMatch(pagesTs, /save_off|"save":false|HUB_SAVES_NOTHING|The hub cannot save|Save works only on/);
});

test('only a file opened from disk cannot save, and says so; every served page can, the hub\'s and another computer\'s too', () => {
  const T = () => null, zh = new Function(`${cut(tpl, 'const I18N=', '\nlet L=')}; return I18N.zh;`)() as Record<string, any>;
  const piece = cut(tpl, 'const CANSAVE=', '\nfunction hubLine');
  const can = (D: object, protocol: string, REVIEW = true) => new Function('D', 'T', 'REVIEW', 'location', 'localStorage', `${piece}\n; return [CANSAVE, NAMED(), whyNoSave()];`)(D, T, REVIEW, { protocol }, { getItem: () => 'Mei' }) as [boolean, boolean, string];
  // served: Save works, whoever reads; a name is asked of a reader on another computer and of anyone on the hub
  assert.deepEqual(can({ save: true }, 'http:').slice(0, 2), [true, false]);
  assert.deepEqual(can({ save: true, remote: true }, 'http:').slice(0, 2), [true, true]);
  assert.deepEqual(can({ save: true, hub: true }, 'http:').slice(0, 2), [true, true]);
  // a copy opened as a file has nowhere to send a Save, and its reason is true of it
  const file = can({ save: true, hub: true }, 'file:');
  assert.deepEqual(file.slice(0, 2), [false, false]); assert.match(file[2], /^This is a file opened from disk, with no server to save to\. Open the table from the pages server/);
  assert.doesNotMatch(tpl, /noSaveHub|noSaveRemote|save_off===|The hub cannot save|Save works only on the computer/);
  for (const k of ['noSave', 'footNoSave', 'footNoSaveEnd', 'saveGone', 'saveNameAsk', 'saveNameNeed', 'footHub', 'hubNobody', 'hubKeptOwn']) assert.equal(typeof zh[k], 'string', k);
  for (const k of ['savedHub', 'hubSaved', 'hubTaken', 'hubWaiting', 'hubConflict', 'hereConflict']) assert.equal(typeof zh[k], 'function', k);
  assert.match(zh.noSave, /磁碟/); assert.match(zh.saveNoAnswer(502), /HTTP 502/);
  // shown as text by the button, and the note under the table does not describe a Save this page does not have
  const head = cut(tpl, 'function header(){', '\nlet wide=');
  assert.match(tpl, /<span class="why" id="saveWhy" role="note" hidden><\/span>/);
  assert.match(head, /if\(REVIEW&&!CANSAVE\)\{[^\n]*\$\('#saveWhy'\)\.textContent=w;\$\('#saveWhy'\)\.hidden=false/);
  assert.match(head, /!REVIEW\?[^\n]*:!CANSAVE\?\(T\('footNoSave'\)[^\n]*\n\s*:D\.hub\?T\('footHub'\)[^\n]*\n\s*:T\('foot'\)/);
  // the button: off with the saved version's name on a draft that is the approved version, and never enabled on a file
  const state = (CANSAVE: boolean, savedVer: number | null, changed = false) => { const b = { disabled: false, textContent: '', title: 'the reason' };
    new Function('REVIEW', 'D', 'CANSAVE', 'rows', 'state', 'liveNotes', 'savedVer', 'savedSig', 'sig', 'T', '$', `${cut(tpl, 'function saveState(){', '\nfunction counts')}; saveState();`)(true, { draft: 'd1' }, CANSAVE, [{}], () => changed ? 'edited' : 'kept', () => [], savedVer, null, () => '', T, () => b);
    return b; };
  assert.deepEqual(state(false, 12), { disabled: true, textContent: 'Saved as version 12', title: 'the reason' });
  assert.deepEqual(state(false, null), { disabled: true, textContent: 'Save as approved table', title: 'the reason' });
  assert.deepEqual(state(false, 12, true), { disabled: true, textContent: 'Save as approved table', title: 'the reason' });
  // where the page can save, as before
  assert.deepEqual(state(true, 12), { disabled: true, textContent: 'Saved as version 12', title: 'Saved. Change something to save again.' });
  assert.deepEqual(state(true, null), { disabled: false, textContent: 'Save as approved table', title: '' });
  // an in-place update takes the data as the server gives it: nothing about saving is kept apart from it
  assert.doesNotMatch(cut(tpl, 'function applyData(d){', '\n}'), /D\.save=|save_off/);
  // a Save from another computer or on the hub goes under the name set on Settings, asked for once when there is none, and is not sent without one
  const click = cut(tpl, '$(\'#save\').onclick=async()=>{', '\n};');
  assert.match(click, /let by=NAMED\(\)\?whoKept\(\)\.trim\(\):'';\n\s*if\(NAMED\(\)&&!by\)\{by=\(prompt\([^\n]*if\(!by\)\{toast\([^\n]*return\}/);
  assert.doesNotMatch(tpl, /saveBy|saveWho/, 'no standing name field (user, 2026-12-30)');
  assert.match(click, /base:\{version:D\.version\?\?null,src:editSrc\},\.\.\.\(by\?\{by\}:\{\}\)/);
});

test('the line beside Save: on the hub who took the save, on a working computer the hub\'s save it could not take', () => {
  const zh = new Function(`${cut(tpl, 'const I18N=', '\nlet L=')}; return I18N.zh;`)() as Record<string, any>;
  const line = (D: object, L = 'en') => new Function('D', 'T', 'L', 'cbWhenZ', `${cut(tpl, 'function hubLine(){', '\nfunction header')}; return hubLine();`)(D, (k: string, ...a: any[]) => L === 'zh' ? (typeof zh[k] === 'function' ? zh[k](...a) : zh[k] ?? null) : null, L, () => '12-29 14:02') as { text: string; warn?: boolean };
  const save = (more: object) => ({ hub: true, hub_state: { hub: true, saves: [{ at: 'x', by: 'Mei', taken: [], waiting: [], conflicts: [], ...more }] } });
  assert.deepEqual(line({ hub: true, hub_state: { hub: true, saves: [] } }), { text: '' });
  assert.equal(line(save({})).text, 'Saved on the hub 12-29 14:02 by Mei: no working computer has asked for it yet');
  assert.deepEqual(line(save({ taken: ['mac-a', 'mac-b'], waiting: ['mac-d'] })), { text: 'Saved on the hub 12-29 14:02 by Mei: taken by 2 computers (mac-a, mac-b); not yet taken by mac-d', warn: false });
  assert.deepEqual(line(save({ taken: ['mac-a'], conflicts: [{ computer: 'mac-c', why: 'kept its own' }] })), { text: 'Saved on the hub 12-29 14:02 by Mei: taken by 1 computer (mac-a); conflict on mac-c, which keeps its own (kept its own)', warn: true });
  const here = line({ hub: false, hub_state: { hub: false, conflicts: [{ at: 'x', by: 'Mei', state: 'conflict' }] } });
  assert.equal(here.warn, true); assert.match(here.text, /^A save made on the hub 12-29 14:02 by Mei was not applied to this computer: .*node scripts\/hub\.ts saves on this computer\.$/);
  assert.deepEqual(line({ hub: false, hub_state: { hub: false, conflicts: [] } }), { text: '' }); assert.deepEqual(line({}), { text: '' });
  // 中文
  assert.match(line(save({ taken: ['mac-a'], waiting: ['mac-d'], conflicts: [{ computer: 'mac-c', why: 'kept its own' }] }), 'zh').text, /^12-29 14:02 已在 Hub 儲存（Mei）：1 台電腦已取回（mac-a）；尚未取回：mac-d；mac-c 有衝突，保留了自己的版本（保留自己的版本）$/);
  assert.match(line({ hub_state: { conflicts: [{ at: 'x', by: 'Mei' }] } }, 'zh').text, /沒有套用到這台電腦/);
});

test('a Save\'s answer that is not JSON gives a sentence, not the parser\'s error', () => {
  const reply = new Function('T', `${cut(tpl, 'function saveReply(status,text){', '\n$(\'#save\').onclick')}; return saveReply;`)(() => null) as (status: number, text: string) => { j: any; error?: string };
  assert.deepEqual(reply(200, '{"version":13,"cases":4}'), { j: { version: 13, cases: 4 } });
  assert.equal(reply(409, '{"error":"changed","stale":true,"rows_changed":true}').error, undefined);
  assert.equal(reply(403, '{"error":"This request came from another site. Use the page itself."}').error, 'This request came from another site. Use the page itself.');
  // the draft's folder is gone (an HTML 404), the 「Not available」 page with status 200, a page cut off (text, 502)
  assert.match(reply(404, '<!doctype html><title>Not found</title>').error!, /no longer there\. Reload the page/);
  assert.match(reply(200, '<!doctype html><title>Cases</title>').error!, /no answer that can be read \(HTTP 200\)/);
  assert.match(reply(502, 'Cases: socket hang up').error!, /HTTP 502/);
  for (const s of [404, 200, 502]) assert.doesNotMatch(reply(s, '<!doctype html>').error!, /Unexpected token|JSON/);
  const click = cut(tpl, '$(\'#save\').onclick=async()=>{', '\n};');
  assert.match(click, /const \{j,error\}=saveReply\(res\.status,await res\.text\(\)\)/); assert.doesNotMatch(click, /res\.json\(\)/);
  // … and the edits of a working copy go under the new version's key from the Save on, not from the next update
  assert.match(click, /D\.version=j\.version;[^\n]*rekey\(\);/);
  const store = new Map<string, string>(), D = { feature: 'zz/demo', platform: 'android', draft: 'edit-20261229-120000', version: 12 };
  const keys = new Function('D', 'localStorage', `${cut(tpl, 'const keyOf=', '\n// English')}; let QKEY=KEY+':answers',qEdits={'Q-1':'typed'},qBase={};
    ${cut(tpl, 'const qKeep=', '\nconst PLAT=')}; ${cut(tpl, 'const rekey=', '\n// An in-place update')}; return { rekey, key: () => KEY };`)(D, { setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) }) as { rekey: () => void; key: () => string };
  assert.equal(keys.key(), 'spec-agent-v2:zz/demo:android:edit-v12');
  D.version = 13; keys.rekey();
  assert.equal(keys.key(), 'spec-agent-v2:zz/demo:android:edit-v13'); assert.equal(store.get('spec-agent-v2:zz/demo:android:edit-v13:answers'), '{"Q-1":"typed"}');
});

// a checkout in <home>/spec-agent-v2-hub with an approved table (version 1, from draft d1) and that draft; `hub` marks the computer as the hub
function checkout(hub: boolean, port: number) {
  const home = realpathSync(mkdtempSync(join(tmpdir(), 'fix-cases-'))), root = join(home, 'spec-agent-v2-hub'), dir = join(root, 'library', 'zz', 'demo', 'android');
  mkdirSync(root); mkdirSync(join(home, '.spec-agent-v2'));
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  mkdirSync(join(dir, 'drafts', 'd1'), { recursive: true });
  const csv = [COLS, ['TC-001', 'S', 'App open', 'Tap', 'Opens', 'P1', 'PM', 'a note that says "save":true}']].map(r => r.map(c => /[",]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n') + '\n';
  writeFileSync(join(dir, 'cases.csv'), csv); writeFileSync(join(dir, 'drafts', 'd1', 'draft.csv'), csv);
  writeFileSync(join(dir, 'drafts', 'd1', 'spec.json'), JSON.stringify({ title: 'Demo', spec_files: [], spec_set_sha256: 'x' }));
  writeFileSync(join(dir, 'requirements.md'), '# Demo\n\n## Open questions\n- Q-1 Does the sheet close on a tap outside? Assumption: it does (R-1, TC-001).\n');
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ feature: 'zz/demo', platform: 'android', title: 'Demo', version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', spec_files: [], spec_set_sha256: 'x', cases: 1, history: [] }));
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: hub ? '' : '1', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '', SPEC_AGENT_V2_SUPERVISED: '0', ...(hub ? { SPEC_AGENT_V2_HUB_SERVE: '1' } : {}) };
  return { home, root, dir, env };
}
type Answer = { status: number; type: string; text: string; json: any };
const J = { 'content-type': 'application/json' };
// `pause`: the body is sent in two halves with `pause` run between them (a Save still on its way)
const ask = (port: number, method: string, path: string, headers: Record<string, string> = {}, body = '', pause?: () => Promise<void>) => new Promise<Answer>((ok, no) => {
  const r = request({ host: '127.0.0.1', port, method, path, headers: { ...(body ? { 'content-length': String(Buffer.byteLength(body)) } : {}), ...headers } }, up => {
    const parts: Buffer[] = []; up.on('data', x => parts.push(x)); up.on('end', () => { const text = Buffer.concat(parts).toString('utf8'); let json: any = null; try { json = JSON.parse(text); } catch {} ok({ status: up.statusCode ?? 0, type: String(up.headers['content-type']), text, json }); });
  });
  r.on('error', no);
  if (!pause) { r.end(body); return; }
  const b = Buffer.from(body), half = b.length >> 1;
  r.write(b.subarray(0, half)); pause().then(() => r.end(b.subarray(half)), no);
});
const wait = (ms: number) => new Promise<void>(ok => setTimeout(ok, ms));
async function pages(hub: boolean, f: (port: number, c: ReturnType<typeof checkout>) => Promise<void>) {
  const port = 5200 + Math.floor(Math.random() * 30), c = checkout(hub, port);
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'pages.ts'), ...(hub ? ['--hub'] : []), '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], env: c.env, cwd: c.root });
  try {
    const at = await new Promise<number>((ok, no) => { let out = ''; const on = (b: Buffer) => { out += b; const m = out.match(/Spec Agent v2 pages: http:\/\/[^:\s]+:(\d+)/); if (m) ok(+m[1]); }; proc.stdout.on('data', on); proc.stderr.on('data', on); proc.on('exit', () => no(new Error('pages.ts ended: ' + out))); });
    await f(at, c);
  } finally { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); rmSync(c.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); }
}
// the data a served Cases page holds
const pageD = (html: string) => new Function(`return ${cut(html, 'const D=', ';\nconst FIELDS=').slice('const D='.length)}`)() as any;

test('the hub: every copy of a page\'s data says Save works and whose pages these are; a working computer\'s says it is not the hub', { timeout: 90_000 }, async () => {
  await pages(true, async port => {
    const T = '/zz/demo/android/cases', page = await ask(port, 'GET', `${T}/`, { accept: 'text/html' });
    const d = pageD(page.text);
    assert.deepEqual([d.mode, d.save, 'save_off' in d, d.hub, d.remote, d.hub_state, d.rows.length], ['review', true, false, true, false, { hub: true, saves: [] }, 1]);
    const data = (await ask(port, 'GET', `${T}/data.json`)).json, chk = (await ask(port, 'GET', `${T}/__check?v=x&data=1`)).json;
    assert.deepEqual([data.save, data.hub, 'save_off' in data], [true, true, false]); assert.deepEqual([chk.data.save, chk.data.hub, chk.data.hub_state], [true, true, { hub: true, saves: [] }]);
    // a reader on another computer is told so in each copy (the page asks for a name to save under); the version is everyone's
    for (const path of [`${T}/data.json`, `${T}/__check?v=x&data=1`]) { const j = (await ask(port, 'GET', path, { 'x-spec-agent-v2-remote': '1' })).json; assert.equal((j.data ?? j).remote, true, path); }
    assert.equal(pageD((await ask(port, 'GET', `${T}/`, { accept: 'text/html', 'x-spec-agent-v2-remote': '1' })).text).remote, true);
    assert.equal((await ask(port, 'GET', `${T}/__check?v=x&data=1`, { 'x-spec-agent-v2-remote': '1' })).json.v, chk.v);
    assert.equal(data.rows[0].Notes, 'a note that says "save":true}');
    assert.equal((await ask(port, 'GET', `${T}/__check?v=${chk.v}&data=1`)).status, 204);
    // the draft that is the approved version says so there too (the page shows 「Saved as version 1」, off)
    assert.equal(pageD((await ask(port, 'GET', '/zz/demo/android/draft/d1/cases/', { accept: 'text/html' })).text).saved_from_draft, true);
    // the AT pages are told this is the hub, and that their mark may be set here
    const at = (await ask(port, 'GET', '/zz/demo/android/at/data.json')).json;
    assert.deepEqual([at.local, at.hub, at.saves], [true, true, { hub: true, saves: [] }]);
  });
  await pages(false, async port => {
    const d = pageD((await ask(port, 'GET', '/zz/demo/android/cases/', { accept: 'text/html' })).text);
    assert.deepEqual([d.save, d.save_off, d.hub, d.remote, d.hub_state], [true, undefined, false, false, { hub: false, conflicts: [] }]);
    const data = (await ask(port, 'GET', '/zz/demo/android/cases/data.json')).json;
    assert.deepEqual([data.save, 'save_off' in data, data.hub], [true, false, false]);
    const at = (await ask(port, 'GET', '/zz/demo/android/at/data.json')).json;
    assert.deepEqual([at.local, at.hub], [true, false]);
  });
});

test('a draft revised on disk after it was approved is not 「saved」; one still as approved is', { timeout: 60_000 }, async () => {
  const c = checkout(false, 9), port = 5200 + Math.floor(Math.random() * 30);
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'review.ts'), 'zz/demo', 'android', '--draft', 'd1', '--port', String(port)], { stdio: ['ignore', 'pipe', 'inherit'], env: c.env, cwd: c.root });
  try {
    const at = await new Promise<number>((ok, no) => { let out = ''; proc.stdout.on('data', b => { out += b; const m = out.match(/http:\/\/127\.0\.0\.1:(\d+)/); if (m) ok(+m[1]); }); proc.on('exit', () => no(new Error('review.ts ended'))); });
    const data = async () => (await ask(at, 'GET', '/data.json')).json;
    const file = join(c.dir, 'drafts', 'd1', 'draft.csv'), asApproved = readFileSync(file, 'utf8');
    // a manifest from before the hash was kept (every table saved before 2026-12-29): the files decide. The draft's
    // rows are the approved table's, so it is saved
    let d = await data(); assert.deepEqual([d.saved_from_draft, d.save], [true, true]);
    assert.equal('draft_src' in JSON.parse(readFileSync(join(c.dir, 'manifest.json'), 'utf8')), false);
    // … revised on disk, it is not: Save is offered (it read 「Saved as version 1」, off, with no hash to look at)
    writeFileSync(file, asApproved + 'TC-002,S,App open,Swipe,Moves,P2,PM,\n');
    d = await data(); assert.deepEqual([d.saved_from_draft, d.rows.length], [false, 2]);
    writeFileSync(file, asApproved.replace(',Tap,', ',Tap twice,'));
    d = await data(); assert.deepEqual([d.saved_from_draft, d.rows.length], [false, 1]);
    // … a row the draft marks removed is not in the approved table, and other line ends are the same rows
    const [head, one] = asApproved.trimEnd().split('\n');
    writeFileSync(file, [`${head},Change`, `${one},unchanged`, 'TC-009,S,App open,Old,Gone,P3,PM,,removed'].join('\r\n') + '\r\n');
    d = await data(); assert.deepEqual([d.saved_from_draft, d.rows.length], [true, 2]);
    writeFileSync(file, asApproved);
    d = await data(); assert.equal(d.saved_from_draft, true);
    // approved with an edit made on the page: the draft's file is not rewritten, so it is still the approved draft
    const rows = [{ ...Object.fromEntries(COLS.map(k => [k, d.rows[0][k] ?? ''])), Action: 'Tap twice' }];
    const saved = await ask(at, 'POST', '/save', J, JSON.stringify({ rows, decisions: [], summary: '', notes: [], base: { version: d.version, src: d.src } }));
    assert.deepEqual([saved.status, saved.json.version, saved.json.src], [200, 1, d.src]);
    assert.equal(JSON.parse(readFileSync(join(c.dir, 'manifest.json'), 'utf8')).draft_src, d.src);
    d = await data(); assert.equal(d.saved_from_draft, true);
    // the hash travels in git: a checkout that turns line ends into CRLF has other bytes and the same approved draft
    writeFileSync(file, asApproved.replace(/\n/g, '\r\n'));
    d = await data(); assert.notEqual(d.src, saved.json.src); assert.equal(d.saved_from_draft, true);
    writeFileSync(file, asApproved);
    // the draft's rows are revised on disk: they are not in the approved table, so Save is offered again
    writeFileSync(file, readFileSync(file, 'utf8') + 'TC-002,S,App open,Swipe,Moves,P2,PM,\n');
    d = await data(); assert.deepEqual([d.saved_from_draft, d.rows.length, d.version], [false, 2, 1]);
    assert.doesNotMatch(readFileSync(join(c.dir, 'cases.csv'), 'utf8'), /TC-002/);
  } finally { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); rmSync(c.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); }
});

test('a scripts change does not cut a Save under way, and a write to a page that cannot start is refused as JSON', { timeout: 120_000 }, async () => {
  await pages(false, async (port, c) => {
    const T = '/zz/demo/android/draft/d1/cases', d = (await ask(port, 'GET', `${T}/data.json`)).json;
    const rows = [{ ...Object.fromEntries(COLS.map(k => [k, d.rows[0][k] ?? ''])), Action: 'Tap while the scripts change' }];
    const body = JSON.stringify({ rows, decisions: [], summary: '', notes: [], base: { version: d.version, src: d.src } });
    // the Save has reached the server; a script changes (an agent's edit, a pull) and the pages are stopped for the new
    // code 400 ms later; only then does the rest of the Save arrive
    const r = await ask(port, 'POST', `${T}/save`, J, body, async () => { await wait(300); writeFileSync(join(c.root, 'scripts', 'zz-fix-cases-touch.ts'), '// changed\n'); await wait(2500); });
    assert.deepEqual([r.status, r.json?.version, r.json?.cases], [200, 1, 1], r.text);
    assert.match(readFileSync(join(c.dir, 'cases.csv'), 'utf8'), /Tap while the scripts change/);
    assert.ok(existsSync(join(c.dir, 'cases.xlsx')), 'the Save ran to its end: the Excel view is written');
    // the page then starts again with the new code and answers
    await wait(300);
    assert.equal((await ask(port, 'GET', `${T}/data.json`)).json.rows.length, 1);

    // the page's script is gone: its process cannot start, and a write is told so as JSON, never 「200 OK」 with a page
    renameSync(join(c.root, 'scripts', 'review.ts'), join(c.root, 'scripts', 'review.ts.off')); await wait(1500);
    for (const path of [`${T}/save`, `${T}/answers`]) {
      const w = await ask(port, 'POST', path, J, path.endsWith('save') ? body : JSON.stringify({ by: '', items: [] }));
      assert.equal(w.status, 503, path); assert.match(w.type, /^application\/json/, path);
      assert.match(w.json.error, /^Nothing was saved: Cases did not start/, path);
    }
    // a visit still gets the page that says so
    const v = await ask(port, 'GET', `${T}/`, { accept: 'text/html' });
    assert.equal(v.status, 200); assert.match(v.text, /Cases did not start/);
  });
});

test('a working copy\'s Save rebases its rows, the update that follows is still its own, and a draft\'s rows are left', () => {
  const run = (draft: string, rows: any[]) => new Function('D', 'COLS', 'rows', `${cut(tpl, 'const rebase=', '\n// An in-place update')}; rebase(); return rows;`)({ draft }, COLS, rows) as any[];
  const r = (id: string, was: string, now: string, more: object = {}) => ({ orig: row(id, was), cur: row(id, now), dec: 'keep', added: false, i: 0, ...more });
  const before = [r('TC-001', 'Tap', ' Tap twice '), r('TC-002', 'Swipe', 'Swipe', { dec: 'delete' }), r('TC-003', '', 'Hold', { added: true })];
  // the approved table's working copy: what was saved is what later edits are measured from
  const after = run('edit-20261229-120000', before);
  assert.deepEqual(after.map(x => [x.cur.ID, x.orig.Action, x.cur.Action, x.dec, x.added, x.i]), [['TC-001', 'Tap twice', 'Tap twice', 'keep', false, 0], ['TC-003', 'Hold', 'Hold', 'keep', false, 1]]);
  assert.notEqual(after[0].orig, after[0].cur);
  // a draft's file is not rewritten by a Save: its rows go on being compared with the draft's
  assert.equal(run('20261229-120000', before), before);
  const click = cut(tpl, '$(\'#save\').onclick=async()=>{', '\n};');
  assert.match(click, /rekey\(\);\n\s*const nn=liveNotes\(\)\.length;notes=\[\];rebase\(\);body\(\);savedVer=j\.version;savedSig=sig\(\)/);
  // rebased rows are untouched, so the page's own Save coming back is known by the version and the rows it wrote
  assert.match(cut(tpl, 'SPEC_AGENT_V2.onData=d=>{', '\n  };'), /const mine=!untouched\(\)\|\|\(savedSig!=null&&d\.version===savedVer&&diskRows\(d\)===JSON\.stringify\(finalRows\(\)\)\);/);
});

test('a phone\'s footer keeps the buttons on one row, and the 中文 note joins its sentences without a space', () => {
  const phone = cut(tpl, '@media (max-width:600px){footer{', '\n');
  assert.match(phone, /footer \.acts\{flex:1 1 100%;flex-wrap:wrap;gap:6px\}/); assert.match(phone, /footer \.why\{display:none\}/);
  assert.match(phone, /footer \.acts \.btn\{flex:1 1 0;min-width:0;/);
  // the note under the table: the reason, then what to do with the edits
  const zh = new Function(`${cut(tpl, 'const I18N=', '\nlet L=')}; return I18N.zh;`)() as Record<string, any>;
  const foot = (L: string, T: (k: string) => string | null, D: object, protocol: string) => { const el = { textContent: '' }, any: any = new Proxy(function () {}, { get: () => any, set: () => true, apply: () => any });
    new Function('D', 'T', 'L', 'ZH', 'REVIEW', 'PLAT', '$', 'md', 'document', 'esc', 'location', 'localStorage', 'cbWhenZ', `${cut(tpl, 'const CANSAVE=', '\nlet wide=')}; header();`)({ platform: 'android', title: 'Demo', rows: [], spec_files: [], ...D }, T, L, {}, true, {}, (q: string) => q === '#foot' ? el : any, () => '', any, String, { protocol }, { getItem: () => '' }, () => '12-29 14:02');
    return el.textContent; };
  const tz = (k: string) => typeof zh[k] === 'string' ? zh[k] : null;
  assert.match(foot('en', () => null, { save: true }, 'file:'), /no server to save to\. Open the table from the pages server \(node scripts\/pages\.ts\) to save\. Copy decisions hands them to the agent\.$/);
  const z = foot('zh', tz, { save: true }, 'file:');
  // (with no 中文 copy of the table, the sentence that says so follows the same way)
  assert.ok(z.endsWith(zh.noSave + zh.footNoSaveEnd + zh.noZh), z); assert.doesNotMatch(z, /。 /);
  // served: the note describes the Save this page has; on the hub, where the table goes and how it comes back
  assert.match(foot('en', () => null, { save: true }, 'http:'), /^Edits and new-case notes are kept in this browser until you save\. Save writes the approved CSV/);
  assert.match(foot('en', () => null, { save: true, hub: true, hub_state: { hub: true, saves: [] } }, 'http:'), /These are the hub's pages: Save writes the approved table on the hub.*each working computer takes it the next time it syncs/);
  assert.ok(foot('zh', tz, { save: true, hub: true }, 'http:').startsWith(zh.footHub));
  assert.doesNotMatch(foot('en', () => null, { save: true, hub: true }, 'http:') + foot('en', () => null, { save: true, remote: true }, 'http:'), /cannot save/);
});
