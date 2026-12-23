// Event-tracking log check (qa_log_check skill, user 2026-12-14): reads a product's tracking sheet (rows of Event /
// ParamName / ParamValue, with optional per-platform RD / QA ticks), turns it into an expectation file, lists what a
// platform has to verify, and scores captured app logs against it. Each analytics destination the app logs to (a
// "sink", e.g. two vendors during a migration) is read separately and compared with the others.
// The product's settings (log tags per platform, the event-name rule, the sink the verdict is based on) are in
// library/<product>/profile/qa_log_check.json; `value_case_insensitive: true` there accepts a value that differs from the
// sheet only in letter case (e.g. "FALSE" for false).
// Usage:
//   node scripts/log-check.ts parse <sheet.xlsx> --out <events.json> [--product <p>]
//        every tab → events, params, allowed values, per-platform status; plus the sheet's own issues
//   node scripts/log-check.ts plan <events.json> --platform ios|android [--scope unticked|all] [--md <out.md>]
//        what this platform has to verify: pending QA (RD done, QA not) first, then regression, then the rest.
//        --scope unticked (the tester's choice 1): only rows RD ticked and QA did not; regression and rows with no
//        RD tick (a tab without the columns included) are listed as out of scope.
//        --scope all (choice 2, the default): everything implemented, ticks left as they are.
//   node scripts/log-check.ts check <events.json> <log file or folder>... --platform ios|android --product <p>
//        [--out <dir>] [--since "YYYY-MM-DD HH:MM:SS"]
//        → <dir>/log-check.json, summary.md, coverage.csv (default dir: log-check/ beside the first log)
//   node scripts/log-check.ts ticks <events.json> <log-check dir> --platform ios|android
//        scope 「unticked」 only (user, 2026-12-23): the platform's QA cells to tick in the sheet, one per sheet row
//        (or merged cell) whose every value passed → <dir>/ticks.csv, ticks.md. Needs events.json parsed after
//        2026-12-23 (it records each row's QA cell).
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import ExcelJS from 'exceljs';

type Platform = 'ios' | 'android';
type Flags = { iosRd?: boolean; iosQa?: boolean; andRd?: boolean; andQa?: boolean; only?: Platform };
type Kind = 'literal' | 'any' | 'number' | 'bool' | 'array' | 'note';
type Value = { raw: string; kind: Kind; literals?: string[]; tab: string; row: number; date?: string; desc?: string; note?: string; flags: Flags };
type Param = { name: string; values: Value[]; sameAs?: string; row: number };
type Event = { name: string; tab: string; section?: string; row: number; params: Param[]; sameAs?: string; desc?: string; date?: string; flags: Flags };
type Issue = { tab: string; row: number; event?: string; issue: string };
// globals: params with no event of their own (a 「User Properties」 tab): the app may add them to any event.
// qaCells: 「<tab>|<row>」 → the address of that row's QA tick cell per platform (the merge's top-left cell when merged).
type Sheet = { source: string; parsed_at: string; events: Event[]; globals: Param[]; issues: Issue[]; qaCells?: Record<string, Partial<Record<Platform, string>>> };
type Sink = { name: string; tag?: string; re?: string };
type Config = { event_name_re?: string; value_case_insensitive?: boolean; platforms?: Partial<Record<Platform, { sinks: Sink[]; primary?: string }>> };

const argv = process.argv.slice(2);
const opt = (k: string) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : undefined; };
const pos = argv.filter((a, i) => !a.startsWith('--') && !(i > 0 && argv[i - 1].startsWith('--')));
const fail = (m: string): never => { console.error(m); process.exit(1); };

const cellText = (v: unknown): string => {
  if (v == null) return '';
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (Array.isArray(o.richText)) return (o.richText as { text: string }[]).map(r => r.text).join('');
    if ('result' in o) return cellText(o.result);
    if ('text' in o) return String(o.text);
    if ('hyperlink' in o) return String(o.hyperlink);
  }
  return String(v);
};
const bool = (s: string): boolean | undefined => /^true$/i.test(s.trim()) ? true : /^false$/i.test(s.trim()) ? false : undefined;
const isEventName = (s: string) => /^\/?\s*[A-Za-z][A-Za-z0-9]*(_[A-Za-z0-9]+)+$/.test(s.trim());
const SAME = /^same as \[(.+?)\]/i;
const onlyFrom = (note: string): Platform | undefined =>
  /^(only\s+)?ios(\s+only)?$/i.test(note.trim()) ? 'ios' : /^(only\s+)?android(\s+only)?$/i.test(note.trim()) ? 'android' : undefined;

