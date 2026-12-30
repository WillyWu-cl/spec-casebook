// Answers to a table's Open questions (scripts/lib/questions.ts, POST /answers of scripts/review.ts): anyone may save
// them (user, 2026-12-28), an answer somebody else changed meanwhile is not replaced, and on the hub they go to the
// hub's own inbox, which is merged with question-answers.json. Tried on a copy of the scripts with a home of its own.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const repo = join(import.meta.dirname, '..', '..');
const COLS = ['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes'];
const REQ = '# Demo\n\n## Open questions\n- Q-1 Does the sheet close on a tap outside? Assumption: it does (R-1, TC-001).\n- Q-2 [PM] Is the limit 10 or 20? Assumption: 10 (R-2).\n';

// a checkout in <home>/<folder> with one approved table; `hub` marks that home's computer as the hub of that folder
function checkout(hub: boolean) {
  const home = realpathSync(mkdtempSync(join(tmpdir(), 'answers-'))), root = join(home, 'spec-agent-v2-hub'), dir = join(root, 'library', 'zz', 'demo', 'android');
  mkdirSync(root); mkdirSync(join(home, '.spec-agent-v2'));
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true }); cpSync(join(repo, 'templates'), join(root, 'templates'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json')); symlinkSync(join(repo, 'node_modules'), join(root, 'node_modules'));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'cases.csv'), [COLS, ['TC-001', 'S', 'App open', 'Tap', 'Opens', 'P1', 'PM', '']].map(r => r.join(',')).join('\n') + '\n');
  writeFileSync(join(dir, 'requirements.md'), REQ);
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ feature: 'zz/demo', platform: 'android', title: 'Demo', version: 1, approved_at: '2026-12-01T00:00:00Z', draft: 'd1', spec_files: [], spec_set_sha256: 'x', cases: 1, history: [] }));
  writeFileSync(join(home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
  writeFileSync(join(root, 'hub.json'), JSON.stringify({ address: 'http://127.0.0.1:9/', folder: 'spec-agent-v2-hub' }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_SETTINGS: '', SPEC_AGENT_V2_HUB_FILE: '' };
  return { home, root, env, lib: join(root, 'library', 'zz', 'demo', 'question-answers.json'), inbox: join(home, '.spec-agent-v2', 'answers', 'zz', 'demo.json') };
}
const settings = (c: ReturnType<typeof checkout>, hub: boolean) => writeFileSync(join(c.home, '.spec-agent-v2', 'settings.json'), JSON.stringify({ hub: { on: hub } }));
const lib2 = (c: ReturnType<typeof checkout>, f: string) => spawnSync(process.execPath, ['--input-type=module', '-e', f], { cwd: c.root, env: c.env, encoding: 'utf8' });
async function served(c: ReturnType<typeof checkout>, f: (at: string) => Promise<void>) {
  const port = 4700 + Math.floor(Math.random() * 150);   // below 5060: fetch refuses the SIP ports
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'review.ts'), 'zz/demo', 'android', '--port', String(port)], { stdio: ['ignore', 'pipe', 'inherit'], env: c.env });
  try {
    const at = await new Promise<string>((ok, no) => { let out = ''; proc.stdout.on('data', b => { out += b; const m = out.match(/http:\/\/127\.0\.0\.1:\d+/); if (m) ok(m[0]); }); proc.on('exit', () => no(new Error('review.ts ended'))); });
    await f(at);
  } finally { proc.kill(); rmSync(c.home, { recursive: true, force: true }); }
}
const post = async (at: string, body: unknown, type = 'application/json') => { const r = await fetch(`${at}/answers`, { method: 'POST', headers: { 'content-type': type }, body: typeof body === 'string' ? body : JSON.stringify(body) }); return { status: r.status, ...(await r.json() as any) }; };
const Q1 = 'Does the sheet close on a tap outside? Assumption: it does (R-1, TC-001).', Q2 = '[PM] Is the limit 10 or 20? Assumption: 10 (R-2).';
const json = (f: string) => JSON.parse(readFileSync(f, 'utf8'));

