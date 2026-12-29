// The Dashboard's 「Wishlist」 tab (user, 2026-12-28): the wishes kept on the pages computer (lib/wishlist.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { addWish, allWishes, deleteWish, readWishes, wishFile, WISH_KINDS } from '../lib/wishlist.ts';

process.env.SPEC_AGENT_V2_WISH_DIR = mkdtempSync(join(tmpdir(), 'wish-'));
const A = 'a'.repeat(20), B = 'b'.repeat(20);

test('a wish is signed, names its feature, and only its browser or this computer deletes it', () => {
  assert.deepEqual(allWishes(), {});
  const w = addWish('pdr', 'ios', { by: '  Ethan  ', feature: ' AI   Mini Drama ', text: 'one\n\n\n\ntwo  ', token: A });
  assert.deepEqual({ by: w.by, feature: w.feature, text: w.text }, { by: 'Ethan', feature: 'AI Mini Drama', text: 'one\n\ntwo' });
  addWish('pdr', 'ios', { text: 'for the whole product', token: B });
  // what the page gets never carries the key of the browser that wrote it
  const shown = allWishes().pdr.ios;
  assert.deepEqual(shown.map(x => x.text), ['one\n\ntwo', 'for the whole product']);
  assert.ok(shown.every(x => !('k' in x)) && shown[1].feature === '' && shown[1].by === '');
  assert.ok(!readFileSync(wishFile('pdr', 'ios'), 'utf8').includes(A));
  assert.throws(() => deleteWish('pdr', 'ios', w.id, B, false), /Only the browser/);
  assert.throws(() => deleteWish('pdr', 'ios', w.id, undefined, false), /Only the browser/);
  const gone = deleteWish('pdr', 'ios', w.id, A, false);
  assert.throws(() => deleteWish('pdr', 'ios', w.id, A, false), /already gone/);
  // Undo puts it back as it was: same id and time
  const back = addWish('pdr', 'ios', { by: gone.by, feature: gone.feature, text: gone.text, token: A, restore: gone });
  assert.deepEqual([back.id, back.at], [w.id, w.at]);
  assert.equal(readWishes('pdr', 'ios')[0].id, w.id);
  deleteWish('pdr', 'ios', readWishes('pdr', 'ios')[1].id, undefined, true);   // this computer: any wish
  assert.equal(readWishes('pdr', 'ios').length, 1);
  // an Undo by another browser (the pages computer's) gives the wish back to its writer
  const mine = deleteWish('pdr', 'ios', w.id, undefined, true);
  addWish('pdr', 'ios', { text: mine.text, token: B, restore: { id: mine.id, at: mine.at } });
  assert.throws(() => deleteWish('pdr', 'ios', w.id, B, false), /Only the browser/);
  // an id is a string: one sent as a list never doubles another writer's wish, and a restored time is never ahead
  const forged = addWish('pdr', 'ios', { text: 'forged', token: B, restore: { id: [w.id], at: '2000-01-01' } });
  assert.notEqual(forged.id, w.id);
  deleteWish('pdr', 'ios', forged.id, B, false);
  assert.deepEqual(readWishes('pdr', 'ios').map(x => x.id), [w.id]);
  const ahead = addWish('pdr', 'ios', { text: 'later', token: B, restore: { id: 'zzzzzz', at: '9999-01-01' } });
  assert.ok(Date.parse(ahead.at) <= Date.now());
  deleteWish('pdr', 'ios', ahead.id, B, false);
});

test('what cannot be a wish is refused, and each platform keeps its own list', () => {
  assert.throws(() => addWish('pdr', 'ios', { text: '   ', token: A }), /empty/);
  assert.throws(() => addWish('pdr', 'ios', { text: 'x', token: 'short' }), /sign/);
  assert.throws(() => addWish('../x', 'ios', { text: 'x', token: A }), /No such product/);
  assert.throws(() => addWish('pdr', 'web', { text: 'x', token: A }), /No such product/);
  assert.throws(() => addWish('no-such-product', 'ios', { text: 'x', token: A }), /No such product/);
  addWish('pdr', 'android', { feature: 'x'.repeat(200), text: 'y'.repeat(3000), token: A });
  const a = allWishes().pdr.android;
  assert.deepEqual([a.length, a[0].feature.length, a[0].text.length, allWishes().pdr.ios.length], [1, 80, 2000, 1]);
});

test('a wish has a kind: a feature keeps its name, the other kinds have none, and an older wish gets one', () => {
  const all = () => allWishes().pdr.android;
  const d = addWish('pdr', 'android', { kind: 'dashboard', feature: 'ignored', text: 'a filter on To do', token: A });
  assert.deepEqual([d.kind, d.feature], ['dashboard', '']);
  assert.deepEqual([addWish('pdr', 'android', { kind: 'feature', text: 'names none', token: A }).kind, addWish('pdr', 'android', { text: 'no kind, no feature', token: A }).kind,
    addWish('pdr', 'android', { feature: 'Reel', text: 'no kind', token: A }).kind], ['feature', 'general', 'feature']);
  assert.throws(() => addWish('pdr', 'android', { kind: 'nonsense', text: 'x', token: A }), /kind is one of/);
  // Undo keeps the kind
  const gone = deleteWish('pdr', 'android', d.id, A, false);
  assert.equal(addWish('pdr', 'android', { kind: gone.kind, text: gone.text, token: A, restore: gone }).kind, 'dashboard');
  // a file written before the kinds
  writeFileSync(wishFile('pdr', 'mac'), JSON.stringify({ wishes: [{ id: 'aaaaaa', at: '2026-12-28T00:00:00.000Z', by: '', feature: 'Reel', text: 'x' }, { id: 'bbbbbb', at: '2026-12-28T00:00:01.000Z', by: '', feature: '', text: 'y' }] }));
  assert.deepEqual(allWishes().pdr.mac.map(w => w.kind), ['feature', 'general']);
  assert.ok(all().every(w => WISH_KINDS.includes(w.kind)));
});
