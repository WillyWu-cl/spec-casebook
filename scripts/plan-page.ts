// Build the run-plan page: phases, segments and every case with its latest result, plus checkpoints and the run log.
// Usage: node scripts/plan-page.ts <product>/<feature> <platform> <draft id> <run plan .md> [--out <file.html>]
//        node scripts/plan-page.ts <product>/<feature> <platform> <draft id> <run plan .md> --serve [port] [--lan]
// --serve keeps a local page up (default http://127.0.0.1:4390/) that rebuilds from the files on every request and
// polls data.json every 10 s, so each `run-log.ts set` shows up live with no extra step from the worker. Served, the
// cases of rounds that are not current come slim and segment.json?phase=&seg= gives a segment's full rows (`slim`).
// --lan binds 0.0.0.0 so other computers on the network can open it (no auth: anyone on the LAN can read it).
// Without --serve the page is static and self-contained (data inline, no fetch), for publishing as an artifact.
// Time and usage per phase and segment: wall / test / idle (gaps over 15 min) from each run folder's activity points
// (same as `run-log.ts time`); Claude tokens from each run folder's tokens.jsonl, which every build tops up from this
// machine's transcripts (sessions naming the run folder, inside its active spans; lib/run-ledger.ts);
// plan usage, shown only as % of a 6.25× Team seat (user, 2026-12-10: no other size on any page; the template divides
// the stored unit, plan-% × proMultiplier, by CB_SEAT in page-shared.js.tpl). Primary figure: "est. from token rate" = the row's weighted tokens (the
// fixed weights of lib/usage-estimate.ts: input 1, cache write 1.25, cache read 0.1, output 5) × a rate calibrated in
// library/usage-calibration.json, one file for every feature and platform ({ basis: phase id, fiveHourPct, seat, source, weekPerFiveHour, basisWeightedTokens? }):
// basisWeightedTokens carries the basis phase's weighted tokens when it ran on another platform (Android borrows iOS P1). rate = fiveHourPct ×
// seat ÷ the basis phase's weighted tokens. Weekly (rough) = that × weekPerFiveHour, or, when null, × the weekly ÷
// 5-hour ratio of the latest seat's readings. Secondary: "account total (shared)" from runs/usage.jsonl snapshots
// (usage-log.ts): the account's increments during the active time. Each snapshot carries its account's seat size
// (proMultiplier: 6.25 on every new reading, another value on older rows; a row without one inherits the previous
// row's); stored unit = plan-% × that value, and a change of it marks an account switch (no window spans it). Other users of a shared account are
// invisible to these transcripts, so the account figure is only an upper bound.
// The page leads with the current run and puts earlier runs (their phases and time / usage table) after it. Current =
// phases.json's "current" list when set, else the newest phase marked "round": true and every phase after it, else
// every phase (user, 2026-10-22: a new draft or plan starts at the top; earlier runs follow in the order they ran).
// Two or more rounds in "current" (two phones running R5 and R6 at once) are runs of their own, never one merged run
// (user, 2026-12-15): each has its own entry in the run menu, marked current, and the page opens on the first.
// Reads drafts/<draft>/phases.json, the approved cases.csv, every runs/*/results.csv (latest record per case wins),
// each run folder's run-state.md checkpoints, and the "## Log" list of the run plan. Default output:
// library/<product>/<feature>/<platform>/runs/plan.html. Re-run it whenever the run moves on.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { networkInterfaces } from 'node:os';
import { join } from 'node:path';
import { readRecords } from './lib/csv.ts';
import { zhCaseText } from './lib/zh.ts';
import { localKnown, localRunMessages, segmentRecords, syncTokens } from './lib/run-ledger.ts';
import { CODEX_LEDGER, UNMETERED, codexShare, readCodexLimits, readCodexScope, readLedger, syncCodex, weightOf, type CodexLimits } from './lib/codex-usage.ts';
import { H5, WEEK, W, activity, inAny, estimator, series, wsum, type Series, increments, readCalibration, readSnaps, weeklyRatio, weight, type Span } from './lib/usage-estimate.ts';
import { addMsg, projectTranscripts, zero, type Msg, type U } from './token-usage.ts';
import { withShared } from './lib/page-shared.ts';

