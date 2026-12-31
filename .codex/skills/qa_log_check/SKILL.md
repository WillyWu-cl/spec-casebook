---
name: qa_log_check
description: Test an app's event tracking (analytics logs such as Mixpanel or UMA events) against the product's tracking sheet — the Google Sheet or Excel that lists, per tab, which user action sends which Event with which ParamName / ParamValue, with per-platform RD / QA ticks. Reads every tab into an expectation file, lists what each platform still has to verify (RD done but QA not first), plans user journeys and the account states they need, captures the app's log on the phone while the journeys run, and scores every event the app sent (wrong or missing values, params or events not in the sheet, name-rule breaks, events sent to one analytics destination but not the other during a migration). Use whenever someone mentions testing Mixpanel, UMA, event tracking, tracking events, analytics events or "打點 / 埋點 / event log", gives an event sheet and asks how to test it or to check the logs, or asks whether the app sends the right events. Not for crash logs or bug-repro logs.
---

# QA log check: event tracking against the tracking sheet

**Before starting (2026-12-14).** Team preferences, at the repo root: `preferences/analysis.md` (reading the sheet,
the journey table) and `preferences/runs.md` (any run on a phone); `preferences/ebugs.md` before filing. The product's
own rules for this skill: `node scripts/profile.ts <product> qa_log_check --platform <platform>` and its settings file
`library/<product>/profile/qa_log_check.json` (log tags, the sink the verdict rests on, the event-name rule). Read the
platform's capture reference only: `references/capture-<platform>.md`. Knowledge brief:
`node scripts/knowledge.ts <product> <platform> --tags logs,analytics --for run`.

A tracking sheet says, for each user action, which **event** the app must send and with which **params** and allowed
**values**. This skill checks the app against it: a log captured while a person (or the agent) uses the app is read
event by event and compared with the sheet. One app can send every event to several destinations at once (a **sink**
each, e.g. an old and a new analytics vendor during a migration); each sink is read separately and they are compared
with each other.

Everything goes in one feature folder, `library/<product>/<feature>/` (name it after the sheet, e.g.
`event-tracking`), with the usual layout: `specs/<date>/` for the sheet received, `<platform>/` for each platform's
journey table and runs. Each platform is its own feature, as everywhere in this repo.

## Steps

0. **Ask the scope first (user, 2026-12-23).** Before any planning or capture, ask the tester with the client's
   question menu (not a line of text), once per platform, and write the answer in the feature's `requests.md` and the
   run's notes:
   1. **Only what RD ticked and QA has not, and tick it when it passes** (`--scope unticked`): only pending rows are
      tested; rows QA already ticked and rows with no RD tick (a tab without the columns included) are out of scope. After the run, every row that passed gets its QA cell ticked in
      the sheet (step 7). Choosing this is the tester's approval for those ticks, for this run only.
   2. **Everything, ticks untouched** (`--scope all`): pending, regression and no-tick rows are tested; the sheet is
      not changed.

   Not-implemented (RD not ticked) and other-platform-only rows are skipped in both. A run with no one to ask uses scope 2.
   Skip this step when the product's profile turns it off (a sheet whose ticks are no longer kept): scope 2, no ticks.
1. **Get the sheet.** Where the product's profile says the event definitions moved elsewhere (a knowledge base, a
   spec system), follow it: a frozen sheet's last export may stay the base, with the new source winning wherever they
   differ, and events found only there are added to the journeys by hand. Otherwise: a Google Sheet is exported whole as `.xlsx` with the Google Drive connector
   (`download_file_content`, export type
   `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`): every tab, hidden ones included. Keep the
   file in `specs/<date>/` (git-ignored) and note the sheet's link and title in `spec-set.json`. Never edit the sheet, except the ticks of step 7 under scope 1.
2. **Parse it.** `node scripts/log-check.ts parse <sheet.xlsx> --out specs/<date>/extracted/events.json --product
   <product> --source "<sheet title>"`. Every tab is read by its header row (Event, ParamName, ParamValue, Date,
   Description, Note, and the iOS RD / iOS QA / And RD / And QA ticks where a tab has them). Merged cells, 「same as
   [X]」 references, value lists (`a/ b`, one per line, `[$id]` arrays, `$true`, `$number`) and section rows are
   handled; params under a section with no event (a user-properties tab) become **global params** the app may add
   to any event. The command prints the sheet's own **issues**: names that break the product's naming rule, a param
   listed twice, a value with no ParamName, a reference to itself or to nothing. These go to the PM as questions
   before the run, not as app bugs.
