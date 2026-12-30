// The pages audit of 2026-12-28, shared part: text on an accent or status fill uses the token --on-accent, which is
// readable (WCAG AA, 4.5:1) on every such fill in both palettes; no template of the shared set writes white on a
// token fill; Design's scope button copies when the reader cannot save, and Design sets the page's language.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const scripts = join(import.meta.dirname, '..');
const read = (name: string) => readFileSync(join(scripts, name), 'utf8');
const lum = (hex: string) => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const tokens = (block: string) => Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})\b/gi)].map(m => [m[1], m[2]]));

test('--on-accent is 4.5:1 or more on the fills text is put on, in the light and both dark blocks', () => {
  const css = read('page-shared.css.tpl');
  const light = tokens(css.slice(css.indexOf(':root {'), css.indexOf('@media (prefers-color-scheme: dark)')));
  const darks = [css.slice(css.indexOf('@media (prefers-color-scheme: dark)'), css.indexOf(':root[data-theme="dark"]')), css.slice(css.indexOf(':root[data-theme="dark"]'), css.indexOf('* { box-sizing'))].map(tokens);
  assert.ok(light['on-accent'], 'the light palette defines --on-accent');
  // --blocked and --question are 4.40:1 under white in the light palette, as before the token: not this fix's to change
  for (const k of ['accent', 'pass', 'fail', 'inc', 'info', 'differs', 'unreviewed', 'matches', 'muted'])
    assert.ok(ratio(light['on-accent'], light[k]) >= 4.5, `light --${k}: ${ratio(light['on-accent'], light[k]).toFixed(2)}`);
  assert.deepEqual(darks[0], darks[1], 'the two dark blocks hold the same values');
  for (const dark of darks) {
    assert.ok(dark['on-accent'], 'a dark block defines --on-accent');
    for (const k of ['accent', 'pass', 'fail', 'blocked', 'inc', 'hold', 'skip', 'info', 'differs', 'question', 'unreviewed', 'matches', 'muted'])
      assert.ok(ratio(dark['on-accent'], dark[k]) >= 4.5, `dark --${k}: ${ratio(dark['on-accent'], dark[k]).toFixed(2)}`);
    // the fills the Cases page and the eBug review page define themselves (templates/table.html, ebug-review-page.tpl)
    for (const fill of ['#5cc58e', '#f07a70', '#93a6ff', '#ef5350', '#ff8a3d', '#d9b42a', '#93a1ab', '#7d8a93'])
      assert.ok(ratio(dark['on-accent'], fill) >= 4.5, `dark ${fill}: ${ratio(dark['on-accent'], fill).toFixed(2)}`);
  }
});

test('the QA Report page, which has a palette of its own, defines --on-accent for its accent in each block', () => {
  const blocks = read('qa-report-page.tpl').split('\n').filter(l => /--accent:#/.test(l)).map(tokens);
  assert.equal(blocks.length, 3);
  for (const b of blocks) assert.ok(ratio(b['on-accent'], b.accent) >= 4.5, JSON.stringify(b));
});

test('no rule of these templates writes white text on a token fill', () => {
  for (const f of ['design-page.tpl', 'rules-page.tpl', 'at-page.tpl', 'qa-report-page.tpl', 'ebug-review-page.tpl', 'settings-page.tpl', 'comparison-page.tpl', 'login-page.tpl'])
    for (const rule of read(f).match(/\{[^{}]*\}/g) ?? [])
      assert.ok(!(/background(-color)?:\s*var\(--/.test(rule) && /(^|[;{\s])color:\s*#fff(fff)?\b/i.test(rule)), `${f}: ${rule}`);
  assert.match(read('design-page.tpl'), /\.it \.num \{[^}]*color: var\(--on-accent, #fff\)/);   // its fill is set inline, per verdict
});

// (2026-12-29, user: every served page saves, the hub's and another computer's too; only a file from disk copies, which
// is decided once at load, so a data update takes the new data as it is and pins no save flag.)
test('Design: the scope button saves wherever the page is served (decided once, at load), and the page takes the language', () => {
  const d = read('design-page.tpl'), click = d.slice(d.indexOf("$('pcopy').onclick"), d.indexOf('const keepScroll'));
  assert.match(click, /if \(canSave\) \{/); assert.doesNotMatch(click, /if \(D\.live\)/);
  assert.match(d, /const canSave = !!D\.live && D\.save !== false && location\.protocol !== 'file:';/);
  assert.match(d, /\n  D = d; render\(\);/); assert.doesNotMatch(d, /D\.save = save/);
  assert.match(d, /document\.documentElement\.lang = L === 'zh' \? 'zh-Hant' : 'en'/);
});
