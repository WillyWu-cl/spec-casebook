// Serve the review page for a draft (or for the approved table) and save the reviewed result.
// Usage: node scripts/review.ts <product>/<feature> <ios|android|pc|mac> [--draft <id>] [--port 4387] [--lan]
// Without --draft the approved table itself is opened for editing; saving creates a new version.
// --lan binds 0.0.0.0 so other computers on the network can open the page (no auth). Save is accepted from any
// computer that has the page open (user, 2026-12-29: 「save should be made to work on any computer like the pm
// question save」), as answers to Open questions are (user, 2026-12-28); a Save from another computer is recorded
// under the name its reader typed, never as the owner's. On the hub the table is saved in the hub's folder and the
// working computers fetch it (scripts/pages.ts journals it; lib/hub-saves.ts). Served through scripts/pages.ts, each row links to the
// coverage page, which shows where in the spec the case comes from.
// Save writes library/<product>/<feature>/<platform>/cases.csv (the approved table), archives the previous
// version under history/, updates manifest.json, and regenerates cases.xlsx and cases.html.
// New-case notes (+ Add case opens a free-text box, user 2026-10-28) are not rows: Save appends them to
// library/<product>/<feature>/<platform>/new-case-notes.json with status "open", and the agent turns them into rows in the next
// draft (skill: "New-case notes").
// Open questions (user, 2026-11-04): the page lists the Open questions of requirements.md in a panel above the table and
// marks the rows they touch; answers go to library/<product>/<feature>/question-answers.json through POST /answers
// (scripts/lib/questions.ts), separate from Save, and the agent applies them (skill: "Question answers").
// A Save names what the page was built from (2026-12-21): the approved version of that moment and a hash of the rows
// file (the draft's or the table's). When either moved on, nothing is written and the page says so (409).
// GET /data.json is what the page shows, for an open page with no unsaved edits to take in place (scripts/pages.ts).
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { join, relative, sep } from 'node:path';
import { COLUMNS, ROOT, arg, assertIds, draftsDir, readManifest, readTable, stamp, tableDir, writeJson, writeTable, type Manifest } from './lib/library.ts';
import { renderPage } from './lib/render.ts';
import { readZhCopy } from './lib/zh.ts';
import { exportTable } from './lib/exporter.ts';
import { writeFeatureIndex } from './lib/feature-index.ts';
import { autoLink } from './lib/roadmap-links.ts';
import { inHubFolder, kickPush } from './lib/hub.ts';
import { ANSWER_MAX, isPmQuestion, parseQuestions, readAnswers, readQuestionsZh, readSettled, saveAnswers } from './lib/questions.ts';
import { atThisComputer, crossSite, sentAsJson, writerName } from './lib/local.ts';
import { pmStatus } from './lib/pm-questions.ts';
import { filedQuestions } from './lib/boards.ts';

const [feature, platform] = process.argv.slice(2);
assertIds(feature, platform);
const draftArg = arg('draft');
const firstPort = Number(arg('port') ?? 4387);
let port = firstPort;
const lan = process.argv.includes('--lan'), host = lan ? '0.0.0.0' : '127.0.0.1';
const table = tableDir(feature, platform);
let manifest = readManifest(feature, platform);

let draftId: string, draftDir: string | null, rows: Record<string, string>[], spec: any, requirements = '', plan = '';
let previous: Record<string, Record<string, string>> = {};
// Chinese reading copy (lib/zh.ts) and its Open questions copy; Save copies both to the table, never back into the rows.
let zh: Record<string, Record<string, string>> = {};
let qzh: Record<string, string> = {};
// read on every page load, so a draft or table changed on disk shows without restarting the server
function load() {
  manifest = readManifest(feature, platform);
  requirements = ''; plan = '';
  if (draftArg) {
    draftId = draftArg;
    draftDir = join(draftsDir(feature, platform), draftArg);
    if (!existsSync(join(draftDir, 'draft.csv'))) throw new Error(`No draft.csv in ${draftDir}`);
    rows = readTable(join(draftDir, 'draft.csv'));
    spec = JSON.parse(readFileSync(join(draftDir, 'spec.json'), 'utf8'));
    if (existsSync(join(draftDir, 'requirements.md'))) requirements = readFileSync(join(draftDir, 'requirements.md'), 'utf8');
    if (existsSync(join(draftDir, 'update-plan.md'))) plan = readFileSync(join(draftDir, 'update-plan.md'), 'utf8');
  } else {
    if (!manifest) throw new Error(`No approved table for ${feature} / ${platform}; pass --draft <id>.`);
    draftId ??= `edit-${stamp()}`;
    draftDir = null;
    rows = readTable(join(table, 'cases.csv'));
    spec = { title: manifest.title, spec_folder: manifest.spec_folder, spec_files: manifest.spec_files, spec_set_sha256: manifest.spec_set_sha256 };
    if (existsSync(join(table, 'requirements.md'))) requirements = readFileSync(join(table, 'requirements.md'), 'utf8');
  }
  zh = readZhCopy(draftDir ? join(draftDir, 'draft.zh-Hant.csv') : join(table, 'cases.zh-Hant.csv'), rows);   // stale rows show English
  qzh = readQuestionsZh(draftDir ?? table);
  previous = {};
  if (manifest && existsSync(join(table, 'cases.csv'))) for (const r of readTable(join(table, 'cases.csv'))) previous[r.ID] = r;
}
load();

