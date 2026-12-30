// The Dashboard's GAI section (user, 2026-12-28): a tab of the team's sheet becomes the engines, and the page's view.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const state = mkdtempSync(join(tmpdir(), 'gai-'));
process.env.SPEC_AGENT_V2_GAI_DIR = state;
const { enginesOf, extractorJs, gaiSource, gaiView, linkUrl, receive, saveGrid, sheetDate } = await import('../lib/gai.ts');

const SRC = { url: 'https://example-my.sharepoint.com/:x:/g/personal/someone/abc?e=1', tab: 'GAI Engine' };
// the tab's shape: two Status columns, a report cell that is a link, text or 「Drop」, an owner column that is not kept
const GRID = { tab: 'GAI Engine', cells: {
  A1: 'Date', B1: 'Engine Name', C1: 'Status', D1: 'Report', E1: 'Slide', F1: 'Summary', G1: 'Details', H1: 'Schedule', I1: 'Owner', K1: 'Status',
  B2: '[ Feature ]  1st round', D2: 'Link',
  A3: '45873', B3: 'Removal v3', D3: 'Link 1', E3: 'Link 2', F3: 'Better than the others\r\nsecond line', H3: 'Promeo: 8/E\r\nMyEdit: 11/E', I3: 'PM: Someone', K3: 'Close',
  A4: '46328', B4: 'Studio Shot', D4: 'Drop',
  A5: '46320', B5: 'Creative Reels', D5: 'Link-myedit', E5: 'Link-PhD', C5: 'Testing', K5: 'Close',
  A6: '46350', F6: 'a row with no engine name',
  A7: '46363', B7: 'Motion Brush', D7: 'N/A', G7: 'Link' },
  links: { D2: '../../../:p:/g/personal/someone/EXYZ?e=8', D3: 'https://docs.google.com/presentation/d/1', E3: 'https://docs.google.com/presentation/d/2',
    D5: 'https://example-my.sharepoint.com/:p:/g/a', E5: 'https://example-my.sharepoint.com/:p:/g/b', G7: 'javascript:alert(1)', F3: '#Sheet2!A1' } };

test('a tab becomes engines by its column heads', () => {
  const e = enginesOf(GRID, SRC);
  assert.deepEqual(e.map(x => x.name), ['[ Feature ] 1st round', 'Removal v3', 'Studio Shot', 'Creative Reels', 'Motion Brush']);
  const [first, removal, studio, reels, brush] = e;
  // the workbook's own relative link opens from the site the workbook is on
  assert.deepEqual(first, { row: 2, date: '', name: '[ Feature ] 1st round', status: '', schedule: '', summary: '', links: [{ label: 'Report', url: 'https://example-my.sharepoint.com/:p:/g/personal/someone/EXYZ?e=8' }] });
  assert.deepEqual(removal, { row: 3, date: '2025-08-04', name: 'Removal v3', status: 'Close', schedule: 'Promeo: 8/E · MyEdit: 11/E', summary: 'Better than the others',
    links: [{ label: 'Report', url: 'https://docs.google.com/presentation/d/1' }, { label: 'Slide', url: 'https://docs.google.com/presentation/d/2' }] });
  // 「Drop」 written in the report cell is the status when no Status column says one; it is no link
  assert.equal(studio.status, 'Drop'); assert.deepEqual(studio.links, []); assert.equal(studio.date, '2026-11-02');
  // the first Status column that says something wins; a link's own words name it when they say more than 「Link」
  assert.equal(reels.status, 'Testing'); assert.deepEqual(reels.links.map(l => l.label), ['Link-myedit', 'Link-PhD']);
  // 「N/A」 is neither a status nor a link, and a link that is not http(s) is dropped
  assert.deepEqual([brush.status, brush.links], ['', []]);
  // nothing of the owner column is kept
  assert.ok(!JSON.stringify(e).includes('Someone'));
});