const args = process.argv.slice(2);
const oi = args.indexOf('--out'); const outArg = oi >= 0 ? args.splice(oi, 2)[1] : undefined;
const si = args.indexOf('--serve'); const serve = si >= 0;
const portArg = serve && /^\d+$/.test(args[si + 1] ?? '') ? Number(args.splice(si, 2)[1]) : (serve ? (args.splice(si, 1), 4390) : 0);
const li = args.indexOf('--lan'); const lan = li >= 0; if (lan) args.splice(li, 1);
const [feature, platform, draft, planPath] = args;
if (!feature || !platform || !draft || !planPath) { console.error('Usage: node scripts/plan-page.ts <product>/<feature> <platform> <draft id> <run plan .md> [--out f.html | --serve [port] [--lan]]'); process.exit(2); }
const ROOT = join(import.meta.dirname, '..');
const base = join(ROOT, 'library', feature, platform);
const runsDir = join(base, 'runs');

// fiveHour / weekly: account increments during the active time (stored unit: plan-% × proMultiplier); models: message count per model ID.
type Stat = { first: number; last: number; test: number; idle: number; gaps: number; tokens: U; models: Record<string, number>; fiveHour: number | null; weekly: number | null; approx: boolean; codex: U; codexWt: number; codexH5: number | null; codexWeek: number | null };
const newStat = (): Stat => ({ first: Infinity, last: -Infinity, test: 0, idle: 0, gaps: 0, tokens: zero(), models: {}, fiveHour: null, weekly: null, approx: false, codex: zero(), codexWt: 0, codexH5: null, codexWeek: null });

// Each build rereads every table and results.csv, and checks thousands of token messages against thousands of
// activity spans. Both made a warm build take about 1.3 s, so the page was slow to open and each 10 s poll was too
// (2026-12-02). Two fixes:
// - Parsed CSVs are kept until the file's size or mtime changes. The rows are only read, never changed.
const csvMemo = new Map<string, { key: string; rows: Record<string, string>[] }>();
const records = (file: string) => {
  const s = statSync(file), key = `${s.size}:${s.mtimeMs}`, c = csvMemo.get(file);
  if (c?.key === key) return c.rows;
  const rows = readRecords(readFileSync(file, 'utf8')); csvMemo.set(file, { key, rows }); return rows;
};
// - Whether a time falls in any span is a binary search (lib/usage-estimate.ts inAny), not a scan of every span.


