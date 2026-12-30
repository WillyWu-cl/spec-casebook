// The Dashboard's 「To do」 summaries (lib/summary.ts): when a saved summary counts as out of date, and what the
// page lists as changed since.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { atResultsOwner, changesSince, checkOverview, checkSteps, fingerprint, overviewFingerprint, ownerNames, ownersOf, qaOwner, stepKey, summaryFacts, teamName, teamOwner, type Facts, type TableFacts } from '../lib/summary.ts';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LIBRARY } from '../lib/library.ts';
import { sameItem } from '../lib/skipped.ts';

const table = (over: Partial<TableFacts> = {}): TableFacts => ({ feature: 'x/one', title: 'One', cases: 10, ran: 4, pass: 3, fail: 1, blocked: 0, not_run: 6, last_run: '2026-12-01', tested_on: '1.2.0', running: false,
  drafts: 0, questions_open: 2, answers_to_apply: 0, notes_open: 0, bugs: { open: 1, filed: 1 }, design_bugs: { open: 0, filed: 0 }, mui_bugs: { open: 0, filed: 0 }, mui: 'none', design: 'none', at: 'waiting', blocked_why: [], ...over });
const facts = (t: TableFacts[], over: Partial<Facts> = {}): Facts => ({ product: 'x', product_name: 'X', platform: 'android', today: '2026-12-07',
  versions: [{ version: '1.2.0', gm: '2026-12-16', stage: 'next', ongoing: true, days_to_gm: 9, uncovered_items: [], tables: t }], at: { tables: [], suite: null, candidates: [] }, ...over });

test('the calendar alone does not make a summary out of date', () => {
  const a = facts([table()]), b = facts([table()], { today: '2026-12-08' }); b.versions[0].days_to_gm = 8;
  assert.equal(fingerprint(a), fingerprint(b));
});

test('a new result does, and the change is named with its figures', () => {
  const a = facts([table()]), b = facts([table({ ran: 10, pass: 8, fail: 2, not_run: 0, bugs: { open: 2, filed: 2 } })]);
  assert.notEqual(fingerprint(a), fingerprint(b));
  const lines = changesSince(a, b).map(c => c.en);
  assert.deepEqual(lines, ['One: run 4 → 10, pass 3 → 8, fail 1 → 2, open eBugs 1/1 → 2/2']);
  assert.ok(changesSince(a, b)[0].zh.includes('已執行 4 → 10'));
});

test('tables that arrive, leave for AT, and new AT builds are listed', () => {
  const at = { feature: 'x/one', title: 'One', version: '1.2.0', state: 'in-at' as const, linked: true, error: '', build: 5, build_on: '2026-12-06', tests: 40, pass: 30, fail: 2, skip: 8, bugs_open: 0, checklist: null, agentic_fail: 1, failures: [] };
  const a = facts([table()]), b = facts([table({ feature: 'x/two', title: 'Two' })], { at: { tables: [at], suite: null, candidates: [] } });
  const lines = changesSince(a, b).map(c => c.en);
  assert.ok(lines.includes('Two: new table under 1.2.0'));
  assert.ok(lines.includes('One: no longer under Agentic runs'));
  assert.ok(lines.includes('AT · One: now on the AT side'));
  const c = facts([table({ feature: 'x/two', title: 'Two' })], { at: { tables: [{ ...at, build: 6, pass: 38, fail: 0, skip: 2 }], suite: null, candidates: [] } });
  assert.deepEqual(changesSince(b, c).map(x => x.en), ['AT · One: new build #6, pass 30 → 38, fail 2 → 0, skipped 8 → 2']);
});

test('drift that changes no next step leaves a summary up to date', () => {
  // a run going, the day of the last run, which cases are blocked and why: the cards show them live
  const a = facts([table()]), b = facts([table({ running: true, last_run: '2026-12-07', notes_open: 3, blocked_why: [{ n: 1, why: 'Upstream TC-001' }] })]);
  assert.equal(fingerprint(a), fingerprint(b));
  // a question answered, or an eBug closed, does change what is next
  assert.notEqual(fingerprint(a), fingerprint(facts([table({ questions_open: 1 })])));
  assert.notEqual(fingerprint(a), fingerprint(facts([table({ bugs: { open: 0, filed: 1 } })])));
});

