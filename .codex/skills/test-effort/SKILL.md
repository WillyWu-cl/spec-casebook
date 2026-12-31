---
name: test-effort
description: Forecast how many AI tokens, how much of a seat's weekly allowance and how many phone hours a run of a test-case table will take, before the run starts, and check the forecast against the run afterwards. Counts weighted cases (a case that needs evidence from outside the screen counts for more) with scripts/effort.ts. Use when the user asks for test effort, an estimate of tokens, time or cost for a table or a new feature, how many cases or runs a seat can do, or how close an earlier estimate was. Not for in-app credits, or for what a finished run used on its own.
---

# Test effort

**Before starting (2026-12-30).** Team preferences: `preferences/runs.md` (repo root; *Plan usage* and *Seat fixed*).
Read the product's profile (`node scripts/profile.ts <product>`). A forecast only reads files: it starts no run,
changes no table and needs no go-ahead.

## The standard: weighted cases

| Case | Points | How to tell |
|---|---|---|
| Normal | 1 | Done in the app and judged from its screens |
| Heavy | 4 | Needs evidence from elsewhere: a saved file, a log, a screen recording, metadata, another app, a language change or a reinstall |

- **Tokens** = points × tokens per point. **Phone time** = cases × minutes per case: heavy cases cost more
  tokens, but the runs did not show them taking more phone time.
- The figures, their ranges and the runs behind them are in `library/effort-model.json`. Read them there and never
  quote them from memory: they change with each refit.
- Tokens are weighted (input 1, cache write 1.25, cache read 0.1, output 5), as on the Progress page.

## Forecast

1. `node scripts/effort.ts <product>/<feature> <platform> --list`. For a table not approved yet add
   `--csv <the draft's cases.csv>`; for part of a table, `--cases TC-001,TC-002`. MUI rows are left out: they cost
   far more each and the model does not cover them, so say so when the plan includes them.
2. **Read the heavy cases.** The script tells them by words in the Action, so it can be wrong both ways. Correct
   what is clearly wrong with `--heavy` and `--light` and say which cases you moved.
3. **A table that ran before:** the output ends with its last full run. Same table, same run format: plan with
   that run's real figures, and give the forecast only as a cross-check.
4. **No table yet:** ask for, or count from the spec, the expected cases and how many are heavy. Points = normal +
   heavy × the model's `heavyPoints`. Call this a rough guess.
5. **Answer with the range**, not the single figure: tokens, share of the week, phone hours. Plan the budget on the
   upper end. Name what applies: another platform than the model's, many long generations (they add phone time the
   model does not see), or a run format different from the current one.

**How many runs fit a seat's week:** 100 ÷ the run's share of the week. Compare that with the phone hours available
too, because one phone usually runs out of hours before the seat runs out of tokens.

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

## Never

- Never give a forecast as a commitment or without its range.
- Never use the account's usage-card rise as a run's tokens: others use the account too.
- Never mix tokens of the segment agents alone with figures that include the orchestrator; the script adds it.
