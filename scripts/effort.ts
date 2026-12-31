// How much AI usage and phone time a run of a table will take, before it starts, and how close that was afterwards
// (user, 2026-12-30; the `test-effort` skill). Reading only: it changes no table, run or model.
// Usage:
//   node scripts/effort.ts spec <platform> --scope <file.json|-> [--json]
//     a rough estimate from the spec reader's scenario and entry-route counts, before any draft, table or run
//   node scripts/effort.ts <product>/<feature> <platform> [--csv <cases.csv>] [--cases TC-001,TC-002]
//        [--heavy TC-003] [--light TC-004] [--list] [--json]
//     the approved table (or --csv, a draft's), its MUI rows left out; --cases takes a part of it; --heavy / --light
//     correct a case the words put on the wrong side; --list names the heavy cases. When the table has a full Claude
//     run, its real figures are printed too: for a repeat run they are the better forecast.
//   node scripts/effort.ts check <run dir> [--json]
//     the same estimate for the cases a finished run really executed, against what it used
// The model: lib/effort.ts and library/effort-model.json.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readRecords } from './lib/csv.ts';
import { estimate, readModel, weeklyTokens, type CaseRow } from './lib/effort.ts';
import { estimateSpec } from './lib/spec-effort.ts';
import { ROOT, assertIds, tableDir } from './lib/library.ts';
import { SEAT } from './lib/settings.ts';
import { readCalibration } from './lib/usage-estimate.ts';

const USAGE = 'Usage: node scripts/effort.ts <product>/<feature> <platform> [--csv <cases.csv>] [--cases IDs] [--heavy IDs] [--light IDs] [--list] [--json]\n       node scripts/effort.ts spec <platform> --scope <file.json|-> [--json]\n       node scripts/effort.ts check <run dir> [--json]';
const fail = (s: string): never => { console.error(s); process.exit(2); };
const { values: opt, positionals: pos } = (() => {
  try {
    return parseArgs({ allowPositionals: true, options: { scope: { type: 'string' }, csv: { type: 'string' }, cases: { type: 'string' }, heavy: { type: 'string' }, light: { type: 'string' }, list: { type: 'boolean' }, json: { type: 'boolean' } } });
  } catch (e) { return fail(`${(e as Error).message}\n${USAGE}`); }
})();
if (pos.length !== 2) fail(USAGE);
if (pos[0] !== 'spec' && opt.scope !== undefined) fail('--scope is only for spec estimates.');

const model = readModel(), week = weeklyTokens(readCalibration(), SEAT);
const M = (n: number) => `${(n / 1e6).toFixed(1)}M`, h = (n: number) => `${n.toFixed(1)} h`;
const off = (est: number, real: number) => `${est >= real ? '+' : '−'}${Math.abs((est / real - 1) * 100).toFixed(0)}%`;
const span = (n: number, [lo, hi]: [number, number], f: (n: number) => string) => `${f(n * lo)}–${f(n * hi)}`;

/** The rows a run executed: recorded with a result, not carried from an earlier run, not MUI. */
const executed = (dir: string) => readRecords(readFileSync(join(dir, 'results.csv'), 'utf8'))
  .filter(r => r['Recorded At'] && r.Result && r.Result !== 'Not run' && !r.Carried && r.Section !== 'MUI');
const usedCodex = (dir: string) => { const f = join(dir, 'tokens-codex.jsonl'); return existsSync(f) && statSync(f).size > 0; };

