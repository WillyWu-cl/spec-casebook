// The hub (lib/hub.ts): the committed address, this computer's own setting, and the fast-forward that never discards.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const tmp = mkdtempSync(join(tmpdir(), 'hub-test-'));
process.env.SPEC_AGENT_V2_SETTINGS = join(tmp, 'state', 'settings.json');
process.env.SPEC_AGENT_V2_HUB_FILE = join(tmp, 'hub.json');
const { askCopies, cleanAddress, copiesAt, hubAddress, hubFolderName, hubPort, hubSetting, hubSsh, isHub, isOwnAddress, kickPush, mergeState, ownAddress, pullOnce, pushOnce, pushLine, pushMarks, setHub, setupHubFolder, thumbOf, tidy, writeHubAddress } = await import('../lib/hub.ts');

test('an address is kept as scheme, host and port only', () => {
  assert.equal(cleanAddress('my-mac.local'), 'http://my-mac.local:4386/');
  assert.equal(cleanAddress('http://10.1.2.3:4390/pdr/x?y=1'), 'http://10.1.2.3:4390/');
  assert.equal(cleanAddress('ftp://my-mac.local'), undefined);
  assert.equal(cleanAddress('http://user:secret@my-mac.local'), undefined);
  assert.equal(cleanAddress(''), undefined);
});

test('hub.json holds the address and nothing private', () => {
  assert.equal(hubAddress(), undefined);
  writeHubAddress('my-mac.local:4390');
  assert.equal(hubAddress(), 'http://my-mac.local:4390/'); assert.equal(hubPort(), 4390);
  assert.deepEqual(Object.keys(JSON.parse(readFileSync(process.env.SPEC_AGENT_V2_HUB_FILE!, 'utf8'))), ['about', 'address', 'folder']);
  assert.equal(hubSsh(), undefined); assert.equal(hubFolderName(), 'spec-agent-v2-hub');
  writeHubAddress('my-mac.local:4390', 'qa@my-mac.local'); assert.equal(hubSsh(), 'qa@my-mac.local');
  writeHubAddress('my-mac.local:4390'); assert.equal(hubSsh(), 'qa@my-mac.local');                  // kept when the address is written again
  writeHubAddress('my-mac.local:4390', 'qa@my-mac.local; rm -rf x'); assert.equal(hubSsh(), 'qa@my-mac.local');   // never a shell string
  writeHubAddress(ownAddress()); assert.match(hubSsh()!, /^[\w.-]+@[\w.-]+$/);                       // this computer: its own account
  assert.throws(() => writeHubAddress('ftp://x'));
  assert.equal(isOwnAddress(ownAddress()), true); assert.equal(isOwnAddress('http://some-other-mac.local:4386/'), false);
});

test('hub status reports whether a passcode is set without printing it or changing the setting', () => {
  const home = join(tmp, 'status-home'), settings = join(home, 'settings.json');
  mkdirSync(home, { recursive: true });
  // No hub address, so status cannot send a request. Keep settings and all paths inside this fixture.
  const env = { ...process.env, HOME: home, USERPROFILE: home, SPEC_AGENT_V2_SETTINGS: settings, SPEC_AGENT_V2_HUB_FILE: join(home, 'absent.json') };
  for (const enabled of [true, false]) {
    const passcode = 'fixture-only-value';
    const source = JSON.stringify({ hub: { on: true, passcode, passcodeChosen: enabled } });
    writeFileSync(settings, source);
    const result = spawnSync(process.execPath, [join(import.meta.dirname, '..', 'hub.ts')], { cwd: home, env, encoding: 'utf8' });
    assert.equal(result.status, 0);
    assert.ok(!result.stdout.includes(passcode) && !result.stderr.includes(passcode));
    assert.match(result.stdout, enabled ? /Passcode enabled for other computers/ : /No passcode/);
    assert.equal(readFileSync(settings, 'utf8'), source);
  }
});

test('a computer is the hub only by its own setting, with no passcode unless one is chosen', () => {
  assert.equal(isHub(), false);
  mkdirSync(dirname(process.env.SPEC_AGENT_V2_SETTINGS!), { recursive: true });
  writeFileSync(process.env.SPEC_AGENT_V2_SETTINGS!, JSON.stringify({ seats: [{ at: '2026-11-17T00:00:00Z', seat: 6.25 }] }));
  const a = setHub(true); assert.equal(isHub(), true); assert.equal(a.passcode, undefined);   // none by default
  assert.equal(setHub(true).since, a.since);                             // marked again: the same date
  assert.equal(setHub(true, 'team-pass').passcode, 'team-pass');
  assert.equal(setHub(true).passcode, 'team-pass');                      // a chosen one is kept
  setHub(false); assert.equal(isHub(), false);
  assert.equal(setHub(true).passcode, 'team-pass');                      // off and on again: other computers stay signed in
  assert.equal(setHub(true, null).passcode, undefined); assert.equal(hubSetting().passcode, undefined);   // --no-passcode drops it
  // one the code made by itself before 2026-12-22 (no passcodeChosen) is not read
  const f = process.env.SPEC_AGENT_V2_SETTINGS!, all = JSON.parse(readFileSync(f, 'utf8'));
  writeFileSync(f, JSON.stringify({ ...all, hub: { ...all.hub, passcode: 'abcd-efgh' } }));
  assert.equal(hubSetting().passcode, undefined); assert.equal(hubSetting().on, true);
  assert.equal(JSON.parse(readFileSync(process.env.SPEC_AGENT_V2_SETTINGS!, 'utf8')).seats.length, 1);   // other settings kept
  assert.equal(hubSetting().on, true);
});