test('answers: saved, edited, removed; a stale edit is refused; a bad request writes nothing', { timeout: 60_000 }, async () => {
  const c = checkout(false);
  await served(c, async at => {
    assert.equal((await post(at, 'by=x', 'application/x-www-form-urlencoded')).status, 415);
    assert.equal((await post(at, '{"items":"no"}')).status, 400);
    assert.equal((await post(at, JSON.stringify({ items: [{ id: 'Q-1', answer: 'x'.repeat(500_000), question: Q1 }] }))).status, 413);
    assert.equal(existsSync(c.lib), false);

    // Q-9 is not a question of this table; an answer over the limit is not cut
    let r = await post(at, { by: 'Amy', items: [{ id: 'Q-1', answer: 'Yes, it closes', question: 'not the text', base: '' }, { id: 'Q-2', answer: '20', question: Q2, base: '' }, { id: 'Q-9', answer: 'x', question: '' }, { id: 'nope', answer: 'x', question: '' }] });
    assert.equal(r.status, 200); assert.deepEqual([r.conflicts, r.too_long, r.file], [[], [], undefined]);
    assert.deepEqual(Object.keys(json(c.lib)), ['android:Q-1', 'android:Q-2']);   // each platform's answers under its own key
    assert.equal(existsSync(c.inbox), false, 'a working checkout writes the library file');
    assert.deepEqual([r.answers['Q-2'].answer, r.answers['Q-1'].by, r.answers['Q-1'].question], ['20', 'Amy', Q1]);
    r = await post(at, { by: 'Amy', items: [{ id: 'Q-2', answer: 'y'.repeat(4001), question: Q2, base: '20' }] });
    assert.deepEqual([r.too_long, r.answers['Q-2'].answer], [['Q-2'], '20']);

    // Ben's page still shows the first answer; Amy changed it since
    r = await post(at, { by: 'Amy', items: [{ id: 'Q-1', answer: 'Yes, and the draft is kept', question: Q1, base: 'Yes, it closes' }] });
    assert.deepEqual(r.conflicts, []);
    r = await post(at, { by: 'Ben', items: [{ id: 'Q-1', answer: 'No', question: Q1, base: 'Yes, it closes' }] });
    assert.deepEqual(r.conflicts, ['Q-1']); assert.equal(r.answers['Q-1'].answer, 'Yes, and the draft is kept');
    // from what is saved now, his edit goes in; an applied answer that is edited is open again. The file's entry was
    // stamped by a clock that runs ahead: the accepted edit is still the one shown
    const lib = json(c.lib); Object.assign(lib['android:Q-1'], { status: 'done', resolution: 'TC-001 changed', at: new Date(Date.now() + 300_000).toISOString() }); writeFileSync(c.lib, JSON.stringify(lib));
    r = await post(at, { by: 'Ben', items: [{ id: 'Q-1', answer: 'No', question: Q1, base: 'Yes, and the draft is kept' }] });
    assert.deepEqual([r.conflicts, r.answers['Q-1'].answer, r.answers['Q-1'].by, r.answers['Q-1'].status, r.answers['Q-1'].resolution], [[], 'No', 'Ben', 'open', undefined]);
    // emptied: removed, and the removal is kept as an empty entry
    r = await post(at, { by: 'Ben', items: [{ id: 'Q-1', answer: '  ', question: Q1, base: 'No' }] });
    assert.deepEqual(Object.keys(r.answers), ['Q-2']); assert.equal(json(c.lib)['android:Q-1'].answer, '');
    assert.equal((await (await fetch(`${at}/data.json`)).json() as any).answers['Q-2'].answer, '20');

    // a file that cannot be read is left as it is
    const broken = '<<<<<<< HEAD\n' + readFileSync(c.lib, 'utf8');
    writeFileSync(c.lib, broken);
    r = await post(at, { by: 'Ben', items: [{ id: 'Q-2', answer: '10', question: Q2 }] });
    assert.equal(r.status, 500); assert.match(r.error, /cannot be read/); assert.equal(readFileSync(c.lib, 'utf8'), broken);
  });
});

