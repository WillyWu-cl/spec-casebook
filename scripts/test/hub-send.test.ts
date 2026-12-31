// How this computer sends its files to the hub (lib/hub.ts › HOW THIS COMPUTER SENDS; user, 2026-12-30): always is the
// team's rule and the default; a computer's owner may set ask (list first, send with --yes) or manual (by hand only)
// for their own computer, in its own settings file.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

// a checkout of its own that is also the hub's computer, so a push is a copy into a folder (no network)
const root = mkdtempSync(join(tmpdir(), 'hub-send-')), home = join(root, 'home'), settings = join(home, '.spec-agent-v2', 'settings.json'), hubFolder = join(home, 'spec-agent-v2-hub');
cpSync(join(import.meta.dirname, '..'), join(root, 'scripts'), { recursive: true, filter: f => !f.includes(join('scripts', 'test')) });
writeFileSync(join(root, 'package.json'), '{"type":"module"}');
const put = (f: string, text: string) => { mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); };
put(join(root, 'library/x/favs/mac/runs/2026-12-29-r1/results.csv'), 'ID,Result\nTC-001,Pass\n'); put(join(root, 'library/x/favs/mac/cases.csv'), 'ID\nTC-001\n');
put(join(root, 'hub.json'), JSON.stringify({ address: 'http://some-hub.invalid:4386/', ssh: 'qa@some-hub.invalid', folder: 'spec-agent-v2-hub' }));
const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_SETTINGS: settings, SPEC_AGENT_V2_HUB_FILE: join(root, 'hub.json'), SPEC_AGENT_V2_NO_HUB: '1', SPEC_AGENT_V2_COMPUTER: 'test-computer' };
const write = (s: object) => put(settings, JSON.stringify(s));
const hub = (...a: string[]) => spawnSync(process.execPath, [join(root, 'scripts', 'hub.ts'), ...a], { cwd: root, env, encoding: 'utf8' });
const probe = (code: string, more: Record<string, string | undefined> = {}) => { const e: Record<string, string | undefined> = { ...env, ...more };
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', `const h = await import(${JSON.stringify(join(root, 'scripts', 'lib', 'hub.ts'))}); ${code}`], { cwd: root, env: e, encoding: 'utf8' }); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); };
const sent = (f = 'library/x/favs/mac/runs/2026-12-29-r1/results.csv') => existsSync(join(hubFolder, f));
test.after(() => rmSync(root, { recursive: true, force: true }));

test('always is the default and leaves no entry; a choice is this computer\'s own and keeps the other settings', () => {
  write({ hub: { on: true, since: '2026-12-01T00:00:00Z' }, seats: [{ at: '2026-11-17T00:00:00Z', seat: 6.25 }] });
  assert.equal(probe('console.log(h.sendMode())'), 'always');
  assert.match(hub('send').stdout, /^This computer sends its files to the hub by itself, during a run and at its wrap-up \(the team's rule\)\.\s+Change it: node scripts\/hub\.ts send <always\|ask\|manual>/);
  assert.match(hub('send', 'ask').stdout, /only after a yes.*saved in .*settings\.json; other computers are not changed/);
  const s = JSON.parse(readFileSync(settings, 'utf8'));
  assert.equal(s.hubSend, 'ask'); assert.deepEqual(s.hub, { on: true, since: '2026-12-01T00:00:00Z' }); assert.equal(s.seats.length, 1);
  assert.equal(hub('send', 'sometimes').status, 2); assert.equal(JSON.parse(readFileSync(settings, 'utf8')).hubSend, 'ask');
  hub('send', 'always'); assert.ok(!('hubSend' in JSON.parse(readFileSync(settings, 'utf8'))));
  write({ hubSend: 'whatever' }); assert.equal(probe('console.log(h.sendMode())'), 'always');   // an unknown value is the rule
});

test('ask: a push lists and sends nothing until --yes; a background one says and sends nothing', () => {
  write({ hub: { on: true }, hubSend: 'ask' });
  const listed = hub('push', 'x/favs/mac');
  assert.equal(listed.status, 0, listed.stderr); assert.match(listed.stdout, /^Hub: would send 2 files/); assert.match(listed.stdout, /\n  2 new on the hub, 0 newer here/);
  assert.match(listed.stdout, /Hub: nothing was sent\. This computer asks first \(node scripts\/hub\.ts send\): to send what is listed, node scripts\/hub\.ts push x\/favs\/mac --yes/);
  assert.ok(!sent());
  const quiet = hub('push', 'x/favs/mac', '--quiet'); assert.equal(quiet.status, 0); assert.equal(quiet.stdout, ''); assert.ok(!sent());
  const yes = hub('push', 'x/favs/mac', '--yes');
  assert.equal(yes.status, 0, yes.stderr); assert.match(yes.stdout, /Hub: sent 2 files/); assert.ok(!/nothing was sent/.test(yes.stdout)); assert.ok(sent());
  assert.match(hub().stdout, /This computer sends its files: only after a yes/);
});

test('manual: a push by hand sends as it always did; nothing is asked for in the background in ask or manual', () => {
  write({ hub: { on: true }, hubSend: 'manual' });
  put(join(root, 'library/x/favs/mac/runs/2026-12-29-r1/report.md'), 'report');
  const p = hub('push', '--run', 'library/x/favs/mac/runs/2026-12-29-r1');
  assert.equal(p.status, 0, p.stderr); assert.match(p.stdout, /Hub: sent 1 file/); assert.ok(sent('library/x/favs/mac/runs/2026-12-29-r1/report.md'));
  // kickPush: with a hub named and nothing else in the way, the mode alone decides (always would start a push, so it is not called here)
  const asked = 'console.log(h.kickPush({ scope: "x/favs", tier: "light" }))';
  write({ hubSend: 'manual' }); assert.equal(probe(asked, { SPEC_AGENT_V2_NO_HUB: undefined }), 'false');
  write({ hubSend: 'ask' }); assert.equal(probe(asked, { SPEC_AGENT_V2_NO_HUB: undefined }), 'false');
});
