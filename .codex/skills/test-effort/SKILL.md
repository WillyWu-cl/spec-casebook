---
name: test-effort
description: Estimate test effort while reading a spec, even before a test table exists. Use for a pasted spec, PM or Design document, Jira ticket or Figma link when the user asks how long testing will take or how many AI tokens it will use (看規格估工時、估測試時間與 token). Also forecast from a draft or approved table, plan a seat's week, or check the forecast after a run. Excludes in-app credits and finished-run accounting alone.
---

# Test effort

**Before starting (2026-12-30).** Team preferences: `preferences/runs.md` (repo root; *Plan usage* and *Seat fixed*).
Read the product's profile (`node scripts/profile.ts <product>`) when known. A forecast only reads files: it starts no run,
changes no table and needs no go-ahead.

## During spec review, before a table

For a new scope, or when asked to estimate from the spec alone, use this path. **The agent reads the spec
and counts the scenarios.** The user only needs to supply the spec and target platform. Use the language of the
request. Do not ask for a case count, point count, JSON or a completed table.

1. Use `preferences/analysis.md` and the applicable source-reading parts of
   [Reading the spec](../spec-agent-v2/references/reading-the-spec.md). Use the supplied text, original document,
   accessible ticket or design, or existing source extracts in `specs/<date>/extracted/`. Follow `preferences/figma.md`
   for a Figma read. For a known feature consult its platform profile and `knowledge.ts` analysis brief.
   Keep estimates read-only. Do not create a feature, draft, files, PM questions or a run just to estimate.
   Read only in-scope boards and platform rules. For missing access identify the gap. If the visible part has
   enough detail, label the estimate partial. Otherwise request the minimum missing source or scope.
2. Estimate **one functional pass on one phone**, separately per requested mobile platform. Identify full feature
   or change-only scope. Exclude other features on a shared board, superseded copies, translations (MUI),
   separate design checks, rechecks and the time/tokens to read the spec, write the table or file bugs.
   For an early estimate do not use existing case rows, requirement-to-case mappings, results or run history to
   size the feature. If the user wants a table-based forecast instead, use the table workflow below.
3. Make a short, non-overlapping breakdown. Name each source heading and how you counted. One scenario is a
   path and outcome that can be checked together from one starting state. Keep consecutive taps and assertions
   together. Count separately when the starting state, input, valid configuration, branch, error, retry or exit
   needs a fresh attempt. Multiply only independent settings exercised together. Remove invalid combinations
   and count shared paths once. Separate a representative grid from exhaustive coverage if the list of valid
   settings is unknown. Do not convert document length, mockups or the number of controls into cases.
   - **Count the entry routes apart, never among the scenarios (2026-12-30).** A route is one place in the app that
     opens the feature: Launcher tile, AI Magic tab, editor global toolbar, each clip and PIP clip toolbar, My Artwork,
     a finished-task banner. The table walks every one with a small set of its own, and a spec usually draws only the
     main one: a watermark spec that showed 4 had 35. List them from the product's knowledge
     (`library/<product>/knowledge/entry-points.md` and its launcher and editor files), not from the spec alone. When
     the spec is a rule over several tools (a label on every result, a tag on every card), count every route of every
     tool in scope. Give the total as one group with `routes`. Tables made before the every-entry rule have none.
4. Separate **normal** and **heavy** per the table below. Heavy requires evidence outside the app or a necessary
   environment change. Name the artifact or environment change behind each heavy subtotal. In-app playback,
   generated output viewed in the app, a language picker, a visible Share button or waiting alone are normal.
   Count a saved file and its metadata inspected on the same attempt once. Give each group three counts per
   category, from explicit minimum through likely to plausible high. Use equal values for known counts, and
   explain which unknowns widen them. If the evidence type is uncertain, run two alternative breakdowns,
   moving the affected scenarios between categories. Never count them in both.
5. Before pricing, make a second pass over the source list. Check that both readings cover the same platform,
   tools, settings and entry points. Resolve differences by source, without looking at past results. Retain
   unresolved scope in the range and state its impact. If heavy classification is uncertain, also price the
   same likely scenario count with only the confirmed heavy checks. Label that a sensitivity check. Do not
   automatically substitute the cheapest reading or change the calibrated rates.
6. Pass the counts to the command below via standard input. The example illustrates a scope with two known
   states, optional error paths and a separate output check. Replace it with the actual breakdown. Use short
   labels and a quoted here-document. Never interpolate raw spec text into shell commands.

```sh
node scripts/effort.ts spec android --scope - --json <<'JSON'
[
  {"source":"Entry and recovery — two states, up to two errors","normal":[2,3,4],"heavy":[0,0,0]},
  {"source":"Export — inspect one file per supported format","normal":[0,0,0],"heavy":[1,2,2]},
  {"source":"Entry routes — Launcher, AI Magic, editor toolbar, PIP toolbar","routes":[3,4,6]}
]
JSON
```

