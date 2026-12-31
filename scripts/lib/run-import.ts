// Results recorded outside this repo's run log, brought into a run folder (2026-12-30).
// A colleague ran a desktop table with their own tool: the results were in that tool's file, with its own result
// words, and the screenshots in a folder of their own; before the Results page could show the run they had to convert
// the file by hand and move every screenshot. `run-log.ts <run dir> import <file>` is that conversion, one way:
//   - THE FILE is CSV or JSON (an array of objects, or an object whose `cases`, `results` or `rows` is one). Its
//     columns are found by name, whatever their case: the case id, the result, what happened, and optionally the
//     disposition, the evidence and the time (COLUMNS below).
//   - THE RESULT WORDS are the log's own (lib/results.ts): Pass, Fail, UI Difference, Observation, Blocked,
//     Inconclusive, Not run. The usual spellings of them, English and Chinese, are read as they are (WORDS). Any other
//     word is not guessed: the import stops and names each one with how many rows carry it, and the person or agent
//     says what each means with `--map "<their word>=<Result>[:<disposition>]"`, by the run rules. The word they used
//     stays in the row, at the start of Actual (「Recorded as 「…」.」), so the Results page's search still finds the
//     group.
//   - A Fail, UI Difference or Blocked needs a disposition, as `set` asks: from the file's own column, else from the
//     word's --map (`--map "UI Difference=UI Difference:defect"` gives every such row one).
//   - THE EVIDENCE is copied into `<run dir>/screenshots/` under a name with no spaces (results.csv separates
//     evidence by spaces): the files a row names (separated by ; | , or a new line; looked for as written, beside the
//     results file and in --shots), and, from --shots, every image whose name carries the row's case id.
//   - NOTHING IS WRITTEN until everything can be: an id the table does not have, a word with no meaning or a Fail
//     with no disposition stops the import with the whole list. A file named as evidence and not found is said and
//     left out; it does not stop the import.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { readRecords } from './csv.ts';
import { DISPOSITIONS, NEEDS_DISPOSITION, RESULTS, resultOf } from './results.ts';

export { DISPOSITIONS, RESULTS };

const COLUMNS: Record<string, string[]> = {
  id: ['id', 'case', 'case id', 'caseid', 'tc', 'tc id', 'test case', 'test case id', 'test id'],
  result: ['result', 'status', 'verdict', 'outcome', 'test result'],
  actual: ['actual', 'actual result', 'what happened', 'notes', 'note', 'comment', 'comments', 'remark', 'remarks', 'observation', 'details'],
  disposition: ['disposition'],
  evidence: ['evidence', 'screenshot', 'screenshots', 'image', 'images', 'attachment', 'attachments', 'files'],
  at: ['recorded at', 'time', 'timestamp', 'date', 'tested at', 'executed at'],
};
const WORDS: Record<string, string> = { pass: 'Pass', passed: 'Pass', ok: 'Pass', '通過': 'Pass', fail: 'Fail', failed: 'Fail', ng: 'Fail', '失敗': 'Fail',
  'ui difference': 'UI Difference', 'ui diff': 'UI Difference', 'ui-difference': 'UI Difference', '介面差異': 'UI Difference', 'ui 差異': 'UI Difference',
  observation: 'Observation', observed: 'Observation', '觀察': 'Observation',
  blocked: 'Blocked', block: 'Blocked', '受阻': 'Blocked', '阻塞': 'Blocked', inconclusive: 'Inconclusive', '無法判定': 'Inconclusive',
  'not run': 'Not run', 'not tested': 'Not run', untested: 'Not run', skip: 'Not run', skipped: 'Not run', 'n/a': 'Not run', na: 'Not run', pending: 'Not run', '未執行': 'Not run', '': 'Not run' };
const IMG = /\.(png|jpe?g|heic|gif|webp)$/i;
const key = (s: string) => s.trim().toLowerCase().replace(/[_\s]+/g, ' ');

export type Row = Record<string, string>;
export type Mapping = Record<string, { result: string; disposition?: string }>;
export type Entry = { id: string; result: string; disposition: string; actual: string; at: string; evidence: { from: string; to: string }[] };
export type Plan = { entries: Entry[]; problems: string[]; notes: string[]; tally: Record<string, number> };

