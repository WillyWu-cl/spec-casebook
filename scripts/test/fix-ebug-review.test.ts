// The eBug review page and a rebuilt page (2026-12-29): the browser keeps only what the reviewer changed, each beside
// the proposal it was changed from, so a page built again after the drafts changed shows its own proposals and Copy
// decisions hands back no value of an earlier build. Before, the page stored every control on its first render (key
// …-v1) and laid that over the new proposals.
// The page's script is run here as it stands, on stand-in elements (no browser): the template is filled the way
// ebug-review.ts fills it, the same storage is handed to the next "build", and what Copy decisions would give is read
// from #out. EBUG_REVIEW_TPL names another copy of the template (the one before the fix, to see these tests fail).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';

const TPL = process.env.EBUG_REVIEW_TPL || join(import.meta.dirname, '..', 'ebug-review-page.tpl');
const tpl = readFileSync(TPL, 'utf8');
const KEY1 = 'ebug-review-zz-demo-android-20261229-120000-v1', KEY2 = KEY1.replace(/-v1$/, '-v2');

type Entry = { sev: number; belong: string; type: string };
const data = (e: Entry[], tr: string, doubts: any[] = [], filed: any = null) => ({
  meta: { key: 'zz-demo-android-20261229-120000', cases: 0, round: 'R1', trNote: '', tr },
  entries: e.map((x, i) => ({ n: i + 1, iss: `ISS-ZZ-${i + 1}`, title: `Demo finding ${i + 1}`, out: 3, times: 3, short: `ZZ 1.0.0 - [AIAgent][UX] Demo finding ${i + 1}`,
    desc: '', note: '', why: '', imgs: [], cases: [], dup: null, related: '', logs: [], zh: '', action: 'file', ...x })),
  blocked: [], counts: {}, rechecks: [], fixes: [], doubts, defaults: { found: false }, filed,
});

// One stand-in per element id, kept for the life of a page; anything else asked of the page answers with a stand-in
// that takes every call. Listeners are kept so a test can do what a reviewer does.
function open(d: unknown, store: Map<string, string>) {
  const els = new Map<string, any>(), docOn: Record<string, Function[]> = {};
  const any: any = new Proxy(function () {}, { get: (_t, p) => p === Symbol.toPrimitive ? () => '' : p === 'forEach' || p === 'map' ? () => [] : any, apply: () => any, set: () => true });
  // `html`: what the page added to the element with insertAdjacentHTML; `gone`: it was removed
  const mk = (id: string) => {
    const o: any = { id, value: '', hidden: false, innerHTML: '', textContent: '', checked: false, dataset: {}, on: {} as Record<string, Function[]>, html: [] as string[], gone: false };
    o.addEventListener = (t: string, f: Function) => { (o.on[t] = o.on[t] || []).push(f); };
    o.fire = (t: string, ev: any = {}) => (o.on[t] || []).forEach((f: Function) => f({ target: o, ...ev }));
    o.insertAdjacentHTML = (_w: string, h: string) => { o.html.push(h); }; o.remove = () => { o.gone = true; };
    return new Proxy(o, { get: (t, p) => p in t ? t[p] : any, set: (t, p, v) => { t[p] = v; return true; } });
  };
  const el = (id: string) => { if (!els.has(id)) els.set(id, mk(id)); return els.get(id); };
  // an element the page made (a doubt's row): what it asks for inside it is one stand-in per selector, kept, so the
  // row's menu and note box take the events a reviewer causes
  const rows: any[] = [];
  const made = () => { const kids = new Map<string, any>(), o: any = { innerHTML: '', kids };
    const m = new Proxy(o, {
      get: (t, p) => p === 'querySelector' ? (q: string) => /^#[\w-]+$/.test(q) ? el(q.slice(1)) : (kids.has(q) || kids.set(q, mk(q)), kids.get(q)) : p === 'querySelectorAll' ? () => [] : p in t ? t[p] : any,
      set: (t, p, v) => { t[p] = v; return true; } });
    rows.push(m); return m; };
  const document = { getElementById: el, createElement: made, querySelector: () => any, querySelectorAll: () => [],
    addEventListener: (t: string, f: Function) => { (docOn[t] = docOn[t] || []).push(f); }, execCommand: () => true };
  const localStorage = { getItem: (k: string) => store.has(k) ? store.get(k)! : null, setItem: (k: string, v: string) => { store.set(k, String(v)); }, removeItem: (k: string) => { store.delete(k); } };
  const script = tpl.slice(tpl.lastIndexOf('<script>') + 8, tpl.lastIndexOf('</script>')).replace('/*DATA*/', JSON.stringify(d));
  vm.runInNewContext(script, { document, localStorage, navigator: {}, console });
  // a click on a button the page wrote into a notice, as the page's one click listener sees it
  const click = (b: { id?: string; dataset?: Record<string, string> }) => (docOn.click || []).forEach(f => f({ target: { closest: () => ({ id: '', dataset: {}, ...b }) } }));
  /** The nth translation doubt's row: its menu, its note box, the notices written into its cell, and whether the notice was taken away. */
  const doubt = (n: number) => { const k = rows.filter(r => r.kids.has('select'))[n].kids; return { sel: k.get('select'), inp: k.get('input'), notes: (k.get('div')?.html ?? []) as string[], cleared: () => !!k.get('small.chg')?.gone }; };
  return { el, click, doubt, out: () => String(el('out').value), row: (n: number) => String(el('out').value).split('\n').find(l => l.startsWith(`| F-${n} |`)) || '' };
}
const cols = (row: string) => row.split('|').map(c => c.trim()).slice(3, 7).join(' / ');   // Sev / Belong / Type / Action

