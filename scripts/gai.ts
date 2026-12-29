// The Dashboard's GAI section (user, 2026-12-28): the generative-AI engines the team tests, read from one tab of the
// team's workbook on SharePoint (library/gai/source.json) and shown beside the products with no platform: engine name,
// status, schedule, report link (lib/gai.ts). Microsoft 365 MCP supplies the original .xlsx to this script.
// The reading stays on this computer and goes to the hub with the others.
// Usage: node scripts/gai.ts                          the sheet, and the newest reading: when, by whom, how many engines
//        node scripts/gai.ts due                      says so when there is no reading, or it is over a week old
//        node scripts/gai.ts show                     the reading as the page shows it (JSON)
//        node scripts/gai.ts xlsx [--dry-run] [--by "<who>"]
//                                                     read .xlsx bytes or the MCP file result on stdin
//        node scripts/gai.ts file ["<path to the saved .xlsx>" | --off]
//                                                     the saved copy the pages server imports by itself (this computer only)
//        node scripts/gai.ts import                   import the saved copy now, when it is newer than the reading
//        node scripts/gai.ts receive --by "Claude" [--seconds 300]
//                                                     wait for the browser script to post the tab, then save it: prints the
//                                                     script to run in the workbook's page (signed in, in the browser pane)
//        node scripts/gai.ts save <grid.json> --by "Claude"
//                                                     save a tab read another way (a connector): { "tab": "…",
//                                                     "cells": { "A1": "Date", "B1": "Engine Name", … }, "links": { "D2": "https://…" } }
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { arg } from './lib/library.ts';
import { gaiFile, gaiFileState, importGaiFile, setGaiFile } from './lib/gai-file.ts';
import { STALE_DAYS, gaiSource, gaiView, mcpWorkbook, receive, saveGrid, workbookGrid, type Reading } from './lib/gai.ts';

const [cmd, file] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && !['--by', '--seconds'].includes(all[i - 1] ?? ''));
const fail = (msg: string): never => { console.error(msg); process.exit(1); };
const saved = (r: Reading, dryRun = false) => { const n = (k: 'status' | 'schedule') => r.engines.filter(e => e[k]).length, linked = r.engines.filter(e => e.links.length).length;
  console.log(`${dryRun ? 'Preview' : 'Saved the GAI engines'}: ${r.engines.length} engines from 「${r.source.tab}」 (${n('status')} with a status, ${n('schedule')} with a schedule, ${linked} with a report link), read by ${r.by}. ${dryRun ? 'Nothing saved.' : 'The Dashboard shows them under GAI.'}`); };

try {
  if (process.argv.includes('--dry-run') && cmd !== 'xlsx') fail('--dry-run is available only for xlsx.');
  const src = gaiSource(), v = gaiView();
  if (!cmd || cmd === 'due') {
    const none = !v.read_at, line = !src ? 'GAI engines: no sheet is named yet (library/gai/source.json).'
      : none ? `GAI engines: no reading yet of 「${src.tab}」.`
      : `GAI engines: ${v.engines.length} engines · read ${v.read_at.slice(0, 10)} by ${v.by}${v.stale ? ` · over ${STALE_DAYS} days old` : ''}`;
    if (cmd === 'due') console.log(!src ? line : none || v.stale ? `${line} Read it again with the gai-engines skill.` : `The GAI engines' reading is under ${STALE_DAYS} days old.`);
    else { console.log(line); if (src) console.log(`  sheet: ${src.url}`); }
  }
  else if (cmd === 'show') console.log(JSON.stringify(v, null, 2));
  else if (cmd === 'xlsx') {
    if (!src) throw new Error('No sheet is named in library/gai/source.json.');
    if (process.stdin.isTTY || process.argv[2] !== 'xlsx') fail('Pipe the original workbook or MCP file result to node scripts/gai.ts xlsx [--dry-run] [--by "<who>"]');
    const { values: { by, 'dry-run': dryRun } } = parseArgs({ args: process.argv.slice(3), options: {
      by: { type: 'string', default: 'Microsoft 365 MCP' }, 'dry-run': { type: 'boolean' },
    } });
    const grid = await workbookGrid(await mcpWorkbook(process.stdin), src.tab);
    const reading = saveGrid(grid, by, src, { dryRun, requireLinks: true });
    saved(reading, dryRun);
    console.log(`Previous reading: ${v.read_at ? v.engines.length + ' engines' : 'none'}. Engine links: ${reading.engines.reduce((n, e) => n + e.links.length, 0)}.`);
  }
  else if (cmd === 'file') {
    if (process.argv.includes('--off')) { setGaiFile(''); console.log('No saved copy is named now.'); }
    else if (file) console.log(`Saved copy: ${setGaiFile(file)}`);
    const f = gaiFile(), st = gaiFileState();
    if (!process.argv.includes('--off')) console.log(!f ? 'No saved copy is named: node scripts/gai.ts file "<path to the .xlsx>"' : `${f}\n  ${!st.at ? 'not there yet' : `written ${st.at}${st.newer ? ' · not imported yet: the pages server imports it (or node scripts/gai.ts import)' : ' · nothing to import'}`}`);
  }
  else if (cmd === 'import') {
    const r = await importGaiFile();
    if (r.status === 'imported') saved(r.reading!);
    else if (r.status === 'failed') fail(`The saved copy was not read: ${r.error}`);
    else console.log(r.status === 'unset' ? 'No saved copy is named: node scripts/gai.ts file "<path to the .xlsx>"' : r.status === 'missing' ? `The saved copy is not there: ${gaiFile()}` : r.status === 'older' ? `The saved copy (written ${r.at}) is older than the reading shown, which was made another way. Nothing changed.` : `The saved copy (written ${r.at}) has been imported already. Nothing changed.`);
  }
  else if (cmd === 'save') {
    if (!file) fail('Usage: node scripts/gai.ts save <grid.json> --by "Claude"');
    saved(saveGrid(JSON.parse(readFileSync(file, 'utf8')), arg('by') ?? ''));
  }
  else if (cmd === 'receive') {
    const seconds = Math.min(Math.max(Number(arg('seconds')) || 300, 10), 3600);
    saved(await receive(arg('by') ?? '', { seconds, onReady: js => {
      console.log(`Waiting ${seconds} seconds for the tab. Open the sheet in the browser pane, signed in:\n  ${src?.url}\nand run this script in that page (the browser's JavaScript tool), as it is:\n\n----- script -----\n${js}\n----- end of script -----\n`);
    } }));
  }
  else fail('Usage: node scripts/gai.ts [due | show | file ["<path>" | --off] | import | xlsx [--dry-run] [--by "<who>"] | receive --by "<who>" [--seconds <n>] | save <grid.json> --by "<who>"]');
} catch (e: any) { fail(e?.message ?? String(e)); }