// two checkouts of one origin: `work` pushes, `hub` follows
const git = (cwd: string, ...a: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const origin = join(tmp, 'origin.git'), work = join(tmp, 'work'), hub = join(tmp, 'hub');
const put = (repo: string, file: string, text: string) => { mkdirSync(dirname(join(repo, file)), { recursive: true }); writeFileSync(join(repo, file), text); };
const push = (file: string, text: string) => { put(work, file, text); git(work, 'add', '-A'); git(work, 'commit', '-q', '-m', file); git(work, 'push', '-q', 'origin', 'main'); };
git(tmp, 'init', '-q', '--bare', '-b', 'main', origin);
git(tmp, 'clone', '-q', origin, work); git(work, 'checkout', '-q', '-b', 'main');
put(work, 'a.txt', '1'); put(work, 'library/x/releases.json', '{"v":1}'); put(work, 'library/x/one/release.json', '{"v":1}'); put(work, 'notes.md', 'one');
git(work, 'add', '-A'); git(work, 'commit', '-q', '-m', 'first'); git(work, 'push', '-q', '-u', 'origin', 'main');
git(tmp, 'clone', '-q', origin, hub);
const read = (file: string) => readFileSync(join(hub, file), 'utf8');

test('the hub fast-forwards to what was pushed', () => {
  assert.deepEqual(pullOnce(hub), { state: 'current' });
  push('a.txt', '2'); push('scripts/pages.ts', '// new');
  const p = pullOnce(hub);
  assert.equal(p.state, 'updated'); if (p.state !== 'updated') return;
  assert.equal(p.commits, 2); assert.equal(p.scripts, true); assert.deepEqual(p.stashed, []);
  assert.equal(read('a.txt'), '2');
});

test('local changes to other files ride along; a change the new commits touch stops the pull, untouched', () => {
  put(hub, 'notes.md', 'mine');
  push('a.txt', '3');
  assert.equal(pullOnce(hub).state, 'updated'); assert.equal(read('notes.md'), 'mine'); assert.equal(read('a.txt'), '3');
  push('notes.md', 'theirs');
  const p = pullOnce(hub);
  assert.equal(p.state, 'blocked'); if (p.state === 'blocked') assert.deepEqual(p.files, ['notes.md']);
  assert.equal(read('notes.md'), 'mine');                               // nothing moved, nothing lost
  git(hub, 'checkout', '--', 'notes.md'); assert.equal(pullOnce(hub).state, 'updated');
});

test('the roadmap files this computer rewrote are stashed, never dropped, so the hub keeps following', () => {
  put(hub, 'library/x/releases.json', '{"v":"hub read"}'); put(hub, 'library/x/one/release.json', '{"v":"hub read"}');
  push('library/x/releases.json', '{"v":2}');
  const p = pullOnce(hub);
  assert.equal(p.state, 'updated'); if (p.state !== 'updated') return;
  assert.deepEqual(p.stashed, ['library/x/releases.json']);
  assert.equal(read('library/x/releases.json'), '{"v":2}');
  assert.equal(read('library/x/one/release.json'), '{"v":"hub read"}'); // not touched by the new commit: left as it was
  assert.match(git(hub, 'stash', 'list'), /hub: roadmap files before pull/);
  assert.match(git(hub, 'show', 'stash@{0}:library/x/releases.json'), /hub read/);
});

test('local commits and other branches are left alone', () => {
  put(hub, 'b.txt', 'local'); git(hub, 'add', '-A'); git(hub, 'commit', '-q', '-m', 'local');
  push('a.txt', '4');
  const p = pullOnce(hub); assert.equal(p.state, 'blocked'); if (p.state === 'blocked') assert.match(p.why, /1 local commit not pushed/);
  git(hub, 'checkout', '-q', '-b', 'side');
  const q = pullOnce(hub); assert.equal(q.state, 'blocked'); if (q.state === 'blocked') assert.equal(q.why, 'not on main');
});

// the hub's folder: code from git, library/ and at/ from rsync
const folder = join(tmp, 'hub-folder');
test('the hub folder is a clone whose library/ and at/ git leaves alone', () => {
  git(hub, 'checkout', '-q', 'main'); git(hub, 'reset', '-q', '--hard', 'origin/main');
  put(work, 'at/android/x/one/t.py', 'x'); push('scripts/s.ts', '1');
  git(work, 'pull', '-q');
  assert.ok(setupHubFolder(folder, work).length);
  assert.ok(existsSync(join(folder, 'scripts', 's.ts'))); assert.ok(!existsSync(join(folder, 'library'))); assert.ok(!existsSync(join(folder, 'at')));
  assert.equal(git(folder, 'remote', 'get-url', 'origin'), git(work, 'remote', 'get-url', 'origin'));
  assert.deepEqual(setupHubFolder(folder, work), []);                    // again: nothing to do
});

test('a push sends every file, ignored ones too, never deletes and never replaces a newer file', () => {
  put(work, 'library/x/one/android/runs/r1/screenshots/a.png', 'png'); put(work, 'library/x/one/android/runs/r1/logs/app.log', 'log');
  put(work, 'library/x/one/android/runs/r1/.session', 's'); put(work, 'library/x/build.apk', 'apk');
  const p = pushOnce({ from: work, to: folder });
  assert.equal(p.ok, true); assert.ok((p.files ?? 0) >= 5);
  const at = (f: string) => join(folder, f);
  assert.equal(readFileSync(at('library/x/one/android/runs/r1/screenshots/a.png'), 'utf8'), 'png');
  assert.equal(readFileSync(at('library/x/one/android/runs/r1/logs/app.log'), 'utf8'), 'log');
  assert.ok(existsSync(at('at/android/x/one/t.py'))); assert.ok(!existsSync(at('library/x/build.apk'))); assert.ok(!existsSync(at('library/x/one/android/runs/r1/.session')));
  assert.equal(pushMarks(folder).length, 1);
  // newer on the hub (another computer's later result): kept; older on the hub: replaced; gone here: still there
  writeFileSync(at('library/x/releases.json'), 'newer on hub'); utimesSync(at('library/x/releases.json'), new Date(), new Date(Date.now() + 60_000));
  put(work, 'notes.md', 'unrelated'); put(work, 'library/x/one/release.json', 'fresh'); utimesSync(join(work, 'library/x/one/release.json'), new Date(), new Date(Date.now() + 120_000));
  const dry = pushOnce({ from: work, to: folder, dryRun: true }); assert.equal(dry.ok, true);
  assert.notEqual(readFileSync(at('library/x/one/release.json'), 'utf8'), 'fresh');                 // a dry run moves nothing
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one' }).ok, true);
  assert.equal(readFileSync(at('library/x/one/release.json'), 'utf8'), 'fresh');
  assert.equal(readFileSync(at('library/x/releases.json'), 'utf8'), 'newer on hub');
  assert.equal(pushOnce({ from: work, to: folder }).ok, true);
  assert.equal(readFileSync(at('library/x/releases.json'), 'utf8'), 'newer on hub');
  // git still follows main there, and never touches what rsync put in
  push('scripts/s.ts', '2'); push('library/x/releases.json', '{"v":"committed later"}');
  assert.equal(pullOnce(folder).state, 'updated');
  assert.equal(readFileSync(at('scripts/s.ts'), 'utf8'), '2'); assert.equal(readFileSync(at('library/x/releases.json'), 'utf8'), 'newer on hub');
  assert.equal(pushOnce({ from: folder, to: folder }).ok, false); assert.equal(pushOnce({ from: work, to: folder, scope: '../x' }).ok, false);
});

// ---- 2026-12-17: light and full pushes, one at a time, removed folders, readings, the hub's own node_modules ----------
const R2 = 'library/x/one/android/runs/r2';
test('a light push sends the small files and the screenshots\' small copies; the originals follow with a full one', () => {
  put(work, `${R2}/results.csv`, 'ID,Result\nTC-001,Pass,\nTC-002,Not run,\n'); put(work, `${R2}/screenshots/a.png`, 'original'); put(work, `${R2}/logs/app.log`, 'log');
  put(work, `${R2}/recordings/a.mp4`, 'video'); put(work, `${R2}/.thumbs/screenshots/a.jpg`, 'small'); put(work, `${R2}/briefs/s.md`, 'rebuilt');
  put(work, 'library/x/one/android/ebugs/b1/drafts.md', 'draft'); put(work, 'library/x/one/android/ebugs/b1/b1_images/1.png', 'ebug image'); put(work, 'library/x/one/android/ebugs/b1/full_logs/l.txt', 'rebuilt');
  const at = (f: string) => join(folder, f);
  const light = pushOnce({ from: work, to: folder, run: R2, tier: 'light' });
  assert.equal(light.ok, true); assert.equal(light.tier, 'light'); assert.match(pushLine(light), /small files/);
  assert.ok(existsSync(at(`${R2}/results.csv`))); assert.ok(existsSync(at(`${R2}/.thumbs/screenshots/a.jpg`)));
  assert.ok(!existsSync(at(`${R2}/screenshots/a.png`))); assert.ok(!existsSync(at(`${R2}/logs/app.log`))); assert.ok(!existsSync(at(`${R2}/recordings/a.mp4`)));
  assert.ok(!existsSync(at('library/x/one/android/ebugs/b1/drafts.md')));                       // --run: that run only
  assert.equal(thumbOf(at(R2), 'screenshots/a.png'), at(`${R2}/.thumbs/screenshots/a.jpg`));
  // the computer says which run it is in the middle of
  const m = pushMarks(folder)[0]; assert.equal(m.tier, 'light'); assert.deepEqual(m.running?.map(r => [r.run, r.done, r.total]), [[R2, 1, 2]]);
  // a feature's light push carries the eBug batch with its images, never what is built again
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one', tier: 'light' }).ok, true);
  assert.ok(existsSync(at('library/x/one/android/ebugs/b1/b1_images/1.png'))); assert.ok(!existsSync(at('library/x/one/android/ebugs/b1/full_logs/l.txt'))); assert.ok(!existsSync(at(`${R2}/screenshots/a.png`)));
  const full = pushOnce({ from: work, to: folder, run: R2 });
  assert.equal(full.ok, true); assert.equal(readFileSync(at(`${R2}/screenshots/a.png`), 'utf8'), 'original'); assert.ok(existsSync(at(`${R2}/logs/app.log`))); assert.ok(!existsSync(at(`${R2}/briefs/s.md`)));
  assert.equal(pushOnce({ from: work, to: folder, run: 'library/x/one' }).ok, false);            // not a run folder
});

test('a second push while one is going is skipped, and a stale lock is taken over', () => {
  const lock = join(tmp, 'state', 'hub-push.lock');
  writeFileSync(lock, String(process.pid));
  const p = pushOnce({ from: work, to: folder, scope: 'x/one', tier: 'light' });
  assert.equal(p.ok, false); assert.equal(p.busy, true);
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one', dryRun: true }).ok, true);     // a dry run moves nothing and needs no turn
  writeFileSync(lock, '999999');                                                                  // a process that is gone
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one', tier: 'light' }).ok, true); assert.ok(!existsSync(lock));
});

test('a file newer on the hub that differs is named, and kept', () => {
  const f = 'library/x/one/requests.md';
  put(work, f, 'mine'); assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one', tier: 'light' }).ok, true);
  writeFileSync(join(folder, f), 'from another computer, later'); utimesSync(join(folder, f), new Date(), new Date(Date.now() + 60_000));
  const p = pushOnce({ from: work, to: folder, scope: 'x/one', tier: 'light', check: true });
  assert.deepEqual(p.newer, [f]); assert.match(pushLine(p), /newer on the hub/);
  assert.equal(readFileSync(join(folder, f), 'utf8'), 'from another computer, later');
});

test('a run folder its sender removed is moved aside on the hub, unless another computer still has it or files arrived since', () => {
  const gone = 'library/x/one/android/runs/r-stopped', kept = 'library/x/one/android/runs/r-shared';
  put(work, `${gone}/results.csv`, 'a'); put(work, `${kept}/results.csv`, 'b');
  assert.equal(pushOnce({ from: work, to: folder, scope: 'x/one' }).ok, true);
  assert.ok(existsSync(join(folder, gone))); assert.ok(existsSync(join(folder, kept)));
  // another computer has r-shared too
  writeFileSync(join(folder, 'pushes', 'other-mac.folders.json'), JSON.stringify({ folders: { [kept]: new Date().toISOString() }, gone: {} }));
  rmSync(join(work, gone), { recursive: true }); rmSync(join(work, kept), { recursive: true });
  // a push of one run says nothing about the other folders
  assert.deepEqual(pushOnce({ from: work, to: folder, run: R2, tier: 'light' }).moved, undefined); assert.ok(existsSync(join(folder, gone)));
  const p = pushOnce({ from: work, to: folder, scope: 'x/one' });
  assert.deepEqual(p.moved, [gone]); assert.match(pushLine(p), /moved aside/);
  assert.ok(!existsSync(join(folder, gone))); assert.ok(existsSync(join(folder, 'removed', new Date().toISOString().slice(0, 10), gone, 'results.csv')));
  assert.ok(existsSync(join(folder, kept)));                                                      // the other computer's copy stays
  assert.ok(existsSync(join(folder, R2, 'screenshots', 'a.png')));                               // a file is never taken out of a folder that is still there
  // a folder that got files after it was said gone stays
  const late = 'library/x/one/android/runs/r-late';
  mkdirSync(join(folder, late), { recursive: true }); writeFileSync(join(folder, late, 'results.csv'), 'c');
  writeFileSync(join(folder, 'pushes', 'third-mac.folders.json'), JSON.stringify({ folders: {}, gone: { [late]: new Date(Date.now() - 3_600_000).toISOString() } }));
  assert.deepEqual(tidy(folder), []); assert.ok(existsSync(join(folder, late)));
});

test('readings from other computers are folded in: the newest per bug, the newest file per snapshot', () => {
  const state = join(tmp, 'hub-state'), src = join(folder, 'state-in', 'other-mac');
  mkdirSync(join(src, 'crash'), { recursive: true }); mkdirSync(join(state, 'crash'), { recursive: true });
  writeFileSync(join(state, 'ebug-status.json'), JSON.stringify({ A1: { status: 'Open', at: 10 }, A2: { status: 'Close', at: 50 } }));
  writeFileSync(join(src, 'ebug-status.json'), JSON.stringify({ A1: { status: 'Close', at: 20 }, A2: { status: 'Open', at: 40 }, A3: { status: 'Open', at: 5 } }));
  writeFileSync(join(state, 'crash', 'pdr.ios.json'), 'old'); utimesSync(join(state, 'crash', 'pdr.ios.json'), new Date(1e12), new Date(1e12));
  writeFileSync(join(src, 'crash', 'pdr.ios.json'), 'new'); writeFileSync(join(src, 'settings.json'), '{"hub":{"passcode":"x"}}');
  assert.equal(mergeState(folder, state), 2);
  assert.deepEqual(JSON.parse(readFileSync(join(state, 'ebug-status.json'), 'utf8')), { A1: { status: 'Close', at: 20 }, A2: { status: 'Close', at: 50 }, A3: { status: 'Open', at: 5 } });
  assert.equal(readFileSync(join(state, 'crash', 'pdr.ios.json'), 'utf8'), 'new'); assert.ok(!existsSync(join(state, 'settings.json')));
  assert.equal(mergeState(folder, state), 0);                                                     // again: nothing new
});

test('a push is only asked for a run of this checkout\'s library, and the hub folder keeps its own node_modules', () => {
  assert.equal(kickPush({ run: join(tmp, 'somewhere', 'runs', 'r1') }), false);                   // a test's temporary run
  const mods = join(folder, 'node_modules');
  rmSync(mods, { recursive: true, force: true }); symlinkSync(join(work, 'scripts'), mods);       // as the first version left it
  const did = setupHubFolder(folder, work);
  assert.ok(did.some(l => /link/.test(l))); assert.ok(!lstatSync(mods).isSymbolicLink()); assert.ok(lstatSync(mods).isDirectory());
  git(folder, 'remote', 'set-url', 'origin', '/old/address.git');
  assert.ok(setupHubFolder(folder, work).some(l => /origin is now/.test(l)));
  assert.equal(git(folder, 'remote', 'get-url', 'origin'), git(work, 'remote', 'get-url', 'origin'));
  assert.equal(setHub(true, undefined, true).withPages, true); assert.equal(hubSetting().withPages, true); assert.equal(setHub(true).withPages, true); assert.equal(setHub(true, undefined, false).withPages, undefined);
});

// The shared push key (2026-12-18; lib/hub.ts › PUSH KEY, scripts/hub-gate.ts)
test('the push key is installed on the hub once, limited to the gate, beside the keys already there', async () => {
  const { installPushKey, pushKeyInstalled, KEY_MARK } = await import('../lib/hub.ts');
  const folder = join(tmp, 'key-hub'), file = join(tmp, 'key-ssh', 'authorized_keys');
  mkdirSync(join(folder, 'hub-key'), { recursive: true }); mkdirSync(join(folder, 'scripts'), { recursive: true }); mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, 'ssh-ed25519 AAAAsomeone someone@their-mac\n');
  assert.deepEqual(installPushKey(folder, file), []);                                   // no key, no gate: nothing
  writeFileSync(join(folder, 'hub-key', 'push_ed25519.pub'), `ssh-ed25519 AAAAfirst ${KEY_MARK}\n`);
  assert.deepEqual(installPushKey(folder, file), []);                                   // never a key without its gate
  writeFileSync(join(folder, 'scripts', 'hub-gate.ts'), '');
  assert.equal(pushKeyInstalled(folder, file), false);
  assert.equal(installPushKey(folder, file).length, 1); assert.equal(pushKeyInstalled(folder, file), true);
  const lines = readFileSync(file, 'utf8').trim().split('\n');
  assert.equal(lines[0], 'ssh-ed25519 AAAAsomeone someone@their-mac');
  assert.match(lines[1], /^command="\\".+\\" --no-warnings \\".+hub-gate\.ts\\"",restrict ssh-ed25519 AAAAfirst spec-agent-v2-hub-push$/);
  assert.equal(lstatSync(file).mode & 0o777, 0o600);
  assert.deepEqual(installPushKey(folder, file), []);                                   // unchanged: nothing written
  writeFileSync(join(folder, 'hub-key', 'push_ed25519.pub'), `ssh-ed25519 AAAAsecond ${KEY_MARK}\n`);
  assert.match(installPushKey(folder, file)[0], /replaced/);
  const after = readFileSync(file, 'utf8');
  assert.equal(after.trim().split('\n').length, 2); assert.ok(!after.includes('AAAAfirst')); assert.ok(after.includes('AAAAsomeone'));
  writeFileSync(join(folder, 'hub-key', 'push_ed25519.pub'), 'ssh-ed25519 AAAA"; rm -rf x\n');
  assert.deepEqual(installPushKey(folder, file), []); assert.equal(readFileSync(file, 'utf8'), after);   // never a line it did not build
});