// Which rows the page is built from (the draft's, or the approved table's), as a short hash of the file. A Save says
// which it started from and which version was approved then; when either moved on since, it is refused instead of
// writing the older rows over the newer table (user, 2026-12-18: the page had no such check).
const rowsFile = () => draftDir ? join(draftDir, 'draft.csv') : join(table, 'cases.csv');
const srcNow = () => { try { return createHash('sha1').update(readFileSync(rowsFile())).digest('hex').slice(0, 16); } catch { return ''; } };
// A draft is 「saved as version N」 only while its rows are still the ones that were approved (2026-12-29: the draft's id
// alone was looked at, so a draft revised on disk after its Save opened with Save off, saying its rows were saved).
// A Save keeps the hash of the draft's rows file in manifest.json (draft_src; a Save never rewrites draft.csv). It
// travels in git, so it is taken with CRLF folded to LF: a checkout that converts line ends has other bytes in
// draft.csv and would read every approved draft as not saved.
const draftSrcNow = () => { try { return createHash('sha1').update(readFileSync(rowsFile(), 'utf8').replace(/\r\n/g, '\n')).digest('hex').slice(0, 16); } catch { return ''; } };
// A manifest from before that has no hash (every table saved before 2026-12-29): then the draft is the approved one
// only while its rows, less the ones it marks removed, are the approved table's. A draft approved with edits made on
// the page then offers Save again, which writes the same version: the smaller error.
const tidy = (list: Record<string, string>[]) => JSON.stringify(list.map(r => COLUMNS.map(c => String(r[c] ?? '').trim())));
const draftIsTable = () => { try { return tidy(rows.filter(r => r.Change !== 'removed')) === tidy(readTable(join(table, 'cases.csv'))); } catch { return false; } };
const approvedAsIs = () => !!draftArg && manifest?.draft === draftId && (manifest.draft_src ? manifest.draft_src === draftSrcNow() : draftIsTable());
// save: every reader of a served page may save (2026-12-29); only a copy opened as a file from disk cannot, which
// the page sees for itself. remote: this reader is on another computer, so the page asks for a name to save under
// (pages.ts adds it, and whether this is the hub, for the pages it serves).
const pageData = (here: boolean) => ({
  mode: 'review' as const, save: true, ...(here ? {} : { remote: true }), src: srcNow(), feature, platform, title: spec.title ?? feature, draft: draftId,
  based_on_version: manifest?.version ?? null, version: manifest?.version ?? null, approved_at: manifest?.approved_at ?? null,
  saved_from_draft: approvedAsIs(),
  spec_files: spec.spec_files, rows, previous: draftArg ? previous : {}, requirements, update_plan: plan, zh,
  questions: parseQuestions(requirements).map(q => isPmQuestion(q) ? { ...q, kc: pmStatus(table, q) } : q),
  answers: readAnswers(feature, platform), answer_max: ANSWER_MAX, questions_zh: qzh, question_bugs: filedQuestions(feature, platform), question_settled: draftDir ? {} : readSettled(table),
});
const page = (here: boolean) => renderPage(pageData(here));