type Actual = { run: string; cases: number; tokens: number; hours: number; source: string; noRecord: number };
function actual(dir: string, rows: Record<string, string>[]): Actual | null {
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts', 'run-compare.ts'), dir, '--json'], { encoding: 'utf8', maxBuffer: 64e6 });
  if (r.status !== 0) return null;
  const b = JSON.parse(r.stdout).before as { weighted: number; time: number; usageFrom: string; segments: { segment: string; messages: number; time: number }[] };
  if (!b.weighted) return null;
  // a segment with phone time but no message lost its record; one with neither was written down in one go, its usage in the next segment's
  const silent = new Set(b.segments.filter(s => !s.messages && s.time > 5 * 60_000).map(s => s.segment)), agents = b.usageFrom === 'segment agents';
  // run-compare counts the segment agents alone where it can; the model's figure includes the orchestrator
  return { run: basename(dir), cases: rows.length, tokens: b.weighted * (agents ? 1 + model.overhead : 1), hours: b.time / 3.6e6, source: b.usageFrom, noRecord: rows.filter(x => silent.has(x.Segment || '-')).length };
}
const notes = (a: Actual) => [
  a.source === 'segment agents' ? `tokens: the segment agents' own, plus ${Math.round(model.overhead * 100)}% for the orchestrator` : 'tokens: the run folder\'s ledger, which can hold messages of another run made at the same time',
  ...(a.noRecord ? [`${a.noRecord} cases have no token record: the real figure is higher`] : []),
];