test('the gate lets a push through and nothing else', async () => {
  const { gate, profile } = await import('../hub-gate.ts');
  const home = join(tmp, 'gate-home'), folder = join(home, 'spec-agent-v2-hub'); mkdirSync(folder, { recursive: true });
  const ok = (c: string) => assert.ok('args' in gate(c, folder, home), c), no = (c: string, why: RegExp) => { const g = gate(c, folder, home); assert.ok('refused' in g && why.test(g.refused), `${c}: ${JSON.stringify(g)}`); };
  ok('rsync --server -g -l -o -p -D -r -t -u -z --relative --dirs . spec-agent-v2-hub/');                       // macOS's rsync
  ok('rsync --server -g -l -n -o -p -D -r -t -u -z --max-size=4194304 --relative --dirs . spec-agent-v2-hub/');
  ok('rsync --server -g -l -n -o -p -D -r -t --ignore-non-existing -z --relative --dirs --log-format=%i . spec-agent-v2-hub/');
  ok('rsync --server -vulogDtpRze.iLsfxCIvu --max-size=4M . spec-agent-v2-hub/');                                   // rsync 3
  ok(`rsync --server -logDtpRze.iLsfxCIvu . ${folder}`);
  no('', /no shell/); no('cat /etc/passwd', /only rsync/); no('rsync --server -a . spec-agent-v2-hub/; id', /characters/);
  no('rsync --server --sender -logDtpre.iLsfxCIvu . spec-agent-v2-hub/library/', /reading/);
  no('rsync --server -logDtpRze.iLsfxCIvu . .ssh/', /only/); no('rsync --server -logDtpRze.iLsfxCIvu . spec-agent-v2-hub/../.ssh/', /only/);
  no('rsync --server -logDtpRze.iLsfxCIvu . spec-agent-v2-hub/ .ssh/', /one destination/);
  no('rsync --server -logDtpRze.iLsfxCIvu --backup-dir=../x . spec-agent-v2-hub/', /option --backup-dir/);
  no('rsync --server -logDtpRze.iLsfxCIvu --remove-source-files . spec-agent-v2-hub/', /option/);
  no('rsync --server -logDtpRKze.iLsfxCIvu . spec-agent-v2-hub/', /option/); no('rsync --server -a -K . spec-agent-v2-hub/', /option -K/);
  no('rsync --daemon --server . spec-agent-v2-hub/', /only rsync/);
  const p = profile(folder);
  assert.match(p, /\(deny file-write\*\)\(allow file-write\* /);
  for (const d of ['library', 'at', 'pushes', 'state-in']) assert.ok(p.includes(`(subpath "${join(folder, d)}")`));
  assert.ok(!p.includes(`"${join(folder, 'scripts')}"`));
});

// ---- 2026-12-30: a file git wrote is sent only over a copy git knows (lib/hub.ts › PULLED) ----------------------------
// As found on the hub computer: a checkout pulls a commit whose files were written earlier in the day, and the hub
// holds what another computer wrote since. The pulled files have the time of the pull, the newest of all.
const ago = (min: number) => new Date(Date.now() - min * 60_000);
const gitAt = (cwd: string, at: Date, ...a: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a],
  { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, GIT_AUTHOR_DATE: at.toISOString(), GIT_COMMITTER_DATE: at.toISOString() } }).trim();
