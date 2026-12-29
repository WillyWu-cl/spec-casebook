// The GAI engines from a saved copy of the workbook (user, 2026-12-28: "Server watches folder"). SharePoint answers
// only a signed-in person, so the pages server cannot fetch the team's sheet; but an app that holds the Microsoft 365
// connector and can write files (a scheduled task of it) can save the original .xlsx into a folder of this computer.
// The pages server then reads that copy by itself: when the file changes, every few minutes, and when a reader
// presses the refresh button beside the sheet link on the GAI tab. No browser, and no sign-in of the server's own.
//
// Which file: this computer's own setting, ~/.spec-agent-v2/gai-file.json { "file": "<absolute path>" }, set with
// `node scripts/gai.ts file "<path>"` (SPEC_AGENT_V2_GAI_FILE names another, for tests). It is not in git and not
// among the readings sent to the hub: the path means something on one computer only.
// When it is imported: once per copy (a copy is known by its path, time and size), and not when a reading made
// another way is newer than the copy, so an older copy never replaces it.
// What is kept: the same reading as every other route (lib/gai.ts › saveGrid): the tab's engines, nothing else of
// the workbook. The copy itself is the other app's file: this code only reads it, and never moves or deletes it.
import { existsSync, readFileSync, rmSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, isAbsolute, join } from 'node:path';
import { STATE_HOME } from './legacy-names.ts';
import { gaiSource, gaiView, saveGrid, workbookGrid, type Reading } from './gai.ts';

const settingFile = () => process.env.SPEC_AGENT_V2_GAI_FILE_SETTING || join(STATE_HOME, 'gai-file.json');
/** Who a reading made from the saved copy is signed by. */
export const FILE_BY = 'Microsoft 365 (saved copy)';
const MAX_BYTES = 64 * 1024 * 1024;

/** The saved copy's path on this computer, '' when none is set. */
export function gaiFile(): string {
  if (process.env.SPEC_AGENT_V2_GAI_FILE) return process.env.SPEC_AGENT_V2_GAI_FILE;
  try { const f = JSON.parse(readFileSync(settingFile(), 'utf8'))?.file; return typeof f === 'string' && isAbsolute(f) ? f : ''; } catch { return ''; }
}
/** Name the saved copy (an absolute path to an .xlsx; it need not exist yet), or forget it with ''. */
export function setGaiFile(path: string): string {
  const p = String(path ?? '').trim();
  if (!p) { rmSync(settingFile(), { force: true }); return ''; }
  if (!isAbsolute(p)) throw new Error(`Give the workbook's full path (got "${p}").`);
  if (!/\.xlsx$/i.test(p)) throw new Error(`The saved copy is an .xlsx file (got "${p}").`);
  mkdirSync(dirname(settingFile()), { recursive: true });
  writeFileSync(settingFile(), JSON.stringify({ _note: 'The saved copy of the GAI engines workbook on this computer (scripts/gai.ts file; lib/gai-file.ts). This computer only.', file: p }, null, 2) + '\n', { mode: 0o600 });
  return p;
}

export type FileState = { set: boolean; /** when the copy was last written, '' when it is not there */ at: string; /** not imported yet, and not older than a reading made another way */ newer: boolean; error: string };
// The copy last imported, by its path, time and size, kept beside the setting: a copy is known by that stamp and never
// by comparing its time with the reading's alone (a copy stamped ahead of this computer's clock was imported on every
// run, and one stamped before the last import was never imported; review of 2026-12-28).
const setting = (): any => { try { return JSON.parse(readFileSync(settingFile(), 'utf8')) ?? {}; } catch { return {}; } };
const importedKey = (): string => { const k = setting().imported; return typeof k === 'string' ? k : ''; };
const markImported = (key: string) => { const j = setting(); mkdirSync(dirname(settingFile()), { recursive: true }); writeFileSync(settingFile(), JSON.stringify({ ...j, imported: key }, null, 2) + '\n', { mode: 0o600 }); };
/** Why the copy with this stamp was refused for what is in it (not a workbook, not the tab, no links). */
let refused: { key: string; error: string } | null = null;
const stamp = (file: string) => { try { const st = statSync(file); return st.isFile() ? { ms: Math.floor(st.mtimeMs), size: st.size } : null; } catch { return null; } };
const keyOf = (file: string, st: { ms: number; size: number }) => `${file}|${st.ms}|${st.size}`;
/** A copy not imported yet is still left alone when a reading made another way (the browser, a connector) is newer
 *  than it: the older copy must not replace that reading. A copy's time ahead of the clock counts as now. */
