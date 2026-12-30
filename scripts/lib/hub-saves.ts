// Saves made on the hub's pages, and their way back to the working computers (user, 2026-12-29: 「save it on the hub,
// is it possible to send a https package back or something to the related device to mark them saved?」).
// Every write a page makes is accepted on the hub too and saved at once in the hub's own folder (the table's Save,
// Design's decisions and scope, the Dashboard's and the AT pages' marks), so everyone reading the hub sees it. The hub
// cannot reach a working computer, so the working computers ask, as they do for answers (lib/hub.ts fetchHubAnswers):
//   - THE JOURNAL (hub). pages.ts takes a picture of the files a write may touch before it runs and again after
//     (openSave / journaled), whichever process writes them (review.ts, design-page.ts → design.ts, or pages.ts
//     itself), and keeps what changed as one entry in <state folder>/hub-saves/: each file's path, what it was (a
//     hash), what it is now (the bytes) and its time on the hub. One write at a time, so a change is never put in
//     another write's entry. Entries older than KEEP_DAYS go.
//   - FETCH AND APPLY (working computer; fetchHubSaves, called by `hub.ts push` before it sends and by the pages
//     server every few minutes). GET /__saves?after=<n> on the hub's address from the committed hub.json (the same
//     passcode rule as answers: a hub that asks other computers for one answers 401 and nothing is fetched). An entry
//     is applied whole or not at all. Per file: already what the hub has → nothing; still what the hub's save started
//     from, or an earlier state of the same file that this checkout knows from the journal → the hub's bytes, with
//     the hub's time (so the next rsync -u sees the two as the same file); a file built from the others (RULES:
//     derived) → the hub's bytes; a file that holds many marks (merge) and differs → only the marks the hub changed
//     are set, each only where this computer still has what the hub had before (a table's AT mark and its job link
//     are one mark per platform, never mixed field by field); a file a later save already settled here → nothing;
//     anything else is this computer's own newer work: a CONFLICT, nothing of the entry is written, it is kept in
//     hub-saves-taken.json for `hub.ts` and the pages to show, tried again at every fetch, and its files are left out
//     of this computer's pushes (conflictPaths) so neither side replaces the other until a person chooses:
//     `hub.ts saves take <id>` (the hub's) or `hub.ts saves keep <id>` (this computer's). A checkout whose table is
//     only an earlier version of the one the hub saved is BEHIND, not ahead: it is told so, and `keep` is refused.
//   - TAKEN IS CHECKED AGAIN (2026-12-29). What a checkout took is not taken for good: git checkout, stash or reset
//     puts the old files back with new times, and the next push would send them over the hub's save. So every fetch
//     (and so every push) looks at the files of the newest save taken per file: back at what it was before the save
//     → applied again; changed to something else → this checkout's own later work, which goes to the hub as before.
//   - A PUSH THAT COULD NOT ASK (hub.ts push). When the hub's journal cannot be read, the files a hub save could own
//     (SAVE_GLOBS, the same files as RULES) stay out of that push; results, screenshots and the rest still go.
//   - THE ACKNOWLEDGEMENT. After a fetch the computer tells the hub what it did with each entry (POST /__saves/ack),
//     kept in hub-saves/acks.json, so the hub's pages say 「taken by N computers / not yet taken / conflict on <name>」
//     (savesView). It only informs: nothing is decided by it.
//   - SAFETY OF THE WAY BACK (unsafe, RULES). A fetched entry writes only the files its kind of save writes (a
//     pattern per kind, all under library/; nothing under at/ or the state folder is written by a page today, so no
//     pattern names them), never through an absolute path, 「..」 or a link, and only bytes whose hash is the one the
//     entry names. The same patterns choose what the hub journals. The address is hub.json's; the transport is the
//     hub's http address on the office network, as for answers.
import { createHash, randomBytes } from 'node:crypto';
import { lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, unlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { STATE_HOME } from './legacy-names.ts';
import { PLATFORMS, ROOT, jsonRowsText } from './library.ts';
import { computerName, hubAddress, hubFolder, isHub, pushMarks } from './hub.ts';

// ---- what each kind of save writes ---------------------------------------------------------------------------------
export type Kind = 'table' | 'design' | 'at-mark' | 'skip' | 'at-source' | 'cs' | 'escape';
/** whole: replaced only where this computer still has what the save started from. derived: built from the others
 *  (Excel and HTML views, the feature's README), replaced. merge: a JSON file of many marks, see patch. */
type Mode = 'whole' | 'derived' | 'merge';
const ID = '[a-z0-9]+(?:-[a-z0-9]+)*', PL = `(?:${PLATFORMS.join('|')})`, NAME = '[\\w][\\w.-]*', T = `^library/${ID}/${ID}`;
const rule = (re: string, mode: Mode): [RegExp, Mode] => [new RegExp(re), mode];
export const RULES: Record<Kind, [RegExp, Mode][]> = {
  // review.ts › save: the table, its history, the draft's (or the working copy's) decisions, the views, the links
  table: [
    rule(`${T}/${PL}/(?:cases\\.csv|manifest\\.json|requirements\\.md|control-trace\\.json|cases\\.zh-Hant\\.csv|cases\\.zh-Hant\\.prints\\.json|questions\\.zh-Hant\\.json|new-case-notes\\.json)$`, 'whole'),
    rule(`${T}/${PL}/cases\\.(?:xlsx|html)$`, 'derived'), rule(`${T}/README\\.md$`, 'derived'), rule(`${T}/release\\.json$`, 'merge'),
    rule(`${T}/${PL}/history/${NAME}\\.(?:csv|md|json)$`, 'whole'), rule(`${T}/${PL}/drafts/${NAME}/decisions\\.json$`, 'whole'),
  ],
  // design.ts scope (design/plan.json of the table and its twin) and decide (a run's design/findings.json)
  design: [rule(`${T}/${PL}/design/${NAME}\\.json$`, 'merge'), rule(`${T}/${PL}/runs/${NAME}/design/findings\\.json$`, 'merge')],
  'at-mark': [rule(`${T}/regression\\.json$`, 'merge')],
  'at-source': [rule(`${T}/at\\.json$`, 'merge')],
  skip: [rule(`^library/${ID}/skipped\\.json$`, 'merge')],
  cs: [rule(`^library/${ID}/cs-corrections\\.json$`, 'merge')],
  escape: [rule(`^library/${ID}/escapes\\.${PL}\\.json$`, 'merge')],
};
// (hasOwn: a kind named 「constructor」 is no kind)
const modeOf = (kind: Kind, path: string): Mode | undefined => (Object.hasOwn(RULES, kind) ? RULES[kind] : []).find(([re]) => re.test(path))?.[1];
/** The same files as rsync patterns (paths from the checkout; * stays inside one folder): what `hub.ts push` holds back
 *  when it could not read the hub's journal first. A pattern added to RULES gets its line here (the test compares). */
export const SAVE_GLOBS = [
  ...['cases.csv', 'manifest.json', 'requirements.md', 'control-trace.json', 'cases.zh-Hant.csv', 'cases.zh-Hant.prints.json', 'questions.zh-Hant.json', 'new-case-notes.json', 'cases.xlsx', 'cases.html',
    'history/*', 'drafts/*/decisions.json', 'design/*.json', 'runs/*/design/findings.json'].map(f => `library/*/*/*/${f}`),
  ...['README.md', 'release.json', 'regression.json', 'at.json'].map(f => `library/*/*/${f}`),
  ...['skipped.json', 'cs-corrections.json', 'escapes.*.json'].map(f => `library/*/${f}`),
];
// a mark that is one decision though it has several fields: a table's AT mark (「in AT」 is the absence of `state`) and
// its job link, one per platform. The hub's change to it is one value, so a computer that decided otherwise the same
// day gets a conflict and never a mix of the two (2026-12-29: 「not AT-capable」 here and Confirm AT on the hub became
// a mark nobody made).
const flatAt = (path: string) => /\/(?:regression|at)\.json$/.test(path) ? 1 : 0;
const MAX_FILE = 32 << 20, MAX_FILES = 400, KEEP_DAYS = 45;
const TEXT = /\.(?:csv|json|md|html|txt)$/;
// a text file's hash with CRLF folded to LF: a checkout that converts line ends still holds 「the same file」
const sha = (path: string, bytes: Buffer) => createHash('sha1').update(TEXT.test(path) ? bytes.toString('utf8').replace(/\r\n/g, '\n') : bytes).digest('hex');
const sameDir = (a: string, b: string) => { try { return realpathSync(a) === realpathSync(b); } catch { return a === b; } };
const readJson = (f: string): any => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return undefined; } };
const writeAtomic = (f: string, text: string | Buffer) => { mkdirSync(dirname(f), { recursive: true }); const t = `${f}.${process.pid}.tmp`; writeFileSync(t, text); renameSync(t, f); };