test('a page nobody touched stores no choice, and its rebuild shows the new proposals', () => {
  const store = new Map<string, string>();
  const a = open(data([{ sev: 2, belong: 'RD', type: 'Functional' }], 'TR261201-0001'), store);
  assert.equal(cols(a.row(1)), '2 / RD / Functional / file');
  const kept = JSON.parse(store.get(KEY2) || '{}');
  assert.deepEqual([kept.top, kept.d, kept.td], [{}, {}, {}], 'nothing the reviewer chose, so nothing kept');
  assert.equal(store.has(KEY1), false, 'the old key is written no more');

  const b = open(data([{ sev: 3, belong: 'PM', type: 'UX' }], 'TR261215-0099'), store);
  assert.equal(cols(b.row(1)), '3 / PM / UX / file');
  assert.match(b.out(), /^TRCode: TR261215-0099$/m);
  assert.equal(b.el('tr').value, 'TR261215-0099');
  assert.equal(b.el('g-1').hidden, true, 'no notice: the reviewer had chosen nothing');
  assert.equal(b.el('g-top').hidden, true);
});

test('what the reviewer changed survives a rebuild where that proposal is the same', () => {
  const store = new Map<string, string>();
  const a = open(data([{ sev: 2, belong: 'RD', type: 'Functional' }, { sev: 3, belong: 'RD', type: 'UI' }], 'TR261201-0001'), store);
  a.el('b-1').fire('change', { target: { value: 'PC-Doc' } });
  a.el('c-1').fire('input', { target: { value: 'seen on two phones' } });
  a.el('f-2').fire('change', { target: { checked: false } });
  a.el('acct').value = 'QA_TESTER'; a.el('acct').fire('input');
  a.el('tr').value = 'TR261202-0005'; a.el('tr').fire('input');

  // rebuilt: card 1's severity and type are new, its owner is the same; card 2 is the same; the page's TR is the same
  const b = open(data([{ sev: 3, belong: 'RD', type: 'UX' }, { sev: 3, belong: 'RD', type: 'UI' }], 'TR261201-0001'), store);
  assert.equal(cols(b.row(1)), '3 / PC-Doc / UX / file', 'the new severity and type, the reviewer\'s owner');
  assert.match(b.row(1), /seen on two phones/);
  assert.equal(cols(b.row(2)), '3 / RD / UI / hold');
  assert.match(b.out(), /^Account: QA_TESTER$/m);
  assert.match(b.out(), /^TRCode: TR261202-0005$/m);
  assert.equal(b.el('g-1').hidden, true, 'the changed fields were not the reviewer\'s: no notice');
});