type Note = { id: string; section: string; text: string; at?: string };
class Stale extends Error { rows_changed: boolean; version: number | null; constructor(m: string, rows_changed: boolean, version: number | null) { super(m); this.rows_changed = rows_changed; this.version = version; } }
// `by`: who saves, when it is not the owner at this computer (another computer, or anyone on the hub): kept in the
// manifest (approved_by) and the decisions log, and absent for the owner's own Save as it always was.
async function save(body: { rows: Record<string, string>[]; decisions: unknown[]; summary: string; notes?: Note[]; base?: { version: number | null; src: string } }, by = '') {
  const current = readManifest(feature, platform);
  // a page from before this check sends no base and saves as it always did
  if (body.base) {
    const now = current?.version ?? null, rowsChanged = !!body.base.src && body.base.src !== srcNow();
    if (rowsChanged) throw new Stale(draftDir ? 'This draft\'s cases changed on disk after these edits were started, so saving would put the older rows over them.' : 'The approved table changed on disk after these edits were started, so saving would put the older rows over it.', true, now);
    if (body.base.version !== now) throw new Stale(`The approved table is version ${now ?? 'none'} now; it was ${body.base.version ?? 'none'} when this page was opened. Reload to see it, then save.`, false, now);
  }
  // The same version is written again only by the same writer going on with the same draft or working copy
  // (2026-12-29: now that any reader can save, three people's Saves through one page all became 「version 2」, each
  // replacing the one before with no copy in history/ and the earlier name gone). Another writer makes the next version.
  const sameDraft = current?.draft === draftId && (current.approved_by ?? '') === by;
  const version = current ? (sameDraft ? current.version : current.version + 1) : 1;
  const history = current?.history ?? [];
  if (current && !sameDraft && existsSync(join(table, 'cases.csv'))) {
    mkdirSync(join(table, 'history'), { recursive: true });
    copyFileSync(join(table, 'cases.csv'), join(table, 'history', `v${current.version}.csv`));
    if (existsSync(join(table, 'requirements.md'))) copyFileSync(join(table, 'requirements.md'), join(table, 'history', `v${current.version}-requirements.md`));
  }
  const clean = body.rows.map(r => Object.fromEntries(COLUMNS.map(c => [c, String(r[c] ?? '').trim()])));
  writeTable(join(table, 'cases.csv'), COLUMNS, clean);
  if (draftDir && existsSync(join(draftDir, 'requirements.md'))) copyFileSync(join(draftDir, 'requirements.md'), join(table, 'requirements.md'));
  // the control trace (REQ-038) goes with the table, so coverage-page.ts reads the approved one
  if (draftDir && existsSync(join(draftDir, 'control-trace.json'))) copyFileSync(join(draftDir, 'control-trace.json'), join(table, 'control-trace.json'));
  // the Chinese reading copy goes along too; rows edited on the page show their English as newer in 中文 mode
  if (draftDir && existsSync(join(draftDir, 'draft.zh-Hant.csv'))) copyFileSync(join(draftDir, 'draft.zh-Hant.csv'), join(table, 'cases.zh-Hant.csv'));
  // with its row fingerprints (scripts/zh-copy.ts); a copy without them must not inherit the old copy's
  if (draftDir && existsSync(join(draftDir, 'draft.zh-Hant.csv'))) {
    if (existsSync(join(draftDir, 'draft.zh-Hant.prints.json'))) copyFileSync(join(draftDir, 'draft.zh-Hant.prints.json'), join(table, 'cases.zh-Hant.prints.json'));
    else rmSync(join(table, 'cases.zh-Hant.prints.json'), { force: true });
  }
  if (draftDir && existsSync(join(draftDir, 'questions.zh-Hant.json'))) copyFileSync(join(draftDir, 'questions.zh-Hant.json'), join(table, 'questions.zh-Hant.json'));
  const now = new Date().toISOString();
  const entry = { version, approved_at: now, ...(by ? { approved_by: by } : {}), spec_set_sha256: spec.spec_set_sha256, draft: draftId, cases: clean.length, csv: 'cases.csv', requirements: 'requirements.md' };
  const hist = history.filter(h => h.version !== version).map(h => ({ ...h, csv: `history/v${h.version}.csv`, requirements: `history/v${h.version}-requirements.md` }));
  const m: Manifest = { feature, platform, title: spec.title ?? current?.title ?? feature, version, approved_at: now, ...(by ? { approved_by: by } : {}), draft: draftId, ...(draftDir ? { draft_src: draftSrcNow() } : {}),
    spec_folder: spec.spec_folder ?? current?.spec_folder, spec_files: spec.spec_files, spec_set_sha256: spec.spec_set_sha256, cases: clean.length, history: [...hist, entry] };
  writeJson(join(table, 'manifest.json'), m);
  const logDir = draftDir ?? join(table, 'history');
  const notes = (body.notes ?? []).filter(n => n.text?.trim());
  writeJson(join(logDir, draftDir ? 'decisions.json' : `${draftId}-decisions.json`), { saved_at: now, ...(by ? { saved_by: by } : {}), version, decisions: body.decisions, summary: body.summary, notes });
  const notesFile = join(table, 'new-case-notes.json');
  if (notes.length) {
    const old = existsSync(notesFile) ? JSON.parse(readFileSync(notesFile, 'utf8')) : { notes: [] };
    old.notes.push(...notes.map(n => ({ ...n, text: n.text.trim(), saved_at: now, ...(by ? { saved_by: by } : {}), saved_with: `v${version}`, draft: draftId, status: 'open' })));
    writeJson(notesFile, old);
  }
  const out = await exportTable(feature, platform);
  writeFeatureIndex(feature);
  // the Dashboard places the table by its roadmap entry: written here when it has none (a failure never loses a Save)
  try { const l = autoLink(feature, platform); if (l) console.log(`Linked to the roadmap: ${l.version} 「${l.items.join('」, 「')}」`); } catch (e) { console.error(`Roadmap link not written: ${(e as Error).message}`); }
  return { ...out, version, src: srcNow(), cases: clean.length, csv: join(table, 'cases.csv'), notes: notes.length, notes_file: notes.length ? notesFile : '' };
}