/** One ParamValue cell → one or more expected values. */
function values(raw: string, base: Omit<Value, 'raw' | 'kind'>): Value[] {
  const text = raw.trim();
  if (!text) return [];
  if (/^\$/.test(text) && /[^\x00-\x7F]/.test(text)) return [{ ...base, raw: text, kind: 'any' }];   // 「$agent response 內容」
  if (/[^\x00-\x7F]/.test(text)) return [{ ...base, raw: text, kind: 'note' }];            // a description, not a value
  const parts = text.split(/\n|\s\/\s|\/\s|\s\//).map(s => s.trim()).filter(Boolean);
  const flat = parts.length === 1 && !/^\[.*\]$/.test(parts[0]) && /^[A-Za-z0-9_.&+-]+\/[A-Za-z0-9_.&+-]+(\/[A-Za-z0-9_.&+-]+)*$/.test(parts[0])
    ? parts[0].split('/') : parts;
  return flat.map(p => {
    const arr = /^\[(.*)\]$/.exec(p);
    if (arr) {
      const inner = arr[1].split('/').map(s => s.trim()).filter(Boolean);
      const lits = inner.filter(s => !s.startsWith('$') && !/^number$/i.test(s));
      return { ...base, raw: p, kind: lits.length ? 'array' : /^number$/i.test(inner[0] ?? '') ? 'number' : 'any', ...(lits.length ? { literals: lits } : {}) } as Value;
    }
    const b = bool(p.replace(/^\$/, ''));
    if (b !== undefined) return { ...base, raw: p, kind: 'bool', literals: [String(b)] } as Value;
    if (p.startsWith('$') || p.startsWith('<')) return { ...base, raw: p, kind: /number|amount|duration|count|length/i.test(p) ? 'number' : 'any' } as Value;
    return { ...base, raw: p, kind: 'literal', literals: [p] } as Value;
  });
}

async function parse(file: string): Promise<Sheet> {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(file);
  const events: Event[] = [], issues: Issue[] = [], globals: Param[] = [];
  const qaCells: Record<string, Partial<Record<Platform, string>>> = {};
  for (const ws of wb.worksheets) {
    const tab = ws.name;
    let header: Record<string, number> | null = null;
    let ev: Event | null = null, par: Param | null = null, section: string | undefined;
    ws.eachRow({ includeEmpty: false }, (r, rowNo) => {
      // A merged range reads as its top-left cell only: the others repeat its value in exceljs.
      const c = (i: number | undefined) => {
        if (!i) return '';
        const cell = r.getCell(i);
        return cell.isMerged && cell.master.address !== cell.address ? '' : cellText(cell.value).trim();
      };
      if (!header) {
        const h: Record<string, number> = {};
        r.eachCell((cell, col) => { const t = cellText(cell.value).trim().toLowerCase(); if (t) h[t] = col; });
        if (h.event && h.paramname) header = h;
        return;
      }
      const H = header;
      const e = c(H.event), pn = c(H.paramname), pv = c(H.paramvalue);
      const flag = (k: string) => { const t = c(H[k]); return t ? bool(t) : undefined; };
      const note = c(H.note);
      const qaCell = (k: string) => { if (!H[k]) return undefined; const cell = r.getCell(H[k]); return cell.isMerged ? cell.master.address : cell.address; };
      const qi = qaCell('ios qa'), qa = qaCell('and qa');
      if (qi || qa) qaCells[`${tab}|${rowNo}`] = { ...(qi ? { ios: qi } : {}), ...(qa ? { android: qa } : {}) };
      const flags: Flags = { iosRd: flag('ios rd'), iosQa: flag('ios qa'), andRd: flag('and rd'), andQa: flag('and qa'), only: onlyFrom(note) };
      const meta = { tab, row: rowNo, date: c(H.date) || undefined, desc: c(H.description) || undefined, note: note || undefined };
      if (e) {
        if (!isEventName(e)) {
          section = e.split('\n')[0]; ev = null; par = null;
          // A section row may carry the first property itself (「User Properties | subscription_plan | free/ paid」).
          if (pn) { par = globals.find(g => g.name === pn) ?? null; if (!par) { par = { name: pn, values: [], row: rowNo }; globals.push(par); } if (pv) par.values.push(...values(pv, { ...meta, flags })); }
          return;
        }
        const name = e.replace(/^\/\s*/, '').trim();
        if (name !== e) issues.push({ tab, row: rowNo, event: name, issue: `Event cell reads 「${e}」 (stray characters before the name)` });
        ev = { name, tab, section, row: rowNo, params: [], desc: meta.desc, date: meta.date, flags };
        const dup = events.find(x => x.name === name);
        if (dup) issues.push({ tab, row: rowNo, event: name, issue: `Event also defined at ${dup.tab} row ${dup.row}` });
        events.push(ev); par = null;
        const same = SAME.exec(pn) ?? SAME.exec(pv);
        if (same && /^same as/i.test(pn)) { ev.sameAs = same[1]; return; }
      }
      if (!ev) {
        // A param under a section, not an event: a property sent with every event.
        if (pn && section) { par = globals.find(g => g.name === pn) ?? null; if (!par) { par = { name: pn, values: [], row: rowNo }; globals.push(par); } }
        if (par && pv) par.values.push(...values(pv, { ...meta, flags }));
        return;
      }
      if (pn) {
        const same = SAME.exec(pv);
        const existing = ev.params.find(p => p.name === pn);
        if (existing && existing.row !== rowNo) issues.push({ tab, row: rowNo, event: ev.name, issue: `Param 「${pn}」 listed twice (also row ${existing.row})` });
        par = existing ?? { name: pn, values: [], row: rowNo };
        if (!existing) ev.params.push(par);
        if (same) { par.sameAs = same[1]; return; }
      } else if (pv && !par) {
        issues.push({ tab, row: rowNo, event: ev.name, issue: `Value 「${pv.slice(0, 40)}」 has no ParamName` });
        par = { name: '(no name)', values: [], row: rowNo }; ev.params.push(par);
      }
      if (par && pv) par.values.push(...values(pv, { ...meta, flags }));
    });
  }
  // References: 「same as [X]」 must name an event (by name or by its last word, e.g. [appear]) other than itself.
  for (const ev of events) {
    for (const ref of [ev.sameAs, ...ev.params.map(p => p.sameAs)].filter(Boolean) as string[]) {
      const target = resolveRef(events, ev, ref);
      if (!target) issues.push({ tab: ev.tab, row: ev.row, event: ev.name, issue: `「same as [${ref}]」 names no event in the sheet` });
      else if (target === ev) issues.push({ tab: ev.tab, row: ev.row, event: ev.name, issue: `「same as [${ref}]」 points at the event itself` });
    }
  }
  return { source: file, parsed_at: new Date().toISOString(), events, globals, issues, qaCells };
}

function resolveRef(events: Event[], from: Event, ref: string): Event | undefined {
  const r = ref.replace(/^\[|\]$/g, '').split(':')[0].trim();
  const exact = events.find(e => e.name === r);
  if (exact) return exact;
  const stem = from.name.split('_').slice(0, -1).join('_');
  const sibling = events.find(e => e.name.toLowerCase() === `${stem}_${r}`.toLowerCase());
  if (sibling) return sibling;
  // Else the nearest event above it on the same tab whose last word is the reference ([buy] → …_Buy).
  return events.filter(e => e.tab === from.tab && e.row < from.row && e.name.split('_').pop()!.toLowerCase() === r.toLowerCase())
    .sort((a, b) => b.row - a.row)[0];
}

/** An event's params with 「same as」 references expanded (one level of the referenced event, recursively). */
function expanded(sheet: Sheet, ev: Event, seen = new Set<string>()): Param[] {
  if (seen.has(ev.name)) return ev.params;
  seen.add(ev.name);
  const out: Param[] = [];
  if (ev.sameAs) { const t = resolveRef(sheet.events, ev, ev.sameAs); if (t && t !== ev) out.push(...expanded(sheet, t, seen)); }
  for (const p of ev.params) {
    let vals = p.values;
    if (p.sameAs) {
      const t = resolveRef(sheet.events, ev, p.sameAs);
      const tp = t && t !== ev ? expanded(sheet, t, new Set(seen)).find(x => x.name === p.name) : undefined;
      vals = [...(tp?.values ?? []), ...p.values];
    }
    const i = out.findIndex(x => x.name === p.name);
    if (i >= 0) out[i] = { ...p, values: [...out[i].values, ...vals] }; else out.push({ ...p, values: vals });
  }
  return out;
}

type Status = 'pending' | 'regression' | 'not-implemented' | 'other-platform' | 'unflagged';
function status(f: Flags, ev: Flags, p: Platform): Status {
  if (f.only && f.only !== p) return 'other-platform';
  const rd = p === 'ios' ? (f.iosRd ?? ev.iosRd) : (f.andRd ?? ev.andRd);
  const qa = p === 'ios' ? (f.iosQa ?? ev.iosQa) : (f.andQa ?? ev.andQa);
  if (rd === undefined && qa === undefined) return 'unflagged';
  if (!rd) return 'not-implemented';
  return qa ? 'regression' : 'pending';
}
const STATUS_TEXT: Record<Status, string> = {
  pending: 'Pending QA (RD done, QA not ticked)', regression: 'Regression (RD and QA ticked)', unflagged: 'No RD / QA ticks in the sheet',
  'not-implemented': 'Not implemented (RD not ticked): skip, record as not implemented', 'other-platform': 'Other platform only: skip',
};

type Scope = 'unticked' | 'all';
function plan(sheet: Sheet, p: Platform, scope: Scope) {
  const groups: Record<Status, string[]> = { pending: [], regression: [], unflagged: [], 'not-implemented': [], 'other-platform': [] };
  for (const ev of sheet.events) {
    const params = expanded(sheet, ev);
    const rows = params.flatMap(par => par.values.filter(v => v.kind !== 'note').map(v => ({ par, v, s: status(v.flags, ev.flags, p) })));
    if (!rows.length) { groups[status(ev.flags, {}, p)].push(`- ${ev.name} (${ev.tab}): fires with no params`); continue; }
    for (const s of Object.keys(groups) as Status[]) {
      const mine = rows.filter(x => x.s === s);
      if (!mine.length) continue;
      const byParam = new Map<string, string[]>();
      for (const x of mine) byParam.set(x.par.name, [...(byParam.get(x.par.name) ?? []), x.v.raw]);
      groups[s].push(`- ${ev.name} (${ev.tab}): ${[...byParam].map(([k, vs]) => `${k} = ${[...new Set(vs)].join(' | ')}`).join('; ')}`);
    }
  }
  const out = [`# Tracking events to verify on ${p === 'ios' ? 'iOS' : 'Android'}`, '', `Sheet: ${sheet.source} (parsed ${sheet.parsed_at.slice(0, 10)}), ${sheet.events.length} events.`, '',
    scope === 'unticked'
      ? 'Scope: **only what RD ticked and QA has not** (tester\'s choice 1). Each row that passes gets its QA cell ticked in the sheet after the run (`log-check.ts ticks`). Rows with no RD tick, tabs without the columns included, are not tested.'
      : 'Scope: **everything implemented** (tester\'s choice 2). The sheet\'s ticks are left as they are.', ''];
  const order: Status[] = scope === 'unticked' ? ['pending', 'regression', 'unflagged', 'not-implemented', 'other-platform'] : ['pending', 'regression', 'unflagged', 'not-implemented', 'other-platform'];
  for (const s of order)
    out.push(`## ${scope === 'unticked' && s === 'regression' ? 'Out of scope: QA already ticked' : scope === 'unticked' && s === 'unflagged' ? 'Out of scope: no RD / QA ticks in the sheet' : STATUS_TEXT[s]} — ${groups[s].length}`, '', ...groups[s], '');
  if (sheet.issues.length) out.push(`## Sheet issues to ask about — ${sheet.issues.length}`, '', ...sheet.issues.map(i => `- ${i.tab} row ${i.row}${i.event ? ` (${i.event})` : ''}: ${i.issue}`), '');
  return out.join('\n');
}

// ---------- check ----------
type Fired = { sink: string; file: string; line: number; ts?: string; case?: string; event: string; params: Record<string, unknown> | null };
const TS = /(\d{4}-\d\d-\d\d \d\d:\d\d:\d\d\.\d+|\d\d-\d\d \d\d:\d\d:\d\d\.\d+)/;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function logFiles(paths: string[]): string[] {
  const out: string[] = [];
  const walk = (p: string) => {
    if (!existsSync(p)) fail(`No such log: ${p}`);
    if (statSync(p).isDirectory()) for (const n of readdirSync(p).sort()) { if (n !== 'log-check') walk(join(p, n)); }
    else if (/\.(txt|log)$/i.test(p)) out.push(p);
  };
  paths.forEach(walk);
  return out;
}

function readFired(files: string[], sinks: Sink[], since?: string): Fired[] {
  const fired: Fired[] = [];
  const res = sinks.map(s => ({ s, re: s.re ? new RegExp(s.re) : new RegExp(`${esc(s.tag ?? s.name)}\\]?:?\\s*(?:logEvent name=(?<event>[A-Za-z0-9_]+)\\s*$|(?<event2>[A-Za-z0-9_]+):(?<json>\\{.*\\})\\s*$)`) }));
  for (const file of files) {
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((text, i) => {
      for (const { s, re } of res) {
        const m = re.exec(text);
        if (!m?.groups) continue;
        const ts = TS.exec(text)?.[1];
        if (since && ts && ts.length >= 19 && ts < since) continue;
        const event = m.groups.event ?? m.groups.event2;
        if (!event) continue;
        let params: Record<string, unknown> | null = null;
        if (m.groups.json) { try { params = JSON.parse(m.groups.json); } catch { params = { __unparsed__: m.groups.json }; } }
        const kase = /[\\/]by-case[\\/]([^\\/]+)\.(txt|log)$/i.exec(file)?.[1];   // a run's per-case split of the same log
        fired.push({ sink: s.name, file, line: i + 1, ts, ...(kase ? { case: kase } : {}), event, params });
      }
    });
  }
  // The same line can sit in a live capture, a ring-buffer dump and a per-case split: keep one (the per-case one
  // sorts first, so the case name stays).
  const seen = new Set<string>();
  return fired.filter(f => { const k = `${f.sink}|${f.ts ?? ''}|${f.event}|${JSON.stringify(f.params)}`; if (f.ts && seen.has(k)) return false; seen.add(k); return true; });
}

function valueOk(v: unknown, allowed: Value[], caseless = false): { ok: boolean; why?: string } {
  const real = allowed.filter(a => a.kind !== 'note');
  if (!real.length || real.some(a => a.kind === 'any')) return { ok: true };
  const items = Array.isArray(v) ? v : [v];
  const lits = real.flatMap(a => a.literals ?? []);
  const wantsNumber = real.some(a => a.kind === 'number');
  for (const it of items) {
    const s = String(it);
    if (lits.includes(s)) continue;
    if (lits.some(l => !isNaN(+l) && !isNaN(+s) && s !== '' && +l === +s)) continue;
    if (wantsNumber && s !== '' && !isNaN(+s)) continue;
    const ci = lits.find(l => l.toLowerCase() === s.toLowerCase());
    if (ci && caseless) continue; // the product says letter case of a value does not matter (value_case_insensitive)
    return { ok: false, why: ci ? `「${s}」 differs from the sheet's 「${ci}」 only in case` : `「${s}」 is not in the sheet's list (${lits.slice(0, 8).join(', ')}${lits.length > 8 ? ', …' : ''})` };
  }
  return { ok: true };
}

const KIND_TEXT: Record<string, string> = {
  value: 'Value not in the sheet', 'extra-param': 'Param not in the sheet for this event', 'name-case': 'Event name differs in case',
  'name-rule': 'Event name breaks the naming rule', 'bad-json': 'Params not readable', 'sink-missing': 'Sent to the verdict sink but missing from another',
  'sink-extra': 'Sent to another sink but missing from the verdict sink', 'not-in-sheet': 'Events not in the sheet (information)',
};

function check(sheet: Sheet, files: string[], p: Platform, cfg: Config, outDir: string, since?: string) {
  const pcOrNone = cfg.platforms?.[p];
  if (!pcOrNone?.sinks?.length) fail(`No log sinks set for ${p} in the product's qa_log_check.json: record how this platform's events reach the log first.`);
  const pc = pcOrNone!;
  const fired = readFired(files, pc.sinks, since);
  const primary = pc.primary ?? pc.sinks[0].name;
  const nameRe = cfg.event_name_re ? new RegExp(cfg.event_name_re) : undefined;
  const byName = new Map(sheet.events.map(e => [e.name, e]));
  const findings: { kind: string; event: string; sink: string; where: string; detail: string }[] = [];
  const seenValue = new Set<string>();                 // event|param|raw
  const seenEvents = new Map<string, number>();
  const firstLine: Record<string, string> = {};
  for (const f of fired.filter(x => x.sink === primary)) {
    const where = `${f.file.split(/[\\/]/).slice(-2).join('/')}:${f.line}${f.ts ? ` ${f.ts}` : ''}`;
    seenEvents.set(f.event, (seenEvents.get(f.event) ?? 0) + 1);
    firstLine[f.event] ??= where;
    if (nameRe && !nameRe.test(f.event)) findings.push({ kind: 'name-rule', event: f.event, sink: f.sink, where, detail: `Event name breaks the naming rule ${cfg.event_name_re}` });
    let ev = byName.get(f.event);
    if (!ev) {
      const ci = sheet.events.find(e => e.name.toLowerCase() === f.event.toLowerCase());
      findings.push({ kind: ci ? 'name-case' : 'not-in-sheet', event: f.event, sink: f.sink, where, detail: ci ? `Sheet spells it 「${ci.name}」` : 'Event is not in the sheet' });
      ev = ci; if (!ev) continue;
    }
    const params = expanded(sheet, ev);
    for (const [k, v] of Object.entries(f.params ?? {})) {
      if (k === '__unparsed__') { findings.push({ kind: 'bad-json', event: f.event, sink: f.sink, where, detail: `Params are not valid JSON: ${String(v).slice(0, 80)}` }); continue; }
      const par = params.find(x => x.name === k) ?? params.find(x => x.name.toLowerCase() === k.toLowerCase()) ?? (sheet.globals ?? []).find(x => x.name === k);
      if (!par) { findings.push({ kind: 'extra-param', event: f.event, sink: f.sink, where, detail: `Param 「${k}」=${JSON.stringify(v)} is not in the sheet for this event` }); continue; }
      const r = valueOk(v, par.values, !!cfg.value_case_insensitive);
      if (!r.ok) findings.push({ kind: 'value', event: f.event, sink: f.sink, where, detail: `${k}: ${r.why}` });
      for (const val of par.values) {
        const items = Array.isArray(v) ? v.map(String) : [String(v)];
        if (val.kind === 'any' || val.kind === 'number' || (val.literals ?? []).some(l => items.includes(l) || items.some(i => !isNaN(+i) && i !== '' && +i === +l))) seenValue.add(`${ev.name}|${par.name}|${val.raw}`);
      }
    }
  }
  // Sinks against each other: every primary event should appear in each other sink with the same params, and back.
  const others = pc.sinks.map(s => s.name).filter(n => n !== primary);
  const key = (f: Fired) => `${f.event}|${JSON.stringify(f.params ?? {}, Object.keys(f.params ?? {}).sort())}`;
  for (const o of others) {
    const count = (sink: string) => { const m = new Map<string, Fired[]>(); for (const f of fired.filter(x => x.sink === sink)) m.set(key(f), [...(m.get(key(f)) ?? []), f]); return m; };
    const a = count(primary), b = count(o);
    for (const [k, fs] of a) { const n = b.get(k)?.length ?? 0; if (n < fs.length) findings.push({ kind: 'sink-missing', event: fs[0].event, sink: o, where: `${fs[0].file.split(/[\\/]/).slice(-2).join('/')}:${fs[0].line}`, detail: `${fs.length - n} of ${fs.length} 「${primary}」 record(s) have no identical 「${o}」 record` }); }
    for (const [k, fs] of b) { const n = a.get(k)?.length ?? 0; if (n < fs.length) findings.push({ kind: 'sink-extra', event: fs[0].event, sink: o, where: `${fs[0].file.split(/[\\/]/).slice(-2).join('/')}:${fs[0].line}`, detail: `${fs.length - n} of ${fs.length} 「${o}」 record(s) have no identical 「${primary}」 record` }); }
  }
  // Coverage of the sheet for this platform.
  const cov: string[][] = [['event', 'tab', 'param', 'value', 'status', 'event_fired', 'value_seen']];
  for (const ev of sheet.events) {
    const params = expanded(sheet, ev);
    const firedN = seenEvents.get(ev.name) ?? 0;
    if (!params.some(x => x.values.some(v => v.kind !== 'note'))) cov.push([ev.name, ev.tab, '', '', status(ev.flags, {}, p), String(firedN), '']);
    for (const par of params) for (const v of par.values.filter(v => v.kind !== 'note'))
      cov.push([ev.name, ev.tab, par.name, v.raw, status(v.flags, ev.flags, p), String(firedN), seenValue.has(`${ev.name}|${par.name}|${v.raw}`) ? 'yes' : '']);
  }
  mkdirSync(outDir, { recursive: true });
  const csv = (rows: string[][]) => rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n') + '\n';
  writeFileSync(join(outDir, 'coverage.csv'), '\uFEFF' + csv(cov));
  const fails = findings.filter(f => !['not-in-sheet'].includes(f.kind));
  writeFileSync(join(outDir, 'log-check.json'), JSON.stringify({ platform: p, sheet: sheet.source, logs: files, since, sinks: pc.sinks, primary, fired: fired.length, findings,
    fired_events: Object.fromEntries(seenEvents), first_line: firstLine, seen_values: [...seenValue].sort() }, null, 2) + '\n');
  const pendingRows = cov.slice(1).filter(r => r[4] === 'pending');
  const md = [
    `# Log check — ${p === 'ios' ? 'iOS' : 'Android'}`, '',
    `- Logs: ${files.length} file(s)${since ? ` from ${since}` : ''}; events read: ${fired.length} (${pc.sinks.map(s => `${s.name} ${fired.filter(f => f.sink === s.name).length}`).join(', ')}); verdict sink: ${primary}`,
    `- Distinct events fired: ${seenEvents.size} of ${sheet.events.length} in the sheet`,
    `- Pending-QA values seen: ${pendingRows.filter(r => r[6] === 'yes' || (r[3] === '' && +r[5] > 0)).length} of ${pendingRows.length}`,
    `- Findings: ${fails.length} to look at, ${findings.length - fails.length} event(s) not in the sheet`, '',
    ...(['value', 'extra-param', 'name-case', 'name-rule', 'bad-json', 'sink-missing', 'sink-extra', 'not-in-sheet'] as const).flatMap(k => {
      const fs = findings.filter(f => f.kind === k);
      // One line per distinct finding, with how often and where it was first seen.
      const groups = new Map<string, typeof fs>();
      for (const f of fs) { const g = `${f.event}|${f.sink}|${f.detail}`; groups.set(g, [...(groups.get(g) ?? []), f]); }
      return fs.length ? [`## ${KIND_TEXT[k]} — ${groups.size}`, '', ...[...groups.values()].map(g => `- ${g[0].event} [${g[0].sink}] ${g[0].detail}${g.length > 1 ? ` × ${g.length}` : ''} (first: ${g[0].where})`), ''] : [];
    }),
    `## Fired per event`, '', ...[...seenEvents].sort().map(([e, n]) => `- ${e} × ${n}`), '',
  ].join('\n');
  writeFileSync(join(outDir, 'summary.md'), md);
  console.log(md.split('\n').slice(0, 6).join('\n'));
  console.log(`→ ${join(outDir, 'summary.md')}, log-check.json, coverage.csv`);
}

// ---------- ticks ----------
// A sheet row passes when its event fired in the verdict sink with no finding of any kind but 「not in the sheet」, and
// every value written on that row was seen. A merged QA cell is ticked only when every row it covers passes.
function ticks(sheet: Sheet, dir: string, p: Platform) {
  if (!sheet.qaCells) fail('events.json has no QA cell addresses: parse the sheet again with this version of log-check.ts.');
  const lc = join(dir, 'log-check.json');
  if (!existsSync(lc)) fail(`No ${lc}: run 「log-check.ts check」 first.`);
  const res = JSON.parse(readFileSync(lc, 'utf8')) as { platform: string; findings: { kind: string; event: string; detail: string }[]; fired_events?: Record<string, number>; first_line?: Record<string, string>; seen_values?: string[] };
  if (res.platform !== p) fail(`${lc} is for ${res.platform}, not ${p}.`);
  if (!res.seen_values) fail(`${lc} was written before 2026-12-23: run 「log-check.ts check」 again.`);
  const seen = new Set(res.seen_values), fired = res.fired_events ?? {};
  const bad = new Map<string, string>();
  for (const f of res.findings) if (f.kind !== 'not-in-sheet' && !bad.has(f.event)) bad.set(f.event, `${f.kind}: ${f.detail}`);
  type Unit = { tab: string; row: number; event: string; items: string[]; ok: boolean; why?: string };
  const units = new Map<string, Unit>();
  const unit = (tab: string, row: number, ev: Event) => { const k = `${tab}|${row}`; let u = units.get(k); if (!u) { u = { tab, row, event: ev.name, items: [], ok: true }; units.set(k, u); } return u; };
  const no = (u: Unit, why: string) => { if (u.ok) { u.ok = false; u.why = why; } };
  for (const ev of sheet.events) {
    const evNo = !fired[ev.name] ? 'event never fired' : bad.get(ev.name);
    const pend = (f: Flags) => status(f, ev.flags, p) === 'pending';
    if (pend(ev.flags) || status(ev.flags, {}, p) === 'pending') { const u = unit(ev.tab, ev.row, ev); u.items.push('(event)'); if (evNo) no(u, evNo); }
    const params = expanded(sheet, ev);
    for (const own of ev.params) {
      const vals = own.sameAs ? (params.find(x => x.name === own.name)?.values ?? []).map(v => ({ ...v, tab: ev.tab, row: own.row, flags: { ...v.flags, ...ev.flags } })) : own.values;
      for (const v of vals.filter(v => v.kind !== 'note')) {
        if (!pend(v.flags)) continue;
        const u = unit(v.tab, v.row, ev);
        u.items.push(`${own.name}=${v.raw}`);
        if (evNo) no(u, evNo);
        else if (!seen.has(`${ev.name}|${own.name}|${v.raw}`)) no(u, `${own.name}=${v.raw} not seen`);
      }
    }
  }
  // Group by the QA cell (a merged cell covers several rows).
  const cells = new Map<string, Unit[]>(), noColumn: Unit[] = [];
  for (const u of units.values()) {
    const addr = sheet.qaCells![`${u.tab}|${u.row}`]?.[p];
    if (!addr) { noColumn.push(u); continue; }
    const k = `${u.tab}|${addr}`; cells.set(k, [...(cells.get(k) ?? []), u]);
  }
  const tick: string[][] = [['tab', 'cell', 'event', 'rows', 'values', 'evidence']], held: string[] = [];
  for (const [k, us] of cells) {
    const [tab, addr] = k.split('|');
    const fail1 = us.find(u => !u.ok);
    const rows = us.map(u => u.row).sort((a, b) => a - b).join(' ');
    const evs = [...new Set(us.map(u => u.event))];
    if (fail1) { held.push(`- ${tab}!${addr} (row ${rows}, ${evs.join(', ')}): ${fail1.why}`); continue; }
    tick.push([tab, addr, evs.join(' '), rows, us.flatMap(u => u.items).join('; '), evs.map(e => res.first_line?.[e] ?? '').join(' ')]);
  }
  const csv = (rows: string[][]) => rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n') + '\n';
  writeFileSync(join(dir, 'ticks.csv'), '\uFEFF' + csv(tick));
  const passedNoCol = noColumn.filter(u => u.ok);
  const md = [`# QA cells to tick — ${p === 'ios' ? 'iOS' : 'Android'}`, '',
    `Scope 「unticked」: tick each cell below from empty / FALSE to TRUE, and nothing else. Read back after.`, '',
    `## To tick — ${tick.length - 1}`, '', ...tick.slice(1).map(r => `- ${r[0]}!${r[1]} — ${r[2]} (row ${r[3]}): ${r[4]}`), '',
    `## Not ticked (did not pass or not reached) — ${held.length}`, '', ...held, '',
    `## Passed, but the tab has no QA column — ${passedNoCol.length}`, '', ...passedNoCol.map(u => `- ${u.tab} row ${u.row} ${u.event}: ${u.items.join('; ')}`), ''].join('\n');
  writeFileSync(join(dir, 'ticks.md'), md);
  console.log(`${tick.length - 1} cell(s) to tick, ${held.length} held, ${passedNoCol.length} passed with no QA column → ${join(dir, 'ticks.md')}, ticks.csv`);
}

function config(product?: string): Config {
  if (!product) return {};
  const f = join('library', product, 'profile', 'qa_log_check.json');
  return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
}

const [cmd, ...rest] = pos;
const platformArg = opt('--platform');
const platform = (platformArg === 'ios' || platformArg === 'android' ? platformArg : '') as Platform;
if (cmd === 'parse') {
  const file = rest[0] ?? fail('parse <sheet.xlsx> --out <events.json>');
  const out = opt('--out') ?? fail('--out <events.json> is required');
  const sheet = await parse(resolve(file));
  sheet.source = opt('--source') ?? file;
  const nameRe = config(opt('--product')).event_name_re;
  if (nameRe) for (const e of sheet.events) if (!new RegExp(nameRe).test(e.name)) sheet.issues.push({ tab: e.tab, row: e.row, event: e.name, issue: `Event name breaks the naming rule ${nameRe}` });
  mkdirSync(dirname(resolve(out)), { recursive: true });
  writeFileSync(out, JSON.stringify(sheet, null, 2) + '\n');
  const params = sheet.events.reduce((n, e) => n + e.params.length, 0), vals = sheet.events.reduce((n, e) => n + e.params.reduce((m, p) => m + p.values.length, 0), 0);
  console.log(`${sheet.events.length} events, ${params} params, ${vals} values from ${new Set(sheet.events.map(e => e.tab)).size} tabs → ${out}`);
  if (sheet.issues.length) { console.log(`${sheet.issues.length} sheet issue(s):`); for (const i of sheet.issues) console.log(`  ${i.tab} row ${i.row}${i.event ? ` ${i.event}` : ''}: ${i.issue}`); }
} else if (cmd === 'plan') {
  if (platform !== 'ios' && platform !== 'android') fail('--platform ios|android');
  const sheet: Sheet = JSON.parse(readFileSync(rest[0] ?? fail('plan <events.json> --platform …'), 'utf8'));
  const sc = opt('--scope') ?? 'all';
  if (sc !== 'unticked' && sc !== 'all') fail('--scope unticked|all');
  const md = plan(sheet, platform, sc as Scope);
  const out = opt('--md');
  if (out) { writeFileSync(out, md); console.log(`→ ${out}`); } else console.log(md);
} else if (cmd === 'check') {
  if (platform !== 'ios' && platform !== 'android') fail('--platform ios|android');
  const sheet: Sheet = JSON.parse(readFileSync(rest[0] ?? fail('check <events.json> <logs>… --platform … --product …'), 'utf8'));
  const files = logFiles(rest.slice(1));
  if (!files.length) fail('No .txt / .log files given.');
  const firstDir = statSync(rest[1]).isDirectory() ? rest[1] : dirname(rest[1]);
  check(sheet, files, platform, config(opt('--product')), opt('--out') ?? join(firstDir, 'log-check'), opt('--since'));
} else if (cmd === 'ticks') {
  if (platform !== 'ios' && platform !== 'android') fail('--platform ios|android');
  const sheet: Sheet = JSON.parse(readFileSync(rest[0] ?? fail('ticks <events.json> <log-check dir> --platform …'), 'utf8'));
  ticks(sheet, rest[1] ?? fail('ticks <events.json> <log-check dir> --platform …'), platform);
} else {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).map(l => l.slice(3)).join('\n'));
}
