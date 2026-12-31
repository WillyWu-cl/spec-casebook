import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { briefOwners, localRunMessages } from '../lib/run-ledger.ts';
import { ownWords, transcriptRuns } from '../token-usage.ts';

const RUN = 'library/demo/feature/android/runs/2000-01-01-r9-full';

test('a run is named by what the conversation says or does, not by attached context or tool output', () => {
  // the user's words and a brief
  assert.match(ownWords({ type: 'user', message: { content: `Run segment R3-a of ${RUN}` } }), /r9-full/);
  // the session's own tool calls that act on it
  assert.match(ownWords({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Bash', input: { command: `node scripts/run-log.ts ${RUN} next` } }] } }), /r9-full/);
  // tool output (a `git status` or `ls` listing), the git status snapshot the app attaches and a reminder do not
  assert.equal(ownWords({ type: 'user', message: { content: [{ type: 'tool_result', content: `?? ${RUN}/` }] } }), '');
  assert.equal(ownWords({ type: 'attachment', content: `?? ${RUN}/` }), '');
  assert.equal(ownWords({ type: 'api-request-blob', message: { content: [{ type: 'text', text: `?? ${RUN}/` }] } }), '');
  assert.doesNotMatch(ownWords({ type: 'user', message: { content: `go on <system-reminder>?? ${RUN}/</system-reminder>` } }), /r9-full/);
});

const said = (name: string, input: any) => ownWords({ type: 'assistant', message: { content: [{ type: 'tool_use', name, input }] } });
test('looking into a run does not name it; working on it does', () => {
  // prose, reads and searches
  assert.equal(ownWords({ type: 'assistant', message: { content: [{ type: 'text', text: `see ${RUN}` }] } }), '');
  assert.equal(said('Read', { file_path: `/x/${RUN}/run-state.md` }), '');
  assert.equal(said('Grep', { pattern: 'Fail', path: RUN }), '');
  // read-only shell, with the folder in a variable, a heredoc and a scratch script
  for (const command of [
    `cd /repo; R=${RUN}; ls -la $R; wc -l $R/tokens.jsonl; head -c 1500 $R/tokens.jsonl; tail -n 3 $R/tokens.jsonl`,
    `grep -l "2000-01-01-r9-full" ~/.claude/projects/p/*.jsonl 2>/dev/null`,
    `cat > /private/tmp/claude-501/s/1/scratchpad/cmp.mjs <<'EOF'\nconsole.log(1)\nEOF\nnode /private/tmp/claude-501/s/1/scratchpad/cmp.mjs ${RUN}/tokens.jsonl $(ls -t p/*.jsonl | head -8)`,
    `F=library/demo/feature/android; R=$F/runs/2000-01-01-r9-full; sed -n 1,40p $R/run-state.md | grep -n "a|b"`,
    `node scripts/token-ledger.ts demo/feature; git log --oneline -- ${RUN}`,
  ]) assert.doesNotMatch(said('Bash', { command }), /r9-full/, command);
  // acting on it: a run script through a variable, a write into it, a move, a commit, an edit, a brief
  for (const command of [
    `R=${RUN}; node scripts/run-log.ts $R carry --dry 2>&1 | tail -40`,
    `F=library/demo/feature/android; R=$F/runs/2000-01-01-r9-full; node scripts/segment-brief.ts $R R4-a`,
    `echo done >> ${RUN}/observations.md`,
    `cat <<'EOF' | tee ${RUN}/notes.md\nx\nEOF`,
    `mv ${RUN}/a.png ~/.Trash/`,
    `git add ${RUN}/results.csv && git commit -m x`,
    `sed -i '' 's/a/b/' ${RUN}/results.csv`,
    `node scripts/token-ledger.ts demo/feature --apply; R=${RUN}; node -e "x" $R`,
  ]) assert.match(said('Bash', { command }), /r9-full/, command);
  assert.match(said('Edit', { file_path: `/x/${RUN}/run-state.md`, old_string: 'a', new_string: 'b' }), /r9-full/);
  assert.doesNotMatch(said('Edit', { file_path: '/x/README.md', old_string: 'a', new_string: RUN }), /r9-full/);
  assert.match(said('Agent', { prompt: `Run segment R4-a of spec agent v2 run ${RUN}` }), /r9-full/);
});

test('reading a previous run in inline Python does not claim it, even beside work on a new run', () => {
  const next = RUN.replace('r9', 'r10');
  for (const read of [
    `python3 - <<'PY'
import csv, collections
for run in ('2000-01-01-r8-full', '2000-01-01-r9-full'):
 rows = list(csv.DictReader(open(run+'/results.csv')))
 print(collections.Counter(r.get('Result') for r in rows))
PY`,
    `python3 -c "import csv; print(list(csv.DictReader(open('${RUN}/results.csv', encoding='utf-8'))))"`,
  ]) {
    const text = said('Bash', { command: `${read}\nnode scripts/run-log.ts ${next} next` });
    assert.doesNotMatch(text, /r9-full/);
    assert.match(text, /r10-full/);
  }
  for (const command of [
    `python3 -c "open('${RUN}/results.csv', 'w')"`,
    `python3 -c "open('${RUN}/results.csv', mode='r+')"`,
    `python3 - <<'PY'\nprint(open('${RUN}/results.csv').read())\nopen('${RUN}/note', 'a')\nPY`,
    `python3 -c "print(open('${RUN}/results.csv').read()); update()"`,
    `python3 -c "print(open('input').read())" > ${RUN}/note`,
  ]) assert.match(said('Bash', { command }), /r9-full/, command);
});

function session(main: unknown[], briefs: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), 'claude-runs-')), sub = join(dir, 'session', 'subagents');
  mkdirSync(sub, { recursive: true });
  const files = [join(dir, 'session.jsonl')];
  const answer = (id: string, content: unknown[] = []) => JSON.stringify({
    type: 'assistant', timestamp: '2000-01-01T00:00:00Z', message: { id, content, usage: { input_tokens: 1 } },
  }) + '\n';
  writeFileSync(files[0], answer('parent', main));
  for (const [id, content] of Object.entries(briefs)) {
    const file = join(sub, id + '.jsonl');
    writeFileSync(file, JSON.stringify({ type: 'user', message: { content } }) + '\n' + answer(id));
    files.push(file);
  }
  return files;
}