test('a grid that is not the engines\' tab is refused, with the reason', () => {
  assert.throws(() => enginesOf({ cells: { A1: 'Week', B1: 'Content' } }, SRC), /no 「Engine Name」 column \(it has: week, content\)/);
  assert.throws(() => enginesOf({ cells: { A1: 'Date', B1: 'Engine Name' } }, SRC), /no engine under it/);
  assert.throws(() => enginesOf({} as any, SRC), /no "cells"/);
  assert.throws(() => saveGrid({ ...GRID, tab: 'Weekly Report' }, 'Claude', SRC), /not 「GAI Engine」/);
  assert.throws(() => saveGrid(GRID, ' ', SRC), /Who read/);
  assert.throws(() => saveGrid(GRID, 'Claude', null), /No sheet is named/);
});

test('dates and links', () => {
  assert.equal(sheetDate('46363'), '2026-12-07'); assert.equal(sheetDate('45828.5'), '2025-06-20'); assert.equal(sheetDate('2026-12-07T00:00:00'), '2026-12-07');
  assert.equal(sheetDate('12'), '12'); assert.equal(sheetDate('TBD'), 'TBD'); assert.equal(sheetDate(''), '');
  assert.equal(linkUrl('http://192.168.1.2:8000/x', SRC), 'http://192.168.1.2:8000/x');
  for (const bad of ['', '#Sheet!A1', 'mailto:a@b.c', 'javascript:alert(1)', 'file:///etc/passwd']) assert.equal(linkUrl(bad, SRC), '', bad);
});

test('what the review of 2026-12-28 found', () => {
  // a relative link is taken only when it is one of the site's share or library addresses
  assert.equal(linkUrl('../../../:p:/g/personal/a/b?e=1', SRC), 'https://example-my.sharepoint.com/:p:/g/personal/a/b?e=1');
  assert.equal(linkUrl('/personal/a/Documents/r.pptx', SRC), 'https://example-my.sharepoint.com/personal/a/Documents/r.pptx');
  for (const local of ['../Reports/r.pptx', 'r.pptx', './r.pptx']) assert.equal(linkUrl(local, SRC), '', local);
  // Excel's escape of a carriage return in a pasted cell is not shown
  const e = enginesOf({ cells: { A1: 'Engine Name', B1: 'Schedule', C1: 'Slide', D1: 'Report', A2: 'E', B2: 'MyEdit: 9/30_x000D_\nPDRM: Q4', C2: 'Link', D2: 'Final deck' },
    links: { C2: 'https://example.com/slide', D2: 'https://example.com/report' } }, SRC)[0];
  assert.equal(e.schedule, 'MyEdit: 9/30 · PDRM: Q4');
  // the report is first by its column, whatever its cell says
  assert.deepEqual(e.links.map(l => l.label), ['Final deck', 'Slide']);
  // the script: a link on a range of cells, a HYPERLINK() formula, an empty <t/>, an address with a hash
  const js = extractorJs('T', 'http://127.0.0.1:1/w');
  for (const part of ["from.hash = ''", 'HYPERLINK', 'colName(c) + r', "replace(/<t(?:\\s[^>]*)?\\/>/g, '')"]) assert.ok(js.includes(part), part);
});

test('a saved reading is what the page shows, newest first', () => {
  assert.deepEqual(gaiView().engines, []);
  const r = saveGrid(GRID, 'Claude', SRC);
  assert.equal(r.engines.length, 5);
  const v = gaiView();
  assert.deepEqual(v.engines.map(e => e.name), ['Motion Brush', 'Creative Reels', 'Studio Shot', 'Removal v3', '[ Feature ] 1st round']);
  assert.equal(v.by, 'Claude'); assert.equal(v.stale, false);
  // a reading over a week old says so; a link someone wrote into the file by hand is not shown
  const file = join(state, 'reading.json'), j = JSON.parse(readFileSync(file, 'utf8'));
  j.read_at = new Date(Date.now() - 8 * 86_400_000).toISOString(); j.engines[0].links = [{ label: 'x', url: 'javascript:alert(1)' }];
  writeFileSync(file, JSON.stringify(j));
  assert.equal(gaiView().stale, true); assert.deepEqual(gaiView().engines.at(-1)!.links, []);
});