3. **What to verify, per platform.** `node scripts/log-check.ts plan <events.json> --platform <platform> --scope
   <unticked|all> --md <platform>/drafts/<id>/plan.md` sorts every event and value (scope from step 0):
   - **Pending QA** (RD ticked, QA not): new work, tested first.
   - **Regression** (both ticked): scope 2 only, tested after, by the journeys that pass through them anyway; under
     scope 1 listed as out of scope.
   - **No ticks** (a tab without the columns): scope 2 only, tested like pending; out of scope under scope 1.
   - **Not implemented** (RD not ticked) and **other platform only** (a Note of 「only iOS」, 「Android」…): not
     tested; listed in the report as such, never as a failure.
4. **Journeys and states.** Group the events into user journeys, not one row per value: one flow fires many events
   (open the launcher, tap a banner, enter a feature, generate, save, hit the paywall). Write them as a spec agent v2
   table for the platform (`spec-agent-v2` skill: Action + Expected Result per row, reviewed on the Cases page), the
   Expected Result naming the events and the param values that row must produce. Plan the **account states** the
   values need (free, trial, each paid tier the platform has, no credits left, a daily or lifetime limit used up, new
   install or upgrade, another app installed or not, notifications allowed or not), how each state is reached (a debug
   switch first, a real purchase only where the product's rules allow it), and the cases the sheet describes in words
   (「the last entry wins」, 「once per visit」, 「twice when two lines complete」). A/B-test values cannot be forced:
   record the group the phone got and check it is one of the sheet's.
5. **Capture and run.** Start the platform's log capture before the first journey of each segment
   (`references/capture-<platform>.md`), run the journeys (`spec-agent-v2` run, one case per journey, so each
   per-case log split names its case), and pull the logs at the end of each segment. Purchases follow the product's
   rules to the letter: what may be bought, on which platform, and the item and price told to the user before the
   final tap.
6. **Score the logs.** `node scripts/log-check.ts check <events.json> <run>/logs --platform <platform> --product
   <product> --out <run>/log-check` writes `summary.md`, `log-check.json` and `coverage.csv`:
   - **Value not in the sheet**, **param not in the sheet for this event**, **event name differs in case**, **name
     breaks the rule**, **params not readable**: each a candidate eBug, with the log line.
   - **Sent to one sink but not the other**, both directions: during a migration every event must reach the new sink
     with the same params; one missing there is a failure even when the old sink is right.
   - **Events not in the sheet**: information; ask whether the sheet is missing a row.
   - `coverage.csv`: every sheet value for the platform, its status, whether the event fired and whether the value
     was seen. A pending value never seen is not a pass: it is a journey still to run, or a question.
   A row's verdict in `results.csv` comes from this file and the log line, never from memory.
7. **Report and wrap up.** Per platform: what was verified (pending and regression), what failed, what was not
   implemented or other-platform only, what could not be reached and why, and the sheet issues. Failures go through
   `ebug-draft-generator` and `ebug-tr-filer` as usual (the log line is the evidence).
   **Scope 1: tick what passed.** `node scripts/log-check.ts ticks <events.json> <run>/log-check --platform <platform>`
   writes `ticks.md` / `ticks.csv`: the platform's QA cells (`<tab>!<cell>`) whose rows all passed. A row passes when
   its event fired in the verdict sink with no finding (anything but 「not in the sheet」) and every value on that row
   was seen; a merged QA cell needs every row it covers to pass; a pending value never seen, an event with any finding,
   and a row with no QA column are not ticked (`ticks.md` lists them and why). Tick exactly the listed cells, without
   asking again: with a connector that writes Google Sheet cells, or else in the sheet in the browser (go to each
   cell by the Name box, `'<tab>'!<cell>`, check it reads empty / FALSE, press Space, check it reads TRUE). Never
   untick a cell, never touch another column or a cell not listed. Then read back: export the sheet again, parse it,
   and confirm each listed cell is TRUE and no other QA tick changed. Report the cells ticked, those held and why.
   Under scope 2 the report lists what QA could tick, and the team ticks it. Park what the run taught
   (a log format, a debug switch, a state that needs a purchase) in the knowledge inbox the same turn.

## Rules

- **The sheet is the expectation; the app's log is the evidence.** Nothing is judged from the screen alone: an event
  that should have fired and is not in the log is a failure only when its journey surely ran (say how you know).
- **The verdict sink.** When the app logs to several sinks, the product's settings name the one the verdict rests on
  (the one that stays). Compare the others with it until they are switched off; after that, an event still sent to a
  removed sink is a finding.
- **Global params** (user properties) may ride on any event; their values are still checked against the sheet.
- **Never change the sheet** but for the scope-1 ticks: only the platform's QA column, only cells `ticks` listed from
  this run's log, only empty / FALSE to TRUE, read back after. Under scope 2 no tick is made.
- **No real money without the product's rule.** Debug switches before purchases; a purchase only where the product's
  profile allows it, item and price confirmed with the user before the final tap.