/** The rows of a results file, CSV or JSON. */
export function readRows(file: string): Row[] {
  const text = readFileSync(file, 'utf8');
  if (!/\.json$/i.test(file)) return readRecords(text);
  const j = JSON.parse(text.replace(/^\uFEFF/, '')), list = Array.isArray(j) ? j : j?.cases ?? j?.results ?? j?.rows;
  if (!Array.isArray(list)) throw new Error(`${file}: not an array of results (nor an object whose cases, results or rows is one)`);
  return list.filter(x => x && typeof x === 'object').map(x => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, Array.isArray(v) ? v.join('; ') : v == null ? '' : String(v)])));
}

/** `"Cosmetic=UI Difference:defect"` → { cosmetic: { result: 'UI Difference', disposition: 'defect' } }. Throws on a line it cannot read. */
export function readMapping(lines: string[]): Mapping {
  const out: Mapping = {};
  for (const l of lines) {
    const m = l.match(/^(.*)=\s*([^:=]+?)\s*(?::\s*([a-z-]+)\s*)?$/), result = m && resultOf(m[2]);
    if (!m || !result) throw new Error(`--map "${l}": write "<their word>=<Result>[:<disposition>]", the Result one of ${RESULTS.join(', ')}`);
    if (m[3] && !DISPOSITIONS.includes(m[3])) throw new Error(`--map "${l}": the disposition is one of ${DISPOSITIONS.join(', ')}`);
    out[key(m[1])] = { result, ...(m[3] ? { disposition: m[3] } : {}) };
  }
  return out;
}

/** What an import would record, and what stops it. `ids`: the cases the run folder holds (its table's). `find`: where
 *  a named evidence file is (undefined: not found); `shots`: the images of --shots, to match by case id. */
export function planImport(rows: Row[], ids: Iterable<string>, opt: { map?: Mapping; find?: (name: string) => string | undefined; shots?: string[]; now?: string } = {}): Plan {
  const problems: string[] = [], notes: string[] = [], entries: Entry[] = [], tally: Record<string, number> = {};
  if (!rows.length) return { entries, problems: ['the file holds no rows'], notes, tally };
  // (every row's names: a JSON file's rows need not all carry the same ones)
  const names = [...new Set(rows.flatMap(r => Object.keys(r)))], col = (kind: string) => names.find(n => COLUMNS[kind].includes(key(n)));
  const cId = col('id'), cRes = col('result'), cAct = col('actual'), cDisp = col('disposition'), cEv = col('evidence'), cAt = col('at');
  if (!cId) problems.push(`no case id column (one of: ${COLUMNS.id.join(', ')}); the file has: ${names.join(', ')}`);
  if (!cRes) problems.push(`no result column (one of: ${COLUMNS.result.join(', ')}); the file has: ${names.join(', ')}`);
  if (!cId || !cRes) return { entries, problems, notes, tally };
  const byId = new Map([...ids].map(i => [i.toLowerCase(), i])), map = opt.map ?? {}, now = opt.now ?? new Date().toISOString();
  const unknownIds: string[] = [], unknownWords = new Map<string, number>(), noDisp = new Map<string, string[]>(), missing: string[] = [], seen = new Set<string>(), twice: string[] = [], taken = new Map<string, string>();
  for (const r of rows) {
    const raw = (r[cId] ?? '').trim(); if (!raw) continue;
    const id = byId.get(raw.toLowerCase());
    if (!id) { unknownIds.push(raw); continue; }
    if (seen.has(id)) twice.push(id); seen.add(id);
    const word = (r[cRes] ?? '').trim(), m = map[key(word)], result = m?.result ?? WORDS[key(word)];
    if (!result) { unknownWords.set(word, (unknownWords.get(word) ?? 0) + 1); continue; }
    if (result === 'Not run') { tally[result] = (tally[result] ?? 0) + 1; continue; }   // left as the run folder has it
    const given = cDisp ? (r[cDisp] ?? '').trim().toLowerCase() : '';
    const disposition = DISPOSITIONS.includes(given) ? given : m?.disposition ?? '';
    if (given && !DISPOSITIONS.includes(given)) notes.push(`${id}: disposition 「${given}」 is not one of ${DISPOSITIONS.join(', ')}; left out`);
    if (NEEDS_DISPOSITION.includes(result) && !disposition) { noDisp.set(word, [...(noDisp.get(word) ?? []), id]); continue; }
    const text = (cAct ? r[cAct] ?? '' : '').trim(), foreign = !RESULTS.some(x => x.toLowerCase() === key(word)) && !(key(word) in WORDS);
    const t = cAt ? Date.parse(r[cAt] ?? '') : NaN;
    // the evidence: what the row names, then what --shots holds under the case's id
    const from: string[] = [];
    for (const n of (cEv ? r[cEv] ?? '' : '').split(/[;|,\n]+/).map(x => x.trim()).filter(Boolean)) { const f = opt.find?.(n); if (f) from.push(f); else missing.push(`${id}: ${n}`); }
    const own = new RegExp(`(^|[^A-Za-z0-9])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^0-9]|$)`, 'i');
    for (const f of opt.shots ?? []) if (own.test(basename(f)) && !from.includes(f)) from.push(f);
    const evidence = from.map(f => {
      let to = `screenshots/${basename(f).replace(/[^\w.-]+/g, '_')}`;
      if (taken.has(to) && taken.get(to) !== f) to = `screenshots/${id}_${basename(to)}`;
      taken.set(to, f); return { from: f, to };
    });
    entries.push({ id, result, disposition, actual: `${foreign ? `Recorded as 「${word}」. ` : ''}${text}`.trim(), at: Number.isFinite(t) ? new Date(t).toISOString() : now, evidence });
    tally[result] = (tally[result] ?? 0) + 1;
  }
  if (unknownIds.length) problems.push(`${unknownIds.length} id(s) are not in the run's table: ${[...new Set(unknownIds)].slice(0, 20).join(', ')}${unknownIds.length > 20 ? ', …' : ''}. Import into a run of the table these ids belong to (--table), or correct the ids.`);
  if (twice.length) problems.push(`${new Set(twice).size} id(s) appear more than once: ${[...new Set(twice)].slice(0, 20).join(', ')}. One row per case.`);
  if (unknownWords.size) problems.push(`${unknownWords.size} result word(s) are not this repo's (${RESULTS.join(', ')}): ${[...unknownWords].map(([w, n]) => `「${w}」 on ${n} row${n === 1 ? '' : 's'}`).join(', ')}. Say what each means: ${[...unknownWords.keys()].map(w => `--map "${w}=<Result>[:<disposition>]"`).join(' ')}`);
  for (const [w, list] of noDisp) problems.push(`${list.length} ${w || 'unnamed'} row(s) need a disposition (${DISPOSITIONS.join(', ')}): ${list.slice(0, 20).join(', ')}${list.length > 20 ? ', …' : ''}. Add a Disposition column, or --map "${w}=${map[key(w)]?.result ?? WORDS[key(w)] ?? '<Result>'}:<disposition>"`);
  if (missing.length) notes.push(`${missing.length} evidence file(s) named and not found, left out: ${missing.slice(0, 10).join('; ')}${missing.length > 10 ? '; …' : ''}`);
  const empty = entries.filter(e => !e.actual).map(e => e.id);
  if (empty.length) notes.push(`${empty.length} row(s) have no text for Actual (\`finish\` holds an empty Actual against the run): ${empty.slice(0, 20).join(', ')}${empty.length > 20 ? ', …' : ''}`);
  return { entries, problems, notes, tally };
}

