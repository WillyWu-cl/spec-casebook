# Data and sharing

## Where is my work saved? What can another computer see?

First identify the product, feature, platform and checkout. A local Dashboard shows that checkout.
A LAN link shares that server's view. The hub serves a separate folder with contributions from several computers.

| Location | What it holds | How it reaches others |
|---|---|---|
| `library/<product>/<feature>/<platform>/` | Approved `cases.csv`, requirements, history, drafts, run results and eBug batches | Git carries committed records. Hub sync can include uncommitted files. |
| `specs/<date>/` under the feature | Original files, manifest and extracted text | Git normally keeps the manifest, extracted text and selected Figma boards. A full hub transfer can include original files. |
| `runs/<run>/` under the platform | Results, reports, token ledgers, screenshots and logs | Git excludes run screenshots and pulled logs. Compact Design captures have a separate exception. A full hub transfer can include original run media and logs. |
| `at/<platform>/<product>/<feature>/` | Converted checklist and code | Both Git and hub sync can carry it. Export into the team's AT repo is separate. |
| `~/.spec-agent-v2/` | Host settings and cached readings | Selected readings are sent to the hub. The host settings file stays on its computer. |
| Browser storage | Language, appearance, name and remembered views | Each browser keeps its own choices for that address. |

For a particular file, check `git ls-files -- <path>` and `git check-ignore -v -- <path>`. Check the
[Git exclusions](../../../../.gitignore) and [hub filters](../../../../scripts/lib/hub.ts) separately.
Treat logs, spec originals and customer material as sensitive. Keep secrets outside shared folders.
For older checkouts, [legacy settings lookup](../../../../scripts/lib/legacy-names.ts) prefers the current
state folder and falls back to `~/.casebook` when only that folder exists.

## Why is support data on the hub if Git ignores it?

A successful remote push also attempts to send selected state, even for a light or scoped push. This includes
eBug statuses, TR details, crash and known-bug readings, release quality, saved CS readings, suggestion
sheets and the GAI engines' reading. The hub merges the newest entry per bug or TR and the newest file per snapshot. This state transfer
excludes account settings, passcodes, credentials and To do discussions. A CS issue's manual overrides are
separate records in `library/<product>/cs-corrections.json`. The GAI engines' reading stays in the state
folder (`gai/reading.json`) because its report links are the team's share links. Git holds only the
sheet's address and tab (`library/gai/source.json`).

See [sendState and mergeState](../../../../scripts/lib/hub.ts), [CS corrections](../../../../scripts/lib/cs.ts),
[the GAI reading](../../../../scripts/lib/gai.ts) and the [hub tests](../../../../scripts/test/hub.test.ts).

## Who can save, comment or change settings?

| Action | Where it works |
|---|---|
| Save cases, or save a Design decision or scope | Anyone who has the page open, on the hub too. From another computer or on the hub the save is recorded under the name set on **Settings › Your name**; with none set, Save asks for it once and keeps it there, and without a name nothing is saved. A page opened as a file from disk cannot save and offers Copy decisions. |
| Save or edit an answer to a table's question | Anyone who has the Cases page open, on the hub too. The hub keeps answers in its own state folder; working computers fetch them at `hub.ts push` and when `scripts/questions.ts` runs (not from a hub that asks for a passcode). |
| Mark AT, confirm AT, link a job, skip a roadmap item or correct a CS issue | Anyone who has the Dashboard or the AT pages open, on the hub too, under the name set on Settings. These pages do not ask: with none set, the mark is recorded as someone on another computer or at the hub. |
| Tag why a bug escaped | Anyone who has the page open, on the hub too, under the name set on Settings, as for the marks above. |
| Comment on To do, request an update or mark a step | Readers who can open that Dashboard, including the hub. The browser that posted a comment or the server computer can delete it. |
| Add a wish on Wishlist | Readers who can open that Dashboard, including the hub. The browser that added a wish or the server computer can delete it. |
| Change theme, language or name | Any reader, in that browser. **Forget remembered views** clears view choices and keeps those preferences and unsaved answers. |