test('answers on the hub: kept in its inbox, merged with the pushed file, folded where the agent works', { timeout: 60_000 }, async () => {
  const c = checkout(true);
  await served(c, async at => {
    // what a working computer pushed: Q-1 answered and applied (an entry from before the platform keys)
    mkdirSync(join(c.root, 'library', 'zz', 'demo'), { recursive: true });
    writeFileSync(c.lib, JSON.stringify({ 'Q-1': { question: Q1, answer: 'Yes', by: 'Amy', at: '2026-12-01T00:00:00.000Z', platform: 'android', status: 'done', resolution: 'TC-001' } }));
    const pushed = readFileSync(c.lib, 'utf8');
    let r = await post(at, { by: 'PM', items: [{ id: 'Q-2', answer: '20', question: Q2, base: '' }] });
    assert.equal(r.status, 200); assert.equal(readFileSync(c.lib, 'utf8'), pushed, 'the pushed file is not written on the hub');
    assert.deepEqual(Object.keys(json(c.inbox)), ['android:Q-2']);
    assert.deepEqual([r.answers['Q-1'].status, r.answers['Q-2'].answer], ['done', '20']);
    // an applied answer edited on the hub: the inbox entry is later, so it shows, open again
    r = await post(at, { by: 'PM', items: [{ id: 'Q-1', answer: 'Yes, with a fade', question: Q1, base: 'Yes' }] });
    assert.deepEqual([r.answers['Q-1'].answer, r.answers['Q-1'].status], ['Yes, with a fade', 'open']);
    // removed on the hub: an empty entry outlasts the pushed copy
    r = await post(at, { by: 'PM', items: [{ id: 'Q-2', answer: '', question: Q2, base: '20' }] });
    assert.deepEqual(Object.keys(r.answers), ['Q-1']); assert.equal(json(c.inbox)['android:Q-2'].answer, '');
    assert.equal(readFileSync(c.lib, 'utf8'), pushed);
    // the agent's command leaves the hub folder's file alone too
    const run = (...more: string[]) => spawnSync(process.execPath, [join(c.root, 'scripts', 'questions.ts'), 'zz/demo', 'android', ...more], { env: c.env, encoding: 'utf8' });
    assert.match(run().stdout, /Q-1 \[open\].*Yes, with a fade/); assert.equal(readFileSync(c.lib, 'utf8'), pushed);

    // the same folder as a working checkout (a computer that has the hub's inbox): the command folds it into the
    // file under the key the file has, times kept
    settings(c, false);
    const out = run();
    assert.equal(out.status, 0, out.stderr); assert.match(out.stdout, /From the hub's pages, now in question-answers\.json: android:Q-1/); assert.match(out.stdout, /Q-1 \[open\].*Yes, with a fade/);
    const lib = json(c.lib); assert.deepEqual(Object.keys(lib), ['Q-1']); assert.equal(lib['Q-1'].at, json(c.inbox)['android:Q-1'].at);
    // marked done there with the same time: the file's entry stands for the inbox entry
    lib['Q-1'].status = 'done'; lib['Q-1'].resolution = 'TC-001 again'; writeFileSync(c.lib, JSON.stringify(lib));
    const d = await (await fetch(`${at}/data.json`)).json() as any;
    assert.deepEqual([d.answers['Q-1'].status, d.answers['Q-1'].resolution], ['done', 'TC-001 again']);
    assert.doesNotMatch(run('--all').stdout, /From the hub/);
  });
});

test('answers: the two platforms and the two stores do not replace each other', { timeout: 60_000 }, () => {
  const c = checkout(false);
  try {
    // Android answers Q-1 on the hub, iOS on a working computer, neither having seen the other's
    const out = lib2(c, `
      import { saveAnswers, readAnswers, foldInbox } from './scripts/lib/questions.ts';
      const item = (a, base = '') => ({ items: [{ id: 'Q-1', answer: a, question: 'q', base }] });
      saveAnswers('zz/demo', 'android', item('android answer'), { inbox: true });
      saveAnswers('zz/demo', 'ios', item('ios answer'), { inbox: false });
      const seen = () => [readAnswers('zz/demo', 'android')['Q-1']?.answer, readAnswers('zz/demo', 'ios')['Q-1']?.answer];
      const before = seen(), folded = foldInbox('zz/demo');
      // removed on the working computer while the hub's inbox still holds it: it stays removed
      saveAnswers('zz/demo', 'android', item('', 'android answer'), { inbox: false });
      console.log(JSON.stringify({ before, folded, after: seen(), again: foldInbox('zz/demo') }));`);
    assert.equal(out.status, 0, out.stderr);
    assert.deepEqual(JSON.parse(out.stdout), { before: ['android answer', 'ios answer'], folded: ['android:Q-1'], after: [null, 'ios answer'], again: [] });
  } finally { rmSync(c.home, { recursive: true, force: true }); }
});

test('answers through the pages server: the hub takes them from anyone, apart from the table\'s Save, and a working computer fetches them', { timeout: 90_000 }, async () => {
  const c = checkout(true), port = 4860 + Math.floor(Math.random() * 100);
  writeFileSync(join(c.root, 'hub.json'), JSON.stringify({ address: `http://127.0.0.1:${port}/`, folder: 'spec-agent-v2-hub' }));
  const env = { ...c.env, SPEC_AGENT_V2_NO_HUB: '', SPEC_AGENT_V2_SUPERVISED: '0', SPEC_AGENT_V2_HUB_SERVE: '1' };
  const proc = spawn(process.execPath, [join(c.root, 'scripts', 'pages.ts'), '--hub', '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'], env, cwd: c.root });
  try {
    await new Promise<void>((ok, no) => { let out = ''; const on = (b: Buffer) => { out += b; if (/Spec Agent v2 pages: http/.test(out)) ok(); }; proc.stdout.on('data', on); proc.stderr.on('data', on); proc.on('exit', () => no(new Error('pages.ts ended: ' + out))); });
    const B = `http://127.0.0.1:${port}`, T = `${B}/zz/demo/android/cases`;
    const send = async (path: string, body: unknown, type = 'application/json') => { const r = await fetch(`${T}/${path}`, { method: 'POST', headers: { 'content-type': type }, body: JSON.stringify(body) }); return { status: r.status, ...(await r.json().catch(() => ({})) as any) }; };
    // (the table's Save is taken on the hub too since 2026-12-29, hub-saves.test.ts; a body that is no Save is refused as one)
    assert.equal((await send('save', { rows: 'none' })).status, 400); assert.equal((await send('save', { rows: [] }, 'text/plain')).status, 415);
    assert.equal((await send('answers', { items: [] }, 'text/plain')).status, 415);
    assert.equal((await send('answers', { items: [{ id: 'Q-1', answer: 'x'.repeat(450_000), question: Q1 }] })).status, 413);
    const r = await send('answers', { by: 'PM', items: [{ id: 'Q-2', answer: '20', question: Q2, base: '' }] });
    assert.deepEqual([r.status, r.answers['Q-2'].answer], [200, '20']);
    assert.equal(existsSync(c.lib), false); assert.deepEqual(Object.keys(json(c.inbox)), ['android:Q-2']);
    assert.equal((await (await fetch(`${B}/__answers`)).json() as any)['zz/demo']['android:Q-2'].answer, '20');
    assert.doesNotMatch(await (await fetch(`${T}/`)).text(), /"save":false|save_off/);   // nothing on the hub's page says it cannot save

    // another computer: its own home, the same hub named
    const worker = realpathSync(mkdtempSync(join(tmpdir(), 'answers-w-')));
    try {
      const got = spawnSync(process.execPath, ['--input-type=module', '-e', `import { fetchHubAnswers } from './scripts/lib/hub.ts'; console.log(JSON.stringify(await fetchHubAnswers()));`], { cwd: c.root, env: { ...env, HOME: worker, USERPROFILE: worker, SPEC_AGENT_V2_HUB_FILE: join(c.root, 'hub.json') }, encoding: 'utf8' });
      assert.equal(got.status, 0, got.stderr); assert.deepEqual(JSON.parse(got.stdout), { ok: true, changed: ['zz/demo'] });
      assert.equal(json(join(worker, '.spec-agent-v2', 'answers', 'zz', 'demo.json'))['android:Q-2'].answer, '20');
    } finally { rmSync(worker, { recursive: true, force: true }); }
  } finally { proc.kill(); await new Promise(ok => { proc.on('exit', ok); setTimeout(ok, 3000); }); rmSync(c.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); }
});