test('the browser script posts to the receiver, which saves one reading and stops', async () => {
  // the committed source names a sheet and a tab
  const src = gaiSource(); assert.ok(src && /^https:\/\//.test(src.url) && src.tab);
  let url = '', js = '';
  const done = receive('Codex', { seconds: 20, onReady: (script, to) => { js = script; url = to; } });
  await new Promise(r => setTimeout(r, 200));
  assert.match(url, /^http:\/\/127\.0\.0\.1:\d+\/[0-9a-f]{36}$/);
  assert.ok(js.includes(JSON.stringify(url)) && js.includes(JSON.stringify(src!.tab)), 'the script names the tab and the receiver');
  new Function(`return async () => { ${js.replace(/\n([^\n]*)$/, '\nreturn $1')} }`);   // it parses
  // another address on the same port is not the receiver
  assert.equal((await fetch(url.replace(/[0-9a-f]{36}$/, 'x'), { method: 'POST', body: '{}' })).status, 404);
  assert.equal((await fetch(url, { method: 'POST', body: JSON.stringify({ ...GRID, tab: src!.tab }) })).status, 204);
  const r = await done;
  assert.equal(r.by, 'Codex'); assert.equal(r.engines.length, 5);
  await assert.rejects(fetch(url, { method: 'POST', body: '{}' }), 'the receiver has stopped');
  // a post that is not the tab ends the wait with the reason
  let url2 = ''; const bad = receive('Codex', { seconds: 20, onReady: (_, to) => { url2 = to; } });
  await new Promise(r => setTimeout(r, 200));
  const [res] = await Promise.all([fetch(url2, { method: 'POST', body: JSON.stringify({ cells: { A1: 'Week' } }) }), assert.rejects(bad, /Engine Name/)]);
  assert.equal(res.status, 400);
});

test('the script reads the tab named, cell text and links', () => {
  const js = extractorJs('GAI "Engine"', 'http://127.0.0.1:1/w');
  assert.ok(js.includes('const TAB = "GAI \\"Engine\\"", TO = "http://127.0.0.1:1/w";'));
  assert.ok(js.includes("mode: 'no-cors'") && js.includes("searchParams.set('download', '1')"));
});

test('the Dashboard lists GAI on the products\' layer, with no platform and no tabs', () => {
  const tpl = readFileSync(join(import.meta.dirname, '..', 'boards-page.tpl'), 'utf8');
  assert.match(tpl, /\[GAI, 'GAI'\]\];/, 'GAI is in the product menu');
  // (To do is the other section with no platform and no tabs, since 2026-12-29)
  assert.match(tpl, /\$\('plats'\)\.closest\('\.crumb'\)\.hidden = gai \|\| todo; document\.querySelector\('\.nav2'\)\.hidden = gai \|\| todo;/);
  for (const head of ['Engine name', 'Schedule', 'Report link']) assert.ok(tpl.includes(`tx('${head}'`), `column ${head}`);
  // the page's script still parses (2026-12-28: a comment typed mid-line cut a handler short and the Dashboard drew nothing)
  const js = /<script>([\s\S]*?)<\/script>/.exec(tpl)![1].replace('__DATA__', '{}').replace('__LIVE__', '{}');
  new Function(`return (async () => { ${js} })`);
  const hub = readFileSync(join(import.meta.dirname, '..', 'lib', 'hub.ts'), 'utf8'), pages = readFileSync(join(import.meta.dirname, '..', 'pages.ts'), 'utf8');
  assert.match(hub, /STATE_DIRS = \[[^\]]*'gai'/, 'the reading goes to the hub');
  assert.match(pages, /STATE_SHOWN = .*\|gai\)/, 'a new reading redraws the Dashboard');
});
