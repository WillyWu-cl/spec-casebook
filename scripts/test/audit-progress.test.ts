// Progress served (plan-page.ts --serve): the cases of a round that is not current come slim, segment.json gives a
// segment's full rows, and the static page keeps everything inline with no fetch (pages audit, 2026-12-28).
// A copy of scripts/ with its own small library and home, so no local run is read or topped up.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const repo = join(import.meta.dirname, '..', '..');

test('Progress sends earlier rounds slim and a segment\'s rows on request; the static page stays whole', async () => {
  const home = realpathSync(mkdtempSync(join(tmpdir(), 'audit-progress-'))), root = join(home, 'repo'), dir = join(root, 'library', 'zz', 'demo', 'android');
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true });
  cpSync(join(repo, 'package.json'), join(root, 'package.json'));
  const head = 'ID,Phase,Segment,Needs,Section,Action,Expected Result,Result,Disposition,Actual,Evidence,Recorded At';
  const run = (name: string, phase: string, rows: string[]) => {
    mkdirSync(join(dir, 'runs', name), { recursive: true });
    writeFileSync(join(dir, 'runs', name, 'run-state.md'), `# Run state — ${phase} demo\n`);
    writeFileSync(join(dir, 'runs', name, 'results.csv'), [head, ...rows].join('\n') + '\n');
  };
  mkdirSync(join(dir, 'drafts', 'd1'), { recursive: true });
  writeFileSync(join(dir, 'cases.csv'), 'ID,Section,Precondition,Action,Expected Result,Priority,Spec Ref,Notes\nTC-001,Entry,,Open the long action text,Opens,P1,,\nTC-002,Entry,,Close it,Closes,P1,,\n');
  writeFileSync(join(dir, 'drafts', 'd1', 'phases.json'), JSON.stringify({ phases: [
    { id: 'R1', name: 'Round 1', round: true, segments: [{ id: 'R1-a', name: 'Entry', cases: ['TC-001', 'TC-002'] }] },
    { id: 'R2', name: 'Round 2', round: true, segments: [{ id: 'R2-a', name: 'Entry', cases: ['TC-001', 'TC-002'] }] }] }));
  run('2026-12-01-r1', 'R1', ['TC-001,R1,R1-a,,Entry,Open,Opens,Pass,,It opened as written,,2026-12-01T01:00:00Z', 'TC-002,R1,R1-a,,Entry,Close,Closes,Blocked,defect,Upstream TC-001 failed earlier in the flow,,2026-12-01T01:05:00Z']);
  run('2026-12-02-r2', 'R2', ['TC-001,R2,R2-a,,Entry,Open,Opens,Fail,,It stayed closed,,2026-12-02T01:00:00Z']);
  writeFileSync(join(dir, 'runs', 'RUN-PLAN-20261202.md'), '# Plan\n\n## Log\n\n- started\n');
  const args = [join(root, 'scripts', 'plan-page.ts'), 'zz/demo', 'android', 'd1', join(dir, 'runs', 'RUN-PLAN-20261202.md')];
  const port = 4700 + Math.floor(Math.random() * 280);
  const proc = spawn(process.execPath, [...args, '--serve', String(port)], { stdio: ['ignore', 'pipe', 'inherit'], env });
  try {
    const at = await new Promise<string>((ok, fail) => { let out = ''; proc.stdout.on('data', x => { out += x; const m = out.match(/http:\/\/127\.0\.0\.1:\d+/); if (m) ok(m[0]); }); proc.on('exit', () => fail(new Error('plan-page.ts stopped'))); });
    const d = await (await fetch(`${at}/data.json`)).json() as any;
    const [r1, r2] = d.phases;
    assert.equal(r2.current, true);
    assert.equal(r2.segments[0].slim, undefined);
    assert.match(r2.segments[0].cases[0].actual, /stayed closed/);   // the current run is whole
    assert.match(r1.segments[0].slim, /^[0-9a-f]{12}$/);
    assert.deepEqual(r1.segments[0].cases[0], { id: 'TC-001', result: 'Pass' });
    assert.deepEqual(Object.keys(r1.segments[0].cases[1]), ['id', 'result', 'disp', 'why']);   // what the folded page and the Blocked list draw
    assert.equal(r1.segments[0].cases[1].why.group, 'upstream');
    const html = await (await fetch(`${at}/`)).text();
    assert.doesNotMatch(html, /It opened as written/);
    const seg = await (await fetch(`${at}/segment.json?phase=R1&seg=R1-a`)).json() as any;
    assert.equal(seg.v, r1.segments[0].slim);
    assert.equal(seg.cases[0].actual, 'It opened as written');
    assert.equal(seg.cases[0].action, 'Open the long action text');
    assert.equal((await fetch(`${at}/segment.json?phase=R1&seg=none`)).status, 404);
    // the rows change: so does the hash the page compares
    writeFileSync(join(dir, 'runs', '2026-12-01-r1', 'results.csv'), [head, 'TC-001,R1,R1-a,,Entry,Open,Opens,Pass,,It opened on the second try,,2026-12-01T01:00:00Z'].join('\n') + '\n');
    await new Promise(r => setTimeout(r, 3100));   // past the 3 s reuse of a build
    const d2 = await (await fetch(`${at}/data.json`)).json() as any;
    assert.notEqual(d2.phases[0].segments[0].slim, seg.v);
    // static: every row inline, no slim mark, no fetch
    const out = join(home, 'plan.html');
    assert.equal(spawnSync(process.execPath, [...args, '--out', out], { env, encoding: 'utf8' }).status, 0);
    const page = readFileSync(out, 'utf8');
    assert.match(page, /It opened on the second try/);
    assert.doesNotMatch(page, /"slim":|fetch\(/);
  } finally { proc.kill(); rmSync(home, { recursive: true, force: true }); }
});
