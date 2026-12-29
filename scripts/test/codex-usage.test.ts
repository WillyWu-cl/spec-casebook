import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { zstdCompressSync } from 'node:zlib';
import {
  CODEX_LEDGER, CODEX_LIMITS, CODEX_SCOPE, codexCalibration, codexLimits, codexMsg, codexMessagesForRun, codexRunMessages,
  codexShare, parseRollout, readCodexLimits, readCodexScope, readLedger, rolloutLines, syncCodex, validateCodexScope, weightOf, type Rollout,
} from '../lib/codex-usage.ts';

const meta = (id: string, x: Record<string, unknown> = {}) => JSON.stringify({ timestamp: '2026-12-14T08:00:00.000Z', type: 'session_meta', payload: { id, session_id: 'S', cwd: '/repo', source: 'vscode', ...x } });
const use = (id: string, ts: string, input = 1000, cached = 900, output = 10) => JSON.stringify({ timestamp: ts, type: 'token_usage_record', payload: { response_id: id, model: 'gpt-6', usage: { input_tokens: input, cached_input_tokens: cached, cache_write_input_tokens: 0, output_tokens: output, reasoning_output_tokens: 4, total_tokens: input + output } } });
const tool = (input: string) => JSON.stringify({ timestamp: '2026-12-14T08:00:01.000Z', type: 'response_item', payload: { type: 'custom_tool_call', name: 'exec', input } });
const user = (text: string) => JSON.stringify({ timestamp: '2026-12-14T08:00:01.000Z', type: 'response_item', payload: { type: 'message', role: 'user', content: [{ type: 'input_text', text }] } });
const RUN = 'library/pdr/x-feature/android/runs/2026-12-14-r4-full';

test('a usage record becomes a ledger line: cached input leaves input, reasoning stays in output', () => {
  const m = codexMsg(JSON.parse(use('resp_1', '2026-12-14T08:44:43.537Z', 22635, 10624, 101)))!;
  assert.deepEqual({ ...m, t: 0 }, { id: 'resp_1', t: 0, ts: '2026-12-14T08:44:43.537Z', model: 'gpt-6', input: 12011, cacheWrite: 0, cacheRead: 10624, output: 101 });
  assert.equal(weightOf(m), 12011 + 10624 * 0.1 + 101 * 8);
  assert.equal(weightOf({ model: 'claude-opus-5-5', input: 10, cacheWrite: 100, cacheRead: 1000, output: 1 }), 10 + 125 + 100 + 5);   // Claude keeps the Progress page's ratios
  const event = JSON.parse(use('resp_2', m.ts, 1000, 700, 65));
  event.payload.usage.cache_write_input_tokens = 80;
  const written = codexMsg(event)!;
  assert.equal(written.input + written.cacheRead + written.cacheWrite + written.output, 1065);
  assert.equal(written.input, 220);
  event.payload.usage.cache_write_input_tokens = 301;
  assert.equal(codexMsg(event), null); // impossible split
  delete event.payload.usage.input_tokens;
  assert.equal(codexMsg(event), null); // no invented zero for an incomplete record
});

test('a rollout names runs by its tool calls and what the user typed, not by the instructions the app puts in front', () => {
  const r = parseRollout('/s/rollout-2026-12-14T16-44-38-01a273b9-add1-7283-8e70-bde72ca19bd5.jsonl', [meta('T1', { parent_thread_id: 'T0', source: { subagent: { thread_spawn: { parent_thread_id: 'T0' } } } }),
    user(`# AGENTS.md instructions for /repo\nsee ${RUN}`), user('look at ebugs/2026-12-14-r3 and 2026-12-11-r2-full'), tool(`cat ${RUN}/briefs/R4-a.md`), tool('node scripts/device-android.ts "+r+" shot a'), use('a', '2026-12-14T08:01:00.000Z')].join('\n'))!;
  assert.equal(r.kind, 'spawned'); assert.equal(r.parent, 'T0'); assert.equal(r.acts, true); assert.equal(r.fileId, '01a273b9-add1-7283-8e70-bde72ca19bd5'); assert.equal(r.msgs.length, 1);
  assert.deepEqual(r.named.map(n => `${n.by} ${n.feature} ${n.run}`), ['user  2026-12-14-r3', 'user  2026-12-11-r2-full', 'tool pdr/x-feature 2026-12-14-r4-full']);
});