function buildData() {
  // Phases merged into another (P2 and P3 inside P23) are shown only through the phase that runs them.
  const phasesFile = JSON.parse(readFileSync(join(base, 'drafts', draft, 'phases.json'), 'utf8'));
  const own = (p: any, f: any) => ({ ...p, needsOf: f.needs ?? {} });
  let phases = phasesFile.phases.filter((p: any) => !p.merged_into).map((p: any) => own(p, phasesFile));
  const lastRound = phases.map((p: any, i: number) => p.round ? i : -1).filter((i: number) => i >= 0).at(-1);
  const currentIds = new Set<string>(phasesFile.current ?? (lastRound === undefined ? phases.map((p: any) => p.id) : phases.slice(lastRound).map((p: any) => p.id)));
  // Runs planned in another draft's phases.json (round 1 of an older table): kept so Progress can switch to them, but
  // only the phases that ran (a run folder's run-state names them); the plan's own draft wins for a phase in both.
  const draftsDir = join(base, 'drafts');
  const others = readdirSync(draftsDir).filter(d => d !== draft && existsSync(join(draftsDir, d, 'phases.json'))).sort();
  const extra: { before: any[]; after: any[] } = { before: [], after: [] };
  for (const d of others) {
    let f: any; try { f = JSON.parse(readFileSync(join(draftsDir, d, 'phases.json'), 'utf8')); } catch { continue; }
    for (const p of f.phases ?? []) if (!p.merged_into && ![...phases, ...extra.before, ...extra.after].some((x: any) => x.id === p.id)) (d < draft ? extra.before : extra.after).push({ ...own(p, f), fromDraft: d });
  }
  // Case text: the approved table, then the plan's draft for rows it does not have yet (a run plan built before
  // approval), then the other drafts (rows an older run tested that the table has since dropped).
  const csvs = [...others.map(d => join(draftsDir, d, 'draft.csv')), join(draftsDir, draft, 'draft.csv'), join(base, 'cases.csv')].filter(f => existsSync(f));
  const cases = Object.fromEntries(csvs.flatMap(f => records(f).map(r => [r.ID, r] as const)));
  // 中文 mode's case text (lib/zh.ts): the table's Chinese copy, then the drafts' for rows only a draft has
  const zh = Object.assign({}, ...csvs.map(f => zhCaseText(f, records(f))));
  const manifest = existsSync(join(base, 'manifest.json')) ? JSON.parse(readFileSync(join(base, 'manifest.json'), 'utf8')) : {};
  
  // Latest result per case across run folders, and which run folder a phase uses.
  const latest: Record<string, { result: string; disp: string; actual: string; at: number; run: string }> = {};
  // A round phase ("round": true, e.g. P9) re-runs rows that ran before; it shows only results from its own run folder.
  const byRun: Record<string, typeof latest> = {};
  const phaseRun: Record<string, string> = {};
  const checkpoints: { time: string; next: string; text: string; run: string }[] = [];
  const runOf: Record<string, string> = {};   // phase → run folder name
  const spans: Span[] = [], idles: { a: number; b: number; phase: string; seg: string }[] = [];
  const stat: Record<string, Stat> = {};   // keys: "<phase>" and "<phase>/<segment>"
  let build = '';
  const phaseBuild: Record<string, string> = {};
  for (const d of readdirSync(runsDir).filter(d => statSync(join(runsDir, d)).isDirectory()).sort()) {
    const rc = join(runsDir, d, 'results.csv'); if (!existsSync(rc)) continue;
    const state = existsSync(join(runsDir, d, 'run-state.md')) ? readFileSync(join(runsDir, d, 'run-state.md'), 'utf8') : '';
    // the phase id: P1, R3, P23, and phases named without a number such as MUI (2026-11-24)
    const ph = state.match(/^# Run state — ([A-Z][A-Za-z]*\d*)\b/m)?.[1]; if (ph) { phaseRun[ph] = `runs/${d}/`; runOf[ph] = d; }
    const b = (state.match(/\b[A-Z][A-Za-z]+(?: iOS)? (\d+\.\d+\.\d+ \(\d+\))/)?.[1] ?? state.match(/\b[A-Z][A-Za-z]+(?: Mobile)? for Android (\d+\.\d+\.\d+) \(versionCode (\d+)\)/)?.slice(1).join(" (").concat(")") ?? state.match(/\b(\d+\.\d+\.\d+ \(\d{7}\))/)?.[1]); if (b) { build = b; if (ph) phaseBuild[ph] = b; }
    for (const m of state.matchAll(/^### (\S+)( · next (\S+) \(([^)]*)\)| · all recorded)?\n[^\n]*\n\n([\s\S]*?)(?=\n### |\s*$)/gm))
      checkpoints.push({ time: m[1].replace('T', ' ').slice(0, 16) + ' UTC', next: m[3] ? `${m[3]} (${m[4]})` : 'all recorded', text: m[5].trim().replace(/\s+/g, ' ').slice(0, 420) + (m[5].length > 420 ? '…' : ''), run: d });
    if (!ph) continue;   // older runs (before phases) don't count toward this plan
    const rows = records(rc);
    const act = activity(join(runsDir, d), rows, ph);
    spans.push(...act.spans); idles.push(...act.idle.map(g => ({ ...g, phase: ph })));
    if (act.first !== undefined) Object.assign(stat[ph] ??= newStat(), { first: act.first, last: act.last });
    for (const r of rows) {
      const at = Date.parse(r['Recorded At']) || 0;
      const rec = { result: r.Result || 'Not run', disp: r.Disposition || '', actual: r.Actual || '', at, run: d };
      if (!latest[r.ID] || at >= latest[r.ID].at) latest[r.ID] = rec;
      ((byRun[d] ??= {})[r.ID]) = rec;
    }
  }
  
  phases = [...extra.before.filter((p: any) => runOf[p.id]), ...phases, ...extra.after.filter((p: any) => runOf[p.id])];

  // Tokens per run folder: its tokens.jsonl (committed, so every computer counts the same messages) plus what this
  // machine's transcripts add to it: messages of sessions that name the run folder, inside its active spans. A message
  // inside two runs' spans counts for the run that started later.
  const files = projectTranscripts(ROOT), local = localRunMessages(files, new Set(Object.values(runOf)), feature, platform), known = localKnown(files);
  const claim = new Map<string, { m: Msg; ph: string }>();
  for (const [ph, d] of Object.entries(runOf).sort((a, b) => (stat[a[0]]?.first ?? 0) - (stat[b[0]]?.first ?? 0))) {
    const has = inAny(spans.filter(sp => sp.phase === ph));
    const inSpan = (m: Msg & { whole?: boolean }) => !!m.whole || has(m.t);
    for (const m of syncTokens(join(runsDir, d, 'tokens.jsonl'), (local.get(d) ?? []).filter(inSpan), { known, mine: local.get(d) ?? [] })) claim.set(m.id, { m, ph });
  }
  const byPhase: Record<string, Msg[]> = {};
  for (const { m, ph } of claim.values()) (byPhase[ph] ??= []).push(m);
  const ser: Record<string, Series> = Object.fromEntries(Object.keys(runOf).map(ph => [ph, series(byPhase[ph] ?? [])]));
  const empty = series([]);
  // Time and tokens per phase and segment.
  const st = (k: string) => stat[k] ??= newStat();
  for (const sp of spans) for (const s of [st(sp.phase), st(`${sp.phase}/${sp.seg}`)]) {
    s.test += sp.b - sp.a; s.first = Math.min(s.first, sp.a); s.last = Math.max(s.last, sp.b);
  }
  // The report and Progress use the next exercised case for each message, including
  // work outside active spans. Messages after the last case belong to wrap-up.
  const messageStats = (phase: string, segment: string, t: number) => {
    const pair = [st(phase), st(`${phase}/${segment}`)];
    for (const s of pair) {
      s.first = Math.min(s.first, t);
      s.last = Math.max(s.last, t);
    }
    return pair;
  };
  // Codex's usage of a run made with it (2026-12-15: R4 showed 1.3M Claude tokens for a run that used 67M of Codex's):
  // the run folder's tokens-codex.jsonl (lib/codex-usage.ts), kept apart from `tokens` so that the seat estimate
  // below stays Claude's. A run active in the last 36 hours is topped up from this computer's Codex sessions first,
  // as tokens.jsonl is from Claude's. Use the same segment boundaries as the exported report.
  // Its share of the Codex plan (codex-limits.json beside the ledger: the account's own readings and a rate from
  // the run's own limit window, lib/codex-usage.ts) is summed per message, as the tokens are.
  let codexMessages = 0; const codexPlan: Record<string, CodexLimits> = {};
  for (const [ph, d] of Object.entries(runOf)) {
    const dir = join(runsDir, d), rows = records(join(dir, 'results.csv')), recs = segmentRecords(rows);
    if ((stat[ph]?.last ?? 0) > Date.now() - 36 * 3_600_000) { try { syncCodex(dir, feature, rows); } catch {} }
    const scope = readCodexScope(dir);
    if (scope) {
      st(ph).first = Math.min(st(ph).first, Date.parse(scope.start));
      if (scope.through) st(ph).last = Math.max(st(ph).last, Date.parse(scope.through));
    }
    const lim = readCodexLimits(dir); if (lim?.windows.length) codexPlan[ph] = lim;
    const segment = (m: Msg) => recs.find(r => r.t >= m.t)?.seg ?? 'wrap-up';
    for (const m of ser[ph].msgs) {
      for (const s of messageStats(ph, segment(m), m.t)) {
        addMsg(s.tokens, m);
        if (!m.model.startsWith('<')) s.models[m.model] = (s.models[m.model] ?? 0) + 1;
      }
    }
    const missingH5 = new Set<Stat>(), missingWeek = new Set<Stat>();
    for (const m of readLedger(join(dir, CODEX_LEDGER))) {
      const share = codexShare(lim, m);
      for (const s of messageStats(ph, segment(m), m.t)) {
        addMsg(s.codex, m); s.codexWt += weightOf(m);
        if (UNMETERED.test(m.model)) continue;
        if (share.h5 == null) missingH5.add(s);
        else s.codexH5 = (s.codexH5 ?? 0) + share.h5;
        if (share.week == null) missingWeek.add(s);
        else s.codexWeek = (s.codexWeek ?? 0) + share.week;
      }
      codexMessages++;
    }
    // A partial estimate would understate a phase containing an uncalibrated model.
    for (const s of missingH5) s.codexH5 = null;
    for (const s of missingWeek) s.codexWeek = null;
  }
  for (const g of idles) for (const s of [st(g.phase), st(`${g.phase}/${g.seg}`)]) { s.idle += g.b - g.a; s.gaps++; }
  // Plan usage, in the stored unit (plan-% × the snapshot's proMultiplier; the page shows it ÷ 6.25). Account figure: each increment the run overlaps, split
  // between its phases (and segments) by their weighted tokens inside it (active time if none).
  const { snaps, seatAssumed, readings } = readSnaps(runsDir);
  const claudeSpans = spans.filter(sp => !st(sp.phase).codex.messages || st(sp.phase).tokens.messages);
  const total = { fiveHour: 0, weekly: 0, outside5: 0, outsideW: 0, approx: false };
  const incs = { fiveHour: increments(snaps, 'fiveHour', H5), weekly: increments(snaps, 'weekly', WEEK) };
  for (const key of ['fiveHour', 'weekly'] as const) for (const inc of incs[key]) {
    const pro = inc.pct * inc.mult;
    total.approx ||= inc.approx;
    // only the spans this increment overlaps (each increment used to map over every span three times, 2026-12-02)
    const hit = claudeSpans.filter(sp => sp.b > inc.from && sp.a < inc.to);
    if (!hit.length) { total[key === 'fiveHour' ? 'outside5' : 'outsideW'] += pro; continue; }
    const ov = hit.map(sp => Math.min(sp.b, inc.to) - Math.max(sp.a, inc.from));
    const tw = hit.map(sp => wsum(ser[sp.phase] ?? empty, Math.max(sp.a, inc.from), Math.min(sp.b, inc.to)));
    const runW = tw.reduce((x, y) => x + y, 0), by = runW ? tw : ov, sum = by.reduce((x, y) => x + y, 0);
    total[key] += pro;
    hit.forEach((sp, i) => {
      for (const s of [st(sp.phase), st(`${sp.phase}/${sp.seg}`)]) { s[key] = (s[key] ?? 0) + pro * by[i] / sum; s.approx ||= inc.approx; }
    });
  }
  // Token-rate estimate. rate = the calibrated 5-hour figure (stored unit) ÷ the basis phase's weighted tokens; the weekly ratio as
  // lib/usage-estimate.ts weeklyRatio() explains.
  const cal = readCalibration(runsDir);
  const basisW = cal ? (stat[cal.basis] ? weight(stat[cal.basis].tokens) : cal.basisWeightedTokens ?? 0) : 0;
  const rate = cal && basisW ? cal.fiveHourPct * (cal.seat ?? 1) / basisW : null;
  const { weekRatio, weekBasis } = weeklyRatio(cal, readings);
  const est = estimator(rate, weekRatio);
  for (const s of Object.values(stat)) {
    if (s.codex.messages && !s.tokens.messages) continue;
    for (const x of readings) {
      const t = Date.parse(x.at); if (t < s.first || t > s.last) continue;
      if (x.fiveHourPct != null) s.fiveHour ??= 0;
      if (x.weeklyPct != null) s.weekly ??= 0;
    }
  }
  // Seat size(s) in force during a phase: the latest snapshot at or before its start, plus any inside it.
  const seatsIn = (s: Stat) => [...new Set(snaps.filter((x, i) => { const t = Date.parse(x.at); return (t > s.first && t <= s.last) || (t <= s.first && !(snaps[i + 1] && Date.parse(snaps[i + 1].at) <= s.first)); }).map(x => x.proMultiplier))];
  const pub = (s?: Stat) => s && Number.isFinite(s.first) ? { wall: s.last - s.first, test: s.test, idle: s.idle, gaps: s.gaps, tokens: s.tokens,
    // No messages in the ledger: the run's sessions were on another computer that has not committed tokens.jsonl yet.
    wt: weight(s.tokens), ...(s.tokens.messages ? est(weight(s.tokens)) : { est5: null, estW: null }), noTokens: !s.tokens.messages, models: s.models, codex: s.codex, codexWt: s.codexWt, codexH5: s.codexH5, codexWeek: s.codexWeek,
    fiveHour: s.fiveHour, weekly: s.weekly,
    seats: seatsIn(s), readings: s.fiveHour != null || s.weekly != null, approx: s.approx, from: new Date(s.first).toISOString(), to: new Date(s.last).toISOString() } : null;
  const last = readings.at(-1);
  // Rounds: consecutive phases that ran on the same seat size (an account switch starts a new round).
  type Pub = NonNullable<ReturnType<typeof pub>>;
  const rounds: { phases: string[]; seats: number[]; s: Pub[] }[] = [];
  for (const p of phases) {
    const s = pub(stat[p.id]); if (!s) continue;
    const r = rounds.at(-1);
    if (r && r.seats.join() === s.seats.join()) { r.phases.push(p.id); r.s.push(s); } else rounds.push({ phases: [p.id], seats: s.seats, s: [s] });
  }
  const sumU = (xs: U[]) => xs.reduce((a, u) => ({ input: a.input + u.input, cacheWrite: a.cacheWrite + u.cacheWrite, cacheRead: a.cacheRead + u.cacheRead, output: a.output + u.output, messages: a.messages + u.messages }), zero());
  const add = (xs: (number | null)[]) => xs.some(x => x != null) ? xs.reduce<number>((a, x) => a + (x ?? 0), 0) : null;
  const roundOut = rounds.map((r, i) => {
    const tokens = sumU(r.s.map(x => x.tokens)), models: Record<string, number> = {};
    for (const x of r.s) for (const [m, n] of Object.entries(x.models)) models[m] = (models[m] ?? 0) + n;
    return { n: i + 1, phases: r.phases, seats: r.seats, wall: r.s.reduce((a, x) => a + x.wall, 0), test: r.s.reduce((a, x) => a + x.test, 0),
      idle: r.s.reduce((a, x) => a + x.idle, 0), gaps: r.s.reduce((a, x) => a + x.gaps, 0), tokens, wt: weight(tokens), ...(tokens.messages ? est(weight(tokens)) : { est5: null, estW: null }), noTokens: !tokens.messages, models, codex: sumU(r.s.map(x => x.codex)), codexWt: r.s.reduce((a, x) => a + x.codexWt, 0), codexH5: add(r.s.map(x => x.codexH5)), codexWeek: add(r.s.map(x => x.codexWeek)),
      fiveHour: add(r.s.map(x => x.fiveHour)), weekly: add(r.s.map(x => x.weekly)), readings: r.s.some(x => x.readings), approx: r.s.some(x => x.approx) };
  });
  const allTok = sumU(roundOut.map(r => r.tokens));

  // Why a case is Blocked, as a group key plus a short note: "need:<n>" (recorded Blocked up front by `init`),
  // "gate:<n>" (a failed gate such as the video preflight), "upstream" (an earlier case failed) or "other". A run
  // folder's blocked-reasons.json ({ "<case>": { "group"?: "need:chat-count", "label"?: "<own group>", "note"?: "…" } })
  // regroups cases the text can't place.
  const overrides: Record<string, Record<string, { group?: string; label?: string; note?: string }>> = {};
  const override = (run: string) => overrides[run] ??= (f => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {})(join(runsDir, run, 'blocked-reasons.json'));
  const gist = (s: string) => { const m = s.match(/^.{20,}?(?=: | — |(?<!\d)\. |; )/); const g = m ? m[0] : s; return g.length > 160 ? g.slice(0, 159) + '…' : g; };
  const why = (id: string, l: { actual: string; run: string }) => {
    const o = override(l.run)[id] ?? {}, a = l.actual;
    const need = a.match(/^Not run by policy: needs ([\w-]+)/)?.[1];
    const gate = a.match(/\bgate (\w+) failed|\b(\w+) gate failed|^Needs a (video) in progress/i)?.slice(1).find(Boolean)?.toLowerCase();
    const group = o.label ? `label:${o.label}` : o.group ?? (need ? `need:${need}` : gate ? `gate:${gate}` : /^Upstream|\bUpstream TC-|\(TC-\d+\)/.test(a) ? 'upstream' : 'other');
    return { group, note: o.note ?? (group === 'upstream' || group === 'other' ? gist(a) : '') };
  };

  const logOf = (file: string) => (readFileSync(file, 'utf8').split(/^## Log\s*$/m)[1] ?? '').split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2).replace(/\*\*/g, '')).reverse();
  const log = logOf(planPath);
  // Each phase's own run plan, for its log when Progress shows that run: RUN-PLAN-<date>-<phase>.md, else the newest
  // plan dated on or before its run folder (RUN-PLAN-20261019.md for runs/2026-10-19-p1-core), else the page's plan.
  const planFiles = readdirSync(runsDir).filter(n => /^RUN-PLAN-.*\.md$/.test(n)).sort();
  const planFor = (id: string) => {
    const named = planFiles.filter(n => n.endsWith(`-${id}.md`)).at(-1); if (named) return join(runsDir, named);
    const day = runOf[id]?.slice(0, 10).replace(/-/g, '');
    const dated = day ? planFiles.filter(n => (n.match(/^RUN-PLAN-(\d{8})/)?.[1] ?? '99999999') <= day).at(-1) : undefined;
    return dated ? join(runsDir, dated) : planPath;
  };
  const short = (s: string, n = 120) => s.length > n ? s.slice(0, n - 1) + '…' : s;
  const data = {
    feature: manifest.title ?? feature, version: manifest.version ?? '?', totalCases: records(join(base, 'cases.csv')).length,
    build: build || '?', unavailable: phasesFile.unavailable ?? {}, generated: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC',
    phases: phases.map((p: any) => ({
      id: p.id, name: p.name, current: currentIds.has(p.id), round: !!p.round, build: phaseBuild[p.id] ?? '', fromDraft: p.fromDraft ?? '',
      log: currentIds.has(p.id) && planFor(p.id) === planPath ? null : logOf(planFor(p.id)), note: p.note ?? '', skip: p.skip ?? '', hold: p.hold ?? '', runDir: phaseRun[p.id] ?? '', stats: pub(stat[p.id]),
      wrapUp: pub(stat[`${p.id}/wrap-up`]),
      segments: p.segments.map((s: any) => ({ id: s.id, name: s.name, stats: pub(stat[`${p.id}/${s.id}`]), cases: s.cases.map((id: string) => {
        const runName = (phaseRun[p.id] ?? '').replace(/^runs\/|\/$/g, '');
        const l = p.round ? byRun[runName]?.[id] : latest[id];
        return { id, origin: p.origin?.[id] ?? '', needs: (p.needsOf[id] ?? []).join(' '), section: cases[id]?.Section ?? '', action: short(cases[id]?.Action ?? ''), zh: zh[id] ? { section: zh[id].section, action: short(zh[id].action ?? '') } : undefined, result: l?.result ?? 'Not run', disp: l?.disp ?? '', actual: short(l?.actual ?? '', 400),
          why: l?.result === 'Blocked' ? why(id, l) : undefined,
          at: l?.at ? new Date(l.at).toISOString().replace('T', ' ').slice(0, 16) + ' UTC' : '' };
      }) })),
    })),
    usage: { snapshots: readings.length, markers: snaps.length - readings.length, seatAssumed, weights: W, approx: total.approx,
      fiveHour: total.fiveHour, weekly: total.weekly, outside5: total.outside5, outsideW: total.outsideW,
      rounds: roundOut, wt: weight(allTok), ...est(weight(allTok)),
      calibration: cal ? { ...cal, basisWt: basisW, rate, weekRatio, weekBasis } : null,
      transcripts: files.length, ledgerMessages: claim.size, codexMessages, codexPlan,
      latest: last ? { at: last.at, seat: last.proMultiplier, fiveHourPct: last.fiveHourPct, weeklyPct: last.weeklyPct, fiveHourResetsAt: last.fiveHourResetsAt, weeklyResetsAt: last.weeklyResetsAt } : null },
    // Checkpoints of the run folders of phases, the last six of each: the page shows those of the run it shows.
    checkpoints: Object.values(runOf).flatMap(d => checkpoints.filter(c => c.run === d).slice(-6)).reverse(),
    log,
  };
  return { data, checkpointCount: checkpoints.length, logCount: log.length };
}

const page = (data: unknown, live: boolean) => {
  const d = data as { feature: string };
  const tpl = withShared(readFileSync(join(import.meta.dirname, 'plan-page.tpl'), 'utf8'));
  // The static page carries its data inline and has no polling code (no fetch), so it renders with no server.
  return (live ? tpl : tpl.replace(/\/\*LIVE\*\/[\s\S]*?\/\*\/LIVE\*\//, '')).replaceAll('__TITLE__', `${d.feature} Progress`)
    .replace('__LIVE__', String(live)).replace('__DATA__', () => JSON.stringify(data).replace(/</g, '\\u003c').replace(/\uFFFD/g, '\\ufffd'));
};

// Served, the page carries the cases of the current run whole and, of every other round, only what the folded page
// draws (id, result, why Blocked); a segment's rows are fetched when it is opened (segment.json), as Results does for
// its older runs: every round inline was 1.3 MB sent again on each recorded case (2026-12-28). `slim` is the hash of
// the rows left out, so the page fetches a segment again only when its rows changed. The static page keeps all inline.
type Data = ReturnType<typeof buildData>['data'];
const slim = (d: Data) => ({ ...d, phases: d.phases.map((p: Data['phases'][number]) => p.current ? p : { ...p, segments: p.segments.map((s: Data['phases'][number]['segments'][number]) => ({ ...s,
  slim: createHash('sha1').update(JSON.stringify(s.cases)).digest('hex').slice(0, 12), cases: s.cases.map((c: any) => ({ id: c.id, result: c.result, disp: c.disp || undefined, why: c.why })) })) }) });

if (serve) {
  // The page and its data.json are asked for together, and the first visit comes right after the build at start:
  // a build at most 3 s old is used again rather than rebuilt (2026-12-02).
  let fresh: { at: number; data: Data; slim: ReturnType<typeof slim> } | undefined;
  const current = () => { if (!fresh || Date.now() - fresh.at >= 3000) { const data = buildData().data; fresh = { at: Date.now(), data, slim: slim(data) }; } return fresh; };
  const server = createServer((req, res) => {
    try {
      const url = req.url ?? '/';
      // Build the body before writeHead: a throw must still be able to send the 500 below.
      if (url === '/' || url.startsWith('/?')) { const body = page(current().slim, true); res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(body); return; }
      if (url.startsWith('/data.json')) { const body = JSON.stringify(current().slim); res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(body); return; }
      // a folded segment's full rows, from the build the page's data came from (no rebuild for opening one)
      if (url.startsWith('/segment.json')) {
        const q = new URL(url, 'http://x').searchParams, d = fresh ?? current();
        const i = d.data.phases.findIndex((p: any) => p.id === q.get('phase')), j = i < 0 ? -1 : d.data.phases[i].segments.findIndex((s: any) => s.id === q.get('seg'));
        const body = j < 0 ? '{"cases":[]}' : JSON.stringify({ v: (d.slim.phases[i].segments[j] as any).slim ?? '', cases: d.data.phases[i].segments[j].cases });
        res.writeHead(j < 0 ? 404 : 200, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(body); return;
      }
      res.writeHead(404); res.end('Not found');
    } catch (e: any) { console.error(`${req.url}: ${e?.stack ?? e}`); if (res.headersSent) { res.destroy(); return; } res.writeHead(500, { 'content-type': 'text/plain' }); res.end(String(e?.message ?? e)); }
  });
  let port = portArg; const host = lan ? '0.0.0.0' : '127.0.0.1';
  server.on('error', (e: any) => { if (e.code === 'EADDRINUSE' && port < portArg + 60) { port++; server.listen(port, host); } else throw e; });
  server.on('listening', () => {
    console.log(`Run plan (live): http://127.0.0.1:${port}/  — Ctrl+C to stop`);
    // build once now, so the transcript scan (seconds when nothing is cached yet) is done before the first visit
    setTimeout(() => { try { current(); } catch {} }, 0);
    if (!lan) return;
    for (const ifs of Object.values(networkInterfaces())) for (const i of ifs ?? []) if (i.family === 'IPv4' && !i.internal) console.log(`  LAN: http://${i.address}:${port}/`);
    console.log('  Warning: --lan has no auth; anyone on this network can read the page.');
  });
  server.listen(port, host);
} else {
  const { data, checkpointCount, logCount } = buildData();
  const html = page(data, false);
  const out = outArg ?? join(runsDir, 'plan.html');
  writeFileSync(out, html);
  const n = data.phases.flatMap((p: any) => p.segments.flatMap((s: any) => s.cases)).length;
  console.log(`${out}: ${data.phases.length} phases, ${n} cases, ${checkpointCount} checkpoints, ${logCount} log lines`);
}
