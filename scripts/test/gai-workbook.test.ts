// Exercise the Microsoft 365 hand-off with real XLSX structure, without a tenant, browser, or workbook on disk.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import ExcelJS from 'exceljs';
import { enginesOf, extractorJs, gaiSource, mcpWorkbook, workbookGrid, type Grid } from '../lib/gai.ts';

const tab = gaiSource()!.tab;
const source = { tab, url: 'https://example.sharepoint.com/:x:/g/document' };
const report = 'https://example.sharepoint.com/:p:/g/report?view=1&slide=7#results';
const slide = 'https://example.org/slides?lang=en&view=all';

async function workbook(name = tab, linked = true) {
  const book = new ExcelJS.Workbook();
  book.addWorksheet('Other tab').addRow(['Engine Name', 'Report']);
  const sheet = book.addWorksheet(name);
  sheet.addRow(['Date', 'Engine Name', 'Status', 'Report', 'Slide', 'Owner', 'Summary', 'Schedule', 'Status']);
  sheet.getCell('A120').value = 46363;
  sheet.getCell('B120').value = { richText: [{ text: 'Test ' }, { text: '引擎' }] };
  sheet.getCell('D120').value = linked ? { text: 'Link', hyperlink: report } : 'Link';
  sheet.getCell('E120').value = linked ? { formula: 'HYPERLINK("' + slide + '","Link")', result: 'Link' } : 'Link';
  sheet.getCell('F120').value = 'Private owner';
  sheet.getCell('G120').value = 'First line\nPrivate details';
  sheet.getCell('H120').value = 'Phase 1\nPhase 2';
  sheet.getCell('I120').value = 'Testing';
  sheet.getCell('B121').value = 'Another test';
  sheet.getCell('D121').value = linked ? { text: 'Link', hyperlink: '../../../:p:/g/report2' } : 'Link';
  return Buffer.from(await book.xlsx.writeBuffer());
}

test('D120 keeps its hyperlink target, a formula link and a relative report link survive', async () => {
  const file = await workbook();
  const offset = Buffer.concat([Buffer.from('pad'), file]).subarray(3);
  const grid = await workbookGrid(offset, tab);
  assert.equal(grid.cells.D120, 'Link');
  assert.equal(grid.links?.D120, report);
  assert.equal(grid.links?.E120, slide);
  const engines = enginesOf(grid, source);
  assert.deepEqual(engines[0], { name: 'Test 引擎', row: 120, status: 'Testing', date: '2026-12-07', summary: 'First line',
    schedule: 'Phase 1 · Phase 2', links: [{ label: 'Report', url: report }, { label: 'Slide', url: slide }] });
  assert.deepEqual(engines[1].links, [{ label: 'Report', url: 'https://example.sharepoint.com/:p:/g/report2' }]);
  assert.doesNotMatch(JSON.stringify(engines), /Private/);
  await assert.rejects(workbookGrid(file, 'No such sheet'), /No tab named/);
  await assert.rejects(workbookGrid(file.subarray(0, 64), tab), /xlsx/);
});

test('the manual receiver script still uses exactly the same workbook parser', async () => {
  const file = await workbook(), js = extractorJs(tab, 'http://127.0.0.1:1/test');
  const run = new Function('location', 'fetch', 'return (async () => {\n' + js + '\n})()');
  let received: Grid | undefined;
  await run({ href: source.url }, async (url: string, init: RequestInit) => {
    if (init.method === 'POST') { received = JSON.parse(String(init.body)); return new Response(); }
    assert.equal(String(url), source.url + '?download=1');
    return new Response(file, { headers: { 'content-type': 'application/octet-stream' } });
  });
  assert.deepEqual(received, await workbookGrid(file, tab));
});

test('handles raw bytes, Work IQ and MCP resource results, refuses text and incomplete downloads', async () => {
  const file = await workbook(), base64Content = file.toString('base64');
  const structuredContent = { statusCode: 200, base64Content, sizeBytes: file.length };
  const asInput = (message: unknown) => Readable.from([Buffer.from(JSON.stringify(message))]);
  assert.deepEqual(await mcpWorkbook(Readable.from([file.subarray(0, 12), file.subarray(12)])), file);
  for (const value of [structuredContent, { structuredContent }, { result: { structuredContent } },
    { result: { contents: [{ uri: 'file:///test.xlsx', blob: base64Content }] } },
    { content: [{ type: 'resource', resource: { blob: base64Content } }] }]) {
    assert.deepEqual(await mcpWorkbook(asInput(value)), file);
  }
  await assert.rejects(mcpWorkbook(asInput({ ...structuredContent, sizeBytes: 123 })), /Incomplete/);
  await assert.rejects(mcpWorkbook(asInput({ isError: true, structuredContent })), /file access/);
  await assert.rejects(mcpWorkbook(asInput({ contents: [{ blob: base64Content }, { blob: base64Content }] })), /original/);
  await assert.rejects(mcpWorkbook(asInput({ content: [{ type: 'text', text: 'Link' }] })), /original/);
  await assert.rejects(mcpWorkbook(asInput({ ...structuredContent, statusCode: 403 })), /file access/);
});

test('xlsx preview writes nothing, a valid reading replaces the snapshot and bad responses keep it', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'gai-import-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const cli = (input: Buffer, ...args: string[]) => spawnSync(process.execPath,
    [join(import.meta.dirname, '..', 'gai.ts'), 'xlsx', ...args],
    { env: { ...process.env, SPEC_AGENT_V2_GAI_DIR: dir }, input, encoding: 'utf8' });
  const bytes = await workbook();
  const preview = cli(bytes, '--dry-run');
  assert.equal(preview.status, 0, preview.stderr);
  assert.match(preview.stdout, /2 engines.*2 with a report link.*Nothing saved/);
  assert.deepEqual(readdirSync(dir), []);
  const mcp = Buffer.from(JSON.stringify({ structuredContent: { base64Content: bytes.toString('base64'), statusCode: 200 } }));
  const saved = cli(mcp, '--by', 'Test MCP');
  assert.equal(saved.status, 0, saved.stderr);
  assert.match(saved.stdout, /Engine links: 3/);
  assert.doesNotMatch(saved.stdout, /https:|Private/);
  const path = join(dir, 'reading.json'), data = readFileSync(path, 'utf8');
  assert.equal(JSON.parse(data).by, 'Test MCP');
  assert.equal(JSON.parse(data).engines[0].links[0].url, report);
  assert.doesNotMatch(data, /Private|base64Content/);
  if (process.platform !== 'win32') assert.equal(statSync(path).mode & 0o777, 0o600);
  for (const input of [await workbook('Wrong sheet'), await workbook(tab, false), Buffer.from('private-response'), bytes.subarray(0, 100)]) {
    const refused = cli(input);
    assert.notEqual(refused.status, 0);
    assert.doesNotMatch(refused.stderr, /private-response|https:/);
    assert.equal(readFileSync(path, 'utf8'), data);
  }
  assert.deepEqual(readdirSync(dir), ['reading.json']);
});