function olderThanReading(st: { ms: number }): boolean {
  const v = gaiView(), t = Date.parse(v.read_at);
  return Number.isFinite(t) && v.by !== FILE_BY && t > Math.min(st.ms, Date.now());
}

/** What the page says about the saved copy: whether one is set, when it was written, and why it was last refused. */
export function gaiFileState(): FileState {
  const file = gaiFile(); if (!file) return { set: false, at: '', newer: false, error: '' };
  const st = stamp(file); if (!st) return { set: true, at: '', newer: false, error: '' };
  const key = keyOf(file, st), newer = key !== importedKey() && !olderThanReading(st);
  return { set: true, at: new Date(st.ms).toISOString(), newer, error: newer && refused?.key === key ? refused.error : '' };
}

export type ImportResult = { status: 'unset' | 'missing' | 'same' | 'older' | 'imported' | 'failed'; reading?: Reading; error?: string; at?: string };
let busy: Promise<ImportResult> | null = null;
/** Import the saved copy when it has not been imported yet and no reading made another way is newer. One import at a
 *  time: a second call joins the first. `quietRepeat`: a copy already refused for its content (same file, time and
 *  size) is not tried again, so a timer does not repeat it; a copy that could not be opened is tried again. */
export function importGaiFile(opts: { quietRepeat?: boolean } = {}): Promise<ImportResult> {
  if (busy) return busy;
  busy = (async (): Promise<ImportResult> => {
    const file = gaiFile(); if (!file) return { status: 'unset' };
    const st = stamp(file); if (!st) return { status: 'missing' };
    const at = new Date(st.ms).toISOString(), key = keyOf(file, st);
    if (key === importedKey()) return { status: 'same', at };
    if (olderThanReading(st)) return { status: 'older', at };
    if (opts.quietRepeat && refused?.key === key) return { status: 'failed', error: refused.error, at };
    let bytes: Buffer;
    try {
      if (st.size > MAX_BYTES) throw Object.assign(new Error('The saved copy is larger than 64 MiB.'), { content: true });
      bytes = await readFile(file);
      // a copy still being written: its size or time moved while it was read
      const after = stamp(file); if (!after || after.size !== st.size || after.ms !== st.ms) return { status: 'failed', error: 'The saved copy was being written; it is read again shortly.', at };
    } catch (e: any) {
      if (e?.content) { refused = { key, error: e.message }; return { status: 'failed', error: e.message, at }; }
      // a file-system error names the copy's full path, which stays on this computer: the page gets the code only
      console.error(`GAI engines: the saved copy could not be opened: ${e?.message ?? e}`);
      return { status: 'failed', error: `The saved copy could not be opened${e?.code ? ` (${e.code})` : ''}.`, at };
    }
    try {
      const source = gaiSource(); if (!source) return { status: 'failed', error: 'No sheet is named yet (library/gai/source.json).', at };
      const reading = saveGrid(await workbookGrid(new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength), source.tab), FILE_BY, source, { requireLinks: true });
      refused = null; markImported(key);
      return { status: 'imported', reading, at };
    } catch (e: any) {
      if (e?.code) { console.error(`GAI engines: the reading could not be saved: ${e.message}`); return { status: 'failed', error: `The reading could not be saved (${e.code}).`, at }; }
      const error = String(e?.message ?? e); refused = { key, error }; return { status: 'failed', error, at };
    }
  })().finally(() => { busy = null; });
  return busy;
}
/** The folder to watch for a new copy, '' when no copy is set or its folder is not there. */
export const gaiFileFolder = () => { const f = gaiFile(), d = f ? dirname(f) : ''; return d && existsSync(d) ? d : ''; };
