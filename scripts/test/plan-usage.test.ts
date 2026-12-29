// Exercise the Progress template with synthetic ledgers, without loading or updating any local runs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const template = (name: string) => readFileSync(join(import.meta.dirname, '..', name), 'utf8');
const page = template('plan-page.tpl');
const render = new Function('DATA', 'LANG', `
  const window = {}, nodes = {}, document = { getElementById: id => nodes[id] ??= { classList: { toggle() {} } } };
  ${template('page-shared.js.tpl')}
  ${page.slice(page.indexOf('const tx ='), page.indexOf('// Blocked reasons.'))}
  const current = DATA.phases.filter(p => p.current);
  renderUsage('usage', current, 'Current', 'None');
  return { table: nodes.usage.innerHTML, strip: nodes['usage-strip'].innerHTML, notes: nodes['usage-notes'].innerHTML,
    line: statLine(current[0].stats, current[0].id) };
`) as (data: object, language?: string) => { table: string; strip: string; notes: string; line: string };

const counts = (input: number) => ({ input, cacheWrite: 0, cacheRead: 0, output: 0, messages: input ? 1 : 0 });
const phase = (id: string, codex: number, claude = 0, current = true) => ({
  id, current, segments: [], stats: {
    from: '2026-12-14T00:00:00Z', to: '2026-12-14T00:15:00Z', wall: 900_000, test: 900_000, idle: 0, gaps: 0,
    tokens: counts(claude), wt: claude, noTokens: !claude, est5: claude ? 62.5 : null, estW: claude ? 12.5 : null,
    weekly: 31.25, fiveHour: 125, readings: true, codex: counts(codex), codexWt: codex, codexH5: null, codexWeek: codex ? 3 : null,
  }
});
const reading = (pctFrom: number, pctTo: number, resetsAt = 1_810_000_000, plan = 'team', minutes = 10080) =>
  ({ plan, minutes, resetsAt, run: { pctFrom, pctTo } });
const data = (phases: ReturnType<typeof phase>[], readings: Record<string, ReturnType<typeof reading>[]>) => ({
  phases, usage: {
    rounds: [{ phases: phases.map(p => p.id), n: 1, tokens: counts(9_000_000), wall: 7_200_000 }],
    codexPlan: Object.fromEntries(Object.entries(readings).map(([id, windows]) => [id, { windows }]))
  }
});
const totals = (table: string) => [...table.matchAll(/<tr class="tot round">(.*?)<\/tr>/gs)].map(m => m[1]);

test('Progress totals use the displayed phases and count overlapping account increases once per reset', () => {
  const d = data([phase('A', 100), phase('B', 200), phase('C', 0, 900, false)], {
    A: [reading(28, 39), reading(0, 4, 1_810_604_800)], B: [reading(37, 40, 1_810_000_008)]
  });
  const { strip, table, notes } = render(d);
  assert.match(strip, /5-hour estimate unavailable/);
  assert.match(strip, /~6\.0%/);
  assert.match(strip, /— \/ \+16%/);
  assert.match(notes, /0 Claude messages and 2 Codex responses/);
  assert.doesNotMatch(table, /6\.25×|9\.0M/);
  const rows = totals(table);
  assert.equal(rows.length, 2);
  for (const row of rows) {
    assert.match(row, /0h 30m/);
    assert.match(row, /Codex 300/);
    assert.match(row, /~6\.0%.*\+16%/);
  }
  assert.match(render(d, 'zh').strip, /無法估計 5 小時用量/);
});

test('Progress keeps disjoint counter increases, measured zero and missing readings distinct', () => {
  const d = data([phase('A', 100), phase('B', 200)], {
    A: [reading(20, 22), reading(40, 50, 1_810_000_000, 'team', 300)], B: [reading(25, 27)]
  });
  assert.match(render(d).strip, /— \/ \+4\.0%/);
  d.usage.codexPlan.B.windows = [reading(20, 20)];
  d.usage.codexPlan.A.windows = [reading(20, 20)];
  assert.match(render(d).strip, /— \/ \+0\.0%/);
  d.phases[0].stats.codexWeek = null;
  d.usage.codexPlan.A.windows = [];
  assert.match(render(d).strip, /weekly estimate unavailable.*[\s\S]*no readings/);
});

test('Progress labels the dominant plan consistently and keeps secondary estimates out of the summary line', () => {
  const codex = data([phase('A', 100, 20)], { A: [reading(20, 22)] });
  assert.match(render(codex).line, /est\. 5-hour — .*weekly ~3\.0% Codex plan/);
  assert.doesNotMatch(render(codex).line, /6\.25×|account total/);
  assert.match(render(codex, 'zh').line, /每週 ~3\.0% Codex 方案/);
  const claude = data([phase('A', 20, 100), phase('B', 0, 300)], {});
  assert.match(render(claude).strip, /Claude only/);
  assert.match(render(claude).line, /est\. 5-hour 10% .*weekly ~2\.0%/);
  assert.match(totals(render(claude).table)[0], /20%.*~4\.0%.*40%.*10%/);
});

test('Progress never combines account or estimate percentages across vendors or different Codex plans', () => {
  for (const b of [phase('B', 0, 20), phase('B', 20)]) {
    const d = data([phase('A', 100), b], { A: [reading(20, 22)], B: [reading(20, 24, 1_810_000_000, 'other')] });
    const { strip, table } = render(d);
    assert.match(strip, /Different plans/);
    assert.match(strip, />120</);
    assert.doesNotMatch(strip.replace(/<[^>]+>/g, ''), /\d%/);
    for (const row of totals(table)) assert.doesNotMatch(row, /\d%/);
    assert.match(render(d, 'zh').strip, /方案不同/);
  }
  const switched = render(data([phase('A', 100)], { A: [reading(20, 22), reading(20, 24, 1_810_000_000, 'other')] }));
  assert.match(switched.table, /Different plans/);
  assert.doesNotMatch(switched.table + switched.line, /\d%/);
});