test('workers are whole for the first run folder they name when they worked on a run; reviewers follow their thread; readers count for nothing', () => {
  const R = (x: Partial<Rollout> & { id: string }): Rollout => ({ file: `/s/${x.id}.jsonl`, fileId: x.id, session: 'S', parent: '', kind: 'root', cwd: '/repo', msgs: [], named: [], acts: false, limits: [], ...x });
  const m = (id: string) => ({ id, t: Date.parse('2026-12-14T09:00:00Z'), ts: '2026-12-14T09:00:00.000Z', model: 'gpt-6', input: 1, cacheWrite: 0, cacheRead: 0, output: 1 });
  const named = (run: string, by: 'tool' | 'user' = 'tool', feature = 'pdr/x-feature') => ({ feature, run, by });
  const all = [
    R({ id: 'root', msgs: [m('root1')] }),                                                                     // names nothing itself: counts through its workers
    R({ id: 'w1', kind: 'spawned', parent: 'root', acts: true, msgs: [m('w1a')], named: [named('2026-12-14-r3', 'tool', ''), named('2026-12-14-r4-full'), named('2026-12-14-r3-full')] }),
    R({ id: 'g1', kind: 'guardian', parent: 'w1', msgs: [m('g1a')], named: [named('2026-12-14-r3-full', 'user')] }),
    R({ id: 'k1', kind: 'spawned', parent: 'w1', msgs: [m('k1a')], named: [named('2026-12-14-r4-full')] }),         // the worker's own helper, same run
    R({ id: 'reader', kind: 'spawned', parent: 'root', msgs: [m('rd')], named: [named('2026-12-14-r3-full')] }),    // only read a run
    R({ id: 'other', kind: 'spawned', parent: 'root', acts: true, msgs: [m('ot')], named: [named('2026-12-14-r4-full', 'tool', 'pdr/other')] }),
  ];
  const byFile = new Map(all.map(r => [r.file, r]));
  const claims = () => codexRunMessages(all.map(r => r.file), new Set(['2026-12-14-r4-full', '2026-12-14-r3-full']), 'pdr/x-feature', f => byFile.get(f) ?? null);
  const got = claims();
  assert.deepEqual([...got.keys()], ['2026-12-14-r4-full']);
  assert.deepEqual(got.get('2026-12-14-r4-full')!.map(x => `${x.id}${x.whole ? ' whole' : ''}`).sort(), ['g1a whole', 'k1a whole', 'root1', 'w1a whole']);
  all[0].acts = true; all[0].named.push(named('2026-12-14-r3-full'));
  assert.deepEqual(claims(), got); // reading a sibling during the run does not give it this worker's root
});

const T = (h: number) => Date.parse('2026-12-14T00:00:00Z') + h * 3_600_000, reset = T(24 * 5) / 1000;
const count = (h: number, pct: number, resetsAt = reset) => JSON.stringify({ timestamp: new Date(T(h)).toISOString(), type: 'event_msg', payload: { type: 'token_count', info: {}, rate_limits: { plan_type: 'biz', primary: { used_percent: pct, window_minutes: 10080, resets_at: resetsAt }, secondary: null } } });
const u = (id: string, h: number, model: string | null = 'gpt-6', input = 1_000_000) => JSON.stringify({ timestamp: new Date(T(h)).toISOString(), type: 'token_usage_record', payload: { response_id: id, ...(model ? { model } : {}), usage: { input_tokens: input, cached_input_tokens: 0, cache_write_input_tokens: 0, output_tokens: 0 } } });
const meta2 = JSON.stringify({ type: 'session_meta', payload: { id: 'T', session_id: 'S', cwd: '/elsewhere', source: 'vscode' } });

