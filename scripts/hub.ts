// The hub: the one computer that hosts the pages for everyone, and that every computer sends its files to
// (user, 2026-12-11; lib/hub.ts has the rules).
// On any computer:
//   node scripts/hub.ts                         the hub the repo names, whether it answers, and this computer's part
//   node scripts/hub.ts push [<product>[/<feature>[/<platform>]] | --run <run dir>] [--light] [--dry-run | --offline] [--all] [--quiet] [--git-over-hub]
//                                               send this checkout's library/ and at/ to the hub with rsync over SSH
//                                               (cases, results, screenshots, logs, design files; committed or not).
//                                               The scope (lib/hub.ts › SCOPES): nothing named, everything; a product;
//                                               a feature (its specs and every platform's table); one table
//                                               (<product>/<feature>/<platform>: that platform's folder, no spec
//                                               originals); --run: one run's results and evidence, its plans and the
//                                               table it ran, nothing else of the feature.
//                                               --light: the small files and 480 px copies of the screenshots only
//                                               (what a run sends after each recorded case); --quiet: say nothing
//                                               unless it fails for a new reason (the asks made in the background).
//                                               --dry-run: send nothing and list what would go: how many files are new
//                                               on the hub and how many replace an older copy, where they are, then
//                                               each file with its size (the first 200; --all names every one).
//                                               --offline: the same list with the hub not asked at all (no network,
//                                               no hub named yet): every file the scope holds, since what the hub
//                                               already has cannot be known.
//                                               --yes: on a computer set to be asked first (`send ask`, below), send;
//                                               without it such a computer's push is the dry run and its list.
//                                               A file git wrote here (a pull, a checkout: tracked, unchanged, newer
//                                               than its commit) is held back where the hub's copy is work git never
//                                               had, and the line names it (lib/hub.ts › PULLED); --git-over-hub sends
//                                               those all the same, for a person who looked at both
//   node scripts/hub.ts send [always|ask|manual]
//                                               how THIS computer sends (its own setting, outside the repo; lib/hub.ts
//                                               › HOW THIS COMPUTER SENDS). always, the team's rule and the default:
//                                               by itself during a run and at its wrap-up. ask: nothing in the
//                                               background; `push` lists what would go and sends only with --yes.
//                                               manual: nothing in the background; `push` sends when it is run.
//                                               With no word: which one is set
// On the computer that is to be the hub:
//   node scripts/hub.ts on [--passcode <code> | --no-passcode] [--with-pages | --no-pages]
//                                               mark it (its own setting), make the hub's folder, write hub.json.
//                                               --with-pages: every `node scripts/pages.ts` on this computer also
//                                               starts the hub's pages (one start for both); --no-pages undoes it
//   node scripts/hub.ts serve                   start the hub's pages from that folder (network; a passcode only if one is set);
//                                               starts them again by itself when a pull changed the server's own code
//   node scripts/hub.ts autostart [on|off]      start the hub's pages at login and keep the computer awake for them
//                                               (a LaunchAgent of this account; with no word: whether it is set)
//   node scripts/hub.ts tidy [--quiet]          move aside folders their sender removed, fold in the readings the
//                                               other computers sent (the hub's server does both every 5 minutes)
//   node scripts/hub.ts key [new]               the shared key pushes sign in with (hub-key/): whether the hub accepts
//                                               it, installing it there if not; `new` makes another pair to commit
//   node scripts/hub.ts off                     stop being the hub (the folder and its files stay)
//   node scripts/hub.ts address [<url>]         write hub.json again with this computer's address (or the one given)
//   node scripts/hub.ts pull [--quiet]          fast-forward this checkout's code to origin/main (the hub's server does it)
// On a working computer, for what was saved on the hub's pages (user, 2026-12-29; lib/hub-saves.ts):
//   node scripts/hub.ts saves                   fetch and apply what is new now, and list what this checkout took and
//                                               what it could not (a conflict: it holds another version)
//   node scripts/hub.ts saves take <id>         a conflict: take the hub's version over this checkout's (with every
//                                               later save of the same files: never an older one over a newer)
//   node scripts/hub.ts saves keep <id>         a conflict: keep this checkout's; the next push sends it to the hub.
//                                               Refused for a table that is only an earlier version of the hub's
//                                               (behind); --older keeps it all the same
// On the hub:
//   node scripts/hub.ts saves restore <id>      put a save's files back as saved there, after a push replaced them
//                                               (`node scripts/hub.ts` names the ones a push put back to before)
import './lib/hide-windows.ts'; // no console windows on Windows (lib/hide-windows.ts)
import { ROOT, arg } from './lib/library.ts';
import { DEFAULT_PORT, PUSH_KEY, SYNCED, freeSpace, hubAddress, hubFile, hubFolder, hubPort, hubSetting, hubSsh, installPushKey, isOwnAddress, lastPull, newPushKey, pushKeyInstalled, pushKeyPrint, lastPush, mergeState, ownAddress, pullLine, pullOnce, pushLine, pushMarks, pushOnce,
  recordPull, recordPush, setHub, fetchHubAnswers, setupHubFolder, hubPackages, listLines, size, tidy, writeHubAddress, SEND_MODES, sendLine, sendMode, setSendMode, type SendMode } from './lib/hub.ts';
