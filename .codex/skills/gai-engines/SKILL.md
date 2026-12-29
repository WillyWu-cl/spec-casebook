---
name: gai-engines
description: Refresh the Dashboard's GAI engines from the original Excel workbook supplied by Microsoft 365 MCP. Parse one tab and its report links in memory with scripts/gai.ts. Use for a GAI update, a request about the engines sheet, or a missing or old reading. Leave the workbook and Dashboard layout unchanged.
---

# GAI engines

**Before starting (2026-12-28).** Team preferences: `preferences/pages.md` (repo root; read it first). GAI is not a
product: it has no profile, platform, table or knowledge brief, so those steps of other skills do not apply here.

The Dashboard's GAI section lists the generative-AI engines the team tests, one line each: engine name, status,
schedule, report link. The engines come from one tab of the team's own workbook on the company's SharePoint, named
in `library/gai/source.json`. The Microsoft 365 connector handles access. The local script reads the workbook
in memory and saves the fields the Dashboard uses. The page shows when and by whom the tab was read.

## When

- The user asks to update or refresh the GAI engines or the GAI tab, or hands over or mentions the engines sheet.
- `node scripts/gai.ts due` says there is no reading yet, or that it is over a week old.

Saving a reading changes no table, run or eBug and needs no go-ahead. The sheet is only read: nothing is written to
it and nothing is sent to anyone.

## Microsoft 365 MCP and the workbook script (preferred, 2026-12-28)

1. Read `library/gai/source.json` locally. Use only that SharePoint workbook and that tab. Keep the previous
   counts for comparison. Use `gaiView()` from `scripts/lib/gai.ts` to count statuses and links without printing
   the workbook address, report URLs or rows.
2. Ask the connected Microsoft 365 host for the **original Excel file**. Match it to the configured address,
   including the drive and file identity when provided. If using Work IQ, call `fetch_blob` for
   `/drives/{drive-id}/items/{item-id}/content` with no conversion. A text preview showing “Link” loses the URL.
3. Pipe the original bytes, the Work IQ result with `structuredContent.base64Content`, or a single binary
   resource from MCP `tools/call` or `resources/read` to `node scripts/gai.ts xlsx` on the pages computer.
   If the host supplies a managed file path in `MCP_FILE`, preview it with
   `node scripts/gai.ts xlsx --dry-run < "$MCP_FILE"` and omit `--dry-run` to import it.
   Never print the bytes or pass them through the model. Use `--by "<who>"` to identify a scheduled task.
   The default is Microsoft 365 MCP.
   The script reads the named tab, including hyperlink relationships and literal HYPERLINK formulas. It checks
   for engine names and usable links before replacing the reading.
4. Check the exit code and counts. Confirm the saved reading with `gaiView()` and report the old and new engine
   counts, statuses and linked engines. The Dashboard watches the reading. No browser, separate Graph app,
   agent sign-in token, hub push or pages restart is needed for a local import.

For a scheduled read, the host running the task must have both the connector and access to the local script.
The pages server cannot use another app's connected account. If the connector is missing, cannot return the
original, requires a new sign-in, or the import fails, report the reason and keep the previous reading. Never
switch to a browser, another account or another address to work around a failed MCP read.

## The saved copy on the pages computer

When an app that holds the connector can save the **original .xlsx** into a folder of the pages computer (a daily
scheduled task of that app, for one), the pages server reads that copy by itself. No session has to pipe it.

- **Name the file once:** `node scripts/gai.ts file "<full path>.xlsx"` (`--off` forgets it). The path is this
  computer's own setting, outside git and never sent to the hub.
- **By itself:** the pages server imports the copy when the file changes and every 5 minutes. The GAI tab's
  refresh button, beside the sheet link, reads it again on request; the button shows only when a copy is named.
- **By hand:** `node scripts/gai.ts import` does the same. `node scripts/gai.ts file` shows the path and whether
  the copy is newer than the reading.
- A copy is imported only when it is newer than the reading shown, so an older copy never replaces a newer
  reading made another way. A refused copy keeps the old reading, and the page says 「saved copy not read」.
- The copy is the other app's file and stays out of git: the script only reads it, never moves or deletes it.

**The button reads the saved copy, not the live sheet.** The tab is as fresh as the last save: a change in the
sheet shows only after the other app saves the workbook again.