`--scope` also takes a local JSON file. Omit `--json` for a readable breakdown. Each triple is
`[low, likely, high]` of non-negative integers. A group with `routes` may leave out `normal` and `heavy`. Optional `extraMinutes` is a triple of **additional** phone
minutes for the whole group beyond typical waits. Use only with evidence of extra serial delay, after
subtracting overlap. Otherwise leave it out and flag long generations or recovery as unquantified risks.

**Report the result immediately.** Lead with one short line giving the expected cases, weighted tokens, share of
one Claude account's week and active phone hours for the target platform. Give low–high for scope alone and the wider planning range
including model variability. Show normal/heavy counts by source, key assumptions, exclusions and the largest
uncertainty. Mark missing sources and assumptions about entries, permissions, provider availability and long
waits. The script adds a Codex line from the case count alone. No extrapolation to desktop. This is a rough forecast of active execution. Elapsed
delivery time, staff hours and raw token billing are outside its scope. The ranges are planning scenarios. A table,
when available, replaces the scenario proxy.

**Scenarios are not cases.** Expected cases = scenarios × `spec.casesPerScenario` + routes × `spec.casesPerRoute`
(`library/effort-model.json`). Give the honest scenario count and let the script apply the factors: raising the count
to allow for them counts them twice. Measured on 13 features read blind and set against their finished tables; how far off it was is in
`spec.source`. The outer planning limits multiply low and high by the model's token and time factors. Extra wait is
added after scaling phone time. The rates already include coordination.

## The standard: weighted cases

| Case | Points | How to tell |
|---|---|---|
| Normal | 1 | Done in the app and judged from its screens |
| Heavy | 4 | Needs evidence from elsewhere: a saved file, a log, a screen recording, metadata, another app, a language change or a reinstall |

- **Tokens** = points × tokens per point. **Phone time** = cases × minutes per case: heavy cases cost more
  tokens, but the runs did not show them taking more phone time.
- The figures, their ranges and the runs behind them are in `library/effort-model.json`. Read them there and never
  quote them from memory: they change with each refit.
- Claude tokens use the fixed seat calibration weights (input 1, cache write 1.25, cache read 0.1, output 5).

## Forecast

1. `node scripts/effort.ts <product>/<feature> <platform> --list`. For a table not approved yet add
   `--csv <the draft's cases.csv>`; for part of a table, `--cases TC-001,TC-002`. MUI rows are left out: they cost
   far more each and the model does not cover them, so say so when the plan includes them.
2. **Read the heavy cases.** The script tells them by words in the Action, so it can be wrong both ways. Correct
   what is clearly wrong with `--heavy` and `--light` and say which cases you moved.
3. **A table that ran before:** the output ends with its last full run. Same table, same run format: plan with
   that run's real figures, and give the forecast only as a cross-check.
4. **Answer with the range**, not the single figure: tokens, share of the week, phone hours. Plan the budget on the
   upper end. Name what applies: another platform than the model's, many long generations (they add phone time the
   model does not see), or a run format different from the current one.

**Weekly capacity.** Unless given another allocation, assume one person has a full weekly allowance on one
agent, unlimited phones and a seven-day (168-hour) window. Never combine agents' allowances or use Claude's
calibration for Codex. Divide 100 by the estimated weekly percentage per run and round down for whole runs,
provided one run can finish within the week. Flag when cumulative phone hours require parallel work. For
volume questions ("how many cases is 1%?") use `capacity` in `library/effort-model.json`: give 100 cases, 100 steps,
1% and 100% of the week for the agent asked about, with the range, and name how many tables stand behind it.

## After the run

`node scripts/effort.ts check <run dir>`, once the run is finished, sets the forecast against what the run used.
Report both differences. It refuses a run made with Codex: the model is fitted on Claude runs.

A run listed in the model's `basis` is no test of it, and the script says so.

## Refit

Only when the user asks, or agrees after several checks fall outside the range:

1. Take **every** Claude full run in the current run format, never a choice of the good ones. The first fit used
   five runs that happened to be the cheap ones, and it forecast the other four up to half too low.
2. Judge a figure by forecasting each table from the other tables, not by how well it fits its own runs. Let each
   table weigh the same, however many runs it has.
3. Update the figures, ranges, `basis`, `measured` and `source` in `library/effort-model.json`. A change to the words
   in `scripts/lib/effort.ts` that mark a case as heavy also needs a refit.

**The spec factors** are refitted apart from the rates: have the specs read by agents that never see the table, then
compare with the finished tables, forecasting each feature from the others.

## Never

- Never give a forecast as a commitment or without its range.
- Never use the account's usage-card rise as a run's tokens: others use the account too.
- Never mix tokens of the segment agents alone with figures that include the orchestrator; the script adds it.