import { conflictPaths, keptPaths, pushHold, fetchHubSaves, fetchedLines, restoreSave, savesHere, savesView } from './lib/hub-saves.ts';
import { settingsFile } from './lib/settings.ts';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { supervise, supervised } from './lib/supervise.ts';
import { existsSync, mkdirSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { STATE_HOME } from './lib/legacy-names.ts';
import { join, relative } from 'node:path';

const [cmd, value, third] = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--passcode' && all[i - 1] !== '--run');
const has = (flag: string) => process.argv.includes(flag);
const isOwnFolder = () => { try { return realpathSync(ROOT) === realpathSync(hubFolder()); } catch { return false; } };
// Keep the passcode out of status, setup and logs. Only its presence is public.
const passcodeStatus = (enabled: boolean) => enabled ? 'Passcode enabled for other computers.' : 'No passcode. Anyone on the network with the address can open the pages.';

const answers = async (address: string): Promise<string> => {
  try {
    const r = await fetch(new URL('/__hub', address), { signal: AbortSignal.timeout(3_000) });
    if (r.status === 401) return 'its pages answer (they ask for the passcode)';
    const j: any = r.ok ? await r.json().catch(() => ({})) : {};
    return j.spec_agent_v2 ? (j.hub_computer ? 'its pages answer' : 'pages answer there, but not the hub\'s: on the hub, node scripts/hub.ts serve') : `something else answers there (HTTP ${r.status})`;
  } catch { return 'its pages do not answer from this computer (on the hub: node scripts/hub.ts serve)'; }
};
// A first copy of this checkout's files into the hub's folder without using disk: APFS clones (cp -c), which keep
// each file's time. Only when both are on one volume; otherwise `hub.ts push` copies them.
function seed(folder: string): string[] {
  const did: string[] = [];
  for (const d of SYNCED) {
    const from = join(ROOT, d), to = join(folder, d);
    if (!existsSync(from) || existsSync(to)) continue;
    if (process.platform === 'darwin' && statSync(ROOT).dev === statSync(folder).dev) { execFileSync('cp', ['-Rcp', from, to], { stdio: 'inherit' }); did.push(`${d}/: this checkout's files cloned in (no extra disk used)`); }
  }
  return did;
}

// Start at login (macOS): a LaunchAgent of this account that runs `hub.ts serve` from the hub's own folder under
// `caffeinate -is`, so the computer does not sleep while it serves. Its output goes to the state folder.
const AGENT = 'com.spec-agent-v2.hub', agentFile = () => join(homedir(), 'Library', 'LaunchAgents', `${AGENT}.plist`);
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function agentPlist(folder: string): string {
  const args = ['/usr/bin/caffeinate', '-is', process.execPath, join(folder, 'scripts', 'hub.ts'), 'serve'], log = join(STATE_HOME, 'hub-serve.log');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict>\n`
    + `<key>Label</key><string>${AGENT}</string>\n<key>ProgramArguments</key><array>${args.map(a => `<string>${xml(a)}</string>`).join('')}</array>\n`
    + `<key>WorkingDirectory</key><string>${xml(folder)}</string>\n<key>RunAtLoad</key><true/>\n<key>KeepAlive</key><dict><key>SuccessfulExit</key><false/></dict>\n`
    + `<key>StandardOutPath</key><string>${xml(log)}</string>\n<key>StandardErrorPath</key><string>${xml(log)}</string>\n</dict></plist>\n`;
}
const launchctl = (...a: string[]) => { try { execFileSync('launchctl', a, { stdio: ['ignore', 'pipe', 'pipe'] }); return true; } catch { return false; } };

// A save taken from the hub is a change to tracked files that this checkout's owner did not make (2026-12-29): git
// refuses a pull over it once another computer commits the same save. Said here, with the way out; a stash or a
// checkout of those files is safe, since the next fetch puts the save back.
function uncommittedLines(entries: ReturnType<typeof savesHere>['entries']): string[] {
  const paths = [...new Set(entries.filter(e => e.state === 'taken').flatMap(e => e.paths))]; if (!paths.length) return [];
  let out = ''; try { out = execFileSync('git', ['--no-optional-locks', 'status', '--porcelain', '--', ...paths.slice(0, 400)], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return []; }
  const dirty = out.split('\n').filter(Boolean).map(l => l.slice(3)); if (!dirty.length) return [];
  return [`  ${dirty.length} file${dirty.length === 1 ? '' : 's'} taken from the hub ${dirty.length === 1 ? 'is an uncommitted change' : 'are uncommitted changes'} in this checkout (${dirty.slice(0, 3).join(', ')}${dirty.length > 3 ? `, +${dirty.length - 3}` : ''}).`,
    '    One computer commits and pushes them; on the others git pull is refused over them until they are stashed or checked out (git stash, or git checkout -- <file>): nothing is lost, the next fetch puts the save back where the pull did not bring it.'];
}
if (!cmd) {
  const a = hubAddress(), s = hubSetting();
  console.log(`Hub (hub.json, committed): ${!a ? 'none named. On the computer that is to be the hub: node scripts/hub.ts on' : `${a}${isOwnAddress(a) ? ' (this computer)' : ''}`}`);
  if (a) console.log(`  ${await answers(a)}`);
  if (a && !s.on) console.log(`  Files go to ${hubSsh() ?? '(no ssh account in hub.json)'} with: node scripts/hub.ts push   (${existsSync(join(ROOT, PUSH_KEY)) ? 'signed in with the repo\'s own key, hub-key/: nothing to set up' : 'this checkout has no push key yet: git pull'})`);
  console.log(`This computer: ${s.on ? `is the hub (since ${s.since?.slice(0, 10) ?? '?'}). ${passcodeStatus(!!s.passcode)}` : 'is not the hub'}   (${settingsFile()})`);
  if (s.on) {
    if (!isOwnAddress(a)) console.log(`  hub.json does not name this computer (${ownAddress(hubPort() ?? DEFAULT_PORT)}): node scripts/hub.ts address, then commit hub.json.`);
    const f = hubFolder();
    console.log(`  Folder: ${f}${existsSync(join(f, '.git')) ? '' : '   (not made yet: node scripts/hub.ts on)'}`);
    const p = lastPull(); if (p) console.log(`  Code: last pull ${p.at.slice(0, 16).replace('T', ' ')} UTC, ${pullLine(p)}`);
    const free = freeSpace(existsSync(f) ? f : homedir());
    if (free !== undefined) console.log(`  Disk: ${size(free)} free${free < 20e9 ? '   (under 20 GB: the originals of old runs are the first thing to move off this disk)' : ''}`);
    console.log(`  Push key (hub-key/): ${!existsSync(join(f, PUSH_KEY + '.pub')) ? 'not in the hub\'s folder yet (it comes with the next pull of origin/main)' : pushKeyInstalled(f) ? 'accepted here, limited to sending files into the folder' : 'not installed: node scripts/hub.ts key'}`);
    console.log(`  Starts with pages.ts: ${s.withPages ? 'yes' : 'no (node scripts/hub.ts on --with-pages)'}; at login: ${existsSync(agentFile()) ? 'yes' : 'no (node scripts/hub.ts autostart on)'}`);
    const marks = pushMarks(f);
    console.log(marks.length ? '  Files last sent by:' : '  No computer has sent files yet.');
    for (const m of marks) for (const r of m.running ?? []) console.log(`    running on ${m.computer}: ${r.run.replace(/^library\//, '')}, ${r.done} of ${r.total} cases recorded, last at ${r.at.slice(0, 16).replace('T', ' ')} UTC`);
    for (const m of marks) console.log(`    ${m.computer.padEnd(24)} ${m.at.slice(0, 16).replace('T', ' ')} UTC   ${m.scope}${m.files !== undefined ? `, ${m.files} file${m.files === 1 ? '' : 's'}${m.bytes ? ` (${size(m.bytes)})` : ''}` : ''}`);
    // what was saved on the hub's own pages, and which computers have taken it (lib/hub-saves.ts)
    const saved = savesView({ limit: 8, days: 45 }, { folder: f });
    if (saved.length) console.log('  Saved on its pages (the working computers fetch these):');
    for (const v of saved) console.log(`    ${v.at.slice(0, 16).replace('T', ' ')} UTC   ${v.label}${v.by ? `, by ${v.by}` : ''}: ${[v.taken.length ? `taken by ${v.taken.join(', ')}` : '', v.waiting.length ? `not yet taken by ${v.waiting.join(', ')}` : '', ...v.conflicts.map(c => `CONFLICT on ${c.computer} (${c.why})`)].filter(Boolean).join('; ') || 'no computer has asked yet'}${v.replaced
      ? `\n      REPLACED by a push since: ${v.replaced.slice(0, 3).join(', ')}${v.replaced.length > 3 ? `, +${v.replaced.length - 3}` : ''} ${v.replaced.length === 1 ? 'is' : 'are'} back at what ${v.replaced.length === 1 ? 'it was' : 'they were'} before this save (a checkout that had not taken it sent its old file${v.replaced.length === 1 ? '' : 's'}). Put the save back: node scripts/hub.ts saves restore ${v.id}` : ''}`);
    if (s.passcode && saved.length) console.log('    This hub asks other computers for its passcode, so they cannot read these saves: nothing saved here travels back to them, and their pushes can replace it.');
  } else if (isOwnAddress(a)) console.log('  hub.json names this computer, but it is not marked as the hub: node scripts/hub.ts on');
  // this checkout's side of the saves made on the hub's pages
  if (a && !(s.on && isOwnFolder())) {
    const mine = savesHere(), bad = mine.entries.filter(e => e.state === 'conflict'), got = mine.entries.filter(e => e.state === 'taken').length;
    if (mine.fetched_at || mine.error) console.log(`Saves made on the hub's pages: ${got} taken by this checkout${mine.fetched_at ? `, last asked ${mine.fetched_at.slice(0, 16).replace('T', ' ')} UTC` : ''}${mine.error ? `   (the last ask failed: ${mine.error})` : ''}`);
    for (const e of bad) console.log(e.behind ? `  BEHIND, nothing applied: ${e.label}${e.by ? `, saved on the hub by ${e.by}` : ''} ${e.at.slice(0, 16).replace('T', ' ')} UTC: ${e.why}\n    Its files stay out of this checkout's pushes. Pull the newer table, or take the hub's: node scripts/hub.ts saves take ${e.id}`
      : `  CONFLICT, nothing applied: ${e.label}${e.by ? `, saved on the hub by ${e.by}` : ''} ${e.at.slice(0, 16).replace('T', ' ')} UTC: ${e.why}\n    This checkout keeps its own and leaves those files out of its pushes. Choose: node scripts/hub.ts saves take ${e.id}   (the hub's)   or   keep ${e.id}   (this checkout's)`);
    for (const l of uncommittedLines(mine.entries)) console.log(l);
  }
  if (a && !(s.on && isOwnFolder())) console.log(`This computer sends its files: ${sendLine()}   (change: node scripts/hub.ts send <${SEND_MODES.join('|')}>)`);
  const lp = lastPush();
  if (lp) console.log(`Last push from this checkout: ${lp.at.slice(0, 16).replace('T', ' ')} UTC, ${lp.what}: ${lp.line}${!lp.ok && lp.last_ok ? `   (last one that arrived: ${lp.last_ok.slice(0, 16).replace('T', ' ')} UTC)` : ''}`);
} else if (cmd === 'on') {
  const s = setHub(true, has('--no-passcode') ? null : arg('passcode'), has('--with-pages') ? true : has('--no-pages') ? false : undefined);
  if (!isOwnAddress(hubAddress())) { writeHubAddress(ownAddress(hubPort() ?? DEFAULT_PORT)); console.log(`${relative(process.cwd(), hubFile())}: now names this computer (${hubAddress()}, files to ${hubSsh()}). Commit and push it.`); }
  else if (!hubSsh()) { writeHubAddress(hubAddress()!); console.log(`${relative(process.cwd(), hubFile())}: added where files are sent (${hubSsh()}). Commit and push it.`); }
  const folder = hubFolder();
  for (const l of [...setupHubFolder(folder), ...seed(folder), ...installPushKey(folder)]) console.log(`  ${l}`);
  console.log(`This computer is the hub. Folder: ${folder}. ${passcodeStatus(!!s.passcode)} Use ${s.passcode ? '--no-passcode to remove it' : '--passcode <code> to set one'}.`);
  console.log(`Other computers send files over SSH: turn on Remote Login here (System Settings › General › Sharing). They sign in with the repo's own key (hub-key/)${pushKeyInstalled(folder) ? ', which this computer now accepts for sending files only' : existsSync(join(ROOT, PUSH_KEY)) ? ': commit and push it, and this computer accepts it after its next pull' : ': make it with node scripts/hub.ts key new'}; nothing is typed on them.`);
  console.log(s.withPages ? 'The hub\'s pages start with every node scripts/pages.ts on this computer.' : 'Start the hub\'s pages: node scripts/hub.ts serve   (or with this checkout\'s own pages: node scripts/pages.ts --hub; always so: node scripts/hub.ts on --with-pages)');
} else if (cmd === 'off') {
  setHub(false);
  console.log(`This computer is no longer the hub; stop its pages (Ctrl+C where hub.ts serve runs). ${hubFolder()} and its files stay.`);
  if (isOwnAddress(hubAddress())) console.log(`hub.json still names it (${hubAddress()}): on the new hub, node scripts/hub.ts on, and commit hub.json.`);
} else if (cmd === 'address') {
  const a = writeHubAddress(value ?? ownAddress(hubPort() ?? DEFAULT_PORT));
  console.log(`${relative(process.cwd(), hubFile()) || hubFile()}: ${a}${hubSsh() ? `, files to ${hubSsh()}` : ''}\nCommit and push it: every checkout knows the hub after its next pull.`);
} else if (cmd === 'pull') {
  // --quiet (the server's own calls): say only what is new, not the same refusal every 5 minutes
  const before = lastPull(), p = pullOnce(), quiet = process.argv.includes('--quiet'); recordPull(p);
  if (!quiet || (p.state !== 'current' && (p.state === 'updated' || !before || pullLine(before) !== pullLine(p)))) console.log(`Hub: ${pullLine(p)}`);
  if (p.state === 'updated' && p.scripts) console.log(supervised() ? 'Hub: the pages server itself changed; it starts again by itself.' : 'Hub: the pages server itself changed; if it is running it starts again by itself (started with SPEC_AGENT_V2_SUPERVISED=0: stop it and start it again).');
} else if (cmd === 'push') {
  const quiet = has('--quiet'), run = arg('run'), offline = has('--offline');
  // a computer set to be asked first (hub.ts send ask): a push with no --yes is a dry run that lists what would go;
  // one asked for in the background says and sends nothing
  const asks = sendMode() === 'ask' && !has('--yes') && !has('--dry-run') && !offline;
  if (asks && quiet) process.exit(0);
  const dryRun = has('--dry-run') || offline || asks;
  // first what was saved on the hub's pages (user, 2026-12-29; lib/hub-saves.ts): applied here before anything is
  // sent, so this push never puts an older table over a save made there; a file this checkout holds another version
  // of (a conflict) stays as it is on both sides until a person chooses
  // a push that could not ask leaves the files a hub save could own out (lib/hub-saves.ts › pushHold)
  let hold: string[] = [];
  if (!dryRun) { const got = await fetchHubSaves(); for (const l of fetchedLines(got)) console.log(`Hub: ${l}`); const h = pushHold(got); hold = h.hold; if (h.line && !quiet) console.log(`Hub: ${h.line}`); }
  // a file git wrote here never goes over work on the hub that git never had (lib/hub.ts › PULLED), unless a person
  // says so for this push (--git-over-hub) or chose this checkout's version of a hub save (saves keep)
  const p = pushOnce({ scope: run ? undefined : value, run, tier: has('--light') ? 'light' : 'full', dryRun, offline, list: dryRun && !quiet, check: !quiet, progress: !quiet && !!process.stderr.isTTY, exclude: conflictPaths(), hold,
    ...(has('--git-over-hub') ? { pulled: 'send' as const } : {}), keep: keptPaths() });
  const before = lastPush(), what = `${run ?? value ?? 'everything'}${has('--light') ? ' (light)' : ''}`;
  if (!dryRun && !p.busy) recordPush(p, what);
  // and the one thing read back: the answers readers saved on the hub's pages (lib/hub.ts fetchHubAnswers)
  if (!dryRun && !run) { const got = await fetchHubAnswers(); if (!got.ok && !quiet) console.log(`Hub: answers saved on its pages were not fetched (${got.why}).`); }
  // in the background a failure is said once, not at every recorded case
  if (!quiet || (!p.ok && !p.busy && before?.line !== pushLine(p))) console.log(`Hub: ${pushLine(p)}`);
  // a dry run names what would go (lib/hub.ts › LISTED), so a person reads it before sending
  if (dryRun && !quiet) {
    for (const l of listLines(p, { all: has('--all') })) console.log(l);
    if (p.ok && has('--light') && !offline) console.log('  (A dry run makes no small copies of screenshots: the ones not made yet are not in this list.)');
    if (!p.ok && !offline && /does not answer|names no hub|does not accept|refused this computer/.test(p.error ?? '')) console.log(`Hub: to see what this push holds without asking the hub: node scripts/hub.ts push ${run ? `--run ${run} ` : value ? `${value} ` : ''}${has('--light') ? '--light ' : ''}--offline`);
  }
  if (asks && p.ok) console.log(`Hub: nothing was sent. This computer asks first (node scripts/hub.ts send): to send what is listed, node scripts/hub.ts push ${run ? `--run ${run} ` : value ? `${value} ` : ''}${has('--light') ? '--light ' : ''}--yes`);
  // the files held back (lib/hub.ts › PULLED): nothing is asked of anyone when the hub's copies are the newer work
  if (!quiet && p.pulled?.length) {
    if (dryRun && p.pulled.length > 3) for (const f of p.pulled) console.log(`  held back: ${f}`);
    console.log(`Hub: ${p.pulledWhy ? 'they go with the next push that can ask the hub.' : 'nothing to do where the hub\'s copies are the newer work.'} To put this checkout's committed versions over the hub's all the same: node scripts/hub.ts push ${run ? `--run ${run} ` : value ? `${value} ` : ''}--git-over-hub${!dryRun && p.pulled.length > 3 ? '   (every name: --dry-run)' : ''}`);
  }
  if (!p.ok && !quiet) process.exit(1);
} else if (cmd === 'send') {
  if (value && !SEND_MODES.includes(value as SendMode)) { console.error(`Usage: node scripts/hub.ts send [${SEND_MODES.join('|')}]`); process.exit(2); }
  if (value) setSendMode(value as SendMode);
  console.log(`This computer sends its files to the hub ${sendLine()}.${value ? `   (saved in ${settingsFile()}; other computers are not changed)` : `   Change it: node scripts/hub.ts send <${SEND_MODES.join('|')}>`}`);
  if (value && value !== 'always') console.log('A pages server or a run already going on this computer follows it from its next push; what was already sent stays on the hub.');
} else if (cmd === 'saves') {
  if (value && !(['take', 'keep', 'restore'].includes(value) && /^[a-f0-9]{6,32}$/.test(third ?? ''))) { console.error('Usage: node scripts/hub.ts saves [take <id> | keep <id> [--older]]   (on the hub: saves restore <id>)'); process.exit(2); }
  if (!hubAddress()) { console.log('hub.json names no hub.'); process.exit(0); }
  if (value === 'restore') {
    if (!hubSetting().on) { console.error('A save is put back on the hub: there, node scripts/hub.ts saves restore <id>'); process.exit(2); }
    const r = restoreSave(third);
    console.log(r.state === 'taken' ? `Hub: put back as saved (${r.files!.length} file${r.files!.length === 1 ? '' : 's'}): ${r.files!.join(', ')}` : r.state === 'same' ? 'Hub: its files are as that save left them.' : `Hub: not put back: ${r.why}`);
    process.exit(r.state === 'taken' || r.state === 'same' ? 0 : 1);
  }
  const got = await fetchHubSaves(value === 'take' ? { take: [third] } : value === 'keep' ? { keep: [third], older: has('--older') } : {});
  if (!got.ok) console.log(`Hub: saves made on its pages were not fetched (${got.why}).`);
  for (const l of fetchedLines(got)) console.log(`Hub: ${l}`);
  const mine = savesHere();
  if (!mine.entries.length) console.log('Nothing saved on the hub\'s pages has reached this checkout yet.');
  for (const e of mine.entries.slice(0, 20)) console.log(`  ${e.at.slice(0, 16).replace('T', ' ')} UTC  ${e.id}  ${e.behind ? 'BEHIND' : ({ taken: 'taken', same: 'already the same here', conflict: 'CONFLICT', kept: 'kept this checkout\'s', refused: 'refused' })[e.state]}  ${e.label}${e.by ? `, by ${e.by}` : ''}${e.why ? `: ${e.why}` : ''}`);
  for (const l of uncommittedLines(mine.entries)) console.log(l);
  if (value === 'keep' && mine.entries.find(e => e.id === third)?.state === 'kept') console.log('This checkout\'s files stand. Send them: node scripts/hub.ts push');
} else if (cmd === 'tidy') {
  if (!hubSetting().on) { console.error('This computer is not marked as the hub: node scripts/hub.ts on'); process.exit(2); }
  const moved = tidy(), merged = mergeState();
  for (const l of installPushKey()) console.log(`Hub: ${l}`);   // the key a pull brought (lib/hub.ts › PUSH KEY)
  if (moved.length) console.log(`Hub: moved aside (removed by the computer that sent them, kept in ${join(hubFolder(), 'removed')}): ${moved.join(', ')}`);
  if (merged) console.log(`Hub: ${merged} reading${merged === 1 ? '' : 's'} from other computers folded in (eBug statuses, TR details, crash and known-bug readings).`);
  if (!moved.length && !merged && !has('--quiet')) console.log('Hub: nothing to tidy.');
} else if (cmd === 'key') {
  const on = hubSetting().on, sandbox = process.platform === 'darwin' && existsSync('/usr/bin/sandbox-exec');
  if (value === 'new') {
    if (!on) { console.error('A new push key is made on the hub: there, node scripts/hub.ts key new'); process.exit(2); }
    newPushKey();
    console.log(`${PUSH_KEY} and ${PUSH_KEY}.pub: a new key (${pushKeyPrint()}). Commit and push both. The hub installs it at its next pull (within 5 minutes while its pages run) and the old key stops working there; other computers send again after their own git pull.`);
  } else if (value) { console.error('Usage: node scripts/hub.ts key [new]'); process.exit(2); }
  else {
    const print = pushKeyPrint();
    console.log(`Push key (${PUSH_KEY}, committed): ${print ?? 'none in this checkout' + (on ? ': node scripts/hub.ts key new, then commit and push' : ': git pull')}`);
    if (on) {
      const f = hubFolder(), there = pushKeyPrint(f);
      for (const l of installPushKey(f)) console.log(`  ${l}`);
      console.log(`  The hub's folder has ${!there ? 'no key yet (it comes with the next pull of origin/main)' : there === print ? 'the same key' : `another key (${there}): what is on origin/main is what the hub accepts`}; ${pushKeyInstalled(f) ? `it is accepted for sending files into ${f} only${sandbox ? '' : ' (checked by scripts/hub-gate.ts; without the macOS sandbox, a sender could also write the folder\'s code)'}` : 'it is not installed'}.`);
    } else if (print) console.log('  node scripts/hub.ts push signs in with it; on the hub, node scripts/hub.ts key shows whether it is accepted.');
  }
} else if (cmd === 'autostart') {
  if (process.platform !== 'darwin') { console.error('autostart is for macOS (a LaunchAgent); on another system start `node scripts/hub.ts serve` from its own service manager.'); process.exit(2); }
  const f = agentFile(), uid = process.getuid!();
  if (!value) console.log(existsSync(f) ? `The hub's pages start at login (${f}).` : 'The hub\'s pages do not start at login: node scripts/hub.ts autostart on');
  else if (value === 'on') {
    if (!hubSetting().on) { console.error('This computer is not marked as the hub: node scripts/hub.ts on'); process.exit(2); }
    const folder = hubFolder();
    if (!existsSync(join(folder, 'scripts', 'hub.ts'))) { console.error(`${folder} is not made yet: node scripts/hub.ts on`); process.exit(2); }
    mkdirSync(join(homedir(), 'Library', 'LaunchAgents'), { recursive: true }); mkdirSync(STATE_HOME, { recursive: true });
    launchctl('bootout', `gui/${uid}/${AGENT}`);
    writeFileSync(f, agentPlist(folder));
    const up = launchctl('bootstrap', `gui/${uid}`, f);
    console.log(`${f} written. ${up ? 'The hub\'s pages are starting now and will start at every login' : 'It could not be loaded now (launchctl); it starts at the next login'}; output: ${join(STATE_HOME, 'hub-serve.log')}`);
    console.log('Stop a hub you started by hand first (Ctrl+C where hub.ts serve or pages.ts --hub runs): only one can hold the port.');
  } else if (value === 'off') {
    launchctl('bootout', `gui/${uid}/${AGENT}`); rmSync(f, { force: true });
    console.log('The hub\'s pages no longer start at login, and the ones it started are stopped.');
  } else { console.error('Usage: node scripts/hub.ts autostart [on|off]'); process.exit(2); }
} else if (cmd === 'serve') {
  if (!hubSetting().on) { console.error('This computer is not marked as the hub: node scripts/hub.ts on'); process.exit(2); }
  const folder = hubFolder();
  if (!existsSync(join(folder, 'scripts', 'pages.ts'))) { console.error(`${folder} is not made yet: node scripts/hub.ts on`); process.exit(2); }
  // the server ends with RESTART when its own code changed in a pull and is started again; when the new code does not
  // start, pull and try again (lib/supervise.ts): the server that does the pulling is the one that is down
  supervise({ args: [join(folder, 'scripts', 'pages.ts'), '--hub', ...process.argv.slice(3)], cwd: folder, env: { SPEC_AGENT_V2_HUB_SERVE: '1' },
    before: () => { for (const l of hubPackages(folder)) console.log(`Hub: ${l}`); },   // also after a pull changed what the pages need
    onFail: () => { spawnSync(process.execPath, [join(folder, 'scripts', 'hub.ts'), 'pull', '--quiet'], { cwd: folder, stdio: 'inherit', timeout: 150_000 }); },
    say: l => console.log(l.replace(/^Pages:/, 'Hub: its pages')) });
} else { console.error('Usage: node scripts/hub.ts [push [<product>[/<feature>[/<platform>]] | --run <run dir>] [--light] [--dry-run | --offline] [--all] [--yes] [--git-over-hub] | send [always|ask|manual] | saves [take <id> | keep <id> [--older] | restore <id>] | on [--passcode <code> | --no-passcode] [--with-pages] | serve | autostart [on|off] | tidy | key [new] | off | address [<url>] | pull]'); process.exit(2); }