test('a usage record with no model takes its turn\'s model, and is never weighed as Claude\'s', () => {
  const turn = (model: string) => JSON.stringify({ timestamp: new Date(T(0)).toISOString(), type: 'turn_context', payload: { turn_id: 't', model } });
  const r = parseRollout('/s/a.jsonl', [meta2, u('a', 1, null), turn('gpt-6.2'), u('b', 2, null), turn('gpt-6.3'), u('c', 3, null), u('d', 4, 'gpt-7')].join('\n'))!;
  assert.deepEqual(r.msgs.map(m => m.model), ['codex-unknown', 'gpt-6.2', 'gpt-6.3', 'gpt-7']);
  assert.equal(weightOf({ model: 'codex-unknown', input: 0, cacheWrite: 0, cacheRead: 0, output: 1 }), 8);
});

test('the plan % of a run with no interval of its model: the account readings, and the window\'s own rise from one rise to another', () => {
  // 1 % at hour 1, the same reading again (not kept), 3 % at hour 5 with a reset time 1 s off, 5 % at hour 9
  const r = parseRollout('/s/a.jsonl', [meta2, count(1, 1), u('a', 2), count(2, 1), u('b', 4), count(5, 3, reset + 1), u('c', 6), u('d', 8), count(9, 5)].join('\n'))!;
  assert.deepEqual(r.limits.map(l => l.pct), [1, 3, 5]);
  assert.deepEqual(codexCalibration(['/s/a.jsonl'], () => r), []);   // both rises are of two points: not watched
  const run = r.msgs.filter(m => m.id === 'c' || m.id === 'd'), lim = codexLimits(run, ['/s/a.jsonl'], () => r);
  assert.equal(lim.windows.length, 1);
  const w = lim.windows[0];
  // the basis starts at a rise (3 %), never at the window's first reading (1 %, somewhere between 1 and 2)
  assert.deepEqual([w.run.pctFrom, w.run.pctTo, w.basis.kind, w.basis.pctFrom, w.basis.pctTo, w.basis.weighted, w.plan], [3, 3, 'window', 3, 5, 2_000_000, 'biz']);
  assert.equal(w.rate, 2 / 2_000_000);
  assert.deepEqual(codexShare(lim, run[0]), { h5: null, week: 1 });   // 1M weighted × 1 % per million
  assert.deepEqual(codexShare(lim, { ...run[0], t: T(24 * 6) }), { h5: null, week: null });   // after the window reset
});

test('a model\'s rate: the upper quartile of its one-point intervals, the reviewer left out, one model never by another\'s', () => {
  // gpt-6: one point per 2M, 2M, 0.5M (someone else used the account) and 2M (+ 3M of the reviewer); gpt-7: one point per 4M
  const r = parseRollout('/s/a.jsonl', [meta2, count(0, 0), u('p', 0.5), count(1, 1),
    u('a', 2, 'gpt-6', 2_000_000), count(2, 2), u('b', 3, 'gpt-6', 2_000_000), count(3, 3), u('c', 4, 'gpt-6', 500_000), count(4, 4),
    u('d', 4.5, 'gpt-6', 2_000_000), u('g', 4.5, 'codex-auto-review', 3_000_000), count(5, 5), u('e', 6, 'gpt-7', 4_000_000), count(6, 6),
    u('f', 7, 'gpt-6', 100_000), count(7, 9), u('h', 8, 'gpt-6', 3_000_000)].join('\n'))!;
  const cal = codexCalibration(['/s/a.jsonl'], () => r);
  assert.deepEqual(cal.map(c => [c.model, c.ticks, c.perPoint, c.median]), [['gpt-6', 4, 2_000_000, 2_000_000], ['gpt-7', 1, 4_000_000, 4_000_000]]);   // 0 → 1 is no full point; 6 → 9 was not watched
  const run = r.msgs.filter(m => ['d', 'g', 'e', 'h'].includes(m.id)), lim = codexLimits(run, ['/s/a.jsonl'], () => r), w = lim.windows[0];
  assert.deepEqual([w.basis.kind, w.basis.model, w.basis.ticks, w.rate, w.run.pctFrom, w.run.pctTo], ['model', 'gpt-6', 4, 1 / 2_000_000, 4, 9]);
  assert.deepEqual(run.map(m => codexShare(lim, m).week), [1, 0, 1, 1.5]);   // d by gpt-6's rate, the reviewer nothing, e by gpt-7's, h after the last rise
  assert.equal(codexShare(lim, { ...run[0], model: 'gpt-unknown' }).week, null);
});