## Through the browser pane (only when explicitly requested)

1. **What is there.** `node scripts/gai.ts` prints the sheet's address and the last reading: when, by whom, how many
   engines. `node scripts/gai.ts show` gives that reading as JSON, for step 6's comparison: keep its counts per
   status before the new reading replaces it.
2. **Open the sheet** at that address in the built-in browser pane. If it lands on a sign-in page, name the page's
   host and ask the user to sign in there, then go on. Never type a password or a code.
3. **Start the receiver** in the background, its output going to a file in the session's scratch folder:
   `node scripts/gai.ts receive --by "Claude"` (or `"Codex"`, or the person's name; `--seconds <n>` to wait longer
   than the default 300). Read the file: between 「----- script -----」 and 「----- end of script -----」 is the
   script for the page. It holds a one-time address on this computer, so it is good for this receiver only.
4. **Run that script as it is** with the browser's JavaScript tool, in the workbook's page. It asks SharePoint for
   the workbook with the page's own sign-in, opens it inside the page, takes the tab's filled cells and links and
   posts them to the receiver. Its answer says what it sent: the tab, the number of cells and links, the bytes. An
   error names the cause (the page is not the workbook, the sign-in ran out, no tab of that name): fix that and run
   it again while the receiver still waits.
5. **Read the receiver's last line**: 「Saved the GAI engines: N engines …」, or the reason it refused (not the
   engines' tab, no 「Engine Name」 column, nothing posted in time). A refusal keeps the earlier reading. After a
   refusal or a time-out, start again from step 3: each receiver takes one post and then stops.
6. **Look.** Open `?prod=gai` on the pages server and read it once in both languages. Tell the user in two or three
   sentences: how many engines, how many per status (and how many with none), and what changed since the last
   reading where step 1 had one. Close the tab you opened on the sheet.

## A connector with a complete grid

When the session has a connector that can read the workbook's cells (a Microsoft 365 connector, for one), no
browser is needed. Read the tab named in `library/gai/source.json` with it: every filled cell, and the address each
linked cell points to. Build the grid with a script from the connector's answers, never by retyping (a reading is
thousands of cells), and write it as a JSON file in the session's scratch folder:

```json
{ "tab": "<the tab's name>", "cells": { "A1": "Date", "B1": "Engine Name" }, "links": { "D2": "https://…" } }
```

Then run `node scripts/gai.ts save <grid.json> --by "Claude"` and verify with `gaiView()`. A text-only preview is
insufficient. Prefer the original workbook, which keeps the addresses behind the cell labels.

## What a reading keeps

By the column heads of the tab's first row, so a column that moves is still found (`scripts/lib/gai.ts`):

| Column | Kept as |
|---|---|
| Engine Name | the name; a row without one is not an engine |
| Date | the row's date (a sheet day number becomes YYYY-MM-DD) |
| Status | the status: the first Status column that says something (the tab has two) |
| Schedule | the schedule, its lines joined |
| Summary | its first line only, the muted line under the name |
| Report, Slide, any other linked cell of the row | the links, the report first |

A report cell that says 「Drop」 with no link is the engine's status when no Status column gives one. **Nothing else
is kept:** not the owners' names, the details or the benchmark. Nothing is computed or guessed: a field the tab
leaves empty stays empty, and an engine with no status shows none.

The reading is one file on the pages computer (`~/.spec-agent-v2/gai/reading.json`), replaced by each new reading.
Git never holds it: its report links are the team's share links. A remote push can copy it to the hub with the other
readings. See [data sharing](../capabilities/references/data-and-sharing.md). The page says 「over a week old」
once the reading is more than 7 days old.

## Never

- Never change the sheet: no edit, comment, sort, filter or share setting, in the browser or through a connector.
- Never save the workbook file to disk yourself, and never download it another way when the script fails. A copy
  another app saves for the pages server is *The saved copy on the pages computer* above: it is only read.
- Never commit the reading or copy its rows or links into a file git tracks.
- Never put rows in by hand: no edited `reading.json`, no grid typed or patched from memory or from a screenshot.
- Never guess a status, a schedule or a date the tab does not give, and never carry one over from an older reading.
- Never paste the sheet's address into a skill, a rule or a page's source: it lives in `library/gai/source.json`.