test('a field the reviewer changed whose proposal also changed: the new proposal shows, and the card says so', () => {
  const store = new Map<string, string>();
  const a = open(data([{ sev: 2, belong: 'RD', type: 'Functional' }], 'TR261201-0001'), store);
  a.el('b-1').fire('change', { target: { value: 'PC-Doc' } });
  a.el('tr').value = 'TR261202-0005'; a.el('tr').fire('input');

  const b = open(data([{ sev: 2, belong: 'PM', type: 'Functional' }], 'TR261215-0099'), store);
  assert.equal(cols(b.row(1)), '2 / PM / Functional / file');
  assert.match(b.out(), /^TRCode: TR261215-0099$/m);
  assert.equal(b.el('g-1').hidden, false);
  assert.match(b.el('g-1').innerHTML, /Owner: was RD, now PM; you chose PC-Doc/);
  assert.match(b.el('g-top').innerHTML, /TRCode: was TR261201-0001, now TR261215-0099; you chose TR261202-0005/);

  // opened again without a choice: the notice is still there
  const c = open(data([{ sev: 2, belong: 'PM', type: 'Functional' }], 'TR261215-0099'), store);
  assert.equal(c.el('g-1').hidden, false);
  assert.equal(cols(c.row(1)), '2 / PM / Functional / file');
  // 「Use my choice」 on the card, 「Keep the new proposal」 on the batch fields
  c.click({ dataset: { mine: 'ISS-ZZ-1' } });
  assert.equal(cols(c.row(1)), '2 / PC-Doc / Functional / file');
  c.click({ dataset: { new: '' } });
  assert.match(c.out(), /^TRCode: TR261215-0099$/m);
  const d = open(data([{ sev: 2, belong: 'PM', type: 'Functional' }], 'TR261215-0099'), store);
  assert.equal(cols(d.row(1)), '2 / PC-Doc / Functional / file', 'now a choice made against the new proposal');
  assert.equal(d.el('g-1').hidden, true);
  assert.equal(d.el('g-top').hidden, true);
  assert.match(d.out(), /^TRCode: TR261215-0099$/m);
});

test('the reviewer\'s value equal to the new proposal needs no notice; a card no longer on the page is forgotten', () => {
  const store = new Map<string, string>();
  const a = open(data([{ sev: 2, belong: 'RD', type: 'Functional' }, { sev: 3, belong: 'RD', type: 'UI' }], 'TR1'), store);
  a.el('b-1').fire('change', { target: { value: 'PM' } });
  a.el('b-2').fire('change', { target: { value: 'PM' } });
  const b = open(data([{ sev: 2, belong: 'PM', type: 'Functional' }], 'TR1'), store);
  assert.equal(cols(b.row(1)), '2 / PM / Functional / file');
  assert.equal(b.el('g-1').hidden, true);
  assert.deepEqual(JSON.parse(store.get(KEY2)!).d, {});
});

test('what the old page stored (…-v1) brings back no proposal: only notes and translation decisions are taken, the rest is named once', () => {
  const doubts = [{ id: 'TD-1', lang: 'de', screen: 'Home', en: 'Save', app: 'Sichern', why: 'odd', better: 'Speichern' }];
  const v1 = { td: { 'TD-1': { dec: 'File', note: 'agreed' } }, d: { 'ISS-ZZ-1': { action: 'file', sev: 2, belong: 'RD', type: 'Functional', note: 'keep this note' } },
    acct: 'QA_TESTER', tag: 'AIAgent', tr: 'TR261201-0001', method: 'API' };
  const store = new Map([[KEY1, JSON.stringify(v1)]]);
  const b = open(data([{ sev: 3, belong: 'PM', type: 'UX' }], 'TR261215-0099', doubts), store);
  assert.equal(cols(b.row(1)), '3 / PM / UX / file');
  assert.match(b.row(1), /keep this note/);
  assert.match(b.out(), /^TRCode: TR261215-0099$/m);
  assert.match(b.out(), /^Account: \(needed\)$/m, 'the account the old page kept may have been its own proposal');
  assert.match(b.out(), /\| TD-1 \|.*\| File \| agreed \|/);
  assert.equal(b.el('g-old').hidden, false);
  assert.match(b.el('g-old').innerHTML, /F-1 Severity 2; F-1 Owner RD; F-1 Type Functional; Filing account QA_TESTER; TRCode TR261201-0001/);
  // still named after a reload, gone after OK
  const c = open(data([{ sev: 3, belong: 'PM', type: 'UX' }], 'TR261215-0099', doubts), store);
  assert.equal(c.el('g-old').hidden, false);
  c.click({ id: 'oldok' });
  assert.equal(c.el('g-old').hidden, true);
  assert.equal(open(data([{ sev: 3, belong: 'PM', type: 'UX' }], 'TR261215-0099', doubts), store).el('g-old').hidden, true);
  assert.equal(store.get(KEY1), JSON.stringify(v1), 'the old state is left as it was');
});