// ---- one mark of many: the difference between two JSON files, and setting it in a third ---------------------------
// A path leads to what changed: object keys, an array's element known by its id / title / key / code / name
// ({ by, id }), or a plain value's presence in a list ({ el }). `was` / `now` are left out where there was / is nothing.
// A list or group of marks that is new on the hub, or gone there, is told mark by mark too (as if it had been empty,
// or were left empty), so a computer whose own list holds other marks keeps them; `tidy` then removes what is left
// empty. A key that starts with _ (a file's note to its reader) never makes a conflict: this computer's stands.
type Seg = string | { by: string; id: string } | { el: unknown };
export type Op = { p: Seg[]; was?: unknown; now?: unknown; tidy?: true };
const emptyLike = (x: unknown) => Array.isArray(x) ? [] : {}, holds = (x: unknown) => Array.isArray(x) ? x.length > 0 : isObj(x) && Object.keys(x).length > 0;
const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const canon = (x: unknown): string => Array.isArray(x) ? `[${x.map(canon).join(',')}]` : isObj(x) ? `{${Object.keys(x).sort().map(k => `${JSON.stringify(k)}:${canon(x[k])}`).join(',')}}` : JSON.stringify(x) ?? 'null';
const same = (a: unknown, b: unknown) => canon(a) === canon(b);
const plainList = (l: unknown[]) => l.every(x => x === null || typeof x !== 'object') && new Set(l.map(canon)).size === l.length;
const idField = (...lists: unknown[][]) => ['id', 'title', 'key', 'code', 'name'].find(k => lists.every(l => { const seen = new Set<unknown>(); return l.every(x => isObj(x) && typeof x[k] === 'string' && !seen.has(x[k]) && !!seen.add(x[k])); }));
// an order that set-wise changes explain: what stayed keeps its order and what is new comes last, or both are sorted
const orderKept = (a: string[], b: string[]) => { const inA = new Set(a), inB = new Set(b), stay = a.filter(x => inB.has(x)), add = b.filter(x => !inA.has(x)), sorted = (l: string[]) => l.every((x, i) => !i || l[i - 1] <= x);
  return canon([...stay, ...add]) === canon(b) || (sorted(a) && sorted(b)); };
/** `flat`: how many keys deep a mark is one value (flatAt); 0: every field is its own. */
export function diff(a: unknown, b: unknown, p: Seg[] = [], out: Op[] = [], flat = 0): Op[] {
  if (same(a, b)) return out;
  if (isObj(a) && isObj(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (flat && p.length + 1 >= flat) { if (!same(a[k], b[k]) || (k in a) !== (k in b)) out.push({ p: [...p, k], ...(k in a ? { was: a[k] } : {}), ...(k in b ? { now: b[k] } : {}) }); }
      else if (k in a && k in b) diff(a[k], b[k], [...p, k], out);
      else if (k in b && holds(b[k])) diff(emptyLike(b[k]), b[k], [...p, k], out);
      else if (k in a && holds(a[k])) { diff(a[k], emptyLike(a[k]), [...p, k], out); out.push({ p: [...p, k], tidy: true }); }
      else out.push({ p: [...p, k], ...(k in a ? { was: a[k] } : {}), ...(k in b ? { now: b[k] } : {}) });
    }
    return out;
  }
  if (Array.isArray(a) && Array.isArray(b) && p.length && (a.length || b.length)) {
    if (plainList(a) && plainList(b) && orderKept(a.map(canon), b.map(canon))) {
      const inA = new Set(a.map(canon)), inB = new Set(b.map(canon));
      for (const x of a) if (!inB.has(canon(x))) out.push({ p: [...p, { el: x }], was: true });
      for (const x of b) if (!inA.has(canon(x))) out.push({ p: [...p, { el: x }], now: true });
      return out;
    }
    const by = idField(a, b), ids = (l: unknown[]) => l.map(x => String((x as Record<string, unknown>)[by!]));
    if (by && orderKept(ids(a), ids(b))) {
      const A = new Map(a.map(x => [(x as any)[by], x])), B = new Map(b.map(x => [(x as any)[by], x]));
      for (const [id, x] of A) if (B.has(id)) diff(x, B.get(id), [...p, { by, id }], out); else out.push({ p: [...p, { by, id }], was: x });
      for (const [id, x] of B) if (!A.has(id)) out.push({ p: [...p, { by, id }], now: x });
      return out;
    }
  }
  out.push({ p, was: a, now: b });
  return out;
}
const NONE = Symbol('nothing there');
const BAD_KEY = new Set(['__proto__', 'constructor', 'prototype']);
const step = (node: unknown, s: Seg): unknown => typeof s === 'string' ? (isObj(node) && Object.hasOwn(node, s) ? node[s] : NONE)
  : 'by' in s ? (Array.isArray(node) ? node.find(x => isObj(x) && x[s.by] === s.id) ?? NONE : NONE) : NONE;
function put(node: unknown, s: Seg, v: unknown): boolean {
  if (typeof s === 'string') { if (!isObj(node)) return false; if (v === NONE) delete node[s]; else node[s] = v; return true; }
  if (!('by' in s) || !Array.isArray(node)) return false;
  const i = node.findIndex(x => isObj(x) && x[s.by] === s.id);
  if (v === NONE) { if (i >= 0) node.splice(i, 1); } else if (i >= 0) node[i] = v; else node.push(v);
  return true;
}
const shown = (p: Seg[]) => p.map(s => typeof s === 'string' ? s : 'by' in s ? s.id : String(s.el)).join(' › ');
/** Set the hub's changes in this computer's copy: each only where the copy still has what the hub had before (or has
 *  the new value already). `force` sets them whatever is there. */
export function patch(root: Record<string, unknown>, ops: Op[], force = false): { value: Record<string, unknown> } | { conflict: string } {
  const doc = structuredClone(root);
  for (const op of ops) {
    const segs = op?.p;
    if (!Array.isArray(segs) || !segs.length || segs.length > 12 || segs.some(s => typeof s === 'string' ? BAD_KEY.has(s) : !isObj(s) || ('by' in s ? typeof s.by !== 'string' || BAD_KEY.has(s.by) || typeof s.id !== 'string' : !('el' in s)))) return { conflict: 'a change that cannot be read' };
    const was = 'was' in op ? op.was : NONE, now = 'now' in op ? op.now : NONE, last = segs.at(-1)!;
    let node: unknown = doc, gone = false;
    for (let i = 0; i < segs.length - 1; i++) {
      let child = step(node, segs[i]);
      if (child === NONE) {
        if (now === NONE) { gone = true; break; }   // what the hub removed is not here either
        if (was !== NONE && !force) return { conflict: shown(segs) };
        const s = segs[i]; child = typeof segs[i + 1] === 'string' ? (typeof s !== 'string' && 'by' in s ? { [s.by]: s.id } : {}) : [];
        if (!put(node, s, child)) return { conflict: shown(segs) };
      }
      node = child;
    }
    if (gone) continue;
    if (typeof last !== 'string' && 'el' in last) {
      if (!Array.isArray(node)) return { conflict: shown(segs) };
      const i = node.findIndex(x => same(x, last.el));
      if (now === NONE) { if (i >= 0) node.splice(i, 1); } else if (i < 0) node.push(last.el);
      continue;
    }
    const cur = step(node, last), eq = (x: unknown, y: unknown) => x === NONE || y === NONE ? x === y : same(x, y);
    if (op.tidy) { if (cur !== NONE && typeof cur === 'object' && cur !== null && !holds(cur)) put(node, last, NONE); continue; }
    if (eq(cur, now)) continue;
    // nothing here where the hub had an empty list: the same thing
    const asWas = eq(cur, was) || (cur === NONE && was !== NONE && typeof was === 'object' && was !== null && !holds(was));
    if (!asWas && !force) { if (typeof last === 'string' && last.startsWith('_') && cur !== NONE) continue; return { conflict: shown(segs) }; }
    if (!put(node, last, now)) return { conflict: shown(segs) };
  }
  return { value: doc };
}
// the shape a JSON file is written in, so a merged file is written as its own script would write it
type Fmt = 'rows' | 0 | 1 | 2;
const text = (o: Record<string, unknown>, fmt: Fmt = 2) => fmt === 'rows' ? jsonRowsText(o) : `${JSON.stringify(o, null, fmt)}\n`;
const fmtOf = (t: string, o: Record<string, unknown>): Fmt => (['rows', 2, 1, 0] as Fmt[]).find(f => text(o, f) === t.replace(/\r\n/g, '\n')) ?? 2;
const marksLeft = (o: Record<string, unknown>) => Object.keys(o).some(k => !k.startsWith('_'));
// A mark that is one decision though it is written as several fields: when a person takes the hub's version of it
// (`hub.ts saves take`), the whole of it is the hub's, not only the fields that save set (2026-12-29: a design item
// ended with the hub's verdict and name beside this computer's own reason). The number of path parts that lead to it.
const wholeAt = (path: string, p: Seg[]): number => /\/design\/findings\.json$/.test(path) && p[0] === 'screens' && p.length > 3 ? 3 : 0;
function takeWhole(path: string, ops: Op[], mine: Record<string, unknown>, hubs: unknown) {
  for (const op of ops) {
    const at = op.p.slice(0, wholeAt(path, op.p)); if (!at.length || !at.every((k): k is string => typeof k === 'string' && !BAD_KEY.has(k))) continue;
    const theirs = at.reduce<unknown>((o, k) => isObj(o) && Object.hasOwn(o, k) ? o[k] : undefined, hubs);
    let o: Record<string, unknown> | undefined = mine;
    for (const k of at.slice(0, -1)) o = o && isObj(o[k]) ? o[k] as Record<string, unknown> : undefined;
    if (!o) continue;
    if (theirs === undefined) delete o[at.at(-1)!]; else o[at.at(-1)!] = structuredClone(theirs);
  }
}

