# Sending files to the hub

Read this before any push to the hub by hand, before answering what was or will be uploaded, and when a run's files
must stay on this computer. The hub is the one computer that hosts the pages for everyone (`hub.json`); files reach it
with `node scripts/hub.ts push` (rsync over SSH). The code's own rules are in `scripts/lib/hub.ts`.

Contents: [What a push can and cannot do](#what-a-push-can-and-cannot-do) · [What is sent by itself](#what-is-sent-by-itself)
· [Sending by hand: choose the scope](#sending-by-hand-choose-the-scope) · [Look before sending](#look-before-sending) ·
[How this computer sends: always, ask, manual](#how-this-computer-sends-always-ask-manual) ·
[`SPEC_AGENT_V2_NO_HUB`](#spec_agent_v2_no_hub) ·
[Results recorded outside the run log](#results-recorded-outside-the-run-log)

## What a push can and cannot do

- It sends files under `library/` and `at/` only, committed or not, into the hub's own folder. It signs in with the
  repo's key (`hub-key/`): nothing is set up or typed first.
- It never deletes on the hub and never replaces a file that is newer there. A file git wrote here (after a pull or a
  checkout) is held back where the hub's copy is work git never had; the push's line names what it held back.
- Before it sends, it takes what was saved on the hub's pages (`node scripts/hub.ts saves`), so it never puts an older
  table over a Save made there.
- Never sent, whatever the scope: session and pid files, app builds, caches, briefs and other files built again from
  the rest (`EXCLUDE` in `scripts/lib/hub.ts`).
- **light** (`--light`): the small files (results, run state, plans, reports, tables, drafts' text, eBug drafts and
  their images, knowledge) and a 480 px copy of each run screenshot. No original screenshot, recording, log, spec
  original (PDF, Keynote, images) or any file over 4 MB. **full** (the default by hand): the originals too.

## What is sent by itself

Nothing here needs a command or a confirmation, and nothing happens when `hub.json` names no hub. Each is its own
background process; one push runs at a time on a computer and a second one waits its turn.

| When | What goes | Tier |
|---|---|---|
| `run-log.ts <run dir> init` (a run starts) | the run's feature | light |
| `run-log.ts <run dir> set` (a case is recorded) | that run, at most every 2 minutes | light |
| `run-log.ts <run dir> checkpoint` | that run, with its original screenshots and logs | full |
| `run-log.ts <run dir> import` | that run and the table it ran | light |
| Save on the Cases page, an Open question answered | the table's feature | light |
| A To do summary saved (`summary.ts … save`) | that product; the overview: everything | light |
| The pages server of a working checkout is open | every 10 minutes the features with a run that recorded since; every hour everything | light |

A background push says nothing. `node scripts/hub.ts` shows the last one, with its error when it failed
(「Last push from this checkout」); a failure is reported once and never retried in a loop.

## Sending by hand: choose the scope

Use the narrowest scope that holds what the request is about.

| Command | What it holds | Use it for |
|---|---|---|
| `hub.ts push --run <run dir>` | That run's results, evidence and logs, its run plans, and the table it ran (`cases.csv` and `manifest.json`; for a table not saved yet, its drafts' `draft.csv` and `spec.json`). Nothing else of the feature. | One run's results and screenshots, and nothing more |
| `hub.ts push <product>/<feature>/<platform>` | That platform's folder (table, drafts, runs, eBug batches, design files) and its AT folder. No spec originals, not the other platform. | One table with all its runs |
| `hub.ts push <product>/<feature>` | The whole feature: every platform's table, `specs/` with the original files, the feature's ledgers and knowledge. | The phase wrap-up (`run.md` › *Files to the hub*) |
| `hub.ts push <product>` | Every feature of the product, its knowledge, profile and readings. | After work across features |
| `hub.ts push` | Everything under `library/` and `at/`. | A new computer's first full sync |

Add `--light` to any of them for the small files only.

**The wrap-up's push is the whole feature, full (user, 2026-12-30, after seeing what a narrower one skips).** A
table's or a run's push leaves out the feature's `specs/` and its ledgers, a few MB, and the hub then lacks what its
pages read from them: the Coverage tab, the Figma side of the Design tab, the roadmap's version for the table, its AT
link and mark, the MUI-due mark and the saved answers to Open questions. A run's push alone also leaves out the eBug
batches (the eBugs column, the eBug links on Results, a Fail following its eBug), the requirements and the earlier
runs. The run itself is the bulk in every scope, so a narrower push saves little. When the user wants only a run's
results on the hub, send `--run <run dir>` instead and say in the report which of these the hub will not show.

## Look before sending

`--dry-run` sends nothing and lists what would go; `--offline` does the same without asking the hub.

```
node scripts/hub.ts push --run <run dir> --dry-run
node scripts/hub.ts push <product>/<feature>/<platform> --dry-run [--all]
node scripts/hub.ts push <product>/<feature> --offline
```

- **`--dry-run`** compares with the hub. Its first line is the total (files and size). Then: how many files are new on
  the hub and how many are newer here than the hub's copy; where they are (each run, eBug batch or spec set with its
  count and size, largest first); and each file as `new` or `newer` with its size. 200 files are named; `--all`
  names every one. Files held back because git wrote them are listed after.
- **`--offline`** asks nothing of the hub, so it works with no network and before a hub is named. It lists every file
  the scope and tier hold, with sizes. It cannot say which of them the hub already has: a real push sends only what
  the hub lacks or has older, so its total is the most that could go, not what will.
- A light dry run makes no small copies of screenshots, so the ones not made yet are missing from its list.
- When a dry run fails because the hub does not answer, its last line gives the same command with `--offline`.

## How this computer sends: always, ask, manual

The team's rule is **always**: files go to the hub by themselves during a run and at its wrap-up, and nothing is
confirmed (user, 2026-12-11, 2026-12-17, 2026-12-18; kept 2026-12-30). A person may change it for their own computer,
and only for it: the choice is that computer's own setting (`~/.spec-agent-v2/settings.json` › `hubSend`), never in
git and never sent anywhere. Read it before any push: `node scripts/hub.ts send` (and `node scripts/hub.ts` shows it).

| Setting | In the background | `hub.ts push` | At a wrap-up, the agent |
|---|---|---|---|
| `always` (default, the rule) | Everything in *What is sent by itself* | Sends | Runs the feature's push without asking and reports its line: `wrapup hub done "<line>"` |
| `ask` | Nothing | Lists what would go and sends nothing; the same command with `--yes` sends | Runs the push with no `--yes`, shows the user the total, the 「Where they are」 lines and anything they did not expect, and waits. On a yes: the same command with `--yes`, then `wrapup hub done "<line>"`. On a no: `wrapup hub not-done "the user chose not to send"` |
| `manual` | Nothing | Sends | Does not push and does not ask: `wrapup hub not-done "this computer sends by hand only (hub.ts send)"`, and says so once in the report |

- Change it: `node scripts/hub.ts send <always|ask|manual>`, or Settings › 「Files to the hub」 on that computer's
  own pages. Only the person whose computer it is changes it: an agent sets it when that user asks, never to get
  past a push it was not allowed, and never passes `--yes` before the user's yes to the list just shown.
- In every setting, a push the user asks for in words is run at the scope they named (in `ask`, their request is
  the yes for exactly that scope).
- What is fetched from the hub (the saves and answers made on its pages) is not sending and goes on in every setting.
- Whatever the setting: when the user said some files must stay off the hub, show the dry run and wait; and before
  the first push by hand of a feature from this computer, read the dry run yourself and narrow the scope when it
  holds files the request does not cover (another platform's table, spec originals when only results were asked
  for). Logs, spec originals and customer material are sensitive: when unsure whether a file may leave this
  computer, it is the user's decision, with the dry run's list in front of them.

## `SPEC_AGENT_V2_NO_HUB`

Set to any value in a process's environment, it turns off that process's own contact with the hub. Child processes
inherit it; another terminal, the pages server already running and other computers do not. It is for a test or one
session; to change how a computer sends for good, use its setting (above).

| With it set | |
|---|---|
| Stops | Every push in *What is sent by itself* that this process would ask for; fetching the saves made on the hub's pages; fetching the answers typed there; asking the hub's pages which copies it holds |
| Does not stop | `node scripts/hub.ts push` typed by hand: it still sends. Other network use (eCL, the roadmap sheet, Jenkins, Figma) |
| Changes nothing on | The hub itself, and files already sent |

- Use it for tests, and for a run or a pages server whose files must stay on this computer for now:
  `SPEC_AGENT_V2_NO_HUB=1 node scripts/run-log.ts …`, or exported in the shell for the whole session.
- Do not push by hand with it set. The push would send without first taking the saves made on the hub's pages, and
  it holds back every file git wrote because the hub cannot be asked. Unset it, then push.
- It is not a setting and is not remembered: a new shell without it sends again, and the next hourly push of an open
  pages server carries everything that was held (`hub.ts send manual` is the setting that lasts). To keep a file off
  the hub for good, it must not be under `library/` or `at/`.
- Record a wrap-up's hub step truthfully when it was set: `run-log.ts <run dir> wrapup hub not-done "held on this
  computer (SPEC_AGENT_V2_NO_HUB), at the user's request"`.

## Results recorded outside the run log

A run recorded with `run-log.ts` (`init`, `set` with its evidence files) needs no conversion on any platform: its
`results.csv` and `screenshots/` are what the Results page and the Dashboard read. Results that were recorded another
way (a desktop run driven by another tool, a tester's sheet) come in with one command:

```
node scripts/run-log.ts library/<product>/<feature>/<platform>/runs/<date>-<name> import <results.csv|json> \
  [--shots <folder>] [--map "<their word>=<Result>[:<disposition>]"]... [--table <csv>] [--dry]
```

- The file needs a case id column and a result column; what happened, disposition, evidence and time are read when
  present (the accepted column names are in `scripts/lib/run-import.ts`). A run folder with no `results.csv` is made
  from the table: `--table`, else the platform's `cases.csv`, else its newest draft.
- Results are the log's own words: Pass, Fail, UI Difference, Observation, Blocked, Inconclusive, Not run (`run.md`
  step 2 says which is which). Their usual spellings, English or Chinese (passed, failed, N/A, skipped, 介面差異,
  觀察), are read as they are. Any other word stops the import, which lists each one with its row count: give each
  a meaning with `--map`, by the run rules. Behavior the build gets wrong is `Fail:defect`; a look that differs
  from the spec or the Design is `UI Difference:defect`; an unclear spec is `Fail:question` or `Blocked:question`;
  a case that passed with something else noted is `Observation`. Their word stays at the start of Actual
  (「Recorded as 「…」.」), so the Results search still finds the group.
- A Fail, UI Difference or Blocked needs a disposition: from the file's own column, else from its `--map`
  (`--map "UI Difference=UI Difference:defect"` gives one to every row recorded under the log's own word).
- Evidence named in a row, and with `--shots` every image whose name carries the row's case id, is copied into the
  run's `screenshots/` under a name with no spaces. A named file that is not found is reported and left out.
- Nothing is written until every row can be; `--dry` only says what would be. Then fill in Environment in the run's
  `run-state.md` (the build and what it ran on).
- A word that is not the log's, left in a hand-written `results.csv`, is not lost: Results gives it its own chip
  and filter and counts it under 「Needs attention」, and the Dashboard says 「n other results」 under the table's name.
  `run-log.ts finish` still holds it against the run, so map it rather than leave it.

A table that was run before its review shows its results too: the Dashboard marks the row 「Unreviewed table」, shows
its figures against the newest draft in the muted colour and leaves them out of every total until the table is
saved.