/** Files written in `work` at one time and committed there at a later one, then pushed to origin. */
const commitAt = (written: Date, committed: Date, files: Record<string, string>) => {
  for (const [f, text] of Object.entries(files)) { put(work, f, text); utimesSync(join(work, f), written, written); }
  gitAt(work, committed, 'add', '-A'); gitAt(work, committed, 'commit', '-q', '-m', 'a day\'s files'); git(work, 'push', '-q', 'origin', 'main');
};
const onHub = (f: string, text: string, at: Date) => { put(folder, f, text); utimesSync(join(folder, f), at, at); };
const hubHas = (f: string) => readFileSync(join(folder, f), 'utf8');
const Y = 'library/y', SUMMARY = `${Y}/summary.android.json`, INBOX = `${Y}/knowledge/inbox.md`, REQUESTS = `${Y}/one/requests.md`, CASES = `${Y}/one/android/cases.csv`,
  MANIFEST = `${Y}/one/android/manifest.json`, README = `${Y}/one/README.md`, ROADMAP = `${Y}/releases.json`, PRODUCT = `${Y}/product.json`;
const puller = join(tmp, 'puller');

test('after a pull, a committed file never replaces work on the hub that git never had; over an earlier committed version it is sent', () => {
  // version 1 of a table, committed three hours ago; then the day's files, written 130 minutes ago and committed 120 minutes ago
  commitAt(ago(200), ago(180), { [CASES]: 'ID\nTC-001\n', [MANIFEST]: '{"version":1}\n', [PRODUCT]: '{"name":"Y"}\n' });
  commitAt(ago(130), ago(120), { [SUMMARY]: '{"written":"08:11"}\n', [INBOX]: '- entry 1\n- entry 2\n', [REQUESTS]: 'REQ-001\n', [ROADMAP]: '{"read":"committed"}\n',
    [CASES]: 'ID\nTC-001\nTC-002\n', [MANIFEST]: '{"version":2}\n', [README]: '# One\n' });
  // the hub meanwhile: another computer's summary and inbox, written an hour ago, after that commit ...
  onHub(SUMMARY, '{"written":"10:48, by another computer"}\n', ago(60)); onHub(INBOX, '- entry 1\n- entry 2\n- eight more from another computer\n', ago(60));
  // ... a requests ledger another computer wrote BEFORE the commit was made (125 minutes ago, after the committed one was written) ...
  onHub(REQUESTS, 'REQ-001\nREQ-002 from another computer\n', ago(125));
  // ... the hub's own roadmap read, version 1 of the table (one copy with the time of a pull made after version 2 was
  // committed, as every push before this rule left it), and a file that is the same on both sides
  onHub(ROADMAP, '{"read":"the hub\'s own"}\n', ago(10)); onHub(CASES, 'ID\nTC-001\n', ago(30)); onHub(MANIFEST, '{"version":1}\n', ago(170)); onHub(PRODUCT, '{"name":"Y"}\n', ago(100));
  // a checkout pulls now: every file is as committed and has the time git wrote it
  git(tmp, 'clone', '-q', origin, puller);
  const held = [INBOX, REQUESTS, SUMMARY];

  // --dry-run says it and moves nothing
  const dry = pushOnce({ from: puller, to: folder, scope: 'y', dryRun: true });
  assert.equal(dry.ok, true); assert.deepEqual([...dry.pulled ?? []].sort(), held); assert.equal(dry.pulledRoadmap, 1);
  assert.match(pushLine(dry), /would send \d+ files?.*; 4 files that git wrote here \(a pull or a checkout, not this computer's own work\) would be held back, the hub's copies hold work git never had and would stay as they are \(library\/y\/knowledge\/inbox\.md, library\/y\/one\/requests\.md, library\/y\/summary\.android\.json; and 1 roadmap file, which the hub reads itself\)/);
  assert.equal(hubHas(CASES), 'ID\nTC-001\n'); assert.equal(existsSync(join(folder, README)), false);

  const p = pushOnce({ from: puller, to: folder, scope: 'y', check: true });
  assert.equal(p.ok, true); assert.deepEqual([...p.pulled ?? []].sort(), held); assert.equal(p.pulledRoadmap, 1);
  assert.match(pushLine(p), /; 4 files that git wrote here .* were held back, the hub's copies hold work git never had and stay as they are \(/);
  assert.equal(p.newer, undefined, 'held back is not 「newer on the hub」: said once');
  // the hub's copies stand, with their times
  assert.equal(hubHas(SUMMARY), '{"written":"10:48, by another computer"}\n'); assert.match(hubHas(INBOX), /eight more/);
  assert.match(hubHas(REQUESTS), /REQ-002 from another computer/, 'also when the commit was made after the hub\'s copy was written');
  assert.match(hubHas(ROADMAP), /the hub's own/);
  assert.ok(Math.abs(lstatSync(join(folder, SUMMARY)).mtimeMs - ago(60).getTime()) < 5_000);
  // the opposite: the hub held an earlier committed version, so the pulled one is the later and goes, whatever the times
  assert.equal(hubHas(CASES), 'ID\nTC-001\nTC-002\n'); assert.equal(hubHas(MANIFEST), '{"version":2}\n');
  assert.equal(hubHas(README), '# One\n', 'and a file the hub did not have');
  // again: the same answer, and nothing more to send
  const again = pushOnce({ from: puller, to: folder, scope: 'y' });
  assert.deepEqual([[...again.pulled ?? []].sort(), again.pulledRoadmap, again.files], [held, 1, 0]);
  // a push of one file's feature names only that feature's
  assert.deepEqual(pushOnce({ from: puller, to: folder, scope: 'y/one', dryRun: true }).pulled, [REQUESTS]);
});

test('this checkout\'s own work goes by its time as before: changed, committed here, or chosen by a person', () => {
  // changed here and not committed: the newer file wins, as it always did
  put(puller, SUMMARY, '{"written":"now, on this computer"}\n');
  let p = pushOnce({ from: puller, to: folder, scope: 'y' });
  assert.deepEqual([...p.pulled ?? []].sort(), [INBOX, REQUESTS]); assert.match(hubHas(SUMMARY), /on this computer/);
  // written and then committed here: the file is older than its commit, so its time is its own
  put(puller, INBOX, '- entry 1\n- entry 2\n- merged here\n'); git(puller, 'add', INBOX); git(puller, 'commit', '-q', '-m', 'merged here');
  p = pushOnce({ from: puller, to: folder, scope: 'y' });
  assert.deepEqual(p.pulled, [REQUESTS]); assert.match(hubHas(INBOX), /merged here/);
  // a file a person chose this checkout's version of (hub.ts saves keep) is sent; the others stay held
  p = pushOnce({ from: puller, to: folder, scope: 'y', keep: [REQUESTS] });
  assert.deepEqual([p.pulled, p.pulledRoadmap], [undefined, 1]); assert.equal(hubHas(REQUESTS), 'REQ-001\n');
  assert.match(pushLine(p), /; 1 file that git wrote here .* was held back, the hub's copy holds work git never had and stays as it is \(the roadmap's own output, which the hub reads itself\)/);
  // --git-over-hub: a person looked at both and sends git's
  p = pushOnce({ from: puller, to: folder, scope: 'y', pulled: 'send' });
  assert.deepEqual([p.pulled, p.pulledRoadmap], [undefined, undefined]); assert.equal(hubHas(ROADMAP), '{"read":"committed"}\n');
  // git puts a changed file back (checkout, stash, reset): the old content with a new time is git's again, and held
  onHub(SUMMARY, '{"written":"later, by another computer"}\n', ago(5));
  git(puller, 'checkout', '--', SUMMARY); utimesSync(join(puller, SUMMARY), new Date(), new Date());
  p = pushOnce({ from: puller, to: folder, scope: 'y' });
  assert.deepEqual(p.pulled, [SUMMARY]); assert.match(hubHas(SUMMARY), /later, by another computer/);
  // a folder that is no git checkout sends by time, as before
  const plain = join(tmp, 'plain'); put(plain, SUMMARY, '{"written":"a copy with no git"}\n');
  p = pushOnce({ from: plain, to: folder, scope: 'y' });
  assert.deepEqual([p.ok, p.pulled], [true, undefined]); assert.match(hubHas(SUMMARY), /no git/);
});

test('what a hub holds is told by content, for files under library/ and at/ only; a hub that cannot be asked holds the files back', () => {
  const blob = (f: string) => git(puller, 'hash-object', '--no-filters', join(folder, f));
  put(folder, `${Y}/crlf.md`, 'a\r\nb\r\n'); put(puller, 'lf.md', 'a\nb\n'); symlinkSync(join(folder, 'scripts', 's.ts'), join(folder, `${Y}/link.md`));
  const c = copiesAt(folder, [README, `${Y}/none.md`, `${Y}/crlf.md`, `${Y}/link.md`, `${Y}/one`, 'scripts/s.ts', '../hub.json', 'library/../scripts/s.ts', '/etc/hosts', 42]);
  assert.deepEqual(Object.keys(c).sort(), [`${Y}/crlf.md`, `${Y}/link.md`, `${Y}/none.md`, `${Y}/one`, README].sort());
  assert.deepEqual(c[README], { blob: blob(README) }); assert.equal(c[`${Y}/none.md`], null);
  assert.deepEqual(c[`${Y}/crlf.md`], { blob: blob(`${Y}/crlf.md`), lf: git(puller, 'hash-object', '--no-filters', 'lf.md') });
  assert.equal(c[`${Y}/link.md`]?.blob, 'not a file to read'); assert.equal(c[`${Y}/one`]?.blob, 'not a file to read');
  assert.deepEqual(copiesAt(folder, 'library'), {});
  // from another computer the hub's pages are asked; where nothing answers, the reason comes back and the files stay out
  const off = process.env.SPEC_AGENT_V2_NO_HUB; delete process.env.SPEC_AGENT_V2_NO_HUB;
  try { assert.match(askCopies([README], 'http://127.0.0.1:9/').why ?? '', /cannot be reached|did not answer/); }
  finally { if (off !== undefined) process.env.SPEC_AGENT_V2_NO_HUB = off; }
  const line = pushLine({ ok: true, to: 'qa@hub:spec-agent-v2-hub', local: false, dryRun: false, tier: 'light', files: 3, bytes: 10, pulled: [README], pulledWhy: 'the hub asks other computers for its passcode' });
  assert.match(line, /; 1 file that git wrote here .* was held back, because the hub could not be asked what it holds of it \(the hub asks other computers for its passcode\) \(library\/y\/one\/README\.md\)/);
});