// ---- THE JOURNAL (on the hub) --------------------------------------------------------------------------------------
export type FileChange = { path: string; was: string | null; now: string | null; mtime?: number; data?: string; ops?: Op[]; fmt?: Fmt };
/** `by` and `label` may be read after the write (a table's version and who approved it are in its new manifest). */
export type Meta = { by: string | (() => string); feature?: string; platform?: string; product?: string; label: string | (() => string) };
export type SaveEntry = { id: string; seq: number; at: string; kind: Kind; by: string; feature?: string; platform?: string; product?: string; label: string; files: FileChange[] };
// sums: each file's hash before and after (2026-12-29), so the hub can tell a file a push put back to before a save
type Listed = Omit<SaveEntry, 'files'> & { paths: string[]; sums?: Record<string, [string | null, string | null]> };
type Index = { epoch: string; seq: number; entries: Listed[] };
export const journalDir = (state = STATE_HOME) => join(state, 'hub-saves');
const entryFile = (seq: number, state: string) => join(journalDir(state), `${String(seq).padStart(8, '0')}.json`);
const readIndex = (state: string): Index => { const j = readJson(join(journalDir(state), 'index.json')); return j && typeof j.epoch === 'string' && Array.isArray(j.entries) ? j : { epoch: '', seq: 0, entries: [] }; };

/** The files a kind of save may touch, to look at before and after it: folders (their own files, not what is under
 *  them) and single files, as paths under the checkout. */