if (pos[0] === 'spec') {
  const scope = opt.scope || fail(USAGE);
  if (Object.keys(opt).some(k => k !== 'scope' && k !== 'json')) fail(USAGE);
  if (scope === '-' && process.stdin.isTTY) fail('Pipe the spec group JSON array to --scope - or use --scope <file.json>.');
  try {
    const raw = readFileSync(scope === '-' ? 0 : scope, 'utf8').replace(/^\uFEFF/, '');
    const forecast = estimateSpec(JSON.parse(raw), pos[1], model, week);
    if (opt.json) console.log(JSON.stringify({ ...forecast, seat: SEAT }, null, 2));
    else {
      const { groups, low, likely, high, planning } = forecast;
      const tokens = (n: number) => n < 1e6 ? Math.round(n).toLocaleString('en-US') : M(n);
      const hours = (n: number) => n < 1 ? `${+(n * 60).toFixed(1)} min` : h(n);
      const pct = (n: number) => n > 0 && n < 0.01 ? '<0.01%' : `${n.toFixed(2)}%`;
      console.log(`Spec estimate · Claude · ${forecast.platform} · one functional run`);
      console.log('  Scope     scenarios + entry routes = expected cases (heavy) / weighted tokens / active phone time / estimated weekly share');
      for (const [label, s] of [['Low', low], ['Likely', likely], ['High', high]] as const)
        console.log(`  ${label.padEnd(9)} ${s.scenarios} + ${s.routes} = ${s.cases} (${s.heavy}) / ${tokens(s.tokens)} / ${hours(s.hours)} / ${pct(s.weekPct)}`);
      const { low: a, high: b } = planning;
      console.log(`  Planning range including model variation: ${tokens(a.tokens)}–${tokens(b.tokens)} weighted tokens, ${hours(a.hours)}–${hours(b.hours)}, ${pct(a.weekPct)}–${pct(b.weekPct)} of a ${SEAT}× seat's week.`);
      for (const g of groups) console.log(`  ${g.source} — normal ${g.normal.join('/')}, heavy ${g.heavy.join('/')}${g.routes[2] ? `, routes ${g.routes.join('/')}` : ''}${g.extraMinutes[2] ? `, extra wait ${g.extraMinutes.join('/')} min` : ''}`);
      console.log(`  With Codex instead: about ${pct(forecast.codex.weekPct)} of its week, ${hours(forecast.codex.hours)} (from the case count alone, two tables measured).`);
      console.log('  ' + forecast.assumption);
    }
  } catch (e) {
    fail(e instanceof SyntaxError ? 'Invalid JSON. Supply the scope array described in the test-effort skill.' : (e as Error).message);
  }
} else if (pos[0] === 'check') {
  const dir = resolve(pos[1]);
  if (!existsSync(join(dir, 'results.csv'))) fail(`No results.csv in ${pos[1]}`);
  if (usedCodex(dir)) fail('This run used Codex: the model is fitted on Claude runs only.');
  const rows = executed(dir), e = estimate(rows as unknown as CaseRow[], model, week), a = rows.length ? actual(dir, rows) : null;
  if (!a) fail('No Claude token record for this run on this computer or in its folder.');
  const inBasis = model.basis.some(b => dir.endsWith(b));
  if (opt.json) console.log(JSON.stringify({ estimate: e, actual: a, inBasis }, null, 2));
  else {
    console.log(`${a!.run}: ${e.cases} cases run, ${e.heavy.length} heavy, ${e.points} points`);
    console.log(`  tokens      estimated ${M(e.tokens)}, used ${M(a!.tokens)} (${off(e.tokens, a!.tokens)})`);
    console.log(`  phone time  estimated ${h(e.hours)}, took ${h(a!.hours)} (${off(e.hours, a!.hours)})`);
    for (const n of notes(a!)) console.log(`  note: ${n}`);
    if (inBasis) console.log('  note: the model was fitted on this run, so this is no test of it');
  }
} else {
  const [feature, platform] = pos;
  try { assertIds(feature, platform); } catch (e) { fail((e as Error).message); }
  const csv = opt.csv ? resolve(opt.csv) : join(tableDir(feature, platform), 'cases.csv');
  if (!existsSync(csv)) fail(`No table at ${csv}`);
  const all = readRecords(readFileSync(csv, 'utf8')).filter(r => r.ID && r.Change !== 'removed') as unknown as CaseRow[];
  const ids = (s?: string) => { const v = new Set((s ?? '').split(',').map(x => x.trim()).filter(Boolean)); const no = [...v].filter(x => !all.some(r => r.ID === x)); if (no.length) fail(`Not in the table: ${no.join(', ')}`); return v; };
  const only = ids(opt.cases), heavy = ids(opt.heavy), light = ids(opt.light);
  const both = [...heavy].filter(x => light.has(x)); if (both.length) fail(`Both --heavy and --light: ${both.join(', ')}`);
  const picked = only.size ? all.filter(r => only.has(r.ID)) : all, rows = picked.filter(r => r.Section !== 'MUI'), mui = picked.length - rows.length;
  if (!rows.length) fail('No cases to estimate: MUI rows are not covered by the model.');
  const e = estimate(rows, model, week, { heavy, light });
  // The newest full Claude run of the table: most of these cases, executed.
  let last: Actual | null = null;
  const runs = join(tableDir(feature, platform), 'runs');
  if (!only.size && existsSync(runs)) for (const d of readdirSync(runs).filter(x => /^20\d\d-/.test(x)).sort().reverse()) {
    const dir = join(runs, d);
    if (!existsSync(join(dir, 'results.csv')) || usedCodex(dir)) continue;
    const x = executed(dir);
    if (x.length >= rows.length * 0.8 && (last = actual(dir, x))) break;
  }
  const extrapolated = !model.platforms.includes(platform);
  if (opt.json) console.log(JSON.stringify({ feature, platform, muiLeftOut: mui, ...e, tokenRange: model.tokenRange, timeRange: model.timeRange, extrapolated, lastRun: last }, null, 2));
  else {
    console.log(`${feature} ${platform}: ${e.cases} cases, ${e.heavy.length} heavy, ${e.points} points${mui ? ` (${mui} MUI rows left out)` : ''}`);
    console.log(`  tokens      ${M(e.tokens)} weighted (${span(e.tokens, model.tokenRange, M)}), about ${e.weekPct.toFixed(1)}% of a ${SEAT}× seat's week`);
    console.log(`  phone time  ${h(e.hours)} (${span(e.hours, model.timeRange, h)})`);
    if (opt.list) console.log(`  heavy cases ${e.heavy.join(', ') || 'none'}`);
    if (extrapolated) console.log(`  note: the model was fitted on ${model.platforms.join(', ')} runs only; treat this as a rough guess`);
    if (last) {
      console.log(`  last full run ${last.run}: ${last.cases} cases, ${M(last.tokens)}, ${h(last.hours)}. For the same table in the same run format, plan with these.`);
      for (const n of notes(last)) console.log(`    note: ${n}`);
    }
  }
}