**A save made on the hub** is written in the hub's own folder at once, so every reader of the hub sees it, and
travels back: each working computer asks the hub's pages for what was saved there (before every
`node scripts/hub.ts push`, every 2 minutes from a running pages server, or now with `node scripts/hub.ts saves`),
applies a save whole or not at all, and tells the hub, whose pages show which computers have taken it (the top-bar
button 「Hub saves <n>」 on the Dashboard and the AT pages). A computer
that holds newer work of its own on the same files keeps it and applies nothing of that save; `node scripts/hub.ts`
names the conflict, and `node scripts/hub.ts saves take <id>` (the hub's version) or `saves keep <id>` (this
computer's) settles it. A checkout whose table is only an earlier version of the hub's is told it is behind, and
`keep` is refused for it. A save a checkout took is uncommitted there until one computer commits it; when git puts
the old files back (checkout, stash, reset), the next fetch applies the save again before anything is pushed. A
push that cannot read the hub's saves first leaves tables, their views and the marks out and sends the rest. A hub
that asks for a passcode hands nothing back to the other computers yet: its pages say so, and on the hub
`node scripts/hub.ts` names a saved file that a push replaced (`saves restore <id>` puts it back). To do
comments, step marks, wishes and answers are not part of this: they stay where they were entered.

**A push after a `git pull`** never puts a file that git wrote (a pull, a checkout, a stash, a fresh clone: tracked,
unchanged, newer than its commit) over a copy on the hub that holds work git never had. Such a file is sent only
where the hub has no copy, the same content, or an earlier committed version of it; the push's line counts and
names the files held back, `node scripts/hub.ts push --dry-run` lists them all, and `--git-over-hub` sends them
for a person who looked at both. A hub whose pages cannot be asked what it holds keeps them out of that push. See
[the rule](../../../../scripts/lib/hub.ts) (PULLED).

The agent's summary is `library/<product>/summary.<platform>.json`. Reader feedback stays on the server
where it was entered, under the state folder's `summary/` (wishes: `wishlist/`). For a missing comment, check which address
the reader used. The hub has its own discussion. The server's command `node scripts/settings.ts` shows
the settings path and fixed seat information. Browser preferences are in **Settings** on the page.

See [Dashboard and table routes](../../../../scripts/pages.ts), [local request detection](../../../../scripts/lib/local.ts),
[saves made on the hub](../../../../scripts/lib/hub-saves.ts),
[summary storage](../../../../scripts/lib/summary.ts), [browser preferences](../../../../scripts/settings-page.tpl)
and the [settings command](../../../../scripts/settings.ts).

## Why is a run or screenshot missing?

1. Check the platform, run folder and address. A light transfer sends small files and thumbnails. A full
   transfer can bring the originals later. App builds and session files are among the exclusions.
2. If a network check is appropriate, `node scripts/hub.ts` reports reachability and the last push.
   A newer file on the hub is kept. The hub follows Git for code and receives library and AT data separately.
3. Local cleanup retains the latest full run and later rechecks, verifications and Design runs. When that full
   run is partial, the latest complete full run also keeps its media. Look in the dated run-media folder in
   the Trash for older media. Git-tracked files and active runs are protected.
4. Media removed inside an existing run folder can still be on the hub. A whole run or eBug batch that the
   sender removed may have moved to the hub's `removed/<date>/` if no other sender still has it and no newer
   files arrived. Ask the hub owner to check if needed.

To measure first, use `node scripts/runs-storage.ts <product>/<feature>`. The `logs` and `dedupe` commands
preview unless given `--apply`. The separate `unpack <run folder>` command writes restored log copies.
Viewing storage use does not authorize cleanup or restoration.

See [retention rules](../../../../AGENTS.md#storage-and-git), [storage commands](../../../../scripts/runs-storage.ts),
[hub transfer tests](../../../../scripts/test/hub.test.ts) and [background transfers](automation-and-schedules.md).