test('a step keeps its key while its title and card stay the same', () => {
  const s = { do: { en: 'Run it again', zh: '重跑' }, who: 'QA' as const };
  assert.equal(stepKey('1.2.0', s), stepKey('1.2.0', { ...s, why: { en: 'because', zh: '因為' } }));
  assert.notEqual(stepKey('1.2.0', s), stepKey('at', s));
});

test('every step is to do now, or to plan by a date (2026-12-08)', () => {
  const f = new Set<string>(), d = { do: { en: 'Run it', zh: '執行' }, who: 'QA' };
  assert.deepEqual(checkSteps([{ ...d, when: 'now' }], 'v', f, '2026-12-08')[0].when, 'now');
  assert.equal(checkSteps([{ ...d, when: 'plan', by: '2026-12-14' }], 'v', f, '2026-12-08')[0].by, '2026-12-14');
  assert.throws(() => checkSteps([d], 'v', f, '2026-12-08'), /"when"/);
  assert.throws(() => checkSteps([{ ...d, when: 'plan' }], 'v', f, '2026-12-08'), /needs "by"/);
  assert.throws(() => checkSteps([{ ...d, when: 'plan', by: '2026-12-01' }], 'v', f, '2026-12-08'), /already past/);
  assert.throws(() => checkSteps([{ ...d, when: 'now', by: '2026-12-14' }], 'v', f, '2026-12-08'), /no "by"/);
});

test('a saved step names who does it and says whether it blocks the GM (2026-12-16)', () => {
  const f = new Set<string>(), d = { do: { en: 'Run it', zh: '執行' }, who: 'QA', when: 'now' };
  // an older summary's steps still read; a draft being saved must say both
  assert.equal(checkSteps([d], 'v', f, '2026-12-16')[0].owner, undefined);
  assert.throws(() => checkSteps([d], 'v', f, '2026-12-16', 'version'), /"owner" is missing/);
  assert.throws(() => checkSteps([{ ...d, owner: 'Ethan / Allen' }], 'v', f, '2026-12-16', 'version'), /"gm" is missing/);
  assert.deepEqual((({ owner, gm }) => [owner, gm])(checkSteps([{ ...d, owner: 'Ethan / Allen', gm: true }], 'v', f, '2026-12-16', 'version')[0]), ['Ethan / Allen', true]);
  // the AT side is not tied to a version
  assert.throws(() => checkSteps([{ ...d, owner: 'Ethan', gm: false }], 'at', f, '2026-12-16', 'at'), /no "gm"/);
  assert.equal(checkSteps([{ ...d, owner: 'Ethan' }], 'at', f, '2026-12-16', 'at')[0].owner, 'Ethan');
});

test('a roadmap item marked skipped is named as that, not as one fewer to cover', () => {
  const a = facts([table()]), b = facts([table()]);
  a.versions[0].uncovered_items = ['Small fix', 'Big feature']; b.versions[0].uncovered_items = ['Big feature']; b.versions[0].skipped_items = ['Small fix'];
  assert.notEqual(fingerprint(a), fingerprint(b));
  assert.deepEqual(changesSince(a, b).map(c => c.en), ['1.2.0: 1 roadmap item marked skipped (tested by hand)']);
  assert.deepEqual(changesSince(b, a).map(c => c.en), ['1.2.0: 1 roadmap item no longer skipped']);
});

test('a skip mark follows its item by title, also once the sheet lengthens it', () => {
  assert.ok(sameItem('Support GIF format  Export', 'support gif format export'));
  assert.ok(sameItem('Ultra Subscription Plan', 'Ultra Subscription Plan (Also support 雲控)'));
  assert.ok(!sameItem('Ultra Subscription Plan [Portrait]', 'Ultra Subscription Plan [Landscape]'));
  assert.ok(!sameItem('Fix', 'Fix GettyImage issue'));
});