test('a run after the last rise of its window still has the window; a window the plan replaced is not the run\'s', () => {
  const later = reset + 86_400;
  const r = parseRollout('/s/a.jsonl', [meta2, count(1, 1), u('a', 2), count(2, 2), u('b', 3), count(3, 3), count(4, 1, later), u('c', 5), count(5, 2, later), u('d', 6), count(6, 3, later), u('e', 7), u('f', 8)].join('\n'))!;
  const lim = codexLimits(r.msgs.filter(m => m.id === 'e' || m.id === 'f'), ['/s/a.jsonl'], () => r);
  assert.deepEqual(lim.windows.map(w => [w.resetsAt, w.run.pctFrom, w.run.pctTo, w.basis.ticks]), [[later, 3, 3, 2]]);
  const both = codexLimits(r.msgs, ['/s/a.jsonl'], () => r);
  assert.equal(both.windows.length, 2);
  both.windows[1].rates = { 'gpt-6': 2 / 1_000_000 };
  assert.deepEqual(r.msgs.map(m => codexShare(both, m).week), [1, 1, 2, 2, 2, 2]); // no double charge during the overlap
  both.windows[0].resetsAt = T(3.5) / 1000;
  assert.equal(codexShare(both, { ...r.msgs[0], t: T(3.9) }).week, 2); // first response after a reset but before the new reading
});

