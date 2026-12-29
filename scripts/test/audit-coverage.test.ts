// Tap → control matching (scripts/lib/coverage.ts) after the 2026-12-28 speed-up: what depends on the tap alone or on
// the control alone is derived once in matchTaps. The scores and reasons below were produced by the code before that
// change; a lone scoreTap call and the one matchTaps makes must both still give them.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matchTaps, scoreTap, type MatchGroup, type TapLog } from '../lib/coverage.ts';

const el = (label: string, name = '', type = 'XCUIElementTypeButton', box = [0, 0, 0, 0]) => ({ type, name, label, x: box[0], y: box[1], w: box[2], h: box[3] });
const tap = (over: Partial<TapLog>): TapLog => ({ run: 'r1', t: '2026-12-01T00:00:00Z', cmd: 'tap', case: 'TC-001', win: '390x844', ...over });
const group = (over: Partial<MatchGroup>): MatchGroup => ({ group: 'K-000001', kind: 'button', name: 'btn/primary', labels: [], app: [], press: [], members: [], ...over });
const GROUPS: MatchGroup[] = [
  group({ group: 'K-save', labels: ['Save 12 credits'], press: ['TC-001'], members: [{ box: [20, 700, 335, 48], sw: 375, sh: 812 }] }),
  group({ group: 'K-close', name: 'round/ic_xmark', members: [{ box: [331, 56, 28, 28], sw: 375, sh: 812 }] }),
  group({ group: 'K-prompt', kind: 'input', name: 'input/prompt', labels: ['Describe your video'], app: ['promptField'] }),
  group({ group: 'K-left', name: 'tile/a', press: ['TC-002'], members: [{ box: [16, 300, 160, 90], sw: 375, sh: 812 }] }),
  group({ group: 'K-left2', name: 'tile/b', press: ['TC-002'], members: [{ box: [16, 300, 160, 90], sw: 375, sh: 812 }] }),
  group({ group: 'K-long', name: 'row/terms', labels: ['Terms'], members: [{ box: [16, 1500, 343, 44], sw: 375, sh: 2400 }] }),
];
const TAPS: TapLog[] = [
  tap({ el: el('Save 3 credits', '', 'XCUIElementTypeButton', [21, 727, 348, 50]) }),          // label (numbers aside) + position, in its row
  tap({ case: 'TC-009', el: el('', 'closeButton'), x: 358, y: 72 }),                            // icon word + position, outside its rows
  tap({ case: 'TC-009', el: el('', 'promptField', 'XCUIElementTypeTextView') }),                // app id + type
  tap({ case: 'TC-009', el: el('Describe your video in a few words…') }),                       // truncated label
  tap({ case: 'TC-002', x: 100, y: 345 }),                                                      // position only, on two controls: a tie
  tap({ case: 'TC-009', el: el('Nothing the design draws') }),                                  // no control
  tap({ case: 'TC-009', el: el('Terms'), x: 100, y: 1520 }),                                    // long page: mapped from the top only
  tap({ cmd: 'swipe', x: 100, y: 345 }),                                                        // not a press: left out
  tap({ win: undefined, case: 'TC-009', x: 358, y: 72 }),                                       // no window size: no position
];
const best = (t: TapLog) => GROUPS.map(g => ({ g: g.group, ...scoreTap(t, g) })).filter(r => r.score > 0).sort((a, b) => b.score - a.score)[0];

test('scoreTap: the evidence and score of each kind of match', () => {
  assert.deepEqual(best(TAPS[0]), { g: 'K-save', score: 1.2, why: ['label 「save # credits」', 'position (scaled)', 'during TC-001'], outside_rows: false, text: true });
  assert.deepEqual(best(TAPS[1]), { g: 'K-close', score: 0.6, why: ['icon/id word 「close」', 'position (scaled)'], outside_rows: true, text: true });
  assert.deepEqual(best(TAPS[2]), { g: 'K-prompt', score: 1, why: ['app id', 'type XCUIElementTypeTextView'], outside_rows: true, text: true });
  assert.deepEqual(best(TAPS[3]), { g: 'K-prompt', score: 0.65, why: ['label 「describe your video」 (truncated)'], outside_rows: true, text: true });
  assert.deepEqual(best(TAPS[5]), undefined);
  assert.deepEqual(best(TAPS[6]), { g: 'K-long', score: 0.95, why: ['label 「terms」', 'position (scaled/top)'], outside_rows: true, text: true });
  assert.deepEqual(best(TAPS[8]), undefined);
});

test('matchTaps: the same scores as scoreTap alone, hits in tap order, ties and misses unmatched', () => {
  const { assigned, unmatched } = matchTaps(TAPS, GROUPS);
  assert.deepEqual([...assigned].map(([g, hits]) => [g, hits.map(h => TAPS.indexOf(h.tap)), hits.map(h => h.m.score)]),
    [['K-save', [0], [1.2]], ['K-close', [1], [0.6]], ['K-prompt', [2, 3], [1, 0.65]], ['K-long', [6], [0.95]]]);
  for (const [g, hits] of assigned) for (const h of hits) assert.deepEqual({ ...h.m, ambiguous: undefined }, { ...scoreTap(h.tap, GROUPS.find(x => x.group === g)!), ambiguous: undefined });
  assert.deepEqual(unmatched.map(u => [TAPS.indexOf(u.tap), u.best, u.score, u.tie]),
    [[4, 'K-left', 0.65, 'tile/a or tile/b'], [5, undefined, 0, undefined], [8, undefined, 0, undefined]]);
  // the same groups and taps a second time give the same answer (nothing kept between calls decides it)
  assert.deepEqual(JSON.stringify([...matchTaps(TAPS, GROUPS).assigned]), JSON.stringify([...assigned]));
});
