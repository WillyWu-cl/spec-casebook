// Bind a new Codex run to the turn that started it. Only IDs and times go in the run folder.
import { JUDGED } from './results.ts';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { CODEX_SCOPE, allCodexRollouts, readCodexScope, rolloutLines, syncCodex, validateCodexScope } from './codex-usage.ts';
import { ROOT } from './library.ts';
import { localKnown, localRunMessages, syncTokens } from './run-ledger.ts';
import { activity, inAny } from './usage-estimate.ts';
import { projectTranscripts } from '../token-usage.ts';
import { wrapupSteps, type Run } from './run-finish.ts';

export function beginCodexRun(dir: string, root = process.env.CODEX_THREAD_ID, files?: string[]) {
  const path = join(dir, CODEX_SCOPE);
  if (!root || existsSync(path) || existsSync(join(dir, 'codex-start.txt'))) return;
  const file = (files ?? allCodexRollouts()).findLast(f => f.endsWith('-' + root + '.jsonl'));
  if (!file) return;
  let start: string | undefined;
  for (const line of rolloutLines(file)) {
    const head = line.slice(0, 240);
    if (!head.includes('"event_msg"') || !/"type":"(task_started|task_complete|turn_aborted)"/.test(head)) continue;
    try {
      const e = JSON.parse(line);
      if (e.payload.thread_id && e.payload.thread_id !== root) continue;
      start = e.payload.type === 'task_started' ? e.timestamp : undefined;
    } catch {} // A live log may end midway through an event.
  }
  if (!start) return;
  // One request may run several phases. Cutoffs are inclusive, so start the next
  // phase after the preceding cutoff. Never claim the same open interval twice.
  const parent = dirname(resolve(dir));
  for (const sibling of readdirSync(parent, { withFileTypes: true })) {
    if (!sibling.isDirectory()) continue;
    const other = readCodexScope(join(parent, sibling.name));
    if (other?.root !== root) continue;
    if (!other.through) return;
    if (Date.parse(other.through) >= Date.parse(start)) start = new Date(Date.parse(other.through) + 1).toISOString();
  }
  writeFileSync(path, JSON.stringify(validateCodexScope({ root, start }), null, 2) + '\n', { flag: 'wx' });
}

// A phase can write preliminary tables repeatedly. Freeze its interval only at final wrap-up.
export function closeCodexRun(run: Run, through = new Date().toISOString()) {
  const scope = readCodexScope(run.dir);
  if (!scope || scope.through || !run.rows.length || run.rows.some(r => !JUDGED.includes(r.Result))) return;
  if (!wrapupSteps(run).every(s => run.wrapup.steps[s.id])) return;
  const closed = validateCodexScope({ ...scope, through });
  writeFileSync(join(run.dir, CODEX_SCOPE), JSON.stringify(closed, null, 2) + '\n');
}

// A report must not depend on a Progress tab having refreshed its Claude ledger first.
export function syncRunUsage(run: Run) {
  const file = join(run.dir, 'tokens.jsonl');
  const files = process.env.NODE_TEST_CONTEXT ? [] : projectTranscripts(ROOT);
  if (files.length) {
    const name = basename(run.dir);
    const mine = localRunMessages(files, new Set([name]), run.feature || undefined, run.platform).get(name) ?? [];
    if (mine.length || existsSync(file)) {
      const active = inAny(activity(run.dir, run.rows, run.phase).spans);
      const local = mine.filter(m => m.whole || active(m.t));
      syncTokens(file, local, { known: localKnown(files), mine });
    }
  }
  return syncCodex(run.dir, run.feature, run.rows);
}