const iso = (hour: number) => new Date(T(hour)).toISOString();
test('an interrupted scope excludes later turns and clears stale local readings', t => {
  const dir = mkdtempSync(join(tmpdir(), 'codex-ended-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const folder = join(dir, '2026-12-14-r4-full'), file = join(dir, 'root.jsonl');
  mkdirSync(folder);
  writeFileSync(join(folder, CODEX_SCOPE), JSON.stringify({ root: 'P', start: iso(1) }));
  writeFileSync(join(folder, CODEX_LIMITS), JSON.stringify({ windows: [{ minutes: 10080 }] }));
  const end = JSON.stringify({ timestamp: iso(3), type: 'event_msg', payload: { type: 'turn_aborted' } });
  writeFileSync(file, [meta('P'), u('run', 2), end, u('next', 4), count(5, 12)].join('\n'));
  assert.equal(syncCodex(folder, 'pdr/x-feature', [], [file]).lines, 1);
  assert.deepEqual(readLedger(join(folder, CODEX_LEDGER)).map(m => m.id), ['run']);
  assert.deepEqual(readCodexLimits(folder)?.windows, []);
});

test('fallback matching distinguishes same-day runs of the same feature on two platforms', () => {
  const r = parseRollout('/s/worker.jsonl', [meta('W', { source: { subagent: { thread_spawn: { parent_thread_id: 'P' } } } }),
    tool('node scripts/device-android.ts ' + RUN + ' restart'), u('only-android', 1)].join('\n'))!;
  const claims = (platform: string) => codexRunMessages([r.file], new Set(['2026-12-14-r4-full']), 'pdr/x-feature', () => r, platform);
  assert.equal(claims('ios').size, 0);
  assert.equal(claims('android').size, 1);
});
test('explicit boundaries use only observed account readings in the root tree and freeze the model rate at the cutoff', () => {
  const scope = { root: 'T', start: iso(2), through: iso(6) };
  const r = parseRollout('/s/a.jsonl', [meta2, count(0, 0), count(1, 1), count(2, 1), u('a', 3), count(4, 2), u('b', 5),
    count(6, 2), count(7, 2), u('future', 8, 'gpt-6', 10_000_000), count(9, 3)].join('\n'))!;
  const lim = codexLimits(r.msgs.slice(0, 2), [r.file], () => r, scope);
  const w = lim.windows[0];
  assert.deepEqual(w.run, { from: T(2), to: T(6), pctFrom: 1, pctTo: 2 });
  assert.deepEqual([w.basis.ticks, w.basis.perPoint], [1, 1_000_000]);
  assert.equal(codexLimits(r.msgs.slice(0, 2), [r.file], () => r).windows[0].basis.ticks, 1);
  assert.equal(codexLimits(r.msgs.slice(0, 2), [r.file], () => r, { ...scope, root: 'different' }).windows.length, 0);
});

test('explicit ownership includes setup, nested helpers and wrap-up once, excluding inherited history and unrelated threads', t => {
  const dir = mkdtempSync(join(tmpdir(), 'codex-owned-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const run = RUN.split('/').at(-1)!, folder = join(dir, run), ledger = join(folder, CODEX_LEDGER), scopeFile = join(folder, CODEX_SCOPE);
  mkdirSync(folder);
  const scope = { root: 'P', start: iso(1), through: iso(5) };
  assert.equal(readCodexScope(folder), null);
  for (const bad of [{}, { ...scope, start: 'invalid' }, { ...scope, through: iso(0) }, { ...scope, root: '' }])
    assert.throws(() => validateCodexScope(bad), /Invalid codex-scope/);
  writeFileSync(scopeFile, JSON.stringify(scope));
  assert.deepEqual(readCodexScope(folder), scope);
  const inherited = JSON.parse(u('inherited', 3)); inherited.payload.thread_id = 'not-W';
  const files = [
    [meta('G', { parent_thread_id: 'W' }), u('nested', 3), count(4, 12)],
    [meta('W', { source: { subagent: { thread_spawn: { parent_thread_id: 'P' } } } }), JSON.stringify(inherited), u('helper', 2), u('helper', 2)],
    [meta('P'), u('prior', 0), count(1, 10), u('setup', 1), u('wrap', 5), u('later', 6), '{"type":"token_usage_record","payload":'],
    [meta('other'), tool(`node scripts/device-android.ts ${RUN} restart`), u('unrelated', 4), count(4.5, 13)],
  ].map((lines, i) => { const f = join(dir, i + '.jsonl'); writeFileSync(f, lines.join('\n')); return f; });
  const sync = (sources = files) => syncCodex(folder, 'pdr/x-feature', [], sources);
  const ids = () => readLedger(ledger).map(m => m.id).sort();
  writeFileSync(ledger, JSON.stringify(codexMsg(JSON.parse(u('unrelated', 4)))) + '\n');
  assert.equal(sync().added, 4); // four new responses even though the net increase is three
  assert.deepEqual(ids(), ['helper', 'nested', 'setup', 'wrap']);
  assert.deepEqual(readCodexLimits(folder)?.windows[0].run, { from: T(1), to: T(4), pctFrom: 10, pctTo: 12 });
  assert.equal(sync().added, 0);
  assert.equal(sync(files.slice(0, 2)).lines, 4); // missing root on another machine
  writeFileSync(scopeFile, JSON.stringify({ root: 'P', start: iso(1) }));
  assert.equal(sync().lines, 5);
  writeFileSync(scopeFile, JSON.stringify(scope));
  assert.equal(sync().lines, 4);
  assert.deepEqual(ids(), ['helper', 'nested', 'setup', 'wrap']);
});

test('a scoped sibling reserves only its interval, and correcting an empty local ledger clears only its own stale limits', t => {
  const dir = mkdtempSync(join(tmpdir(), 'codex-sibling-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const run = RUN.split('/').at(-1)!, sibling = '2026-12-14-r3-full', folder = join(dir, run), file = join(dir, 'root.jsonl');
  mkdirSync(folder); mkdirSync(join(dir, sibling));
  writeFileSync(join(dir, sibling, CODEX_SCOPE), JSON.stringify({ root: 'P', start: iso(1), through: iso(3) }));
  writeFileSync(file, [meta('P'), user(RUN), u('shared', 2), u('later', 4)].join('\n'));
  const messages = codexMessagesForRun(folder, new Set([run, sibling]), 'pdr/x-feature', [file]);
  assert.deepEqual(messages.map(m => m.id), ['later']);
  const ledger = join(folder, CODEX_LEDGER);
  const line = (id: string) => JSON.stringify(codexMsg(JSON.parse(u(id, 2)))) + '\n';
  writeFileSync(ledger, line('shared') + line('remote'));
  writeFileSync(join(folder, CODEX_LIMITS), JSON.stringify({ windows: [{ minutes: 10080 }] }));
  assert.equal(syncCodex(folder, 'pdr/x-feature', [], [file]).lines, 1);
  assert.equal(readCodexLimits(folder)?.windows.length, 1);
  assert.deepEqual(readLedger(ledger).map(m => m.id), ['remote']);
  writeFileSync(ledger, line('shared') + '\n');
  assert.equal(syncCodex(folder, 'pdr/x-feature', [], [file]).lines, 0);
  assert.equal(readCodexLimits(folder)?.windows.length, 0);
});

test('reusing a discarded run path excludes earlier worker responses only with an explicit start', t => {
  const dir = mkdtempSync(join(tmpdir(), 'codex-reused-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const run = RUN.split('/').at(-1)!, folder = join(dir, run), file = join(dir, 'worker.jsonl');
  mkdirSync(folder);
  writeFileSync(file, [meta('W', { parent_thread_id: 'P', source: { subagent: { thread_spawn: { parent_thread_id: 'P' } } } }),
    tool(`node scripts/device-android.ts ${RUN} restart`), use('old', '2026-12-14T08:00:00Z'), use('new', '2026-12-14T09:00:00Z')].join('\n'));
  const ids = () => codexMessagesForRun(folder, new Set([run]), 'pdr/x-feature', [file]).map(m => m.id);
  assert.deepEqual(ids(), ['old', 'new']);
  writeFileSync(join(folder, 'codex-start.txt'), '2026-12-14T09:00:00Z');
  assert.deepEqual(ids(), ['new']);
});

test('a compressed rollout (.jsonl.zst) reads as the plain one does', () => {
  const dir = mkdtempSync(join(tmpdir(), 'codex-zst-')), id = '01a1fd60-cd5b-7e20-8ca0-6adc1390e00d';
  try {
    const text = [meta('T9'), use('resp_z1', '2026-11-21T09:12:28.652Z'), '', use('resp_z2', '2026-11-21T09:13:00.000Z')].join('\n') + '\n';
    const plain = join(dir, `rollout-2026-11-21T17-12-22-${id}.jsonl`), packed = plain + '.zst';
    writeFileSync(plain, text); writeFileSync(packed, zstdCompressSync(Buffer.from(text)));
    assert.deepEqual([...rolloutLines(packed)], [...rolloutLines(plain)]);
    const a = parseRollout(plain, rolloutLines(plain))!, b = parseRollout(packed, rolloutLines(packed))!;
    assert.equal(b.fileId, id); assert.deepEqual(b.msgs.map(m => m.id), ['resp_z1', 'resp_z2']);
    assert.deepEqual({ ...b, file: '' }, { ...a, file: '' });
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