export type Scope = { dirs?: string[]; files?: string[] };
export function scopeOf(kind: Kind, x: { feature?: string; platform?: string; draft?: string; product?: string; also?: string[] }, root = ROOT): Scope {
  const f = `library/${x.feature}`, ls = (d: string) => { try { return readdirSync(join(root, d), { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name); } catch { return []; } };
  if (kind === 'table') return { dirs: [`${f}/${x.platform}`, `${f}/${x.platform}/history`, ...(x.draft ? [`${f}/${x.platform}/drafts/${x.draft}`] : [])], files: [`${f}/README.md`, `${f}/release.json`] };
  // the table's own check and the design home that serves it (`also`), every platform (a scope goes to the twin too), every run
  if (kind === 'design') return { dirs: [...new Set([x.feature!, ...(x.also ?? [])])].flatMap(ft => PLATFORMS.flatMap(pl => [`library/${ft}/${pl}/design`, ...ls(`library/${ft}/${pl}/runs`).map(r => `library/${ft}/${pl}/runs/${r}/design`)])) };
  return { files: [kind === 'at-mark' ? `${f}/regression.json` : kind === 'at-source' ? `${f}/at.json` : kind === 'skip' ? `library/${x.product}/skipped.json` : kind === 'cs' ? `library/${x.product}/cs-corrections.json` : `library/${x.product}/escapes.${x.platform}.json`] };
}
type Snap = Map<string, { bytes: Buffer; mtime: number }>;
function snapshot(root: string, kind: Kind, scope: Scope): Snap {
  const out: Snap = new Map();
  const take = (rel: string) => { if (!modeOf(kind, rel)) return; try { const st = lstatSync(join(root, rel)); if (st.isFile() && st.size <= MAX_FILE) out.set(rel, { bytes: readFileSync(join(root, rel)), mtime: st.mtimeMs }); } catch { /* not there */ } };
  for (const f of scope.files ?? []) take(f);
  for (const d of scope.dirs ?? []) for (const e of (() => { try { return readdirSync(join(root, d), { withFileTypes: true }); } catch { return []; } })()) if (e.isFile()) take(`${d}/${e.name}`);
  return out;
}
function changes(kind: Kind, before: Snap, after: Snap): FileChange[] {
  const out: FileChange[] = [];
  for (const path of [...new Set([...before.keys(), ...after.keys()])].sort()) {
    const b = before.get(path), a = after.get(path), was = b ? sha(path, b.bytes) : null, now = a ? sha(path, a.bytes) : null;
    if (was === now) continue;
    const c: FileChange = { path, was, now, ...(a ? { mtime: Math.round(a.mtime), data: a.bytes.toString('base64') } : {}) };
    if (modeOf(kind, path) === 'merge') try {
      const x = b ? JSON.parse(b.bytes.toString('utf8')) : {}, y = a ? JSON.parse(a.bytes.toString('utf8')) : {};
      if (isObj(x) && isObj(y)) { c.ops = diff(x, y, [], [], flatAt(path)); if (a) c.fmt = fmtOf(a.bytes.toString('utf8'), y); }
    } catch { /* not JSON: it travels as a whole file */ }
    out.push(c);
  }
  return out.slice(0, MAX_FILES);
}
function record(kind: Kind, meta: Meta, files: FileChange[], state: string): SaveEntry | null {
  if (!files.length) return null;
  const index = readIndex(state), now = Date.now();
  if (!index.epoch) index.epoch = randomBytes(6).toString('hex');
  const entry: SaveEntry = { id: randomBytes(6).toString('hex'), seq: ++index.seq, at: new Date(now).toISOString(), kind, by: String(typeof meta.by === 'function' ? meta.by() : meta.by).slice(0, 80),
    ...(meta.feature ? { feature: meta.feature } : {}), ...(meta.platform ? { platform: meta.platform } : {}), ...(meta.product ? { product: meta.product } : {}),
    label: String(typeof meta.label === 'function' ? meta.label() : meta.label).slice(0, 160), files };
  writeAtomic(entryFile(entry.seq, state), JSON.stringify(entry));
  const { files: _files, ...head } = entry;
  index.entries.push({ ...head, paths: files.map(f => f.path), sums: Object.fromEntries(files.map(f => [f.path, [f.was, f.now]])) });
  const old = index.entries.filter(e => now - Date.parse(e.at) > KEEP_DAYS * 86_400_000);
  index.entries = index.entries.filter(e => !old.includes(e));
  writeAtomic(join(journalDir(state), 'index.json'), JSON.stringify(index, null, 1));
  for (const e of old) rmSync(entryFile(e.seq, state), { force: true });
  return entry;
}
// one write at a time: what changed between the two pictures is then that write's and nobody else's
let chain: Promise<unknown> = Promise.resolve();
/** Before a write on the hub: wait for the write before it, look at the files. `close()` after it (once) keeps what
 *  changed and returns the entry. `close(false)`: the write said it failed (2026-12-29: a Save that stopped half-way
 *  was journaled as far as it got, and every working computer took the half table): the files are put back as they
 *  were before it and nothing is journaled. A write that never answered is journaled as far as it got after `maxMs`. */
export async function openSave(kind: Kind, meta: Meta, scope: Scope, opt: { root?: string; state?: string; maxMs?: number } = {}): Promise<{ close: (ok?: boolean) => SaveEntry | null }> {
  const root = opt.root ?? ROOT, state = opt.state ?? STATE_HOME;
  let release!: () => void; const mine = new Promise<void>(r => { release = r; }), prev = chain;
  chain = prev.then(() => mine);
  await prev;
  let before: Snap; try { before = snapshot(root, kind, scope); } catch (e) { release(); throw e; }
  let done = false;
  const close = (ok = true): SaveEntry | null => {
    if (done) return null; done = true; clearTimeout(late);
    try {
      const after = snapshot(root, kind, scope);
      if (ok) return record(kind, meta, changes(kind, before, after), state);
      for (const path of new Set([...before.keys(), ...after.keys()])) {
        const b = before.get(path), a = after.get(path);
        if (b && (!a || !a.bytes.equals(b.bytes))) { writeAtomic(join(root, path), b.bytes); const at = new Date(b.mtime); try { utimesSync(join(root, path), at, at); } catch { /* its time is now */ } }
        else if (!b && a) rmSync(join(root, path), { force: true });
      }
      return null;
    }
    catch (e) { console.error(`Hub: a save was not put in the journal (${(e as Error).message}); the working computers get it with their next pull or push instead.`); return null; }
    finally { release(); }
  };
  const late = setTimeout(close, opt.maxMs ?? 5 * 60_000); late.unref();   // an answer that never ends does not hold every later write
  return { close };
}
export async function journaled<R>(kind: Kind, meta: Meta, scope: Scope, write: () => R | Promise<R>, opt: { root?: string; state?: string } = {}): Promise<R> {
  const s = await openSave(kind, meta, scope, opt);
  let ok = false;
  try { const r = await write(); ok = true; return r; } finally { s.close(ok); }
}
/** GET /__saves?after=<seq>: the entries after it, oldest first, a few megabytes at a time. `ids` (GET /__saves?ids=a,b):
 *  those entries instead, for a computer that looks again at ones it has seen (a conflict, a file that went back). */
export function readJournal(after: number, state = STATE_HOME, ids?: string[]): { epoch: string; first: number; max: number; entries: SaveEntry[]; more: boolean } {
  const index = readIndex(state), want = ids && new Set(ids.slice(0, 400)), entries: SaveEntry[] = [];
  const todo = index.entries.filter(e => want ? want.has(e.id) : e.seq > (Number.isFinite(after) ? after : 0)).sort((a, b) => a.seq - b.seq);
  let bytes = 0, more = false;
  for (const e of todo) {
    if (entries.length >= 25 || bytes > (12 << 20)) { more = true; break; }
    let t = ''; try { t = readFileSync(entryFile(e.seq, state), 'utf8'); } catch { continue; }
    try { entries.push(JSON.parse(t)); bytes += t.length; } catch { /* a damaged entry is skipped */ }
  }
  return { epoch: index.epoch, first: index.entries[0]?.seq ?? index.seq + 1, max: index.seq, entries, more };
}

// ---- THE ACKNOWLEDGEMENT -------------------------------------------------------------------------------------------
export type State = 'taken' | 'same' | 'conflict' | 'kept' | 'refused';
const STATES: State[] = ['taken', 'same', 'conflict', 'kept', 'refused'];
type Acks = Record<string, { at: string; from?: string; entries: Record<string, { state: State; why?: string }> }>;
const acksFile = (state: string) => join(journalDir(state), 'acks.json');
/** POST /__saves/ack on the hub: what one computer did with the entries. Only ids the journal has are kept. It is what
 *  the computer says, not proof (anyone who reaches the hub can send one), so: `from` (the sender's address) is kept,
 *  and a name heard from one address is not taken from another within a day (2026-12-29: one request emptied what a
 *  computer had acknowledged); names not heard of for KEEP_DAYS go, and past 200 the one heard of longest ago does. */
export function noteAck(body: unknown, state = STATE_HOME, from = ''): boolean {
  const b = body as { computer?: unknown; entries?: unknown };
  const who = String(b?.computer ?? ''); if (!/^[\w.-]{1,64}$/.test(who) || !isObj(b.entries)) return false;
  const known = new Set(readIndex(state).entries.map(e => e.id)), acks: Acks = readJson(acksFile(state)) ?? {}, mine: Acks[string]['entries'] = {}, now = Date.now();
  for (const [id, v] of Object.entries(b.entries).slice(0, 2000)) if (known.has(id) && isObj(v) && STATES.includes(v.state as State)) mine[id] = { state: v.state as State, ...(v.why ? { why: String(v.why).slice(0, 300) } : {}) };
  const had = Object.hasOwn(acks, who) ? acks[who] : undefined, age = (a: Acks[string]) => now - (Date.parse(a.at) || 0);
  if (had?.from && from && had.from !== from && age(had) < 86_400_000) return false;
  if (had && canon(had.entries) === canon(mine) && age(had) < 86_400_000) return true;   // said already: no file is written, no page is told
  for (const [k, v] of Object.entries(acks)) if (age(v) > KEEP_DAYS * 86_400_000) delete acks[k];
  while (!had && Object.keys(acks).length >= 200) delete acks[Object.entries(acks).sort(([, x], [, y]) => age(y) - age(x))[0][0]];
  acks[who] = { at: new Date(now).toISOString(), ...(from ? { from } : {}), entries: mine };
  writeAtomic(acksFile(state), JSON.stringify(acks, null, 1));
  return true;
}
// a file's hash now, kept while its time and size stay (the pages ask at every load)
const sums = new Map<string, { m: number; size: number; h: string | null }>();
function hashOf(root: string, rel: string): string | null {
  const abs = join(root, rel);
  try { const st = lstatSync(abs); if (!st.isFile()) return null; const k = sums.get(abs); if (k && k.m === st.mtimeMs && k.size === st.size) return k.h;
    const h = sha(rel, readFileSync(abs)); sums.set(abs, { m: st.mtimeMs, size: st.size, h }); return h; } catch { return null; }
}
/** For the hub's pages: each recent save with the computers that took it, have not yet, or kept their own. A computer
 *  is known when it sent files (pushes/) or acknowledged anything; the lists are what the computers reported. A
 *  reason was written on the computer it is about (「this computer's file …」); read on the hub it says 「its file …」.
 *  `replaced`: files of the save (the newest one for that file) that are back at an earlier state on the hub: a push
 *  from a checkout that never took the save put its old file over it (one that cannot ask, or runs older code). */
export type SaveLine = { id: string; at: string; by: string; kind: Kind; label: string; feature?: string; platform?: string; product?: string; taken: string[]; waiting: string[]; conflicts: { computer: string; why: string }[]; replaced?: string[] };
export function savesView(filter: { feature?: string; platform?: string; product?: string; kinds?: Kind[]; limit?: number; days?: number } = {}, opt: { state?: string; folder?: string } = {}): SaveLine[] {
  const state = opt.state ?? STATE_HOME, index = readIndex(state); if (!index.entries.length) return [];
  const acks: Acks = readJson(acksFile(state)) ?? {}, since = Date.now() - (filter.days ?? 14) * 86_400_000, folder = opt.folder ?? hubFolder();
  const computers = [...new Set([...pushMarks(folder).map(m => m.computer), ...Object.keys(acks)])].sort();
  // per file: the newest save of it, and every state the journal knew before that one
  const newest = new Map<string, Listed>(), earlier = new Map<string, Set<string | null>>();
  for (const e of [...index.entries].sort((a, b) => a.seq - b.seq)) for (const [p, [was, now]] of Object.entries(e.sums ?? {})) {
    const old = earlier.get(p) ?? new Set(); const prev = newest.get(p); if (prev) old.add(prev.sums![p][1]); old.add(was); earlier.set(p, old); newest.set(p, e);
  }
  const back = (e: Listed) => Object.entries(e.sums ?? {}).filter(([p, [, now]]) => newest.get(p) === e && modeOf(e.kind, p) === 'whole' && (h => h !== now && earlier.get(p)!.has(h))(hashOf(folder, p))).map(([p]) => p);
  return index.entries.filter(e => Date.parse(e.at) >= since && (!filter.kinds || filter.kinds.includes(e.kind))
    && (!filter.feature || e.feature === filter.feature) && (!filter.platform || !e.platform || e.platform === filter.platform || e.kind === 'design') && (!filter.product || (e.product ?? e.feature?.split('/')[0]) === filter.product))
    .sort((a, b) => b.seq - a.seq).slice(0, filter.limit ?? 5).map(e => {
      const of = (c: string) => acks[c]?.entries[e.id], replaced = back(e);
      return { id: e.id, at: e.at, by: e.by, kind: e.kind, label: e.label, ...(e.feature ? { feature: e.feature } : {}), ...(e.platform ? { platform: e.platform } : {}), ...(e.product ? { product: e.product } : {}),
        taken: computers.filter(c => ['taken', 'same'].includes(of(c)?.state ?? '')), waiting: computers.filter(c => !of(c)),
        conflicts: computers.filter(c => ['conflict', 'kept', 'refused'].includes(of(c)?.state ?? '')).map(c => ({ computer: c, why: of(c)!.state === 'kept' ? 'kept its own' : (of(c)!.why ?? of(c)!.state).replace(/\bthis (?:computer|checkout)'s/g, 'its') })),
        ...(replaced.length ? { replaced } : {}) };
    });
}
/** On the hub: put a save's files back as that save left them (`hub.ts saves restore <id>`), for one a push replaced.
 *  With the time of now, so no checkout's older file is 「newer」 than it again. */
export function restoreSave(id: string, opt: { state?: string; folder?: string } = {}): Applied {
  const state = opt.state ?? STATE_HOME, e = readJournal(0, state, [id]).entries[0];
  if (!e) return { state: 'refused', why: 'the journal has no such save (it keeps 45 days)' };
  const now = Date.now(); for (const f of e.files) f.mtime = now;
  return applyEntry(e, opt.folder ?? hubFolder(), { force: true });
}

// ---- FETCH AND APPLY (on a working computer) -----------------------------------------------------------------------
/** Why a path may not be written, or '' when it may: inside library/ or at/ of the checkout, no 「..」, no link on the way. */
export function unsafe(root: string, rel: unknown): string {
  if (typeof rel !== 'string' || !rel || rel.length > 400 || /[\\\0\n\r]/.test(rel) || rel.startsWith('/') || /^[a-zA-Z]:/.test(rel)) return 'not a path inside the checkout';
  const parts = rel.split('/');
  if (parts.some(p => !p || p === '.' || p === '..')) return 'not a path inside the checkout';
  if (parts[0] !== 'library' && parts[0] !== 'at') return 'outside library/ and at/';
  let p = root;
  for (const [i, part] of parts.entries()) {
    p = join(p, part);
    let st; try { st = lstatSync(p); } catch { break; }   // from here on nothing exists: the folders are made
    if (st.isSymbolicLink()) return 'a link, not a file of the checkout';
    if (i === parts.length - 1 ? !st.isFile() : !st.isDirectory()) return 'not a plain file';
  }
  return '';
}
/** Why what the hub's address answered is not an entry, or '' when it is one: everything applyEntry and the record
 *  read from it has the shape they expect (2026-12-29: one entry with `files` that was no list ended every later fetch). */
export function misshapen(e: unknown): string {
  const x = e as SaveEntry;
  if (!isObj(e) || typeof x.id !== 'string' || !/^[a-f0-9]{6,32}$/.test(x.id) || !Number.isInteger(x.seq) || x.seq < 1) return 'not an entry';
  if (typeof x.kind !== 'string' || !Object.hasOwn(RULES, x.kind)) return 'not a kind of save this checkout knows';
  if (!Array.isArray(x.files) || !x.files.length || x.files.length > MAX_FILES) return 'no list of files';
  for (const f of x.files) if (!isObj(f) || typeof f.path !== 'string' || !(f.was === null || typeof f.was === 'string') || !(f.now === null || typeof f.now === 'string')
    || !(f.data === undefined || typeof f.data === 'string') || !(f.ops === undefined || Array.isArray(f.ops)) || !(f.mtime === undefined || Number.isFinite(f.mtime))) return 'a file of it cannot be read';
  return '';
}
const TMP = '.hubsave.tmp';   // lib/hub.ts leaves *.hubsave.tmp out of every push
const README = /^(library\/[^/]+\/[^/]+)\/README\.md$/;
const opKey = (op: Op) => canon(op?.p);
type Step = { rel: string; abs: string; bytes: Buffer | null; mtime?: number };
/** What this checkout knows from the entries it has seen, for one entry. `settled(path)`: a later save of that file
 *  was taken, found the same or kept here, so this entry has no say over it any more (for a file of many marks: per
 *  mark, `op`). `earlier(path)`: the states that file had in earlier saves this checkout took (never ones it kept its
 *  own against); a file that is one of them went back, and is behind. */
export type Known = { settled?: (path: string, op?: string) => boolean; earlier?: (path: string) => Set<string | null> | undefined };
export type Applied = { state: State; why?: string; files?: string[]; behind?: boolean };
/** Apply one entry to a checkout: every file of it, or none. `force`: the hub's version over whatever is here
 *  (a person chose it: `hub.ts saves take`); the safety checks stay. `dry`: say what would be done, write nothing.
 *  `only`: look at these files of it alone (the ones that went back, when a taken entry is checked again).
 *  `state`: where to note the files being moved in, so a process ended half-way is finished by the next fetch. */
export function applyEntry(e: SaveEntry, root = ROOT, opt: { force?: boolean; dry?: boolean; only?: Set<string>; state?: string } & Known = {}): Applied {
  const bad = misshapen(e); if (bad) return { state: 'refused', why: bad === 'not an entry' || bad === 'no list of files' || bad.startsWith('not a kind') ? 'not an entry this checkout knows how to apply' : bad };
  const steps: Step[] = [], differ: string[] = [], now = Date.now();
  for (const f of e.files) {
    const mode = modeOf(e.kind, f.path);
    if (!mode) return { state: 'refused', why: `${f.path.slice(0, 120)} is not a file a ${e.kind} save writes` };
    // the feature's README is rebuilt by a table's Save: it comes only with that table's own files
    const readme = f.path.match(README); if (readme && !e.files.some(x => x !== f && typeof x.path === 'string' && x.path.startsWith(`${readme[1]}/`))) return { state: 'refused', why: `${f.path} came without the table it belongs to` };
    const off = unsafe(root, f.path); if (off) return { state: 'refused', why: `${f.path}: ${off}` };
    const data = typeof f.data === 'string' ? Buffer.from(f.data, 'base64') : null, abs = join(root, f.path);
    if (f.now !== null && (!data || data.length > MAX_FILE || sha(f.path, data) !== f.now)) return { state: 'refused', why: `${f.path}: its content is not what the entry says` };
    if (opt.only && !opt.only.has(f.path)) continue;
    let cur: Buffer | null = null; try { cur = readFileSync(abs); } catch { /* not here */ }
    const have = cur ? sha(f.path, cur) : null, marks = mode === 'merge' && Array.isArray(f.ops);
    if (have === f.now) continue;
    if (!marks && opt.settled?.(f.path)) continue;
    // a time from the hub is never later than now here: a file dated ahead would be 「newer」 than the hub's for good
    const whole: Step = { rel: f.path, abs, bytes: f.now === null ? null : data, ...(f.mtime ? { mtime: Math.min(f.mtime, now) } : {}) };
    // (an earlier state counts for a file that is one value; a file of many marks is judged mark by mark)
    const behind = have === f.was || (!marks && !!opt.earlier?.(f.path)?.has(have));
    if (behind || mode === 'derived' || (opt.force && !marks)) { steps.push(whole); continue; }
    if (marks) {
      let mine: unknown = {}; try { if (cur) mine = JSON.parse(cur.toString('utf8')); } catch { mine = null; }
      const ops = (f.ops as Op[]).filter(op => !opt.settled?.(f.path, opKey(op)));
      const r = isObj(mine) ? patch(mine, ops, opt.force) : { conflict: 'this computer\'s file cannot be read' };
      if ('conflict' in r) { differ.push(`${f.path} (${r.conflict})`); continue; }
      if (f.now === null && !marksLeft(r.value)) { if (cur) steps.push({ rel: f.path, abs, bytes: null }); continue; }
      // the same marks as the hub now: the hub's own bytes and time, so the two are one file to rsync; else this
      // computer's marks with the hub's change set in them, a newer file than either
      let hubs: unknown; try { hubs = data ? JSON.parse(data.toString('utf8')) : undefined; } catch { /* below */ }
      if (opt.force && isObj(hubs)) takeWhole(f.path, ops, r.value, hubs);
      if (hubs !== undefined && same(hubs, r.value)) steps.push(whole);
      else if (!same(r.value, mine)) steps.push({ rel: f.path, abs, bytes: Buffer.from(text(r.value, f.fmt)) });
      continue;
    }
    differ.push(f.path);
  }
  if (differ.length) {
    const older = e.kind === 'table' ? olderTable(e, root) : '';
    if (older) return { state: 'conflict', behind: true, files: differ, why: older };
    return { state: 'conflict', files: differ, why: `this computer's ${differ.length === 1 ? 'file is' : 'files are'} not what the hub's save started from: ${differ.slice(0, 3).join(', ')}${differ.length > 3 ? `, +${differ.length - 3}` : ''}` };
  }
  if (!steps.length) return { state: 'same' };
  if (opt.dry) return { state: 'taken', files: steps.map(s => s.rel) };
  // Written whole. Every file is first written beside its place (so a full disk or a folder that cannot be made is
  // found before anything changed), the moves are noted in the state folder, and then they are moved in: a few
  // renames. A process ended between two of them leaves the note, and the next fetch finishes it (finishApply).
  const undo: { abs: string; had: Buffer | null }[] = [], tmp = (s: Step) => s.abs + TMP;
  const drop = () => { for (const s of steps) try { rmSync(tmp(s), { force: true }); } catch { /* as far as it goes */ } };
  try {
    for (const s of steps) {
      let had: Buffer | null = null; try { had = readFileSync(s.abs); } catch { /* new here */ }
      undo.push({ abs: s.abs, had });
      if (s.bytes === null) continue;
      mkdirSync(dirname(s.abs), { recursive: true }); writeFileSync(tmp(s), s.bytes);
      if (s.mtime) { const at = new Date(s.mtime); try { utimesSync(tmp(s), at, at); } catch { /* the file is right, its time is now */ } }
    }
  } catch (err) { drop(); return { state: 'conflict', why: `could not be written here (${(err as Error).message}); nothing of it was kept` }; }
  const intent = opt.state ? intentFile(opt.state) : '';
  let moved = 0;
  try {
    if (intent) writeAtomic(intent, JSON.stringify({ root, id: e.id, steps: steps.map(s => ({ rel: s.rel, put: s.bytes !== null })) }));
    for (const s of steps) { if (s.bytes === null) rmSync(s.abs, { force: true }); else renameSync(tmp(s), s.abs); moved++; }
  } catch (err) {
    for (const u of undo.slice(0, moved + 1).reverse()) try { if (u.had) writeFileSync(u.abs, u.had); else rmSync(u.abs, { force: true }); } catch { /* as far as it goes */ }
    drop(); if (intent) rmSync(intent, { force: true });
    return { state: 'conflict', why: `could not be written here (${(err as Error).message}); nothing of it was kept` };
  }
  if (intent) rmSync(intent, { force: true });
  return { state: 'taken', files: steps.map(s => s.rel) };
}
const intentFile = (state: string) => join(state, 'hub-saves-apply.json');
/** An apply that a stopped process left half done: the files still waiting beside their places are moved in. */
export function finishApply(state: string, root: string): string | null {
  const j = readJson(intentFile(state)); if (!isObj(j) || !Array.isArray(j.steps)) return null;
  if (j.root !== root) return null;   // another checkout's: its own fetch finishes it
  for (const s of j.steps as { rel?: unknown; put?: unknown }[]) {
    if (typeof s?.rel !== 'string' || unsafe(root, s.rel)) continue;
    const abs = join(root, s.rel);
    try { if (!s.put) rmSync(abs, { force: true }); else if (lstatSync(abs + TMP).isFile()) renameSync(abs + TMP, abs); } catch { /* moved in before it stopped */ }
  }
  rmSync(intentFile(state), { force: true });
  return typeof j.id === 'string' ? j.id : '';
}
// A table that is only an earlier version of the one the hub's save made (2026-12-29: a checkout that had not pulled
// was told it held 「its own newer work」, and `keep` then put version 1 over the hub's version 3): this checkout's
// manifest is one of the versions in the history of the manifest the hub saved. Returns the sentence, or ''.
function olderTable(e: SaveEntry, root: string): string {
  const f = e.files.find(x => /\/manifest\.json$/.test(x.path) && typeof x.data === 'string'); if (!f) return '';
  try {
    const theirs = JSON.parse(Buffer.from(f.data!, 'base64').toString('utf8')), mine = JSON.parse(readFileSync(join(root, f.path), 'utf8'));
    if (!(Number(mine.version) < Number(theirs.version)) || !Array.isArray(theirs.history)) return '';
    if (!theirs.history.some((h: any) => h?.version === mine.version && h.approved_at === mine.approved_at)) return '';
    return `behind: this checkout's table is version ${mine.version}, an earlier version of the one saved on the hub (version ${theirs.version}), with files that are not the ones that save started from`;
  } catch { return ''; }
}

// what this checkout did with the hub's entries: <state folder>/hub-saves-taken.json, one record per checkout.
// files: per file of the entry, what the hub had before and after, what this checkout had before it applied the entry
// (had) and holds since (have), and for a file of many marks which marks the entry set (ops). `have` is what the next
// fetch compares the file with (TAKEN IS CHECKED AGAIN). own: files this checkout's own pages wrote since (noteOwn).
type Held = { was: string | null; now: string | null; had: string | null; have: string | null; ops?: string[] };
type Note = { seq: number; state: State; at: string; kind: Kind; by: string; saved_at: string; label: string; feature?: string; platform?: string; product?: string; paths: string[]; why?: string; behind?: true; files?: Record<string, Held> };
type Taken = { epoch: string; seen: number; fetched_at?: string; error?: string; entries: Record<string, Note>; own?: Record<string, string | null> };
const takenFile = (state: string) => join(state, 'hub-saves-taken.json');
function readTaken(state: string, root: string): Taken { const t = readJson(takenFile(state))?.[root]; return t && isObj(t.entries) ? t as Taken : { epoch: '', seen: 0, entries: {} }; }
function writeTaken(state: string, root: string, t: Taken) {
  // the newest 300 and every conflict
  const keep = Object.entries(t.entries).sort(([, a], [, b]) => b.seq - a.seq).filter(([, n], i) => i < 300 || n.state === 'conflict');
  const all = readJson(takenFile(state)) ?? {}; all[root] = { ...t, entries: Object.fromEntries(keep) };
  writeAtomic(takenFile(state), JSON.stringify(all, null, 1));
}
export type Mine = { id: string; at: string; by: string; kind: Kind; label: string; feature?: string; platform?: string; product?: string; state: State; why?: string; behind?: true; paths: string[] };
/** This checkout's record: the saves it took from the hub and the ones it could not (for `hub.ts` and the pages). */
export function savesHere(opt: { root?: string; state?: string } = {}): { fetched_at?: string; error?: string; entries: Mine[] } {
  const t = readTaken(opt.state ?? STATE_HOME, opt.root ?? ROOT);
  return { fetched_at: t.fetched_at, error: t.error, entries: Object.entries(t.entries).sort(([, a], [, b]) => b.seq - a.seq)
    .map(([id, n]) => ({ id, at: n.saved_at, by: n.by, kind: n.kind, label: n.label, ...(n.feature ? { feature: n.feature } : {}), ...(n.platform ? { platform: n.platform } : {}), ...(n.product ? { product: n.product } : {}), state: n.state, ...(n.why ? { why: n.why } : {}), ...(n.behind ? { behind: true as const } : {}), paths: n.paths })) };
}
/** The files of the hub's saves this checkout holds another version of: left out of its pushes until a person chooses. */
export const conflictPaths = (opt: { root?: string; state?: string } = {}): string[] => [...new Set(savesHere(opt).entries.filter(e => e.state === 'conflict').flatMap(e => e.paths))];
/** The files of the hub's saves a person chose this checkout's version of (`hub.ts saves keep`), while each is still
 *  what was kept: a push sends them though git wrote them here (lib/hub.ts › PULLED). */
export const keptPaths = (opt: { root?: string; state?: string } = {}): string[] => { const root = opt.root ?? ROOT;
  return [...new Set(Object.values(readTaken(opt.state ?? STATE_HOME, root).entries).filter(n => n.state === 'kept' && n.files).flatMap(n => Object.entries(n.files!).filter(([p, f]) => f.have !== null && hashOf(root, p) === f.have).map(([p]) => p)))]; };
/** This checkout's own pages wrote these files (a mark set or taken off here): they are its own later work, also
 *  when a mark is back at what it was before a hub save, which a file that git put back looks like too. */
export function noteOwn(paths: string[], opt: { root?: string; state?: string } = {}): void {
  const root = opt.root ?? ROOT, state = opt.state ?? STATE_HOME;
  try {
    const t = readTaken(state, root), mine = paths.filter(p => Object.values(t.entries).some(n => n.files?.[p])); if (!mine.length) return;
    t.own = { ...t.own, ...Object.fromEntries(mine.map(p => [p, hashOf(root, p)])) };
    writeTaken(state, root, t);
  } catch { /* the next fetch judges by the file alone */ }
}

const lockFile = (state: string) => join(state, 'hub-saves.lock');
function lock(state: string): boolean {
  const f = lockFile(state); mkdirSync(state, { recursive: true });
  for (let i = 0; i < 2; i++) {
    try { writeFileSync(f, String(process.pid), { flag: 'wx' }); return true; }
    catch { let alive = false; try { const pid = Number(readFileSync(f, 'utf8')); alive = pid > 0 && Date.now() - lstatSync(f).mtimeMs < 10 * 60_000 && (process.kill(pid, 0), true); } catch { /* gone */ }
      if (alive) return false; try { unlinkSync(f); } catch { /* another took it */ } }
  }
  return false;
}
// an answer of the hub's address, read to a limit (a page of the journal is at most a few megabytes of entries)
async function limited(r: Response, max: number): Promise<unknown> {
  if (Number(r.headers.get('content-length')) > max) throw new Error('the hub\'s answer is too long');
  const parts: Buffer[] = []; let size = 0;
  for await (const c of r.body as unknown as AsyncIterable<Uint8Array>) { if ((size += c.length) > max) throw new Error('the hub\'s answer is too long'); parts.push(Buffer.from(c)); }
  return JSON.parse(Buffer.concat(parts).toString('utf8'));
}
/** `safe`: the hub's journal was read, or the hub has none (its pages run code from before it): a push may send the
 *  files a hub save could own. `notes`: what else a person should read (a `keep` that was refused). */
export type Fetched = { ok: boolean; why?: string; safe?: boolean; taken: Mine[]; conflicts: Mine[]; refused: Mine[]; notes?: string[] };
/** On a working computer: take what was saved on the hub since the last time, look again at what was taken and at
 *  what is in conflict, and tell the hub. Never throws. `take` / `keep`: a person's choice for entries (ids);
 *  `older`: keep this checkout's table though it is an earlier version of the hub's. */
export async function fetchHubSaves(opt: { root?: string; state?: string; take?: string[]; keep?: string[]; older?: boolean } = {}): Promise<Fetched> {
  const root = opt.root ?? ROOT, state = opt.state ?? STATE_HOME, none: Fetched = { ok: true, safe: true, taken: [], conflicts: [], refused: [] };
  if (process.env.SPEC_AGENT_V2_NO_HUB) return none;
  // the hub's own computer reads the journal where it is kept; its hub folder is where the saves were made
  const here = isHub(), address = hubAddress();
  if (here ? sameDir(root, hubFolder()) : !address) return none;
  if (!lock(state)) return { ...none, ok: false, safe: false, why: 'another fetch from this computer is still going' };
  const did: Record<State, Mine[]> = { taken: [], same: [], conflict: [], kept: [], refused: [] }, notes: string[] = [];
  let mine: Taken = { epoch: '', seen: 0, entries: {} }, safe = false;
  try {
    finishApply(state, root);
    mine = readTaken(state, root);
    const get = async (after: number, ids?: string[]): Promise<ReturnType<typeof readJournal>> => {
      if (here) return readJournal(after, state, ids);
      const r = await fetch(new URL(ids ? `/__saves?ids=${ids.join(',')}` : `/__saves?after=${after}`, address), { signal: AbortSignal.timeout(8_000) });
      if (r.status === 401) throw new Error('the hub asks other computers for its passcode');
      if (r.status === 404) { safe = true; throw new Error('the hub\'s pages do not have this yet (they follow origin/main)'); }
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await limited(r, 64 << 20) as ReturnType<typeof readJournal>;
      if (!isObj(j) || !Array.isArray(j.entries) || typeof j.epoch !== 'string') throw new Error('the hub\'s answer cannot be read');
      return j;
    };
    const byIds = async (ids: string[]): Promise<Map<string, SaveEntry>> => {
      const got = new Map<string, SaveEntry>(); let left = [...new Set(ids)];
      while (left.length) { const j = await get(0, left.slice(0, 100)); if (j.epoch !== mine.epoch) break; let n = 0; for (const e of j.entries) if (!misshapen(e) && !got.has(e.id)) { got.set(e.id, e); n++; } left = left.filter(i => !got.has(i)); if (!n || !j.more) break; }
      return got;
    };
    const live = (n: Note) => n.seq > 0 && ['taken', 'same', 'kept'].includes(n.state) && !!n.files;
    const known = (e: { id: string; seq: number }): Known => ({
      settled: (path, op) => Object.entries(mine.entries).some(([id, n]) => id !== e.id && n.seq > e.seq && live(n) && !!n.files![path] && (op === undefined || !n.files![path].ops || n.files![path].ops!.includes(op))),
      earlier: path => { const s = new Set<string | null>(); for (const [id, n] of Object.entries(mine.entries)) { const f = n.files?.[path]; if (id !== e.id && f && n.seq > 0 && n.seq < e.seq && (n.state === 'taken' || n.state === 'same')) { s.add(f.was); s.add(f.now); } } return s; },
    });
    const head = (e: SaveEntry, r: Applied): Mine => ({ id: e.id, at: String(e.at ?? ''), by: String(e.by ?? ''), kind: e.kind, label: String(e.label ?? ''), state: r.state, paths: e.files.map(f => f.path), ...(r.why ? { why: r.why } : {}), ...(r.behind ? { behind: true as const } : {}),
      ...(typeof e.feature === 'string' ? { feature: e.feature } : {}), ...(typeof e.platform === 'string' ? { platform: e.platform } : {}), ...(typeof e.product === 'string' ? { product: e.product } : {}) });
    // what this checkout holds of an entry, once it is dealt with (before: what it held when the entry was looked at)
    const held = (e: SaveEntry, before: Map<string, string | null>, prior?: Note): Record<string, Held> => Object.fromEntries(e.files.map(f => [f.path, { was: f.was, now: f.now, had: prior?.files?.[f.path]?.had ?? before.get(f.path) ?? null, have: hashOf(root, f.path),
      ...(modeOf(e.kind, f.path) === 'merge' && Array.isArray(f.ops) ? { ops: f.ops.map(opKey) } : {}) }]));
    const keepNote = (e: SaveEntry, r: Applied, before: Map<string, string | null>) => {
      const prior = mine.entries[e.id], m = head(e, r);
      if (prior?.state === r.state && prior.why === r.why && r.state === 'conflict') { prior.seq = e.seq; return; }   // still the same conflict
      const { id: _id, at, state: st, ...rest } = m;
      mine.entries[e.id] = { seq: e.seq, at: new Date().toISOString(), saved_at: at, state: st, ...rest, ...(r.state === 'refused' ? {} : { files: held(e, before, prior) }) };
      did[r.state].push(m);
    };
    const one = (e: SaveEntry) => {
      const bad = misshapen(e);
      if (bad) { const id = isObj(e) && typeof (e as any).id === 'string' && /^[a-f0-9]{6,32}$/.test((e as any).id) ? (e as any).id as string : ''; if (id && !mine.entries[id]) { mine.entries[id] = { seq: Number.isInteger((e as any).seq) ? (e as any).seq : 0, state: 'refused', at: new Date().toISOString(), kind: 'table', by: '', saved_at: '', label: 'an entry that cannot be read', paths: [], why: bad }; did.refused.push({ id, at: '', by: '', kind: 'table', label: 'an entry that cannot be read', state: 'refused', why: bad, paths: [] }); } return; }
      const prior = mine.entries[e.id], chosen = opt.take?.includes(e.id) ? 'take' : opt.keep?.includes(e.id) ? 'keep' : '';
      if (prior && prior.state !== 'conflict' && !chosen) { prior.seq = e.seq; return; }
      const before = new Map(e.files.map(f => [f.path, hashOf(root, f.path)])), k = known(e);
      let r: Applied;
      try {
        if (chosen === 'keep') {
          const would = applyEntry(e, root, { dry: true, ...k });
          if (would.state !== 'conflict') r = applyEntry(e, root, { state, ...k });   // nothing to keep against any more
          else if (would.behind && !opt.older) { notes.push(`not kept: ${would.why}. Sending it would put the earlier version over the hub's. Take the hub's (node scripts/hub.ts saves take ${e.id}), or, to put this checkout's earlier table over it all the same, node scripts/hub.ts saves keep ${e.id} --older`); r = would; }
          else {
            // this computer's files stand, and reach the hub as the newer ones at the next push
            const now = new Date(); for (const f of e.files) if (!unsafe(root, f.path)) try { utimesSync(join(root, f.path), now, now); } catch { /* not here */ }
            r = { state: 'kept' };
          }
        } else r = applyEntry(e, root, { force: chosen === 'take', state, ...k });
      } catch (err) { r = { state: 'refused', why: `could not be read (${(err as Error).message})` }; }
      keepNote(e, r, before);
      if (r.state === 'conflict') again.set(e.id, e);
    };
    const again = new Map<string, SaveEntry>();

    // another journal (the hub's state folder was made anew): its numbers start again, the ids tell what was done
    let j = await get(mine.seen); safe = true;
    if (j.epoch !== mine.epoch) { const had = !!mine.epoch; mine.epoch = j.epoch; mine.seen = 0; for (const n of Object.values(mine.entries)) n.seq = -1; if (had) j = await get(0); }
    const first = j.first;

    // TAKEN IS CHECKED AGAIN: per file the newest entry this checkout took (or found the same); a file that is no
    // longer what it was left as is back at an earlier state (applied again) or this checkout's own later work
    const newest = new Map<string, string>();
    for (const [id, n] of Object.entries(mine.entries)) if (live(n)) for (const p of Object.keys(n.files!)) if (!newest.has(p) || mine.entries[newest.get(p)!].seq < n.seq) newest.set(p, id);
    const moved = new Map<string, string[]>();
    for (const [p, id] of newest) { const n = mine.entries[id]; if (n.state !== 'kept' && hashOf(root, p) !== n.files![p].have) moved.set(id, [...(moved.get(id) ?? []), p]); }
    const open = Object.entries(mine.entries).filter(([, n]) => n.state === 'conflict' && n.seq >= first).map(([id]) => id);
    const asked = [...new Set([...moved.keys(), ...open, ...(opt.take ?? []), ...(opt.keep ?? [])])];
    const seenAgain = asked.length ? await byIds(asked) : new Map<string, SaveEntry>();
    for (const [id, paths] of [...moved].sort(([a], [b]) => mine.entries[a].seq - mine.entries[b].seq)) {
      const n = mine.entries[id], e = seenAgain.get(id), accept = (ps: string[]) => { for (const p of ps) n.files![p].have = hashOf(root, p); };
      if (!e) { accept(paths); continue; }   // the hub no longer keeps it: nothing to compare with
      const k = known(e), was = (p: string) => { const f = n.files![p], h = hashOf(root, p); return (h === f.was || h === f.had || !!k.earlier!(p)?.has(h)) && !(mine.own && Object.hasOwn(mine.own, p) && mine.own[p] === h); };
      const gone = paths.filter(was), own = paths.filter(p => !was(p) && modeOf(e.kind, p) !== 'derived');
      const older = e.kind === 'table' && own.some(p => /\/manifest\.json$/.test(p)) ? olderTable(e, root) : '';
      let r: Applied | null = null;
      if (older) r = { state: 'conflict', behind: true, why: older };
      else if (gone.length && own.length) r = { state: 'conflict', why: `this checkout took this save, and since then some of its files went back to what they were before it (${gone.slice(0, 2).join(', ')}) while others were changed here (${own.slice(0, 2).join(', ')})` };
      else if (gone.length) { r = applyEntry(e, root, { only: new Set(paths), state, ...k }); if (r.state === 'same') r = null; }
      if (!r) { accept(paths); continue; }
      n.seq = e.seq; const before = new Map(Object.entries(n.files!).map(([p, f]) => [p, f.had]));
      keepNote(e, r, before);
      if (r.state === 'taken') notes.push(`${gone.length} file${gone.length === 1 ? '' : 's'} of a save this checkout had taken went back to before it (a git checkout, stash or reset does that) and ${gone.length === 1 ? 'was' : 'were'} put back as saved on the hub: ${String(e.label ?? '')}`);
    }
    // the entries in conflict and the ones a person chose, oldest first, then what is new
    for (const e of [...seenAgain.values()].filter(e => !moved.has(e.id)).sort((a, b) => a.seq - b.seq)) one(e);
    let after = mine.seen, top = mine.seen;
    for (let page = 0; page < 400; page++) {
      if (page) { j = await get(after); if (j.epoch !== mine.epoch) break; }
      const from = after;
      for (const e of j.entries) { if (Number.isInteger(e?.seq)) { after = Math.max(after, e.seq); top = Math.max(top, e.seq); } one(e); }
      if (!j.more || after === from) break;   // (an answer that leads no further is not asked for again and again)
    }
    // a conflict that a later save taken in this same fetch settled is one no longer
    for (const e of again.values()) { const n = mine.entries[e.id]; if (n?.state !== 'conflict') continue;
      if (applyEntry(e, root, { dry: true, ...known(e) }).state === 'conflict') continue;
      const before = new Map(e.files.map(f => [f.path, hashOf(root, f.path)]));
      did.conflict = did.conflict.filter(m => m.id !== e.id); keepNote(e, applyEntry(e, root, { state, ...known(e) }), before); }
    // a conflict whose entry the hub no longer keeps cannot be settled from it: it is dropped here
    for (const [id, n] of Object.entries(mine.entries)) if (n.state === 'conflict' && n.seq < first) delete mine.entries[id];
    if (mine.own) for (const p of Object.keys(mine.own)) if (!newest.has(p)) delete mine.own[p];
    mine.seen = top; mine.fetched_at = new Date().toISOString(); delete mine.error;
    writeTaken(state, root, mine);
    // tell the hub (it only shows it); a hub that cannot be told is told at the next fetch
    const entries = Object.fromEntries(Object.entries(mine.entries).filter(([, n]) => n.seq >= first).map(([id, n]) => [id, { state: n.state, ...(n.why ? { why: n.why } : {}) }]));
    const ack = { computer: computerName(), entries };
    if (here) noteAck(ack, state);
    else if (Object.keys(entries).length) try { await fetch(new URL('/__saves/ack', address), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(ack), signal: AbortSignal.timeout(10_000) }); } catch { /* next time */ }
    return { ok: true, safe: true, taken: did.taken, conflicts: did.conflict, refused: did.refused, notes };
  } catch (e) {
    const why = /timeout|abort/i.test(String((e as Error).name + (e as Error).message)) ? 'the hub\'s pages did not answer' : /fetch failed|ECONN|ENOTFOUND|EHOST/i.test(String((e as Error).message + ((e as any).cause?.code ?? ''))) ? 'the hub\'s pages cannot be reached from this computer' : (e as Error).message;
    try { mine.error = why; writeTaken(state, root, mine); } catch { /* the state folder cannot be written */ }
    return { ok: false, safe, why, taken: did.taken, conflicts: did.conflict, refused: did.refused, notes };
  } finally { try { if (readFileSync(lockFile(state), 'utf8') === String(process.pid)) unlinkSync(lockFile(state)); } catch { /* gone */ } }
}
/** What a push leaves out, given how asking the hub went, and the line that says so ('' when it went well).
 *  A push that could not ask (2026-12-29: it went on, and a checkout with an older table and newer file times put its
 *  files over a save made on the hub, file by file): the files a hub save could own (tables, their views, the marks)
 *  stay out of that push; results, screenshots and everything else go. The one exception is a hub that asks other
 *  computers for its passcode: no computer can read its journal at all, so holding the tables back would keep every
 *  table from it for good; that push goes on as it did, and says what it risks. */
export function pushHold(got: Fetched): { hold: string[]; line: string } {
  if (got.ok) return { hold: [], line: '' };
  const passcode = /passcode/.test(got.why ?? ''), hold = got.safe || passcode ? [] : SAVE_GLOBS;
  return { hold, line: `saves made on its pages were not fetched (${got.why}).${hold.length ? ' Tables, their views and the marks are not sent this time, so nothing saved there is replaced; results and screenshots are. They go with the next push that can ask.'
    : passcode ? ' This push sends everything all the same: a table or mark saved on the hub\'s pages meanwhile can be replaced by this checkout\'s file (on the hub, node scripts/hub.ts names the ones that were).' : ''}` };
}
/** One line per thing a person should know, for `hub.ts` and the server's log. */
export function fetchedLines(f: Fetched): string[] {
  const name = (m: Mine) => `${m.label}${m.by ? `, saved on the hub by ${m.by}` : ''}`;
  return [...f.taken.map(m => `taken from the hub: ${name(m)} (${m.paths.length} file${m.paths.length === 1 ? '' : 's'}; uncommitted in this checkout until one computer commits them)`),
    ...f.conflicts.map(m => m.behind ? `BEHIND, nothing applied: ${name(m)}: ${m.why}. Its files stay out of this checkout's pushes. Pull the newer table, or take the hub's: node scripts/hub.ts saves take ${m.id}`
      : `CONFLICT, nothing applied: ${name(m)}: ${m.why}. This computer keeps its own; choose with node scripts/hub.ts saves take ${m.id} (the hub's) or keep ${m.id} (this computer's)`),
    ...f.refused.map(m => `refused: ${name(m)}: ${m.why}`), ...(f.notes ?? [])];
}