test('who takes a step is read per platform and per field, whatever was read first (2026-12-22)', () => {
  // the look-ups share one kept read per file: the first caller's answer must not become the next one's
  for (const p of ['pdr', 'phd']) { const j = JSON.parse(readFileSync(join(LIBRARY, p, 'product.json'), 'utf8'));
    for (const pl of ['android', 'ios']) assert.deepEqual([atResultsOwner(p, pl), qaOwner(p, pl)], [j.at?.results_owner?.[pl] ?? '', j.qa_owner?.[pl] ?? '']); }
  const f = JSON.parse(readFileSync(join(LIBRARY, 'pdr/reel-creator/feature.json'), 'utf8')).owners;
  assert.deepEqual(ownersOf('pdr/reel-creator', 'android'), f.android); assert.notDeepEqual(ownersOf('pdr/reel-creator', 'ios'), f.android);
});

test('a person has one spelling: another one in people.json › aliases reads as the name the team uses (2026-12-29)', () => {
  const aliases: Record<string, string> = JSON.parse(readFileSync(join(LIBRARY, 'people.json'), 'utf8')).aliases ?? {};
  assert.ok(Object.keys(aliases).length, 'people.json lists at least one alias');
  for (const [other, name] of Object.entries(aliases)) {
    assert.equal(teamName(other), name); assert.equal(teamName(other.toUpperCase()), name, 'whatever its case'); assert.equal(teamName(name), name);
    // an owner of several people: each by the team's name, each once, in the order written
    assert.deepEqual(ownerNames(`${other} / Someone Else，${name}`), [name, 'Someone Else']);
    assert.equal(teamOwner(`Someone Else, ${other}`), `Someone Else / ${name}`);
    // a draft being saved is written with it
    const d = { do: { en: 'Run it', zh: '執行' }, who: 'QA', when: 'now', gm: true, owner: `${other} / Allen` };
    assert.equal(checkSteps([d], 'v', new Set<string>(), '2026-12-29', 'version')[0].owner, `${name} / Allen`);
  }
  // a name the file does not list stays as written, and nothing is made of an empty one
  assert.equal(teamName('  Nobody  Listed '), 'Nobody Listed'); assert.equal(teamName(''), ''); assert.deepEqual(ownerNames(' / '), []);
});

test('the overview across products stands on the summaries as saved, and its draft says which it read (2026-12-29)', () => {
  const parts = [{ product: 'x', platform: 'android', written_at: '2026-12-28T10:00:00.000Z' }, { product: 'x', platform: 'ios', written_at: '2026-12-23T03:00:00.000Z' }];
  const fp = overviewFingerprint(parts);
  // out of date when one of them is saved again, when one is added, and when one loses its summary; not by the calendar
  assert.equal(overviewFingerprint(parts.map(p => ({ ...p }))), fp);
  assert.notEqual(overviewFingerprint([{ ...parts[0], written_at: '2026-12-29T02:00:00.000Z' }, parts[1]]), fp);
  assert.notEqual(overviewFingerprint([...parts, { product: 'y', platform: 'ios', written_at: '2026-12-29T02:00:00.000Z' }]), fp);
  assert.notEqual(overviewFingerprint([parts[0], { ...parts[1], written_at: '' }]), fp);
  const headline = { en: 'Two GMs have something blocking them.', zh: '有兩個 GM 被擋住。' };
  assert.deepEqual(checkOverview({ written_from: fp, headline }, fp), headline);
  assert.throws(() => checkOverview({ headline }, fp), /needs "written_from"/);
  assert.throws(() => checkOverview({ written_from: 'older', headline }, fp), /a summary was saved since/);
  assert.throws(() => checkOverview({ written_from: fp, headline: { en: headline.en } }, fp), /needs both "en" and "zh"/);
  assert.throws(() => checkOverview({ written_from: fp, headline: { ...headline, en: 'Fix the 06_01_02 tests.' } }, fp), /AT folder code/);
});

test('the reasons given for blocked cases never count more cases than are blocked (2026-12-29)', () => {
  // a row taken out of a table once kept its old Blocked result among the reasons: 82 cases explained, 32 blocked
  let tables = 0;
  for (const p of ['pdr', 'phd']) for (const pl of ['ios', 'android']) for (const v of summaryFacts(p, pl)?.versions ?? []) for (const x of v.tables) {
    tables++; const n = x.blocked_why.reduce((a, g) => a + g.n, 0);
    assert.ok(n <= x.blocked, `${x.feature} on ${pl}: ${n} cases in the reasons, ${x.blocked} blocked`);
  }
  assert.ok(tables > 0, 'the library has tables under way to check');
});