const ANSWERS_BODY_MAX = 400_000, SAVE_BODY_MAX = 24_000_000;
// What a Save must be before anything is written (2026-12-29: only `rows` being a list was checked, so a body whose
// notes were not text stopped the Save after cases.csv and manifest.json were replaced, a half table that the hub then
// journaled for every computer). Returns why it is not one, or ''.
const isRec = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
function notASave(b: any, needBase: boolean): string {
  if (!isRec(b) || !Array.isArray(b.rows)) return 'No rows in the request.';
  if (b.rows.length > 20_000) return 'Too many rows to save at once.';
  for (const r of b.rows) if (!isRec(r) || typeof r.ID !== 'string' || !r.ID.trim() || Object.values(r).some(v => v !== null && typeof v === 'object')) return 'A row of the request is not a case (each has an ID and text fields).';
  if (b.decisions !== undefined && !Array.isArray(b.decisions)) return 'The decisions of the request are not a list.';
  if (b.summary !== undefined && typeof b.summary !== 'string') return 'The summary of the request is not text.';
  if (b.notes !== undefined && (!Array.isArray(b.notes) || b.notes.some((n: any) => !isRec(n) || (n.text !== undefined && typeof n.text !== 'string') || Object.values(n).some(v => v !== null && typeof v === 'object')))) return 'A new-case note of the request is not text.';
  if (b.base !== undefined && (!isRec(b.base) || !(b.base.version === null || Number.isInteger(b.base.version)) || typeof b.base.src !== 'string')) return 'The request does not say which table it started from.';
  // from another computer or on the hub a Save always says what it started from, so it is never put over a newer table unseen
  if (needBase && !b.base) return 'The request does not say which table it started from. Reload the page, then save.';
  return '';
}
const server = createServer(async (req, res) => {
  try {
    const local = atThisComputer(req);   // false too for a reader on another computer whose request pages.ts passed on (lib/local.ts › REMOTE)
    // nothing is written for a page of another site (2026-12-28; lib/local.ts › crossSite): this server answers on its
    // own port too, beside the pages server that passes requests on to it
    if (req.method !== 'GET' && req.method !== 'HEAD' && crossSite(req)) { res.writeHead(403, { 'content-type': 'application/json', connection: 'close' }); res.end(JSON.stringify({ error: 'This request came from another site. Use the page itself.' })); return; }
    if (req.method === 'GET' && (req.url === '/' || req.url?.startsWith('/?'))) {
      load(); res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(page(local)); return;
    }
    // what the page shows, for a page that is open: with no unsaved edits it takes this in place (scripts/pages.ts › __check)
    if (req.method === 'GET' && req.url?.startsWith('/data.json')) {
      load(); res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(pageData(local))); return;
    }
    if (req.method === 'POST' && req.url === '/save') {
      if (!sentAsJson(req)) { res.writeHead(415, { 'content-type': 'application/json', connection: 'close' }); res.end(JSON.stringify({ error: 'A Save is sent as JSON.' })); return; }   // as the page sends it; a form on another site cannot
      // counted as it arrives (2026-12-29: a body sent in chunks names no length, and one of any size was read whole);
      // read to the end even when it is too long, as for answers below
      const parts: Buffer[] = []; let size = 0;
      for await (const c of req) { size += (c as Buffer).length; if (size <= SAVE_BODY_MAX) parts.push(c as Buffer); }
      if (size > SAVE_BODY_MAX) { res.writeHead(413, { 'content-type': 'application/json', connection: 'close' }); res.end(JSON.stringify({ error: 'This is too long to save at once.' })); return; }
      const raw = Buffer.concat(parts).toString('utf8'); // decode once: a 「 split across chunks became U+FFFD
      let result: Awaited<ReturnType<typeof save>>, sent: any;
      try { sent = JSON.parse(raw); } catch { sent = null; }
      const wrong = notASave(sent, !local || inHubFolder());
      if (wrong) { res.writeHead(400, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: wrong })); return; }
      sent.decisions ??= []; sent.summary ??= '';
      // the owner at this computer saves as before, under no name; anyone else under the name typed (2026-12-29)
      const by = writerName(sent.by, local, inHubFolder() ? 'someone at the hub' : '');
      try { result = await save(sent, by); }
      catch (e) { if (!(e instanceof Stale)) throw e; res.writeHead(409, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: e.message, stale: true, rows_changed: e.rows_changed, version: e.version })); return; }
      kickPush({ scope: process.argv[2], tier: 'light' });   // the saved table reaches the hub now, not at the next hourly push
      console.log(`Saved version ${result.version}${by ? ` (by ${by})` : ''}: ${result.cases} cases → ${result.csv}${result.notes ? ` · ${result.notes} new-case notes → ${result.notes_file}` : ''}`);
      // another computer is told where in the repo, not where on this computer's disk
      const shown = (v: unknown) => typeof v === 'string' && v.startsWith(ROOT + sep) && !local ? relative(ROOT, v).split(sep).join('/') : v;
      res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ...Object.fromEntries(Object.entries(result).map(([k, v]) => [k, shown(v)])), ...(inHubFolder() ? { hub: true } : {}) })); return;
    }
    if (req.method === 'POST' && req.url === '/answers') {
      // from any computer (user, 2026-12-28), so the request is checked: JSON only (a form on another site cannot send
      // it), a size limit, and a body of the expected shape
      const bad = (code: number, error: string) => { res.writeHead(code, { 'content-type': 'application/json', connection: 'close' }); res.end(JSON.stringify({ error })); };
      if (!sentAsJson(req)) { bad(415, 'Answers are sent as JSON.'); return; }
      const parts: Buffer[] = []; let size = 0;
      // read to the end even when it is too long: answering while the body still arrives breaks the connection
      // the refusal travels on (seen through pages.ts as a 502)
      for await (const c of req) { size += (c as Buffer).length; if (size <= ANSWERS_BODY_MAX) parts.push(c as Buffer); }
      if (size > ANSWERS_BODY_MAX) { bad(413, 'These answers are too long to save at once.'); return; }
      const raw = Buffer.concat(parts).toString('utf8'); // decode once: a 「 split across chunks became U+FFFD
      let sent: any; try { sent = JSON.parse(raw); } catch { sent = null; }
      if (!sent || typeof sent !== 'object' || !Array.isArray(sent.items)) { bad(400, 'No answers in the request.'); return; }
      load();   // the questions the table has now: an answer is kept for those only
      const result = saveAnswers(feature, platform, sent, { questions: Object.fromEntries(parseQuestions(requirements).map(q => [q.id, q.text])) });
      if (!inHubFolder()) kickPush({ scope: process.argv[2], tier: 'light', gapMs: 60_000 });   // the hub's pages show the answer soon, not at the next hourly push
      console.log(`Saved question answers → ${result.file}${result.conflicts.length ? ` (not ${result.conflicts.join(', ')}: changed by someone else meanwhile)` : ''}`);
      res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ answers: result.answers, conflicts: result.conflicts, too_long: result.too_long, max: ANSWER_MAX })); return;   // not the file's path: any reader gets this
    }
    res.writeHead(404); res.end('Not found');
  } catch (e: any) {
    console.error(e);
    res.writeHead(500, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: String(e?.message ?? e) }));
  }
});
server.on('error', (e: any) => {
  // the next free port, up to 60 above the one asked for (pages.ts asks for 4487; several pages servers share the range)
  if (e.code === 'EADDRINUSE' && port < firstPort + 60) { port++; server.listen(port, host); } else throw e;
});
server.listen(port, host);
server.on('listening', () => {
  console.log(`Review ${feature} / ${platform} (${draftId}): http://127.0.0.1:${port}/  — Ctrl+C to stop`);
  if (!lan) return;
  for (const ifs of Object.values(networkInterfaces())) for (const i of ifs ?? []) if (i.family === 'IPv4' && !i.internal) console.log(`  LAN: http://${i.address}:${port}/`);
  console.log('  Warning: --lan has no auth; anyone on this network can read the page and save the table.');
});