test('a prior CSV read gives the other run neither the orchestrator nor the worker', () => {
  const prior = '2000-01-01-r2-full', current = '2000-01-01-r3-full';
  const command = `python3 -c "print(open('${prior}/results.csv').read())"`;
  const files = session([{ type: 'tool_use', name: 'Bash', input: { command } }], { worker: `Run segment of ${current}` });
  const selected = localRunMessages(files, new Set([prior, current]));
  assert.equal(selected.has(prior), false);
  assert.deepEqual(selected.get(current)?.map(m => [m.id, !!m.whole]), [['parent', false], ['worker', true]]);
});

test('identical run names on separate platforms follow explicit paths in the session and worker briefs', () => {
  const run = '2000-01-01-r9-full', ios = RUN.replace('/android/', '/ios/'), feature = 'demo/feature';
  const call = (prompt: string) => ({ type: 'tool_use', name: 'Agent', input: { prompt } });
  const select = (files: string[], platform?: string) =>
    localRunMessages(files, new Set([run]), feature, platform).get(run)?.map(m => [m.id, !!m.whole]) ?? [];
  const android = session([call(`Run ${RUN} (${run})`)], { helper: run });
  assert.deepEqual(transcriptRuns(android[0]).get(run), new Set([feature, '']));
  assert.equal(transcriptRuns(android[0], 'ios').has(run), false);
  assert.deepEqual(select(android, 'android'), [['parent', false], ['helper', true]]);
  assert.deepEqual(select(android, 'ios'), []);
  const mixed = session([call(ios), call(RUN)], { phone: ios, tablet: RUN, unqualified: run });
  assert.deepEqual(select(mixed, 'ios'), [['phone', true]]);
  assert.deepEqual(select(mixed, 'android'), [['tablet', true]]);
  assert.equal(select(mixed).length, 4);
  const briefOnly = session([], { worker: ios });
  assert.deepEqual(select(briefOnly, 'ios'), [['parent', false], ['worker', true]]);
  assert.deepEqual(select(briefOnly, 'android'), []);
  const bare = session([call(run)], {});
  assert.deepEqual(select(bare, 'ios'), [['parent', false]]);
  assert.deepEqual(select(bare, 'android'), [['parent', false]]);
});

test('a segment brief belongs to the run its opening names, not to other runs it mentions', () => {
  const ios = 'library/demo/feature/ios/runs/2000-01-02-r5-full';
  const brief = `Run segment R5-i of spec agent v2 run ${ios} (repo /x; table v11). Never touch the Android run 2000-01-01-r9-full, it belongs to another session. Routes: library/demo/feature/ios/runs/2000-01-01-r4-full/routes.json`;
  assert.deepEqual([...briefOwners(brief).keys()], ['2000-01-02-r5-full']);
  // both runs live at once, each with its own session: the iOS worker gives Android nothing
  const files = [...session([], { iosWorker: brief }), ...session([], { androidWorker: `Run segment R9-d of run ${RUN} (repo /x).` })];
  const got = localRunMessages(files, new Set(['2000-01-01-r9-full']), 'demo/feature', 'android').get('2000-01-01-r9-full') ?? [];
  assert.deepEqual(got.filter(m => m.whole).map(m => m.id), ['androidWorker']);
  // no run named by path in the opening: every run named still counts (a recheck names an example run first)
  assert.deepEqual([...briefOwners(`Read AGENTS.md first. Work in ${RUN}, as 2000-01-03-recheck did.`).keys()], ['2000-01-01-r9-full', '2000-01-03-recheck']);
});