test('a translation doubt: the decision stays while its wording does, and is asked again once the wording changed', () => {
  const doubt = (app: string) => [{ id: 'TD-1', lang: 'de', screen: 'Home', en: 'Save', app, why: 'odd', better: 'Speichern' }];
  const store = new Map<string, string>(), e = [{ sev: 2, belong: 'RD', type: 'Functional' }];
  // the reviewer decides it on the page: the menu and the note box are the row's own
  const a = open(data(e, 'TR1', doubt('Sichern')), store), d = a.doubt(0);
  d.sel.value = 'Fine as is'; d.sel.fire('change'); d.inp.value = 'ok for me'; d.inp.fire('input');
  assert.deepEqual(JSON.parse(store.get(KEY2)!).td, { 'TD-1': { dec: 'Fine as is', note: 'ok for me', p: ['de', 'Home', 'Save', 'Sichern', 'Speichern'].join('\n') } });
  assert.match(a.out(), /\| TD-1 \|.*\| Fine as is \| ok for me \|/);
  // the same wording: the decision is there, with no notice
  const b = open(data(e, 'TR1', doubt('Sichern')), store);
  assert.match(b.out(), /\| TD-1 \|.*\| Fine as is \| ok for me \|/);
  assert.deepEqual([b.doubt(0).sel.value, b.doubt(0).inp.value, b.doubt(0).notes], ['Fine as is', 'ok for me', []]);
  // reworded: to be decided again, with what was said shown in its cell, over reloads too
  for (let i = 0; i < 2; i++) { const c = open(data(e, 'TR1', doubt('Retten')), store);
    assert.match(c.out(), /\| TD-1 \|.*\| Retten \| \(needed\) \|  \|/);
    assert.equal(c.doubt(0).notes.length, 1); assert.match(c.doubt(0).notes[0], /This doubt changed after your decision \(Fine as is: ok for me\)\. Decide again\./); }
  // decided again: the notice goes, and the decision is kept against the new wording
  const c = open(data(e, 'TR1', doubt('Retten')), store), x = c.doubt(0);
  assert.equal(x.cleared(), false);
  x.sel.value = 'File'; x.sel.fire('change');
  assert.equal(x.cleared(), true);
  assert.deepEqual(JSON.parse(store.get(KEY2)!).td, { 'TD-1': { dec: 'File', note: '', p: ['de', 'Home', 'Save', 'Retten', 'Speichern'].join('\n') } });
  assert.deepEqual(open(data(e, 'TR1', doubt('Retten')), store).doubt(0).notes, []);
});

test('a leftover of the old page that names a card no longer on the page is not listed', () => {
  const v1 = { td: {}, d: { 'ISS-ZZ-1': { action: 'file', sev: 2, belong: 'RD', type: 'Functional', note: '' }, 'ISS-ZZ-2': { action: 'file', sev: 1, belong: 'RD', type: 'UI', note: '' } }, acct: '', tag: 'AIAgent', tr: 'TR1', method: 'API' };
  const store = new Map([[KEY1, JSON.stringify(v1)]]);
  const two = [{ sev: 3, belong: 'RD', type: 'Functional' }, { sev: 3, belong: 'RD', type: 'UI' }];
  assert.match(open(data(two, 'TR1'), store).el('g-old').innerHTML, /F-1 Severity 2; F-2 Severity 1\./);
  // built again without the second card, before OK was pressed
  const b = open(data(two.slice(0, 1), 'TR1'), store);
  assert.match(b.el('g-old').innerHTML, /not applied: F-1 Severity 2\./); assert.doesNotMatch(b.el('g-old').innerHTML, /undefined/);
  assert.deepEqual(JSON.parse(store.get(KEY2)!).old, [{ iss: 'ISS-ZZ-1', k: 'sev', v: 2 }]);
  // … and when every leftover was that card's, there is no notice
  const s2 = new Map([[KEY1, JSON.stringify({ ...v1, d: { 'ISS-ZZ-2': v1.d['ISS-ZZ-2'] } })]]);
  open(data(two, 'TR1'), s2);
  assert.equal(open(data(two.slice(0, 1), 'TR1'), s2).el('g-old').hidden, true);
});

test('the stored state is the reviewer\'s changes only, each with the proposal it was made against', () => {
  const store = new Map<string, string>();
  const a = open(data([{ sev: 2, belong: 'RD', type: 'Functional' }], 'TR1'), store);
  a.el('t-1').fire('change', { target: { value: 'UI' } });
  assert.deepEqual(JSON.parse(store.get(KEY2)!), { v: 2, top: {}, d: { 'ISS-ZZ-1': { type: { v: 'UI', p: 'Functional' } } }, td: {} });
  a.el('t-1').fire('change', { target: { value: 'Functional' } });   // back to the proposal: nothing to keep
  assert.deepEqual(JSON.parse(store.get(KEY2)!).d, {});
});
