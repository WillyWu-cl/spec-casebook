// The GAI engines' saved copy of the workbook (user, 2026-12-28; lib/gai-file.ts): imported only when it is newer than
// the reading shown, once, and never when it is not the workbook.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const state = mkdtempSync(join(tmpdir(), 'gai-file-'));
process.env.SPEC_AGENT_V2_GAI_DIR = join(state, 'gai');
process.env.SPEC_AGENT_V2_GAI_FILE_SETTING = join(state, 'gai-file.json');
const { FILE_BY, gaiFile, gaiFileState, importGaiFile, setGaiFile } = await import('../lib/gai-file.ts');
const { gaiSource, gaiView, saveGrid } = await import('../lib/gai.ts');

// a stored (uncompressed) zip: enough of an .xlsx for the reader
function zip(files: Record<string, string>): Buffer {
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (b: Buffer) => { let c = 0xffffffff; for (const x of b) c = crcTable[(c ^ x) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const locals: Buffer[] = [], central: Buffer[] = []; let off = 0;
  for (const [name, text] of Object.entries(files)) {
    const n = Buffer.from(name), d = Buffer.from(text), h = Buffer.alloc(30), c = Buffer.alloc(46);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc(d), 14); h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt32LE(crc(d), 16); c.writeUInt32LE(d.length, 20); c.writeUInt32LE(d.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(off, 42);
    locals.push(h, n, d); central.push(c, n); off += 30 + n.length + d.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(Object.keys(files).length, 8); end.writeUInt16LE(Object.keys(files).length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...locals, cd, end]);
}
const src = gaiSource()!;
const workbook = (names: string[]) => zip({
  'xl/workbook.xml': `<workbook><sheets><sheet name="${src.tab}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
  'xl/_rels/workbook.xml.rels': '<Relationships><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>',
  'xl/worksheets/_rels/sheet1.xml.rels': '<Relationships><Relationship Id="rId9" Target="https://example.com/report" TargetMode="External"/></Relationships>',
  'xl/worksheets/sheet1.xml': `<worksheet><sheetData><row r="1"><c r="A1" t="inlineStr"><is><t>Engine Name</t></is></c><c r="B1" t="inlineStr"><is><t>Report</t></is></c></row>${
    names.map((n, i) => `<row r="${i + 2}"><c r="A${i + 2}" t="inlineStr"><is><t>${n}</t></is></c><c r="B${i + 2}" t="inlineStr"><is><t>Link</t></is></c></row>`).join('')}</sheetData><hyperlinks><hyperlink ref="B2" r:id="rId9"/></hyperlinks></worksheet>` });

test('the saved copy is named per computer, as a full path to an .xlsx', () => {
  assert.equal(gaiFile(), ''); assert.deepEqual(gaiFileState(), { set: false, at: '', newer: false, error: '' });
  assert.throws(() => setGaiFile('copy.xlsx'), /full path/);
  assert.throws(() => setGaiFile(join(state, 'copy.csv')), /\.xlsx/);
  const f = setGaiFile(join(state, 'copy.xlsx'));
  assert.equal(gaiFile(), f); assert.equal(gaiFileState().set, true); assert.equal(gaiFileState().at, '');
});

test('a copy is imported once, whatever its time, and never over a newer reading made another way', async () => {
  const f = gaiFile(), at = (ms: number) => { const d = new Date(ms); utimesSync(f, d, d); };
  assert.equal((await importGaiFile()).status, 'missing');
  writeFileSync(f, workbook(['Engine A', 'Engine B']));
  assert.equal(gaiFileState().newer, true);
  const r = await importGaiFile();
  assert.equal(r.status, 'imported'); assert.equal(r.reading!.by, FILE_BY);
  assert.deepEqual(gaiView().engines.map(e => e.name), ['Engine B', 'Engine A']);
  assert.deepEqual(gaiView().engines[1].links, [{ label: 'Report', url: 'https://example.com/report' }]);
  // the same copy again: nothing to do
  assert.equal((await importGaiFile()).status, 'same'); assert.equal(gaiFileState().newer, false);
  // a copy stamped ahead of this computer's clock is imported once, not on every run
  writeFileSync(f, workbook(['Engine A', 'Engine B', 'Engine C'])); at(Date.now() + 3_600_000);
  assert.equal((await importGaiFile()).status, 'imported');
  assert.equal((await importGaiFile()).status, 'same'); assert.equal(gaiFileState().newer, false);
  // a new copy stamped before the last import is still a new copy (the saving app kept the workbook's own time)
  writeFileSync(f, workbook(['Engine A', 'Engine B', 'Engine C', 'Engine D'])); at(Date.now() - 3_600_000);
  assert.equal((await importGaiFile()).status, 'imported'); assert.equal(gaiView().engines.length, 4);
  // a reading made another way after the copy was saved is not replaced by that older copy, nor by another old one
  saveGrid({ cells: { A1: 'Engine Name', A2: 'Read in the browser' } }, 'Claude', src);
  assert.equal((await importGaiFile()).status, 'same');
  writeFileSync(f, workbook(['An older copy'])); at(Date.now() - 7_200_000);
  assert.equal((await importGaiFile()).status, 'older'); assert.equal(gaiFileState().newer, false);
  assert.deepEqual(gaiView().engines.map(e => e.name), ['Read in the browser']);
});

test('a copy that is not the workbook keeps the reading and says why', async () => {
  const f = gaiFile(), later = new Date(Date.now() + 5_000);
  writeFileSync(f, 'not a workbook'); utimesSync(f, later, later);
  const r = await importGaiFile();
  assert.equal(r.status, 'failed'); assert.match(r.error!, /xlsx/i);
  assert.deepEqual(gaiView().engines.map(e => e.name), ['Read in the browser']);
  assert.match(gaiFileState().error, /xlsx/i);
  // the timer does not try the same refused copy again, a reader's press does
  assert.equal((await importGaiFile({ quietRepeat: true })).status, 'failed');
  // a copy that cannot be opened says so without its path, and is tried again by the timer
  const { chmodSync } = await import('node:fs'); chmodSync(f, 0o000);
  const shut = await importGaiFile();
  if (process.getuid?.() !== 0) { assert.equal(shut.status, 'failed'); assert.ok(!shut.error!.includes(state), 'no path in what the page gets'); }
  chmodSync(f, 0o600);
  // once another reading is newer than the refused copy, the page stops complaining about it
  const past = new Date(Date.now() - 60_000); utimesSync(f, past, past); await importGaiFile();
  assert.equal(gaiFileState().error, '');
  // a good copy saved over it is read, and the complaint goes
  const again = new Date(Date.now() + 10_000);
  writeFileSync(f, workbook(['Engine C'])); utimesSync(f, again, again);
  assert.equal((await importGaiFile()).status, 'imported'); assert.equal(gaiFileState().error, '');
  assert.ok(readFileSync(f).length > 0, 'the copy is only read, never moved or deleted');
  setGaiFile(''); assert.equal(gaiFile(), ''); assert.equal((await importGaiFile()).status, 'unset');
});