/** Where a named evidence file is: as written, beside the results file, or in the shots folder (by path, then by name). */
export function finder(file: string, shotsDir?: string): (name: string) => string | undefined {
  const roots = [dirname(resolve(file)), ...(shotsDir ? [resolve(shotsDir)] : [])];
  return name => { for (const c of [isAbsolute(name) ? name : '', ...roots.map(r => join(r, name)), ...roots.map(r => join(r, basename(name)))]) { try { if (c && statSync(c).isFile()) return c; } catch {} } return undefined; };
}
/** The images under a folder, in name order. */
export function imagesIn(dir: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => { for (const e of readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (IMG.test(e.name)) out.push(p); } };
  walk(resolve(dir)); return out;
}

/** Record a plan's entries in the run folder's rows and copy the evidence in. Returns how many files were copied. */
export function applyImport(runDir: string, rows: Row[], plan: Plan): number {
  let copied = 0;
  for (const e of plan.entries) {
    const row = rows.find(r => r.ID === e.id)!, kept: string[] = [];
    for (const ev of e.evidence) {
      const to = join(runDir, ev.to), inside = relative(resolve(runDir), resolve(ev.from));
      // a file already in the run folder under a name with no spaces stays where it is
      if (!inside.startsWith('..') && !isAbsolute(inside) && !/\s/.test(inside)) { kept.push(inside.split(sep).join('/')); continue; }
      mkdirSync(dirname(to), { recursive: true });
      if (!existsSync(to) || statSync(to).size !== statSync(ev.from).size) { copyFileSync(ev.from, to); copied++; }
      kept.push(ev.to);
    }
    Object.assign(row, { Result: e.result, Disposition: e.disposition, Actual: e.actual, Evidence: kept.join(' '), Carried: '', 'Recorded At': e.at });
  }
  return copied;
}
