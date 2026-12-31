# Pages and Dashboard: standing rules

How the pages server's pages (Dashboard, Cases, Progress, Results, Coverage, Design, AT pages, Settings) must look
and behave. These are the team's standing preferences for the pages, moved out of `AGENTS.md` on 2026-12-01: read
this file before changing any `scripts/*.tpl`, `scripts/*-page.ts` or `scripts/pages.ts`. Add new page preferences
here, dated. Every page is also held to `.claude/skills/spec-agent-v2/references/page-checks.md` before hand-over,
including its usability and HTML standards (user, 2026-12-02: Nielsen's heuristics, WHATWG HTML, WCAG 2.2 AA): the
rules here decide how a page looks, those standards whether everyone can use it.
**Shared components (user, 2026-12-03):** links, lines of facts (`.cb-meta`, which draws its own `·`) and icon
buttons come from `scripts/page-shared.css.tpl` on every page, the Dashboard's Signal look included; a page places
them and never restyles them, and `scripts/page-lint.ts` enforces it (`page-checks.md` › *Shared components*). The
same file gives every page its responsive and general base (user, 2026-12-03): breakpoints 600 / 760 / 1060 px,
self-responsive layouts (`.cb-cluster`, `.cb-grid`, `.cb-stack`, `.cb-scroll`), spacing and type tokens, focus,
reduced motion, print (`page-checks.md` › *Foundations*). **Sizes from the tokens only (user, 2026-12-04):** every
text size is `--fs-*`, every corner `--r-*`, every transition `--dur`; a page writes none of its own, and the
Dashboard sets Signal's values on the same tokens (`page-lint.ts`).

- **Run comparisons for managers (user, 2026-12-17).** Use `scripts/comparison-page.tpl` via
  `node scripts/comparison-page.ts <comparison.json> <report.html>`. Follow
  `spec-agent-v2/references/run-comparison.md` for the figures and audience. One reading column, English and
  Traditional Chinese switch, conclusion first. Keep related rows together in one four-column table. Emphasize
  signed changes over the original and new values, or show unlike plans side by side. Use green for reductions,
  amber for increases and neutral text for incomparable or missing figures. On phones keep the labels with each
  row. Follow with numbered changes, the two conditional impact figures, assumptions and the run count and dates.
  Keep diagnostics in the evidence files. The spec agent v1 coverage comparison has its own format.
  To explain a measurement caveat below the table, provide `analysis.title` and bilingual `analysis.findings`
  in the comparison draft. For a savings breakdown, also provide `analysis.activities` and `analysis.basis`. Give each matched
  run its total `activity.tokens` (input, output, cache writes and cache reads) and disjoint `activity.parts`
  in `analysis.activities` order. Each part contains its own tokens, estimated weekly percentage points and
  active minutes. Use the run's Progress estimate in proportion to the part's weighted usage. Keep the same
  cases in each group before and after, count overlapping activities once, and use `null` on both sides when a
  group does not apply. Leave unassigned work for the calculated remainder. The combined view sums savings
  before computing shares. Explain the measurement window and limits in `analysis.basis`. When several changes
  ran together, report observed shares by activity and avoid claiming an isolated effect for each change.
  For a manager's test-agent-only comparison, keep the original `weeklyPct` from Progress and supply
  `testAgents: { weighted, runWeighted }` for each run. Use the matched cases' `weighted` in
  `run-compare.ts --json` (source `segment agents`) and the same run's `stats.wt` from Progress. This excludes
  unrelated sessions and final reporting while retaining the Progress calibration. Use that same scope for
  activity totals. For each metric, divide the activity's old minus new amount by the entire old run's
  amount and display two decimals. Sum the underlying amounts before dividing for a combined view.
  Include negative contributions, subtotals and the net reduction. A tenth of a 59.1% reduction is
  5.91% of the original usage. Keep the details collapsed. The annual scenario uses one round of
  each projected suite, comparing total new usage with total old usage. Separate cross-plan comparisons
  keep their full-run estimates and stay outside the projection.
  To show an explanation above the activity chart, set `analysis.title` and `analysis.findings` for the
  explanation and `analysis.breakdownTitle` for the chart. Check action logs and recorded results for
  evidence of each change, including partial replays and checks performed during a wait. Count work using
  two changes in a joint row only once. Label estimated allocations and document how to reproduce them.
  Where remaining cases can be identified, group them by test area in `analysis.remainingAreas`, appending
  the matching amounts to each run's `activity.parts` in the same order. These groups must reconcile to
  the whole run. Otherwise explain the unassigned balance in `analysis.otherWork`.
- **「To do」 (user, 2026-12-07; the Dashboard's first tab until 2026-12-29, a section of its own since: see
  「To do」 is a section of its own, below).** Where a first visit lands: per product and platform, the tasks to
  plan or do now. **Named 「To do / 待辦事項」 (user, 2026-12-08)**,
  formerly 「What's next / 下一步」; section headings 「Agentic runs: to do」「Regression (AT): to do」; internal names
  (`whats-next` skill, `summary.ts`, tab id `next`) unchanged. **Do now / Plan (user, 2026-12-08):** each card's steps
  come in two groups, 「Do now / 現在執行」 in the agent's order, then 「Plan / 排入計畫」 sorted by the date each must be
  done by (an amber 「By 12-14 / 12-14 前」 badge); a summary saved before then shows all its steps under Do now. One card per agentic version under way, then one card for the AT side, then Comments.
  **GM blockers first, named owners (user, 2026-12-16:** 「讓所有人都看得懂」, 「放的東西應該是什麼會擋 GM 需要先處理」,
  「誰待辦應該要列是誰，e.g. Reel Creator: Ethan / Allen」**):** a version's steps each say whether they block its GM
  (`gm`), and the card shows 「Blocks the GM: handle first / 會擋 GM：優先處理」 (rose heading; 「Nothing is blocking
  the GM now」 when empty), then 「Can wait: does not block the GM / 可稍後：不擋 GM」; inside each, the steps to do
  now in the agent's order, then the planned ones by date with their 「By」 badge. The AT card has no GM and keeps Do
  now / Plan, as does a summary saved before then. Every step carries a blue badge with who does it and the kind of
  work (「Ethan / Allen · QA」, `owner` + `who`); a step with no owner (an older summary) shows the role alone. **A
  table's owners come from its eBug filing (user, 2026-12-16:** "use the ebug filing when running the case to mark
  them … alternatively before running new tests ask the user for the name"**):** the Creator of every ticket in the
  table's `filed_bugcodes.json`, most tickets first, shown by the name the team uses (the login's first part;
  `library/people.json` › `names` where that differs, and since 2026-12-29 its `aliases` for another spelling of the same person); a table with nothing filed is asked about before its run
  starts (`run.md` › *Before a run*), and a name given by hand (`feature.json` › `owners` › `<platform>`,
  `node scripts/summary.ts <product> <platform> owner <feature> ["<Name>, <Name>"]`; with no names it prints who and
  why) wins over the filers. They are given to the agent in the facts and left out of the fingerprint; `save` refuses
  a step with no `owner`, and a version's step with no `gm`. **AT run results have their own owner (user,
  2026-12-17:** "if it's related to the code running results (eg. video enhance have a lot of fails and skips), then
  it should go to the respective owner for that product platform combination"**):** an AT step about what the code's
  runs show is owned by the product's `at` › `results_owner` › `<platform>` in `product.json` (in the facts as
  `at.results_owner`), not by the table's owners; a QA step no table's owner covers by `qa_owner` › `<platform>` (2026-12-22); `save` refuses an AT step that links `at-results` under another
  name. The wording rules for a reader outside QA are in
  `whats-next/SKILL.md` › *Wording*.
  **Next GM by default (user, 2026-12-07):** the same Version menu as Agentic runs, alone in the toolbar: 「Next GM」
  (the default) shows the next GM's card only, which is always under way (with its roadmap items, even with no table
  yet); 「Next 2 GMs」… the cards among the roadmap's next 2… versions (offered only when it adds a card); 「All versions」
  every version under way. The summary still covers every version under way.
  **Under way (user, 2026-12-07, same day):** the next GM, and a version still before its GM (or not on the roadmap yet) with a table
  or at least a draft; a version past its GM is never listed, and neither is one with roadmap items but no table or
  draft (no cases, no build: nothing is being prepared). **Every card folds (user, 2026-12-07):** a version card and
  the AT card to their heading and today's figures, Comments to its heading, from the heading or with 「Collapse all」
  on the top line, remembered per browser. **Two sources, kept apart:** the figures on a card are today's, read by the server
  (`lib/summary.ts` `summaryFacts`); the sentences are an agent's (Claude or Codex), saved in
  `library/<product>/summary.<platform>.json` with the facts they were written from. The line on top says who wrote it
  and when, 「Up to date」 or 「Figures changed since」 with the list of what changed, and 「Ask for an update」 (any
  computer; a request the next agent session picks up with `node scripts/summary.ts due`). Each version: a status
  paragraph, then numbered steps (what to do, why, who it waits on: QA, the agent, PM, RD, Design, and the page to
  open). The summary is never written by the server and never edited by hand: `scripts/summary.ts … facts` → a draft →
  `save`, which checks it (every version under way covered, both languages, known features) before it shows
  (the `whats-next` skill, run as the last step of every completed run). **Comments:** anyone who can open the page writes under the summary, signed with the
  name from Settings; a comment is deleted by the browser that wrote it or by this computer, with an Undo. An Undo
  puts the comment back for the browser that wrote it, also when the pages computer deleted and undid it: the server
  keeps the deleted comment's key in memory (up to 200, gone at a restart) and never sends it to a page, as the
  Wishlist does (`lib/summary.ts`, 2026-12-29). Each
  comment is a block of its own (initial, name, time, the words at reading size; user, 2026-12-07: the plain list
  was hard to see) and says 「Read for the <date> summary」 or, in apricot, 「New since the summary」 (a saved summary
  lists the comments it was written with, `comments_read`). **Steps:** a reader marks a step 「Done」 or 「Not relevant」
  (signed, struck through, Undo by anyone); the marks belong to the summary shown and go to the next writer as
  information. **Readers' data** (comments, asks, marks) is the pages computer's own,
  `~/.spec-agent-v2/summary/<product>.<platform>.json`, never in git: an agent on another computer writes without
  them. **Out of date** means what changes the next steps moved since the summary was written (a run recorded,
  eBugs filed or closed, questions, a table or draft, an AT build, a GM date; `significant` in `lib/summary.ts`),
  not any figure: the figures on the cards are today's either way. No toolbar or legend on this tab; a redraw never empties a comment
  being typed (`scripts/boards-page.tpl` `renderNext`). **After a review of the tab (2026-12-07):** the steps come
  first: a card shows its headline figures, then the steps, and the longer status sits behind a closed disclosure
  (「Where this version stands」); who a step is for is a badge beside its title. The Core AT suite's name, passes and
  failures are three facts that wrap between them, never one clipped line. A comment draft belongs to the product
  and platform it was typed under. A link from a card to another tab (「2 tables」) gets its own history entry, so
  Back returns to the summary. The days to GM are counted in the browser from the reader's date, and the summary's
  own sentences give dates, never countdowns. `save` takes a draft only when its `written_from` is the fingerprint
  `facts` printed and still today's, so 「Up to date」 means the facts the writer read.
  **AT figures (user, 2026-12-07):** the AT card leads with the suite's whole launch, the 「Total」 ReportPortal shows
  (7,610, not the 5,666 left once the converted tables' folders are taken out), with a bar beside its heading as the
  version cards have; the converted tables' share is the second line. On Regression (AT) the Core AT suite's
  heading counts only the suite's own tests, its line's figures (user, 2026-12-08; it counted the whole launch from
  2026-12-07), and the whole launch's complete figures (how many of them are in converted
  tables, how many are the suite's legacy tests) are a band across the page above the Core AT suite (user,
  2026-12-08; it was a 「Whole launch」 row in the suite's card): like the head of the Results page, its name and facts
  (job, Jenkins build, version, ran, Report), a full-width 12px bar in the result colours, then a labelled chip per
  figure (`launchBand`); the suite's row stays the tests no table was converted into. Pass, Fail,
  Blocked and Skipped each have a colour (green, rose, apricot, indigo `--skip`): the figures above 0 in the
  table, the bar under a name and the heading's gauge (`stackGauge`) all use the same four.
- **「To do」 is one concise page of every product and platform (user, 2026-12-29:** "make it a global thing and no
  longer a per product/platform combination thing", then, on seeing every full list stacked on one page: "making a
  page that includes all products and platforms together, so they're all on one page and is more concise and only
  include key points for each combination"**).** To do opens on a
  **compact card per product and platform**, in the first menu's order, in as many equal columns as fit (two on a desktop,
  one on a phone). A card holds the key points and nothing else: its name (「PowerDirector Android」), when the
  summary was written and 「Up to date」 or 「Figures changed since」; the headline the summary opens with, at reading
  size; then per version the Version menu shows (the next GM by default) a hairline, the version, 「Next GM」, the GM
  date and the days left, the cases-run gauge, and one line of facts: 「Blocks the GM n」 with who has those steps as
  name-and-count badges (the one with the most first), 「Can wait n」, and only the figures that are not zero (Fail,
  Blocked, Open eBugs, PM questions, roadmap items without a table, 「No table yet」, 「Not run yet」, Running); one
  line for the AT side (steps to do, the newest launch's tests and failures); and 「Open the full list, with why and
  comments」. No step text, no why, no marks, no comments and no 「Ask for an update」 on this page. **The full list is
  one click away:** a card's name or that link opens the product's and platform's full list, which is the tab as it
  was before 2026-12-29 (the line on top, 「Agentic runs: to do」 with its version cards, 「Regression (AT): to do」,
  「Comments」); its top line opens with 「All products and platforms」, which leads back, and each move has its own
  history entry so Back returns. **No product or platform filter (the same day, when To do became a section of
  its own, below):** the page lists every product and platform, and one's full list is opened from its card; the
  「All products」 and 「All platforms」 choices the two menus had on this tab for a few hours are gone. A link on a
  full list to Agentic runs or Regression (AT) opens that tab of the list's own product and platform. **The name
  goes home:** 「Spec Agent v2」 in the top bar opens this page for every product and platform
  and for everyone. **Version menu:** each card goes by its own roadmap, so 「Next GM」 is each one's own next GM, a
  longer choice is offered when it adds a version to at least one card, and the choice is remembered apart for the
  page of every product and platform (`all/all/next`) and for each full list (`pdr/android/next`, as before). **Each card is still its own (user,
  2026-12-07):** the summary is written, saved, asked for, commented on and marked per product and platform as
  before; `lib/summary.ts`, `summary.ts` and the draft did not change for this. The headline is the one text a card
  shows, so the skill keeps it short (`TODO`, `renderNext`, `briefHtml`, `pairHtml` in `scripts/boards-page.tpl`;
  `whats-next/SKILL.md` › *Wording*).
- **「To do」: what blocks a GM across products, and whose steps (user, 2026-12-29, phase 2 of the global tab).**
  **「Blocks a GM: handle first」** is a card under the compact ones on the page of every product and platform,
  **folded to its heading and counts until asked for** so the page stays the key points, and open when a person is
  chosen: every step its summary marks as blocking the GM (`gm`), for the versions the Version menu shows, a group per
  version in the order of their GM dates (the nearest first, one with no date last). A group's head is the version by
  its full name (「PowerDirector Android 17.0.5」), the GM date, the days left and how many steps; the name opens that
  product's and platform's full list on the version's card, with every version shown. Each step is one row as the
  full list has it (what to do, who, 「By」 for a planned one, the page to open), the steps to do now first; why and
  the 「Mark done」 controls stay on the full list, and a step marked there shows struck through here. It is computed in the page from the saved summaries: no agent writes
  it and nothing is stored. It folds from its heading, and is left out when one product on one platform is chosen
  (that card says the same). **Whose steps:** a second menu beside Version, 「Everyone's steps」 first, then every name
  the steps listed carry with how many it would list as the other menus stand (`Willy (16)`), people under 「By
  person」 and the kinds of work nobody is named for under 「No one named yet」 (「QA」, 「PM」, 「RD」). A name chosen
  keeps the page to the steps that name it (a step two people share is listed for each): a compact card counts
  their steps only and one with none is left out, the list of what blocks a GM opens, a full list shows only the
  cards that hold a step of theirs, a line says how many steps are theirs, and the choice is in the address (`who=<name>`, read whatever its case); it is not
  remembered by the browser. A name chosen stays in the menu with 0 when the versions shown hold nothing of theirs,
  and one note says so and points at 「All versions」. **One spelling per person:** a step's owner reaches the page in
  the team's spelling, whatever the saved summary wrote: `library/people.json` › `aliases` gives the name the team
  uses for another spelling (「Ethan Hsu」: 「Ethan」; a full name from Jira, a name typed by hand), read whatever its
  case; `save`, a table's owners (`feature.json`, `summary.ts … owner`), `qa_owner` and the AT results owner go
  through it too, so new summaries are saved with one spelling (`teamName`, `teamOwner` in `lib/summary.ts`). When a
  person shows under two names in the menu, add the alias; never merge two names on a guess. PowerDirector's QA steps
  with no tester stay 「QA」 (user, 2026-12-22: 「for now leave them as QA」), so they are listed under 「No one named
  yet」 (`renderNext`, `stepPeople`, `forWho` in `scripts/boards-page.tpl`).
- **「To do」: the overview across products (user, 2026-12-29, the last phase of the global tab).** On top of the page
  of every product and platform, over the cards, 「Across products / 跨產品總覽」: a label line with who wrote it and when and 「Up to date」
  or, in apricot, 「Summaries rewritten since」 (its hover names which), then two or three sentences at the size of a
  section's headline. Shown only on the page of every product and platform, for everyone: a full list, or a
  person chosen, leaves it out, since it speaks of all of them; with none saved nothing is shown. **Made of the
  summaries, not of the facts:** an agent writes it after them from `node scripts/summary.ts all facts` (each saved
  summary's headlines and, per version under way today, the steps that block its GM with who has each) and saves it
  with `all save <draft.json> --by`, which takes a draft only when its `written_from` is the fingerprint of the
  summaries as saved now and every product and platform listed has one. It is `library/summary.json` (committed,
  never edited by hand): the headline in both languages, who and when, and the summaries it stands on with the time
  each was saved. **Out of date** means one of those was saved again, added or dropped since; a summary whose own
  figures moved on is that summary's matter until it is written again. `summary.ts due` lists it as `all`, after
  the summaries, and the session-start note says so. No comments, marks or 「Ask for an update」 of its own: those
  stay with each product and platform. It reaches the page with the Dashboard's data (`overview`; `overviewView`
  in `lib/summary.ts`), so it shows without a reload like a saved summary (`renderNext` in
  `scripts/boards-page.tpl`, `whats-next/SKILL.md` › *The overview across products*).
- **「To do」 is a section of its own, like GAI (user, 2026-12-29:** "would it be better to just remove todo tab from
  all the combinations and make it its own thing like the GAI one?", then 「Yes, build it」**).** 「To do / 待辦事項」
  is the **first choice of the top bar's first menu**, before the products (GAI is the last); the menu is labelled
  「Section or product」. While it is chosen the platform menu and the tab row are gone, as on GAI; the toolbar holds
  the Version menu and 「Whose steps」, with no search box, sort or legend. It opens on the page of every product and
  platform (the compact cards, above). **A full list says whose it is:** opened from a card, it starts with a line
  of its own, 「All products and platforms」 (the way back), a slash and the product and platform in larger type
  (「PowerDirector Android」), since the top bar names only the section; the page's main region is named 「To do」 or
  「To do: PowerDirector Android」 for a screen reader. A full list is shown only for a product and platform that has
  a summary; any other address gives the page of every one. **A product's tab row has five tabs** (Agentic runs,
  Regression (AT), Crashes & known bugs, CS issues, Wishlist) and no To do tab; a product opens on Agentic runs
  unless the browser remembers another of its tabs. **「To do」 at the end of the tab row** is a link, not a tab: it
  opens that product's and platform's full list in the To do section, with its own history entry so Back returns to
  the tab left; it is shown only where that product and platform has a summary, and the whole end of the row takes
  the tap. **The way back (user, 2026-12-30):** where a product has its tab row, To do has a line 「‹ Back to
  PowerDirector Android」. A full list leads to its own product and platform, on the tab last open; the page of every one
  leads to the view left (GAI too), and has no such line when nothing was open before it in that browser tab (`backRow`,
  `backTo`). **Address:** `?prod=todo`, with `of=<product>&plat=<platform>` while a full list is open, `ver=` and
  `who=<name>`. An address written while To do was a tab keeps working: `?prod=pdr&plat=android&tab=next` opens that
  full list, `?prod=all&plat=all&tab=next` or `?tab=next` the page of every one (a product named with no platform,
  too: there is no product filter any more). A link that names a product's tab and no product (the AT pages' way
  back, `/?tab=at`) is never read as To do. **Where a visit lands:** with no address, on To do when the browser has
  nothing kept or was last on To do (kept as tab `next`, as before), else on the product tab it was last on.
  **The name goes home** to this section's page of every product and platform, for everyone, from anywhere, GAI
  included. Decided by the agent and open to change: the link's place and its one-word label, the larger name on a
  full list, and that choosing To do in the menu always opens the page of every one (`TODO_SEC`, `inTodo`, `TODO`,
  `fromUrl`, `toUrl`, `render`, `renderNext`, `pairHtml` in `scripts/boards-page.tpl`; `scripts/test/pages.test.ts`).
- **「Crashes & known bugs」, the Dashboard's last tab (user, 2026-12-10).** Right of Regression (AT) (tab id `live`),
  for the product and platform chosen; no toolbar or legend of the Dashboard's own. **Crash rate first** (the figure
  that matters most from iDelphiva): iDelphiva is an MCP connector of an agent's session, so the server cannot read
  it; an agent reads the figures and saves them (`scripts/crash.ts … save`, the `crash-rate` skill, `lib/crash.ts`),
  and the tab shows the newest reading: its period, when and by whom it was read and its source on the heading's
  line (「Over a week old」 in apricot once the period ended more than 7 days ago). **It leads with crash-free users**
  (user, 2026-12-10: "is there a better way to represent the crash rate?"; users with no crash ÷ users, as Firebase,
  Play Console and App Store show it): tiles for the whole app, the version most users are on with its share of
  sessions, the newest release when that is another version, and crashes ÷ sessions for the whole app, each with
  its change since the reading before (a rise in crash-free users is green, a rise in the crash rate rose) or the
  counts behind it. Then two line charts side by side (one column on a phone): crash-free users per day for the
  whole app with a Week / Month / Year / All switch (2026-12-10; `crange`; Week and Month are days, Year and All
  the source's own ISO weeks; days and weeks of every saved reading are merged, so the history grows), and the current release against the one before it by day since launch (`--s1` blue,
  `--s2` orange, validated for colour-blind separation on both surfaces; legend and end labels; a crosshair tooltip
  that lists both, also with ← →; 「Show as a table」 under each; a day far below the rest is drawn at the floor
  with its figure, so one outage does not flatten the other days; a day under 1,000 users is left out). Then the
  table, a row per version (and build): Share of sessions as a bar and a figure, Crash-free users, Crashes ÷
  sessions, Sessions, Crashes, Users, change; versions under 1% of sessions are folded under 「N versions under 1%
  of sessions」; under it the definition, the note and the query ids. A reading with no users shows by its crash
  rate alone. No reading: one sentence saying how one is made. **Hotfix versions are marked (user, 2026-12-16:**
  「Hotfix 版要標出來（不在 kanban 的就是 hotfix）」**):** a version that is not on the Kanban roadmap and is newer than
  the roadmap's oldest version gets an amber 「Hotfix」 badge wherever the section names it (the table, the tiles;
  「16.8.2 (hotfix)」 in the chart's legend and end label), its tooltip naming the Kanban version before it, and a
  note under the table says what the badge means (`markHotfixes` / `hotfixBase` in `lib/quality.ts`, added to
  `/live.json`; the saved reading itself is unchanged).
  **The eBug report** below it: the team's weekly eBug report, counted and laid out as that report is (user, 2026-12-11, with a page of
  it: "dashboard's ebug report should be similar to this"). The current version is the next GM on the roadmap and its
  project the eCL project whose name carries it (「Generic v17.0」, the report's 「current: 17.0」). Counted are the valid
  S1 to S4 bugs that wait for RD, are with RD or are proposed to postpone, in the report's projects: the team's list
  where the product has it (`product.json` › `<platform>` › `ecl_projects`), else, inferred from the report page, the
  projects named like the current one of this major version and the one before, with the current version counted from
  the day after the last GM before it (an inferred list is said on the page). A bug new in the current version is in
  no figure, by the report's Moved-From and found-in-version checks; those are listed apart (`lib/known-bugs.ts`);
  taken every Monday at 08:00 Taipei by the pages server, as the team's report runs (user, 2026-12-11: "the script snapshots the data every monday morning at 8am (so no need for refresh button), and the data should be the same day as the dot"); a server that was off on Monday takes it when it next runs, and a point sits on the day its data was read. There is no refresh button (`node scripts/known-bugs.ts all snapshot` takes a due one by hand; this computer's token,
  reading only).
  **In the report's format, a point a week** (user, 2026-12-10: "known bug should use the attached zip format, the
  visual representation should be similar to the crash rate line graph (per week etc.). the full list should still
  be accessible but shouldn't be the main point. the list maybe should be a snapshot of when the new point is added
  on the graph?"): each read writes the ISO week's point (the report's 「2026W50」: total, s1_s2, s1_s2_rd, s3_s4,
  long_open) and the list as it stood (the snapshot); a second read in a week replaces both; the team's own weekly
  history is taken in with `known-bugs.ts <product> <platform> import <weekly.json>` (figures only, for the weeks
  no read made). **Shown as the report's five sections, in its order and with its titles**: 「Open Bug Count
  (S1+S2)(RD Only) Actual vs Forecast」, 「(S1+S2) Actual vs Forecast」, 「(> 3 Months)」, 「(S1+S2+S3+S4)」, 「(S3 +
  S4)」, each with 「current: 17.0 (total: N)」, its weekly line chart on the left (counts from 0, the two S1+S2 charts
  with the report's forecast as a dashed grey line over its weeks, `product.json` › `ecl_report`) and the report's
  「eBug Info: N」 block on the right: Current, Others, Current_postpone and Others_postpone with their counts, each
  with a folded 「eBug list (N)」 in the report's columns (BugCode, Status, RD Assigned, P, S, ShortDescription,
  Project, Creator). The five charts share one range of days (user, 2026-12-14: "all the rows doesn't have the same
  range"): every week's point and the forecast's weeks, so a week sits at the same place in each (`lineChart` › `opt.domain`). Under them 「New in <version>」 with its own list, and the notes (first point, inferred list,
  bugs kept unchecked). With more than one read week, a Snapshot menu (`kweek`) shows an earlier week's lists. The
  chips, search and the single folded list of 2026-12-10 were replaced by this. Both kinds of data are fetched when the tab opens (`/live.json`), not
  with the Dashboard's own, and stay on the pages computer (`~/.spec-agent-v2/crash/`, `known-bugs/`), never in
  git (`renderLive` in `scripts/boards-page.tpl`, `scripts/test/live.test.ts`).
- **「Released versions」, the tab right of Crashes & known bugs (user, 2026-12-11).** Tab id `rel`; quality after
  release, built on every suggestion of the review 「PowerDirector Android Dashboard 加強建議」 the user linked ("all of
  them"). From `/quality.json` (`lib/quality.ts`): every bug of the product filed in the last 400 days, read from eCL
  with the Monday snapshot (and once when the tab is first opened with nothing read), kept on the pages computer.
  **One row per version of the roadmap**, newest first, the next GM on top in grey, eight rows then 「Show all」:
  GM day, the KPI light, found before GM, escaped (filed after the GM day, or a ticket of the customer-service
  project; 2026-12-14: the column, the list under the table, S1+S2 escaped and DRE all count the same bugs), S1+S2
  escaped in rose, [CS] (the customer-service tickets among them), hotfixes (user, 2026-12-14: "anything that's on
  the kanban is not a hotfix": later patch versions of the same minor that are not on the roadmap, seen in the crash
  readings or in at least 3 eBug titles, each under the roadmap version it followed), DRE (found before ÷ (before + escaped)), the share of S1+S2 and of agent-found bugs (title tags) as
  bars, and crash-free users over the first 7 and 30 days from launch. **The light** is a tag with words, never
  colour alone: 「Missed」 red when a threshold is missed, 「Not all judged yet」 amber when none is missed but one
  cannot be judged, 「All met」 green; its tooltip lists each check. Thresholds are `product.json` › `<platform>` ›
  `kpi` (`escapes_s1_max`, `crash_not_below_previous`, `crash_tolerance_pp`, optional `dre_min` and `crash_free_min`).
  See **Release KPIs and CS summary** below for the current defaults.
  **Under the table**, each version's escaped bugs folded (code, S, status, title, filed) with two menus per bug:
  why it was missed (no case covered it / a case covered it and the run missed it / outside what is tested) and the
  table that should have caught it (the one its title names is marked); set from any computer that has the page open, and on the hub (user, 2026-12-29: *Saves from any computer and on the hub*, below), kept in git
  (`library/<product>/escapes.<platform>.json`, also `scripts/quality.ts … tag`); the server never guesses a
  reason. **Then one line chart**: the open bugs on each Monday of the last 26 weeks, all and S1+S2, rebuilt from
  create and close times, with a note that it is not the eBug report's count. Notes under it state the definitions
  and what is not available: FCS days and a hotfix record (the reader keeps one day per release: its GM day, else,
  since 2026-12-29, its FCS day, marked as that), and fatal crashes apart
  from ANRs (GA4 has no such field; Crashlytics and Play Console are not connected).
  **What escaped, by source and by fix (user, 2026-12-16:** how many critical CS / VIP issues each version had
  after it went out, those a hotfix fixed and those a later version fixed listed apart, read automatically where
  possible and filled in on the page where not; each version sums up what leaked, from CS, from VIP, and what QA
  saw on the forum and reproduced, 「不只是 GM 後發的 bug」; and the two menus had not shown**).** A bug is escaped by
  where it came from: a customer-service ticket (the 「[CS] …」 project, a 「_CS:」 or [CS] title);
  a CS tag also with its ticket number, 「[CS003194680]」: anything opening with 「[CS」 that goes on
  with no letter (user, 2026-12-18), a forum report QA reproduced ([Forum], or said on the page: eCL has no mark for it), or a bug QA
  filed after the GM day for that version. A customer's report counts for the release that was out when it was
  filed, whatever version its title names; a QA bug filed after the GM day whose fix went into a build of that same
  version did not escape (it counts as found before). Where a fix went comes from eCL's 「Close to build」
  (「17.0.0.2612151」 → 17.0.0): a version off the Kanban is a hotfix, a later Kanban version is 「later」, a bug still
  open is 「not fixed yet」, a closed one with no build is 「not said」. Critical = S1 or S2. **VIP is not a source (user, 2026-12-18:** VIP is no longer part of CS, so the tab drops it too**):** no VIP count, column, chip or menu choice; a [VIP] / [VVIP] title tag says nothing here, so such a bug is read like any other (a QA bug: escaped only when filed after the GM day and not fixed in that version), and an older 「vip」 mark is read as not said. **The table** replaces
  [CS] with 「CS critical」 (the critical ones from CS and the forum; its tooltip counts those not fixed
  or not said), 「Fixed by hotfix」 and 「Fixed in later version」. **Under the table**, a folded block per released
  version, its summary line the counts by source (「16.8.0: 15 escaped · CS 2 · forum 0 · QA after GM 13 ·
  14 critical」); inside, one sentence on the customers' critical issues by fix, two rows of count chips that filter
  the list (Came from; Fix: the shared `.cb-facets`, each count true to the other choice), then one row per bug:
  its title without the shared 「PDR-A 16.8.0 - 」 prefix, a muted line (code, S, status, filed), the source and the
  fix as tags at the right, and **four labelled menus under the title, wrapping** (Came from, Fix went into, Why it
  was missed, Table that should have caught it; `.esel`, 32 px). They were the last two columns of a table wider
  than the window and were scrolled out of sight; nothing a person must set sits in a scrolled table now. The first
  option of Came from and Fix is what eCL shows (「From eCL: CS」); choosing another is a person's word, 「Not an
  escape」 keeps the bug listed, dimmed and out of every figure. A form adds a bug the list lacks by its code to that
  version, with its source (forum by default), and such a bug has 「Take off the list」. All of it from any computer
  that has the page open, and on the hub (user, 2026-12-29), under the name typed (`POST /escapes/tag` sends the one
  field that changed, and `by`), kept in git in
  `library/<product>/escapes.<platform>.json` (`reason`, `table`, `source`, `fix`, `version`; also
  `scripts/quality.ts … mark`). The store keeps each bug's build and 「Close to build」 since 2026-12-16; a store read
  before shows the fix after its next read, and the notes say so.
- **Escaped is one number (user, 2026-12-22:** "count all, maybe it should just be one number?"**).** This replaces the
  two entries above where they differ. **Escaped** = every bug found on a version after its GM, by customer service, the
  forum or QA, and all of them are in S1+S2 escaped, DRE and the KPI light. There is no second column: hovering the
  number says who found them, and the version's own block says it in its heading, with what QA's came from (exploration
  testing, server content, other testing) and the day most were filed when it was one batch. **Which version:** a person's word; else the version eCL holds for a bug filed for
  the support team (`[CS] …` project or `_CS:` title; read once per bug, `QBug.seen`), a hotfix counting for the
  version it followed; else the version the title names or the build belongs to, where it was out by the day the
  customer reported it; else the release out that day. That day comes from the CS ticket number, which rises with time
  across all products (「reported by 09-14」 on the row), not from the day QA filed the eBug. The same report filed twice
  under one title counts once. **Fix:** a 「Close to build」 that is a build number alone is matched to its version. DRE is
  empty where nothing was filed before the GM. **The table** has 「Not fixed yet」 and no longer 「CS critical」; each column has a tooltip, and 「What each figure means」 sits folded under the table.
  **Per version**, always open: a heading with the counts, the written summary of what users reported (`escapes.<platform>.json` ›
  `summaries`, with the bugs it was written from, so the page says 「2 reported since this was written」), one line on
  the critical ones; folded under it, one list of the escaped bugs with chips by who found them and by fix, and those left out. **The menus**
  can be set by anyone who reached the page, with the name typed once (`/escapes/tag` keeps `by`), on the hub too
  since 2026-12-29 (user; `can_set` is always true now). A menu whose save is refused is drawn again from what is stored (`tagEscape` clears the tab's
  key, as `fixCs` does; 2026-12-29); a refused 「Add a CS eBug」 or 「Take off the list」 redraws nothing, so the code
  typed into the form stays for another try.
- **Compare releases and open a release brief (user, 2026-12-22).** This is the default layout for Released
  versions, replacing the wide table above. Show the next GM beside the heading. Compare the seven most recent
  released versions with an option to show all. Keep the GM date, KPI, escaped total, S1+S2, unfixed S1+S2,
  DRE, crash-free D+7 and CS issues together. Scale all S1+S2 bars to the largest visible count. Rose shows
  unfixed bugs, green a recorded hotfix or later fix, and stripes an unknown fix version. Keep zero distinct
  from unavailable data. On a phone keep the version, KPI and three bug counts visible without sideways scrolling.
  The selected release starts with its breakdown under the comparison. Selecting a version opens its release
  brief in the same tab, with a version picker, the actual KPI checks and the unfixed critical bugs first
  when there are any. Both views offer reports, unfixed S1+S2 and all metrics, with links to the full lists.
  Keep the weekly CS counts separate from eBugs. Compare releases returns to the table. The address keeps
  `release`, `brief`, `detail` and `releases=all` for this product and platform independently of `ver`.
- **CS-only release briefs (user, 2026-12-23).** This updates the comparison and release brief rules above.
  Compare releases keeps the version tabs, the comparison, definitions, unassigned customer concerns and the
  open-bug trend. A version opens its brief with a left-side picker (a grid on phones). Both views offer Show
  all and Show fewer for more than seven versions. Collapsing an older release keeps it with the six newest
  in the picker. Compare releases returns to the latest seven when collapsed.
  **Inside a brief**, show only customer-service eBugs in the escape counts, critical fixes, issue list, shares
  and summary. Remove the mixed list of findings after GM. Keep DRE and the existing KPI thresholds. Reports
  shows the version's weekly issues once, with trends, ticket and review counts on separate bars using one
  scale per report, week and platform scope. Keep the previous reading when available and mark missing data.
  List CS eBugs separately. Reports opens first for a release with weekly issues, otherwise show unfixed
  S1+S2 first if present. Preserve the All metrics view and the read-only hub.
- **CS issues (user, 2026-12-23).** This is the new name for Released versions. Keep the same `tab=rel` links.
  Compare releases opens a version from its Version / GM cell. Omit the duplicate row of version buttons.
  Show one CS eBug total for all severities, separate S1 and S2 counts with fix bars on a common scale,
  and the remaining severities so the total adds up. Track fixes for both S1 and S2.
  In the release brief, show CS eBugs first, then the issues linked by the weekly email. The total opens
  the eCL list and Linked issues opens the email section. In a version's details, Show all
  and Show fewer keep the picker the same size. Older versions scroll inside it and the selection stays visible.
  **No version specified** (`issues=unversioned`) shows the weekly concerns without a release. Show each once,
  with CS highlights first, separate measures for each source and expandable details. Keep report units,
  combined platform labels and missing weeks. Remember the filters per product and platform in the address.
  The comparison's product backlog trend stays under its own disclosure.
- **Not reproduced by QA (user, 2026-12-28:** "is there a place showing problems that is a problem but cannot be
  reproduced on QA's side … if not there should be a place"**).** A customer-service eBug that eCL closed as
  `NotReproducible` is no confirmed defect, so it stays out of CS eBugs, S1 / S2, the KPI light, DRE and the written
  summary, but the customer did report it: it is listed apart. **Which version:** the same rule as a CS eBug (the
  version the customer was on, a hotfix counting for the version it followed; else the one its title names or the
  release out when the ticket was opened); one that falls on no version of the roadmap goes to the no-version list
  with the version the bug itself names. **Where:** Compare releases has a 「Not reproduced」 column after 「Unfixed
  critical」 (a count that opens the version's list; 0 where there are none; hidden with Crash-free D+7 at 760 px and
  below); a release brief › CS reports shows 「Not reproduced by QA (n)」 between 「CS eBugs」 and the weekly issues,
  only when the version has any (title, code, severity, filed, reported by, the version the eBug names when it
  differs, a neutral 「Not reproduced」 badge, no menus); All metrics has the count, always. Those on no version are a
  card at the end of **No version specified**, or under the comparison where the product has no weekly report.
  「What each figure means」 says the rule. Only `NotReproducible` counts: NAB, New feature and Cancelled are not
  problems and stay unlisted; 「HQQANeedMoreInfo」 is an open CS eBug and is counted as before. A bug a person added
  by its code stays in the counted list. Read from the status, never set on the page (`lib/quality.ts`
  `notReproduced`, `not_reproduced`, `not_reproduced_unversioned`; `scripts/quality.ts … escapes` prints them).
- **Closed as not a bug, and the CS feedback sheet (user, 2026-12-28:** "show the NAB, New feature and Cancelled CS
  eBugs too", "here's another link to bugs"**).** This adds to the entry above. **Closed as not a bug:** a CS eBug eCL
  closed as NAB, New feature, Cancelled (or proposed NAB) is listed like the not-reproduced ones, in its own list
  「Closed as not a bug (n)」 after them in the brief, each with its status as the badge, the count in All metrics, the
  ones on no roadmap version in the same card under No version specified; in no figure. **The feedback sheet**
  (`product.json` › `cs` › `feedback`: sheet id, tab gid, platforms; `lib/cs.ts` `parseFeedback`, `feedbackView`;
  `/quality.json` › `feedback`): the support team's log of customer tickets, one row per ticket with QA's verdict
  (Reproducible, Unreproducible, Account/Credit issue, HQ NMI, NAB, QA Checking, empty = not checked). Shared by link:
  the pages server reads it again once its copy is a day old (hourly check), `scripts/cs.ts <product> feedback` reads
  it now. **Kept:** day, platform (the sheet's 「Version」 column), app version (「Build」), verdict, QA's own note
  (ticket numbers and addresses cut out), eBug codes. **Never kept or shown:** the customer's words, the ticket number,
  the device, who checked it. **Which version:** the one the row names; a patch off the roadmap counts for the roadmap
  version of the same minor below it; a row whose build is no app version (an OS version, nothing) is on no version;
  tickets from before the oldest released version's GM are only counted (「n older tickets are not shown」).
  **Where:** with a sheet that has tickets in that reach, Compare releases › 「Not reproduced」 counts the tickets QA
  could not reproduce (its tooltip says which of the two it counts; without a sheet it stays the eCL count) and opens
  「Customer tickets (n)」 in the brief, placed after the eBug lists and before the weekly issues: the verdict counts on
  one line (only the ones above zero), 「QA could not reproduce n tickets」 grouped by QA's note with the most tickets
  first (tickets, first → last day, eBugs named), eight groups shown and the rest folded, then the eBugs the tickets
  name with the ones the tab does not count as CS eBugs (no CS mark in eCL, or closed as no bug) listed by code × tickets
  (add one with 「Add a CS eBug」 to count it), then when the sheet was read, its newest ticket and a link. Tickets with
  no version are a card at the end of No version specified. Tickets are in no eBug figure, the KPI or DRE.
- **Release KPIs and CS summary (user, 2026-12-24).** The severity check requires zero S1 CS eBugs, even if
  fixed. S2 stays in critical counts and fix lists. Compare D+7 crash-free users with the most recent earlier
  release with a complete reading for the same product and platform. Allow a drop of up to 0.05 percentage
  points, inclusive. Show the baseline version, reading, tolerance and minimum in the brief and tooltip.
  A missing reading leaves the check pending. Any failed check still makes the release Missed.
  On Compare releases, open the first available ticket list by default. Direct links and an explicit collapse
  (`cs_list=closed`) take precedence. Keep the No version specified ranking free of duplicate groups by default.
- **CS summary and sources (user, 2026-12-23).** Show each email's date range and totals outside individual
  versions, on Compare releases and No version specified. Email source and coverage identifies the saved
  reading. A ticket or store review count opens the corresponding issue groups for the latest reading
  (`cs_list` in the address). Include linked and unassigned groups once each, excluding older issues awaiting
  an update. Prefer the platform's own count where available and label combined counts. A version's issue
  counts lead to the matching group. Show individual anonymized summaries only where supplied. The featured
  groups may cover only part of the total. Keep customer names, contact details and ticket numbers out.
  Feature requests use the sheet's Cumulative column through the last week indicated. Keep them independent
  of the weekly email and its period filters. This replaces the sheet's earlier week and period rankings.
- **Customer support on Released versions (user, 2026-12-21).** Beside the escaped eBugs, the tab shows what the
  customer-support team's weekly report says, from `/quality.json` › `cs` (`lib/cs.ts`; readings an agent saves with
  the `cs-report` skill and `scripts/cs.ts`, kept on the pages computer, never in git). **Two blocks, between the
  version table and 「Escaped bugs and why they were missed」.** 「CS issues after release」: one line per report with
  its title, week, dates, what it counted, who read it and when, a warning when the expected week is not read, and
  the reading's note; then a folded block per version the report names (the newest open on the first visit), its
  summary the counts (「16.9.0: 2 issues, 2 raised by CS, 1 new, 1 improving」), inside one row per issue: title,
  a muted line of facts (tickets, store reviews, share, the week before, combined platforms, first reported), the
  description, then CS's status, cited eBugs and where the fix stands; at the right the tags 「Raised by CS」 (the
  support team's own call: its summary, watch or incident part), 「Fix not with users」 and how it moves (New,
  Worsening, Ongoing, Improving, Resolved, Awaiting update). 「Top customer concerns」: the concerns the report ties
  to no version: those raised by CS first, then the ranking, numbered, with count chips (Show: Top 10 by default /
  Top 15 / All; Category; Source: CS / Store reviews; each count true to the other choice), then, where the product
  has a suggestion sheet for the platform, 「Feature requests」 ranked apart by their cumulative counts
  so long-standing requests do not bury the week's problems. **The table** gains 「CS
  issues」 after 「S1+S2 escaped」: the issues tied to that version, red when CS raises one, a link that opens the
  version's block; 「CS critical」 (S1+S2 eBugs from customers), DRE and the KPI light are unchanged and count none
  of this. **Rules of the figures:** counts are the report's own, in its unit (tickets, cases, inquiries), tickets
  and store reviews never added into one figure on the page; an issue belongs to a version only when the report
  names it, never to the newest by date; an item the report does not split by platform is shown once as combined
  (「Android + iOS together, Android 43」); a week with no reading is missing, never zero; an issue the newest
  report no longer mentions is 「Awaiting update」 for eight weeks, never resolved by silence; a fix RD made and a
  fix users have are told apart. **Period:** the ranking's first chips are 「Newest week (WK50)」, 「Last 4 weeks」 and
  「Last 12 weeks」; a period sums the weeks read in it per concern, says which weeks those are (「WK48, WK50 (2 of
  4)」) and how many of them each concern appeared in, and shows a platform's own share of a combined item only when
  every week gave it. **PC, Mac and a product with no table:** on this tab the platform menu also offers the
  platforms the product has customer-support data for (`product.json` › `cs`; the Dashboard's data carries them as
  `cs`); with no eCL product name the card says no eBugs are read and shows the two blocks only. Until 2026-12-29
  this tab alone opened PowerDirector and PhotoDirector on PC and Mac and MyEdit; since then a platform whose
  Kanban is read is offered on every tab (below), so only a platform with support data and no roadmap (MyEdit Web
  on Android and iOS) is this tab's alone, and leaving the tab goes back to a platform with tables or a roadmap.
  **Corrections:** under each issue of the newest week, from any computer that has the page open and on the hub
  (user, 2026-12-29; `cs-corrections.json` keeps `by`), two menus: 「Version」 (as the report
  says / tied to no version / a version) and 「Category」; the first choice says what the report says and takes the
  correction back; a corrected issue says 「corrected here」. Kept in git
  (`library/<product>/cs-corrections.json`, also `scripts/cs.ts <product> correct`), applied to that issue in every
  week; the readings are never changed, and whether CS raised an issue is not correctable; taking the last
  correction back removes the file. **Refinements (user, 2026-12-21).** A report is 「not read yet」 by its own
  rhythm: its last period's end, plus a week, plus six days for the mail (`reportDue`), never by the calendar
  week, since the teams' weeks differ. An issue the report ties to several versions counts in each version's
  「CS issues」 and summary, and is listed in full once, under the newest of them; under the others a single row
  names it and links there (「Listed in full under 25.0.1208.0」). In a period, tickets and store reviews are summed
  and customers are not (one customer can write in two weeks): the row says 「up to 12 customers in a week (WK48)」
  and ranks by that. A report that counts every environment as one names them in its settings
  (`product.json` › `cs` › `reports` › `scope`, 「all environments」) and the page says 「All environments together」
  in place of a list of platforms.
- **AT pages and Confirm (user, 2026-12-01).** A table's conversion lives in `at/<platform>/<product>/<feature>/` at the repo root
  (moved out of the library 2026-12-04). Once its `conversion.json` exists the Dashboard lists the table under Regression (AT) as 「Waiting to be confirmed」
  while it stays under Agentic runs, where its AT cell is 「Confirm AT」 (from any computer that has the page open, and on the hub; user, 2026-12-29): the checklist is
  accepted, and the whole table leaves Agentic runs. On the Regression (AT) tab a converted feature opens its AT
  pages, a page set of its own apart from the five agentic tabs: Coverage (each chosen case: in the
  checklist, partly, left out, not ready), Checklist and AT results in that order (user, 2026-12-02: Coverage first; the
  addresses are unchanged, `/at/` is still the Checklist), with a link to the agentic Results
  (`scripts/at-page.tpl`, `/<feature>/<platform>/at/`); a converted table's agentic pages link back with
  「AT checklist ↗」 in their tab bar. Tables converted outside the skill keep the AT menu.
- **AT results, test by test (user, 2026-12-04).** The report is not embedded (ReportPortal sends `X-Frame-Options:
  DENY`); its data is read instead. At a refresh, a table whose result comes from a ReportPortal launch gets every test
  of it (its folder) with its last 9 launches of the same name, and each failure's assertion lines and the eBug codes
  its code names, read once per launch (`readTests` in `lib/at-results.ts`; at most 60 failure logs). The AT results
  tab lays them on the checklist (`Test_<section>::test_NNN` is step NNN): tiles (Pass, Fail, Not reached: skipped
  after a failure in its section, Not in the run, Flaky); Failures first, each with its step, message, cases and their
  agentic result, eBug codes, how many later steps it stopped, its last runs and its ReportPortal log, ordered likely
  regression (the agent passed a case of it) → no agentic verdict → setup step (a step of no case) → known (the agent
  failed it too, or the code names its eBug); AT against the agentic run per case (only the disagreements listed);
  Every step with a filter and search kept in the address (`?show=F|S|N|flaky&q=`); the open [AT Found] eBugs; the
  AT code. On the Dashboard a converted table's line links 「AT results」 and its Fail figure opens the failures.
- **The name goes home (user, 2026-12-07).** 「Spec Agent v2」 in the Dashboard's top bar is a link to where the
  Dashboard starts: To do, with no version filter or search, on the product and platform shown (since 2026-12-29: on
  the page of every product and platform, for everyone).
- **Dashboard (user, 2026-11-25).** The pages server's first page is the Dashboard: To do (2026-12-07, above), then two tabs, Agentic runs (tables
  waiting for their conversion to AT) and Regression (AT) (converted), then Crashes & known bugs (2026-12-10, above) and CS issues (2026-12-23, above), above them the product switch and then its platform switch (user, 2026-11-26: product first, then platform;
  PowerDirector, PhotoDirector, Promeo, MyEdit Web, MyEdit Biz (2026-12-29) · PC, Mac, Android, iOS, one with neither a table nor a roadmap dimmed (2026-12-29; one without a table until then); platforms are
  never listed together, except on To do, which lists every product and platform since 2026-12-29, above), one toolbar (Version, Sort, Search), then per product and app version
  (16.9.0, never the build or the TR, and no build number anywhere on the page) one aligned line per feature: Cases,
  Last run, Pass, Fail, Blocked (a column each), eBugs open / filed, Questions, MUI, Design, AT, and a total line.
  **Running (2026-12-04):** the last run recorded a result or stamped a device command in its `activity.log` in the
  last 20 minutes (the newest time written in the log, not the file's own time; `lib/boards.ts` `lastRun`). The latest
  run and its time are its newest `Recorded At` too, never results.csv's file time (user, 2026-12-08: a git pull sets
  every file's time, which made finished runs Running on the computer that pulled). Only a
  line that starts with an ISO time counts (2026-12-08: a note's continuation line 「40 files · Video 00:20」 parsed as
  the year 2040 and kept a finished run Running), and never a time later than now.
  **Design from a design home (2026-12-08):** a feature a design home serves (`lib/design-home.ts`) shows the home's
  design check in its Design column, Design bugs and Design tab, kept to its own and the shared screens.
  Keep it a table: no sentences of figures in a cell (the first version was 「way too messy」), every column says what
  its number is, and every figure opens the exact place behind it (Questions opens the Cases page's question panel,
  a result count opens Results on that run and result). **MUI stays out of the counts:** cases, run tallies and eBugs
  leave out MUI rows, runs and eBugs, which show only in the MUI column. **eBugs are open / filed** in three kinds
  that never overlap: functional and UX (eBugs column), MUI (MUI column), [UI] (Design column), existing tickets
  included since 2026-12-30 (*Existing eBugs in the Dashboard's eBug figures*, below); 「Refresh eBugs」 on a
  version group reads their status from eCL (this computer only, statuses only, `lib/ebug-status.ts`; reading, never
  commenting). A table is marked converted with 「Mark as AT」 on its line (from any computer that has the page open, and on the
  hub; user, 2026-12-29) or
  `node scripts/regression.ts <feature> <ios|android|pc|mac|both>` (`regression.json` in the feature folder, committed), only
  when the user says it is converted (`scripts/boards-page.tpl`, `lib/boards.ts`, `lib/regression.ts`).
  **2026-11-26:** no feature/table totals under the title and no counts on the product and platform switches or the two tabs; the
  columns are eBugs, MUI bugs, Design bugs (each open / filed, nothing else in the cell; a Design bugs figure always opens the
  table's Design tab, user 2026-12-02) and PM questions; 「Refresh
  eBugs」 works from any computer that reached the page, one read at a time per group (a second click joins the first),
  read by bug-code prefix so a group takes seconds; every feature is listed under the version the Kanban roadmap
  puts it in (`release.json` in the feature folder: per platform the version and the roadmap items it covers; written
  when a feature is added or the roadmap moves it), one the roadmap does not list goes by the version it was tested on,
  else 「Not tested yet」; a table run on another version than its group says 「on 16.9.0」 under the run date, highlighted
  when that is the newest version tested; each version's header says how many of its cases have been run on a device, of the
  cases created, written short (「Cases run 374/997」; a case with a result from any run, MUI left out; cases, never
  roadmap items), beside the version's GM date from the roadmap (`library/<product>/releases.json`).
- **Dashboard style: Signal (user, 2026-12-02; replaces the Vercel / Geist style of 2026-11-27).** The Dashboard
  follows the Signal rules listed at the top of `scripts/boards-page.tpl`, chosen from a comparison of four looks:
  warm greys, one green accent meaning progress (selected tab, cases-run gauge, the pass share of each bar, Next GM),
  DM Sans with tabular figures (no monospace face) centred in their columns, as are the column heads and band labels
  (user, 2026-12-02: right-aligned figures crowded the dividers), 18px card corners and fully round badges, tints and chips. Each
  feature has a thin result bar under its name (pass · fail · blocked · not run, or skipped on Regression (AT)), with
  its legend once under the toolbar; PM questions are a chip filled only when something waits. The layout stays: top
  bar `Spec Agent v2 / product / platform` (two menus), underline tabs, one section and card per version with its gauge,
  the grouped table below. All of it is the repo's own CSS: nothing (stylesheet, script, font, icon) is loaded from a
  third party, and DM Sans is only named (a computer without it shows its system font). Other pages keep the shared
  palette. The interface rules kept from 2026-11-27: 4px grid, keyboard tabs, 24px / 44px touch targets, 16px fields
  on a phone, visible labels over hover tips, the view in the address, undo instead of a confirm box.
  **Rollback** — the Geist look is `scripts/boards-page.tpl` in the commit before this entry (`git log -S "Dashboard
  style: Signal" -- scripts/PAGES.md`); keep the grouped table and the rose / apricot colours when restoring it.
- **Grouped table (user, 2026-12-02).** The Dashboard's column heads sit under bands with a divider before each later
  band down the card: Agentic runs 「Results」 (Cases, Pass, Fail, Blocked) · 「Bugs · open / filed」 (eBugs, MUI bugs,
  Design bugs, whose own heads then drop 「open / filed」) · 「Follow-up」 (PM questions, AT); Regression (AT) one band
  over the build's figures, then [AT Found] eBugs and Report after a divider. Pass, Fail and Blocked figures above 0 sit on a green /
  rose / apricot tint (Pass added by the user, 2026-12-02, so the three results read as one set). Below 1060px the bands and dividers go and each figure keeps its label (`BANDS`, `headLine` in
  `scripts/boards-page.tpl`; chosen from a layout study's 「Grouped table」).
- **Dashboard colours: rose and apricot (user, 2026-12-02).** The Dashboard's alarm colours are a softer pair: rose for
  failures and open bugs, apricot for blocked and drafts, each with its own pale tint behind Fail and Blocked figures (Pass on the accent's green tint),
  in light and dark (the exact values are in the 「Colour」 line at the top of `scripts/boards-page.tpl`). This replaces
  the harsher red and lemon amber; green is the Signal accent (above), blue only the Running badge and focus ring.
- **Every dropdown opens on hover (user, 2026-12-02; first the product and platform switches, then every page).**
  With a mouse, resting the pointer on any dropdown opens its list at once (option groups as headings, the chosen one
  marked, unavailable ones dimmed, e.g. a platform with no table and no roadmap) and one click chooses. One shared script does it for
  every native `<select>` on every page, drawn later too: `scripts/hover-menu.js.tpl`, added by `lib/page-shared.ts`
  and inlined by `ebug-review.ts`; its look uses each page's own tokens. The select stays for keyboard, touch and
  screen readers. No page builds its own hover list (`page-checks.md`).
- **eBug review: what the browser keeps (2026-12-29).** The eBug review page keeps in this browser's localStorage
  (key `ebug-review-<product>-<feature>-<platform>-<batch>-v2`) only the fields the reviewer changed, each beside the
  proposal it was changed from; a page nobody touched stores no choice. On a page built again (`ebug-review.ts` run
  again after the drafts changed), per field: where the proposal is the same, the reviewer's value stays; where the
  proposal changed and the reviewer had changed that field too, the new proposal is shown and a notice on the card
  (above the batch fields for account, tag, TRCode and method) says what it was, what it is now and what the reviewer
  chose, with 「Use my choice」 and 「Keep the new proposal」; the notice stays over reloads until one is pressed or the
  field is set again. A reviewer's value equal to the new proposal needs no notice, and 「Reset to proposal」 clears
  the cards' notices too. A translation doubt keeps its decision while its language, screen, English, app text and
  better wording are the same; once reworded it is to be decided again, with the earlier decision named in its cell.
  State kept before 2026-12-29 (key `…-v1`) held every control from the first render, so a choice could not be told
  from a proposal: only its notes and translation decisions are taken; its other values that differ from the page's
  proposals are listed once in a notice (OK dismisses) and never applied; one that names a card the page no longer has is
  dropped. The page's sentences are English only (it
  has no `T()` table), the new notices too.
- **Dashboard columns, AT states and the AT tab (user, 2026-11-27).** Cases is its own column on Agentic runs (not under
  the feature's name); a visit without a view in its address lands on PowerDirector · Android. **The Version menu is remembered per
  product, platform and tab (user, 2026-12-28):** each browser keeps its own choice for every one (PowerDirector
  Android left on 「Next 2 GMs」 leaves PowerDirector iOS on 「Next GM」; To do, Agentic runs and Regression (AT) each
  keep theirs, so a choice one tab does not offer is not lost by passing through it). Arriving on a product, platform
  or tab from a menu, a tab, the name in the top bar or a link with no `ver=` shows what the browser remembers for
  it, else the default; a `ver=` in the address wins for that visit. Only a choice the reader makes is remembered (the
  Version menu, a link on the page that names a version): never a `ver=` merely opened or gone back to. A browser
  that refuses the storage keeps the choices until the page is closed. It is this browser's localStorage
  (`spec-agent-v2-dash`: the tab, and `vers` by `<product>/<platform>/<tab>`; a default has no entry), never a cookie
  or the server, so it follows the browser and the address it opened the pages at; Settings › 「Forget remembered
  views」 clears it. The tab stays one for the whole Dashboard. Each table's AT menu is
  Waiting, Mark as AT or **Not AT-capable** (stays on Agentic runs; `regression.json` `"state": "na"`, `regression.ts
  … --na`). Regression (AT) lists one line per table with its latest completed Jenkins build: Tests, Pass, Fail,
  Blocked, Skipped, [AT Found] eBugs (this run / open: filed since the latest build started, of every one still open; eCL Short Descriptions tagged `[AT Found]`, or `[AT]`; user, 2026-12-02; no PM column), and the build's own
  report last (Allure, ReportPortal, else JUnit). The job is `at.json` in the feature folder (「Link Jenkins job」 or
  `regression.ts … --jenkins <job URL>`); keys stay in `config/at-credentials.json` (git-ignored, user 2026-11-27: copy `config/at-credentials.example.json`; `~/.spec-agent-v2/` still read) (`lib/at-results.ts`).
  **Allure suites (user, 2026-12-18; PhotoDirector Android, `PHD_Android_SFT`):** a suite job that publishes an Allure
  report on Jenkins and nothing else is read from that report (`product.json` › `at`: `"jenkins"`, `"source":
  "allure"`; a build that lists no Allure action is still asked for the report before its console counts). Each
  Allure suite the entry names (`suites[].allure_suite`) is a line of its own, 「<job> › <Allure suite>」, counted from
  the report's suite tree; a sub-suite (one scenario file's id) is a folder, as a ReportPortal folder is. A converted
  table links itself to the sub-suite its one scenario file names (`@allure.sub_suite`) and is counted by its own
  stories (its checklist's scenarios): where its blocks were merged into a file the team already had, only those
  stories are its figures and the rest stay on the suite's line; until one of them is in the latest build it stays
  「Not run yet」. Its AT results page reads each test from the report (class and method, message, the report's
  history) and lays it on the checklist by story and title: in a scenario suite a step with a title is a test, the
  action steps before it run inside it. The job's [AT Found] eBugs are counted on its first suite line only.
  **Core AT suite (user, 2026-11-27):** the automated cases the spec agent v2 did not create are one line, named after its
  job, from the product's suite job (`product.json` › `at`; PDR Android: `PDR_Android_SFT`). **SFT only, a section of
  its own (user, 2026-12-03):** the suite shows SFT results alone (no BFT or other jobs) in a 「Core AT suite」 section
  above the versions, in no version and shown whatever version is chosen; its line says the version its build tested
  (「on 16.9.0」). Its figures and report are the build's ReportPortal launch
  (`http://192.168.17.37:9090`, project pdra, launch 「SFT」), else the console's pytest summary. A converted feature
  whose tests sit in the suite is linked to its top-level folder (`regression.ts <feature> android --folder
  <folder>`, or 「Link AT results」), and its row is that folder of the same launch. **Linked by itself (user,
  2026-12-04):** a converted table with no link is linked at the next refresh when its AT code's one tests folder
  (`at/<platform>/<product>/<feature>/code/tests/<folder>`) is a folder of that launch by exactly that name; unlinking keeps it off (`"auto": false`). **The suite row holds only the
  cases not created by the spec agent v2 (user, 2026-11-27):** a converted table's linked folder leaves its figures. Folders
  are not spec agent v2 features by name: `ai_video_upscaler` is AI Video Upscaler, not Video Enhance (KP-138).
- **Settings: this computer and this browser (user, 2026-11-27).** The Settings page keeps this computer's settings
  (the fixed 6.25× seat, stated as a fact since 2026-12-10) apart from this browser's, which apply at once from any computer: Appearance
  (System / Light / Dark on every page, `lib/page-shared.ts` sets it before the page draws), Language, the name signed
  under question answers, and 「Forget remembered views」 (never the language, theme, name or unsaved answers).
  **Rollback** — when the user asks to roll the Dashboard back: the earlier look is `scripts/boards-page.tpl` at commit
  `07e93e8` (`git show 07e93e8:scripts/boards-page.tpl`); restore that file, carry over any data columns added since,
  and remove this entry.
- **Dashboard versions and results (user, 2026-11-27).** Pass, Fail and Blocked count each case at its newest result
  from any run (R1 pass, pass, fail; R2 re-runs 2 and 3 as fail, blocked → 1 / 1 / 1), opening Results' 「Latest
  results」 (`boards.ts latestTally`, `results-page.ts`). **A run going now counts from zero (user, 2026-12-17):** while a
  table's last run is Running, its Pass, Fail and Blocked, the bar under its name and the group's total show that run's
  own results as recorded, 0 0 0 when it starts and rising as it records, the same figures Progress shows (user,
  2026-12-18: no Fail follows its eBugs while the run goes; that rule counts again when it has stopped), each count opening
  Results on that run; the page reads them again every 10 seconds while any run is Running, as Progress does. When
  the run is no longer Running the newest results from any run come back (`latestTally` › `only`, `running` in
  `/boards.json`, `shown` in `boards-page.tpl`). **A Fail follows its eBugs (user, 2026-12-16):** 「Refresh
  eBugs」 lowered the open eBugs but left the Fail count, so a version read as few bugs with many failures. A case whose
  newest result is Fail and whose linked eBugs are all finished in eCL is counted by what eCL says, on the Dashboard,
  in To do and on Results › Latest results alike, without touching results.csv: all Close (fix verified) → Pass; all
  finished with one ruled not a bug (NAB, Cancelled, CreatorClose, Not reproducible, or the eBug review's ruling) →
  Pass too, and a finished eBug that leaves the problem in the app (Won't fix, Postpone, External issue) keeps the case
  Fail (user, 2026-12-17: 「NAB should be pass, postpone and won't fix are fail」; until then ruled cases were counted
  apart and Pass + Fail + Blocked fell short of Cases); the Pass figure's hover says how many. Still Fail: an eBug open or not read,
  no eBug linked, or a failure recorded after eCL closed the bug as fixed or not reproducible (its CloseTime, kept
  with the status: the bug came back, or it is another problem; a ruling stands whenever it was made). The links are
  every way the batches name a case's eBug (user, same day: 「I thought that I have asked for all failed cases to be
  linked to a bug」; they were, the reader knew two forms of six): the Report step of an entry filed, filed under a
  「Filed as / by」 line or left unfiled as a repeat of an existing ticket (`filed_bugcodes.json` › `dispositions`),
  a draft's summary-table row, and dedupe.txt's three forms. **The eBug review's rulings count too (user, same
  day):** an entry's disposition 「已修正（重驗）」 → Pass (for a failure recorded no later than that batch's day);
  「不開單（使用者 / 審核者裁示…）」, 「撤回」, a WITHDRAWN entry, or a summary-table row that says the question was
  determined or 「not a defect / not an eBug」 → Pass, like NAB (user, 2026-12-17); an entry on hold, or drafted with no eBug
  and no ruling, keeps its cases Fail (these are the real 「Fail with no eBug」). Blocked stays Blocked: nobody has seen it pass. A
  run's own view on Results always shows what the run recorded. 「Refresh eBugs」 reads the existing tickets the cases
  are linked to as well as the ones the tables filed (`lib/closed-bugs.ts`). Versions follow the roadmap's GM dates: the next version before
  its GM on top, with its roadmap items that no table covers (`releases.json` › `items`, read from the Kanban sheet),
  then later ones, then versions past GM, folded to one line; every version folds from its heading (per browser).
  **Next GMs and folding (user, 2026-12-02):** versions run newest first (upcoming ones with the furthest GM on top,
  then past ones). **Next GM by default (user, 2026-12-07; replaces 2026-12-02's 「All versions」 default):** Agentic
  runs opens on the Version menu's 「Next GM」 (`ver=` empty): the next GM, open, with its roadmap items and even with no
  table yet, and the versions past their GM (and 「Not tested yet」) folded under it; later versions show only when the
  menu adds them: 「Next 2 GMs」… (`ver=next2`) the roadmap's next 2… versions, each open, or 「All versions」
  (`ver=all`) every one. The next N carry no count; a search looks in every version whatever the menu shows. Regression
  (AT) offers no 「Next N」 and shows every version. **Each product and platform is its own (user, 2026-12-07):** its
  next GM, versions and items come only from its own platform's rows of `releases.json` and its own tables'
  `release.json` entry, never from another platform of the product or another product.
  Every version but the next GM starts folded (the next N chosen from the menu start open); **on Regression (AT) the version that GM'd last starts open instead
  (user, 2026-12-03)**, marked 「Latest GM」: the next GM's tables reach AT only once it has GM'd and they are converted; one opened or folded from its heading stays so in that browser, and a
  version chosen alone or holding a search's matches opens unless folded by hand. The next GM moves on by itself the
  day after its GM date, from `releases.json`.
  **Roadmap read from Kanban (user, 2026-12-02):** `releases.json` (GM dates and items) is no longer a hand-made snapshot:
  the pages server reads the sheet's CSV export (no sign-in) every 6 hours (`lib/roadmap.ts`, `product.json` › `roadmap`)
  and moves each feature's `release.json` to where the sheet now lists its items; `node scripts/roadmap.ts all fetch`
  reads it at once. The note under the toolbar links the sheet and says when this computer read it, in apricot when the
  read failed or is over a day old. **Reload (user, 2026-12-03):** a small round button beside the link reads the sheet
  now (`POST /roadmap/refresh`, any computer that reached the page) and redraws. **iOS and Android apart (user,
  2026-12-03):** a sheet row with only an OS (「iOS」, no GM date, no version) starts a block of that OS not scheduled
  yet, whose items are left out instead of joining the release above it; an item with its own OS goes only to that OS's
  release; a version listed again with no items keeps its GM date (`lib/roadmap.ts`, `scripts/test/roadmap.test.ts`).
  **Kept apart from every version (user, 2026-12-29):** a table that belongs to no roadmap item (PHD event tracking,
  tested on every build) has `{ "standalone": true, "note": "…" }` as its platform's entry in `release.json`. Agentic
  runs and Regression (AT) list it in 「Not tied to a version / 不歸屬任何版本」, a section above the versions shown
  whatever version is chosen (a search still filters it), never under the version its runs or TR name, and not in the
  Version menu; To do gives it its own card, shown whatever version is chosen, its steps as Do now / Plan (no GM); `autoLink` leaves the entry alone and the link check asks no version of
  it (`lib/boards.ts` › `standalone`).
  **The other products' Kanbans (user, 2026-12-29:** 「for the dashboard for the other features」, with the workbooks
  of 「PDR / PHD PC」, 「MyEdit / BIz」 and 「Promeo PC」**).** The roadmap of PowerDirector and PhotoDirector on PC and
  Mac, of MyEdit Web, of MyEdit Biz (a product of its own, `myedit-biz`) and of Promeo on PC is read the same way as
  the mobile one, each from its own tab. **Several tabs for one product:** `product.json` › `roadmap.sources` lists
  more tabs, each `{ sheet_id, tab, gid, platforms, stop? }`; a tab gives only the platforms it names and the first
  tab (the `roadmap` object itself) the ones no other tab names, so PowerDirector is PDRM Roadmap for iOS and
  Android, 「PDR PC」 for PC and 「PDR Mac」 for Mac, and PhotoDirector's one 「PhD PC_Mac」 tab gives PC and Mac by its
  OS column. All of them are written into the product's one `releases.json` (it lists the tabs under `sources`). A
  tab that cannot be read, or that gives no release at all, changes nothing for its platforms: their rows stay as
  stored, the note under the toolbar says 「not read」 on those platforms only, and the read is tried again after an
  hour. **A web product** has no OS column: every release is listed under each platform its tab names (MyEdit Web
  and MyEdit Biz: PC and Mac, where the web is used; a line of `product.json` to change). For a product read from
  one tab, `platforms` on the `roadmap` object itself says so (without it a lone tab is every platform's). The two
  lists are the same rows twice, and Skip is per platform: an item skipped on PC stays listed on Mac. **How the other layouts
  are read** (`lib/roadmap.ts`): heads by their names (「GM」, 「FCS」, 「Ver. Effort」, 「Type」, 「Pr.」, 「Features/Tasks」
  beside the mobile ones); a day as m/d/yy or yyyy/m/d; a version beside its month (「Jul. (25.0.7)」), two parts
  padded to three as on mobile (Promeo 「8.26」 is 8.26.0, MyEdit 「v6.1」 is 6.1.0), a fourth part kept (25.0.10.4);
  a release row may carry its first item; an item that names its own OS and version goes to that release (PC rows
  listed under a Mac release at the end of the PhotoDirector tab) or, when no dated row gives that release, nowhere;
  in a tab with no OS column a row with no description and no category that has text where a release's date goes,
  or in a first column the reader does not read (「Backlog」, 「2027 Q3」, 「TBD … Q4~」), ends the scheduled part, as a
  stop label does; a stop label is the whole cell as on mobile, and one written with a closing `*` in
  `product.json` also ends at a label that goes on (「這是分隔線 ----> …」 on the PowerDirector desktop tabs).
  **Left out, as on mobile:** a dated row with no version number, with the items under it (the desktop tabs'
  server-side model and content updates, which name no OS either; 「Aug.」, 「Dec.」 on PDR Mac; MyEdit's drops
  between two monthly versions and 「v5.5.x」); nothing is guessed for them, and they never join the release above.
  No page shows them: `roadmap.ts … fetch` names the ones dated today or later (「left out, no version number on
  the sheet」). A version listed twice is one release with the later day (Promeo
  「8.29」 on two days). **FCS where there is no GM date:** a release whose sheet gives no GM day takes its FCS day,
  `releases.json` marks it `gm_from: "fcs"`, and the page labels that date 「FCS」 instead of 「GM」 (every Promeo
  release: its tab has FCS dates only; a desktop patch whose GM cell is 「-」). The To do cards still say 「GM」: no
  platform with a summary has such a release. **Not read:** the workbooks'
  other tabs (MyEdit App Kanban, whose 2027 rows repeat old version numbers; Promeo's iOS and Android Kanbans,
  which give no version since 2025; AIPC, AudioDirector, the engine and SEO lists).
  A tab that still gives one of its platforms and no longer any release of the other counts as not read for that
  one (`no release of mac in the tab any more`), so stored rows are never dropped unsaid.
  **A product or platform with only a roadmap (the same day):** it has no table, so it was dimmed; it is now
  offered in both menus whenever `releases.json` has rows for it (the server lists a product with a roadmap and no
  feature folder after the others, `listBoards`); the tab stays the one the reader is on, and Agentic runs shows
  the next GM open with its roadmap items listed 「No table yet」 (Skip works). The toolbar there has the search and the Version menu, no Sort: 「Next N
  GMs」 opens N versions, 「All versions」 lists every version still before its date, the next one open and the later
  ones folded, and a search looks in all of them whatever the menu shows. The line under the toolbar says 「No
  Promeo PC table yet: 1 roadmap version listed」; with nothing to list the box says 「No roadmap item matches.」 or
  「… and no coming version on its roadmap.」, never that tables are converted or waiting. Regression (AT) says 「No
  … table yet: its roadmap is under Agentic runs.」; Crashes & known bugs and CS issues say what is not set up (no crash reading, no eCL product name)
  and show what there is, CS issues as before; Wishlist works. **No To do card:** under way still needs a table or
  a draft, so a roadmap-only platform has no summary, no card and is never due. **The platform chosen stays the
  reader's:** a product that lacks it shows the platform it has (Promeo from Android: PC) without changing the
  choice, so the next product is on Android again and not on its PC roadmap; a platform picked in the menu, named
  by a link or by the address is a choice, and while the page shows a platform it fell to the address carries the
  choice as `want=`, so a reload, Back or a copied link keeps it (`PICK` in `boards-page.tpl`). **FCS on the page:** the date beside a
  version on Agentic runs and Regression, the CS issues picker, brief and 「Next GM」 chip and the eBug report's
  「current」 line say 「FCS」 for such a release, with the tooltip 「FCS date on the Kanban roadmap: the sheet gives
  this release no GM date」 (`gmWord`); the 「Next GM」 badge and menu keep their words. **The note under the
  toolbar** links the tab of the platform shown and says 「not read」 only where that platform's tab failed
  (`roadmap.by`, `roadmap-checked.json` › `errors`); its button posts the product and the platform, the server
  reads every tab of the product and answers 502 with the tab's reason when that platform's tab could not be read.
  The page's data leaves out the items of releases already past their date, which no tab lists (`forPage` in
  `pages.ts`). (`lib/roadmap.ts` `sourcesOf`, `readSources`, `updateRoadmap`; `lib/boards.ts` `roadmapInfo`,
  `listBoards`; `scripts/test/roadmap.test.ts`, `scripts/test/pages.test.ts`).
  **Links checked (user, 2026-12-09):** every table with a `cases.csv` needs its platform's entry in `release.json`
  (each platform its own: its own roadmap's titles, never the other platform's), and `node scripts/roadmap.ts
  <product|all> links` (`lib/roadmap-links.ts`) lists what would misplace one: no entry (with the item of that
  platform's roadmap that fits), an item the roadmap does not have (with the closest one), items split over versions,
  and a build tested for an earlier version still before its GM than the one linked (link that version's item: the
  Dashboard then lists the table where its build is). A platform whose roadmap has no item for the feature keeps a
  version, no items and a `note` saying why. Every roadmap read prints the same list, and `check.ts` warns on the table
  it checks. An item the sheet rewrote is followed when one item alone shares at least three words and 3/4 of the
  shorter title (`findItem`).
  **Linked by the scripts (user, 2026-12-22):** a table or first draft with no entry gets one from `autoLink`
  (`new-draft.ts`, Save, every roadmap read) when the match is sure: the items its Jira tickets are named after, else
  the items holding every telling word of the feature's folder name; items that differ only in a bracket
  (「… (Portrait)」, 「… (Landscape)」) are one feature. An entry that is there is never changed by it. `links` lists
  first drafts too.
  An empty figure is 「–」 when it never had a value and 0 when it had one and is now none (questions all settled: 0).
- **Existing eBugs in the Dashboard's eBug figures (a tester's wish, 2026-12-30).** A Mac run of 89 cases had 7
  Fail, all on 3 tickets that were already in eCL and still open; nothing new was filed, and Agentic runs showed 「–」
  under eBugs while Results listed the three: the figures counted only what the table's own runs filed
  (`filed_bugcodes.json`). **What is counted.** `bugCounts` (`lib/boards.ts`) gives per kind `filed` and `open` as
  before, and `known` / `known_open`: the existing tickets the table's results are linked to and its runs did not
  file (`knownBugs`), read from the same links a Fail follows and Results shows (`lib/closed-bugs.ts` `linkedCases`:
  the batches' dedupe.txt, draft tables and dispositions, `case-bugs.json`). One per BugCode, however many cases or
  batches name it; a ticket the table filed (or its design home filed for its screens) is never existing. The kinds
  still never overlap: a ticket only MUI rows are linked to is an MUI bug, one only a Design item names (the design
  check's 「already filed」) is a Design bug, every other one is in the eBugs column; an existing ticket's title is
  not read. One eCL was never asked about counts as open until 「Refresh eBugs」 reads it (the button already read
  the linked tickets; a group whose tables hold only existing tickets now shows it, and 「not read from eCL yet」
  until then). **What is shown.** A pair is open / all tickets, new and existing; where a table has existing ones,
  two short lines under the pair say 「n new」 and 「n existing」 (`bugNew`; below 1060px they follow the pair as
  「n new + n existing」), and the hover
  gives both with their open counts. A table with none reads exactly as before. The wish's run reads 7 Fail and
  3 / 3 with 「0 new, 3 existing」. **Totals.** A group's total and the To do facts count a ticket once over their
  tables (`sumBugs`, in `lib/boards.ts` and the page; each kind carries its `list` of `[code, existing, open]`): one
  a table filed and another is linked to is filed. **To do.** A table's facts carry `known` and `known_open` where
  there are some, a version `existing_bugs` (`linked`, `open`), and a version's 「Open eBugs」 adds the open ones; no
  list is saved in a summary. A summary saved before this is not out of date for it alone (`existing_counted`,
  `isStale`); one saved since goes out of date when an existing ticket is linked or closed
  (`scripts/test/existing-bugs.test.ts`).
- **A Blocked case and the eBug it is blocked behind (a tester's wish, 2026-12-31).** One missing control gave a Mac
  run 1 Fail and 2 Blocked, all on one existing ticket; only the Fail showed it, since Results gave eBugs to failed
  cases alone. **Results** now gives a Blocked case its eBugs from the same links as a Fail's (a draft entry's Report
  step names blocked rows in brackets, `TC-044 (TC-045, TC-102)`; a `dedupe.txt` line or `ebugs/case-bugs.json`
  names them like any row; a code in the recorded reason shows as 「named in the result」). Its Problem block reads
  「Blocked because」 (the reason written for it, else the first sentence recorded) then 「Blocked behind」, one line
  per eBug. A Blocked row the run log put down to something else (`test-data`, `observability`, `question`,
  `spec-addition`) is not waiting on an eBug: the table's links for it are an earlier failure's, so only a code its
  own reason names is shown (29 of the 65 linked Blocked rows in the library that day). **Status.** Every eBug line,
  a Fail's too, ends with a tag of what eCL said at the last 「Refresh eBugs」 (else its status when the table filed
  it, else 「status not read」): red while the case waits on it, green once a fix is there (RDResolved, BuildResolved,
  TRCreated, Close), muted when it ended with no fix (`lib/closed-bugs.ts` `bugState`). **Filter.** An 「eBug」 menu
  beside Evidence, shown when the run has a linked eBug: every ticket by where it stands (fixed, waiting, ended with
  no fix) with its status and how many failed and blocked cases wait on it, and first 「To check again: eBug fixed」,
  the failed and blocked cases whose eBugs are none of them waiting and at least one fixed; such a case says so in
  its Problem block and carries a 「check again」 tag. One whose tickets all ended with no fix is not listed: nothing
  changed in the app, so it needs a ruling, not a run. The choice is kept in the address (`ebug=<code>` or
  `ebug=retest`). A Blocked case stays Blocked whatever its eBugs say: nobody has seen it pass. **Count.** The
  Dashboard's eBug figures already took every link, so a ticket that failed and blocked rows name counts once (above);
  a code only named in a reason is in no figure, as for a Fail (`scripts/results-page.ts` header,
  `scripts/test/blocked-bugs.test.ts`).
- **UI diff and Observation; other results; unreviewed tables (user, 2026-12-30, after a colleague's feedback).** A
  desktop run recorded outside the run log held 「UI Difference」 on 12 and 「Observation」 on 8 of its 76 cases, and its
  table had not been saved: the Dashboard showed nothing for it, and Results gave those 20 no chip. The user made the
  two words results of the log (`scripts/lib/results.ts`: a UI Difference behaves like a Fail, an Observation like
  a Pass with a note) and chose columns for them. **Columns.** Agentic runs' Results band is Cases, Pass, Fail,
  **UI diff**, **Observation**, Blocked (six columns under one band); each figure opens Results on that result, a
  figure above 0 sits on its tint (orchid `--ui` for UI diff, teal `--obs` for Observation), the bar under a name
  has a share for each in the same order, and the legend names them. A UI Difference follows its eBugs as a Fail
  does (`latestTally`: closed or ruled not a bug → Pass). The group's total adds them; the To do cards name them
  only where there are some. The eleven tracks of `.line` are `minmax()` so the line is as narrow as the nine were
  at 1061 px. **On Results, Progress and Coverage** the two have their own colour from the shared palette
  (`--uidiff`, `--obs`); on Results a UI Difference counts under 「Needs attention」, shows its Problem block and its
  eBugs and is in the 「with no eBug」 filter, and an Observation does none of that. **Other results.** A newest result
  that is none of the five the columns count (Inconclusive, or a word of a results.csv written outside the log) is
  in `latestTally` › `other` and `others` (by word). The Dashboard says it under the table's name, in the line of
  facts: 「2 other results」, a link to Results' `res=other`, with each word's count on hover; the bar's label names
  them apart from 「not run」. On Results such a word has a chip, a share of the bar and a filter after the log's
  own, in the colour of Inconclusive, with a hover that says it is not one of the log's words, and counts under
  「Needs attention」; 「Other」 is drawn when the address asks for it or when it groups more than one word.
  **Unreviewed tables.** A table with no approved version and a run shows that run's results against its newest
  draft's rows (`draft_results`, `draft_cases` in `/boards.json`; never in `latest`): its figures in the muted
  colour, an apricot 「Unreviewed table」 badge beside the draft link, and nothing of it in the group's total, the To
  do figures or a version's header. Results reads the same draft for its case text and 「Latest results」 and says
  「Table not reviewed yet (draft …)」 in the line under the run. Once the table is saved the approved rows count as
  before and a later draft is never read for results (`lib/boards.ts` › `latestTally`, `draftCases`;
  `boards-page.tpl` › `COLS`, `subLine`, `tableLine`, `resultBar`; `results-page.ts` › `draftOf`;
  `results-page.tpl` › `RES`, `shownRes`).
- **Design tab: filed eBugs where they came from (user, 2026-12-02).** Like Results shows a failed case's eBugs, each
  Design item shows the eBug it became once its batch is filed (「Filed as DRA…」, or 「Already filed as」 the ticket it was
  left off for), linked to eCL, and each screen card counts its eBugs; read from the batch's files by
  `lib/design-ebugs.ts`, nothing recorded by hand. The [UI] eBugs filed from spec agent v2 runs instead are one folded list
  below the usage box (status, title, cases opening Results), so the Dashboard's Design bugs figure, which opens the
  Design tab, finds all of them there.
- **Design Save never drops a line silently (2026-12-29).** The page's Save runs `design.ts decide|scope --strict`: a
  line that cannot be read or applied to this table's own plan fails the whole save, nothing is written, the page
  shows the server's `skipped:` lines under 「Could not save」 and keeps the reader's choices. A screen only the twin
  platform's plan lacks is saved for this platform and named in a notice before the reload (`skipped` in the answer
  of `apply/scope`). Run by hand without `--strict`, a line left out stays a note beside the rest.
- **Design item ids are not one word (2026-12-29).** `extra:<label>` and `unspecced:<label>` carry the app's own text
  (spaces, colons, `|`, even a verdict word); `design.ts decide` takes as the id the longest one the screen has in
  compare.json or findings.json that is followed by `: <verdict>`, and the page splits its `run|screen|id` key on the
  first two bars only.
- **A reason needs a verdict (2026-12-29).** On the Design comparison a reason is kept only while the item's verdict
  is bug, OK or N/A; going back to a question or unreviewed item drops it, so Save counts only what can be saved.
  An item that has a saved reason shows its field whatever the verdict: what is typed there before a verdict is
  pressed is kept in this browser, not counted and not sent, and a Save of other decisions leaves it (`decSends`).
- **Results: one run menu, two tool rows (user, 2026-12-03).** The run is one dropdown (「Latest results」, then every
  run newest first with its date and size), not a card per run: with seven runs the cards had grown to two rows. A
  page opened with no run named shows Latest results, whose line names the runs its results come from (「from R5」).
  The tools are two rows: the result chips with the count and Compact list, then Segment, Disposition, Evidence (one
  choice: any, with screenshots, with an eBug, failed with no eBug; the old `shots=1`, `bugs=1`, `nobug=1` links
  still work) and the search. **A feature's name on the Dashboard** opens the tab it was last seen on, and on
  Results always Latest results with nothing filtered (`?run=latest&res=all`): it had reopened a filter an eBugs
  figure left in the browser tab.
- **Results say the problem (user, 2026-11-25).** A failed case opens with a highlighted Problem block across the card
  (each eBug's title and ticket, else the first sentence recorded), and 「What happened」, the run's own record one line
  per step, is highlighted too; a Fail's recorded text starts with the problem sentence (`run.md` step 2,
  `scripts/results-page.ts`).
- **eBugs on Results (user, 2026-11-04).** A failed case on the Results page links its eBugs (filed from the run,
  the existing ticket it repeats, or named in the result) to eCL (`scripts/results-page.ts` header); a Blocked case links the
  eBug it is blocked behind since 2026-12-31 (*A Blocked case and the eBug it is blocked behind*).
- **Live pages (user, 2026-10-28).** `scripts/pages.ts` serves Cases, Progress, Results, Coverage and Design with one
  shared tab bar holding the only language switch. `+ Add case` takes free text; the agent turns open notes into rows
  (`SKILL.md` step 4, New-case notes). No new tabs without asking (user, 2026-11-04: keep the pages few and readable);
  a table's Open questions sit on Cases above the table with answer boxes, applied as rulings (`SKILL.md` step 4,
  Question answers). PM questions show their local Knowledge Center delivery state or verified question number
  here (2026-12-22). A page load or Save never sends a question to Knowledge Center.
  **Anyone who has the page open may save an answer (user, 2026-12-28)**, from another computer and on the hub; and since
  2026-12-29 (user: 「save should be made to work on any computer like the pm question save, same for other buttons」)
  the table's Save too, like every other write a page makes (*Saves from any computer and on the hub*, below). A saved answer is read as text with an **Edit** button
  (the box returns with Cancel; saved empty, the answer is removed; an applied answer that is changed is open again).
  An edit started from an answer somebody else has changed since is not written: the page says so and keeps the text.
  On the hub an answer goes to the hub's state folder (`answers/<product>/<feature>.json`), never into the pushed
  `library/`; every reader merges the two by the time saved (`lib/questions.ts`), and working computers fetch the
  hub's from `GET /__answers` (`lib/hub.ts` fetchHubAnswers). A hub with a passcode does not give them to a computer
  that has not signed in.
  Open pages update only when what they show changed (user, 2026-11-05): Progress, Results, Coverage and
  Design redraw in place, patching only what differs; Cases offers a Reload button (`scripts/pages.ts` header).
  **The server starts again by itself (user, 2026-12-18).** A running server holds `pages.ts` and every lib file it
  imports in memory (32 files; `importClosure`), so a change to any of them needs a new process: the first process of
  a start only keeps the server running (`lib/supervise.ts`), the server ends with code 75 once no Save, other
  change, roadmap or eCL read or pull is under way (2 minutes at most), and the next one takes over the same port and
  handed-over run plans, so open pages find it again within seconds and nobody signs in again.
  New code that does not start is said once and tried again (after 3 s, then every 30 s). Only a change to
  `lib/supervise.ts` needs Ctrl+C and a new start; `SPEC_AGENT_V2_SUPERVISED=0` runs one plain process as before.
  **The Dashboard updates by itself (user, 2026-12-18).** It listens to the server's stamps like the table pages
  (`cbLive`; from another computer `/__stamp` is asked every 3 s): `dash` moves with the library, the repo's `at/`
  folder and the readings in the state folder (eBug statuses, AT results, TR versions, To do summaries), `crash` and
  `quality` with what the last two tabs fetch, read again only for the tab that is open. On a new `dash` it asks
  `/boards.json?v=<its version>` (204 while the list is the same) and redraws inside `cbQuiet`, so only the nodes
  that differ are touched and focus, selection, a typed comment, folds and the search stay; version sections and
  feature rows carry ids (`s-…`, `r-…`) so they are kept as nodes, and the first row in view is put back where it was
  when rows came or went above it (`redraw` in `boards-page.tpl`); an open hover menu is waited for. The patcher
  reads a textarea's new text before it moves the new nodes in, so a box drawn empty keeps what was typed into it
  (2026-12-29, `QUIET_JS` in `pages.ts`). A hidden tab
  asks for nothing and catches up when shown. The 10 s read while a run is going stays. **One build for everyone:**
  the lists are built once and kept until `dash` moves, at most 10 s while a run is going and a minute otherwise
  (a run going quiet, the day turning over), never while a page is writing a change (`boardsLists` in `pages.ts`):
  about 130 ms per view became about 4 ms, and a look that finds nothing new about 2 ms.
  **The AT pages update by themselves too (user, 2026-12-18).** `…/at/data.json?v=` answers 204 while the data is the
  same; the page asks when the table's files, the repo's `at/` folder or the AT readings moved and redraws with
  `cbKeep` (in `pages.ts`, shared with the Dashboard and, as `SPEC_AGENT_V2.keep`, the table pages): the row being
  read stays where it is and every `<details>` stays as the reader left it.
  **A page reloads only for its own script (user, 2026-12-18).** The stamps carry a short hash per kind of page
  (`pageCodes`: its template, for Cases the files `lib/render.ts` is made of, the shared styles and script). A page
  whose hash moved shows the Reload button (the table pages) and reloads by itself once that disturbs nobody: when
  its tab comes back into view, or after 30 s with no pointer, key or scroll, never while text is being typed or a
  dialog or menu is open, with the scroll position kept (`cbFresh`, `cbReload`). Cases and Design hold unsaved edits
  and keep the button (a page can say otherwise with `SPEC_AGENT_V2.busy`); the Dashboard waits for a comment being
  written. Any other scripts change, and a server that started again, only makes open pages read their data again:
  no button. A scripts change does not stop a page process that is answering a write (a Save, answers, Design's
  decisions); it is marked and stops when that request is answered (`staleStop` in `pages.ts`, 2026-12-29).
  **Cases updates in place while nothing is unsaved (user, 2026-12-21).** The page takes new data like the others
  (`review.ts` `/data.json`, `applyData` in `templates/table.html`), the row being read staying where it is inside
  the table's own scroll box; with an edit, a deletion or a new-case note not saved yet it changes nothing and the
  tab bar shows 「Files changed · Reload」 as before. Its own Save coming back is not a change: the button goes on
  saying 「Saved as version N」. New page script reloads it by itself only while nothing is unsaved.
  **A Save from a page older than the table is refused (user, 2026-12-21).** Save sends what the page was built from:
  the approved version of that moment and a hash of the rows file (`src`; edits kept in the browser keep the one they
  were started on). When the version moved on, the page says to reload (the edits stay in the browser); when the
  rows themselves changed, it asks whether to drop the edits for the current cases or keep them for 「Copy
  decisions」. Nothing is written either way (`review.ts` `save`, 409). The template is outside `scripts/`
  (`templates/table.html`): `pages.ts` watches that folder too.
  **After its own Save (2026-12-29).** A Cases page takes an update as that Save only when the version is the one it
  saved and the rows file hash (`src`) is the one it already has; a draft rewritten on disk since shows the Reload
  button and the next Save is refused with 409 (`ownSave` in `templates/table.html`). A draft reads 「Saved as version
  N」 only while `draft.csv` is still what was approved: a draft's Save keeps the file's hash in `manifest.json` as
  `draft_src` (`Manifest` in `lib/library.ts`; taken with CRLF folded to LF, since it travels in git and a checkout
  may convert line ends), and `review.ts` compares it. A manifest without it (every table saved before 2026-12-29) is
  decided from the files: saved only while the draft's rows, less the ones it marks removed, are the rows of
  `cases.csv`; a draft approved with edits made on the page then offers Save again, which writes the same version.
  A working copy's edits are kept per approved version, and the key moves at the Save itself (`rekey`), not at the
  next in-place update; its rows are then measured from what was saved (`rebase`), so a row saved just before is not
  「edited」 again after one more edit and a reload.
  **Images are sent with `sendFile` (2026-12-21).** A page's server sends a screenshot, a board or its small copy
  with `scripts/lib/send-file.ts`: streamed, with its length and date, and answered 304 with no bytes when the
  browser's copy is still the file. Never `res.end(readFileSync(image))`. Pages are compressed off the server's own
  thread (`sendText`). A page's process stops after 10 minutes without a request, 30 on the hub (`--idle`).
  Measured and left alone: the shared CSS and script as separate cacheable files (about 11 KB of a 129 KB compressed
  Dashboard, for one more request and a second thing to keep in step).
- **One pages server, only what is open (user, 2026-11-06).** `node scripts/pages.ts [--lan]` opens a navigation page
  for every table; a page's process starts on its first visit and stops when idle, and what the pages leave on disk
  is cleared (`scripts/pages.ts` header, `lib/housekeeping.ts`). A second start reuses the running server.
- **`--lan` passcode, optional (user, 2026-11-06; no passcode by default 2026-12-22).** Shared pages ask other
  computers for nothing unless a passcode is set: `--passcode <code>`, or on the hub `hub.ts on --passcode <code>`
  (`--no-passcode` drops it). This computer never needs one (`lib/passcode.ts`). Startup and discovery
  report only whether a passcode is required. Keep its value out of logs and status responses.
- **A push's scope, and what a dry run says (a colleague's feedback, passed on by the user, 2026-12-30).** A first
  push of one desktop run would have sent 143 files, the feature's spec originals and analysis files among them, and
  the dry run said only the total. **Scopes:** `hub.ts push <product>/<feature>/<platform>` sends one table (its
  platform folder and AT folder: no `specs/`, not the other platform); `--run <run dir>` sends the run, its plans
  and the table it ran (`cases.csv`, `manifest.json`; for a table not saved yet its drafts' `draft.csv` and
  `spec.json`), so a run sent alone still lists on the hub's Dashboard. **A dry run lists** how many files are new
  on the hub and how many are newer here, where they are (each run, eBug batch or spec set with count and size),
  then each file as new or newer with its size, 200 of them unless `--all`. **`--offline`** lists what the scope
  holds with the hub not asked (no network, no hub named): every file, since what the hub has cannot be known; a
  dry run that cannot reach the hub names this command. **How a computer sends is its own setting (user, the same
  day).** Asked whether a push should wait for a yes, the user kept the rule (files go by themselves, nothing is
  confirmed) and let each person change it for their own computer: `settings.json` › `hubSend`, set with `node
  scripts/hub.ts send <always|ask|manual>` or on **Settings › This computer › 「Files to the hub」** (three choices:
  By itself, Ask me first, By hand only; a line that says what each does; 「Saved」 beside them). `ask` and `manual`
  stop every background push from that computer; in `ask`, `hub.ts push` lists and sends only with `--yes`. The
  section shows where a hub is named, is changed only from the computer itself (`POST /settings/hub-send` refuses
  the others, and a visitor from another computer sees the choices disabled with a line saying so), and is not
  offered on the hub's own pages, which send nothing. The rules an agent follows (which scope, what to do under
  each setting, what `SPEC_AGENT_V2_NO_HUB` turns off) are in `spec-agent-v2/references/hub.md` (`lib/hub.ts` ›
  SCOPES, LISTED, HOW THIS COMPUTER SENDS).
- **The hub (user, 2026-12-11).** One computer holds every computer's files and hosts the pages, so its Dashboard is
  the complete one. **Files travel by rsync over SSH, never by git** (user, the same day: "it shouldn't be using git
  to sync"; expected on the hub: logs, key images, cases, results, design boards): `node scripts/hub.ts push` sends a
  checkout's `library/` and `at/`, git-ignored files included, `-a -u` with no delete, so a file newer on the hub is
  never replaced (and a file git wrote never goes over work git never had: 2026-12-30, next line); session and pid files, app builds and evidence ZIPs are left out; each push leaves a mark the hub's
  `hub.ts` lists. **The hub's folder** (`hub.json` › `folder`, `~/spec-agent-v2-hub`) is its own clone, not a working
  checkout: sparse, with `library/` and `at/` outside git's hands, so git only keeps the code on `origin/main`
  (`lib/hub.ts` › `pullOnce`, fast-forward only, every 5 minutes from the server) and never meets the synced files.
  **A computer marks itself** (`hub.ts on`: its own `settings.json`, a passcode only if its owner chose one; nothing in git can make a
  hub); **where the hub is, is committed** (`hub.json`: address, SSH account, folder; never a passcode or key).
  `hub.ts serve` runs `pages.ts --hub` from the folder: `--lan` (with that passcode, if any) on the address's port. Every
  write its pages make is saved in the hub's own folder at once and travels back to the working computers (user,
  2026-12-29: *Saves from any computer and on the hub*, below; until then table saves were refused there). The hub
  also stores its own To do comments, requests and step marks, and the answers readers save to Open questions (Live
  pages, above), in its state folder. A plain `pages.ts` on the same
  computer stays that checkout's own server on the next port.
  **One start for both, and while a run is going (user, 2026-12-17).** `node scripts/pages.ts --hub` from a working
  checkout on the hub computer keeps that checkout's own pages and starts the hub's beside them (`hub.ts on
  --with-pages` makes every start do so; `hub.ts autostart on` starts the hub at login and keeps the computer awake);
  a working server never takes the hub's port. **A push is light or full** (`lib/hub.ts` › TIERS). Light: the small
  files and a 480 px copy of each run screenshot (`<run>/.thumbs/`, git-ignored), which Results shows until the
  original arrives. Full: the originals, logs and recordings too. **When** (chosen over "every N cases", which a
  20-second case and a 20-minute one make uneven): light after each recorded case (at most every 2 minutes), after a
  Save and a To do save, every 10 minutes for a feature with a run that recorded something, every hour for everything
  (the last two from a running `pages.ts`); full at each checkpoint and at the wrap-up (step `hub` of `run-log.ts
  finish`). One push at a time per computer; a background push that fails says so once, and `hub.ts` shows the last
  one. **Also sent:** this computer's readings (eBug statuses, TR details, crash, known-bug and released-version
  snapshots, the customer-support readings and suggestion sheets), which the hub folds into its own (`mergeState`: the newest per bug, the newest file per snapshot);
  never settings, tokens, the passcode or the To do comments (typed on the hub's pages, kept there). **Removed
  folders:** a run or eBug batch folder its sender no longer has is moved to `<hub folder>/removed/<date>/` unless
  another computer has it (`tidy`); a file is never taken out of a folder that is still there, so the hub keeps the
  originals a computer cleared under the newest-run rule. A file newer on the hub that differs is named in the push's
  line and kept. The hub's server tidies every 5 minutes and starts again by itself when
  a pull changed its own code (any file it holds, 2026-12-18: *Live pages*); when the pulled code does not start, it
  pulls again before each new try, so a fix on main still arrives. Not built yet: a key limited to the hub's folder for the SSH account, a way in from
  outside the office network, a limit on how long the hub keeps originals; and still: the state folder's data (To do
  summaries and comments, crash readings, known bugs, AT and Skip marks) and runs in progress reaching the hub.
- **A file git wrote goes only over a copy git knows (2026-12-30).** rsync `-u` believes a file's time, and git
  gives every file it writes the time it wrote it, so after a pull (a checkout, a stash, a reset, a fresh clone or
  worktree) committed content looked newer than what another computer sent to the hub after that content was made.
  Found on the hub computer that day: a push after a pull of 7 commits would have put the committed
  `library/pdr/summary.android.json` and `knowledge/inbox.md` (committed 09:52 UTC the day before) over the hub's
  copies of 10:48 and 10:27, another computer's work that git never had; it was stopped by hand.
  **The rule** (`lib/hub.ts` › PULLED, inside `pushOnce`, so the pushes a running `pages.ts` and a run start by
  themselves follow it too): a tracked file with no change against HEAD whose time is later than the commit that
  last changed it was written there by git. It is sent where the hub has no copy, the same content, or an earlier
  committed version of that file (one of the versions in this checkout's history of the path: the checkout's is
  then the later one, whatever the two times say). Over any other copy it is not sent: that copy is work git never
  had, it stays with its time, and the push's line counts the files held back and names the first three
  (`--dry-run` says the same and lists every name). Untracked files, changed files, and a file written and then
  committed on this computer (older than its commit) go by their time as before.
  **Why not the commit's time.** 「Use the time of the last commit instead of the file's」 was weighed and not
  taken: a day's files are committed here in one commit, so content written at 08:00 and committed at 11:00 would
  still replace another computer's work of 09:00; and a copy the hub got from a pull before this rule carries that
  pull's time, later than the commit of the version that should replace it. Content decides, times do not.
  **What the hub holds** is read in its folder on the hub computer and asked of its pages from any other: `POST
  /__copies` with the paths, answered with each file's content as git names it (files under `library/` and `at/`
  only, nothing through a link; behind the passcode like `/__saves`; it changes nothing). A hub that cannot be
  asked (pages off, code from before this, a passcode) keeps those files out of that push, the line says why, and
  they go with the next push that can ask. **Also:** the roadmap's own output (`releases.json`, a feature's
  `release.json`) is held the same way and counted apart, since the hub reads the sheet itself; a person who looked
  at both sends git's version with `node scripts/hub.ts push … --git-over-hub` (never a background push); a file a
  person kept with `hub.ts saves keep` is sent. **Cost:** one more rsync dry run per push, and git (one `ls-files`,
  one `diff`, one `log`) only when that run names a file: on a 12,000-file library 0.4 s more for everything, 0.05 s
  for one feature; a fresh clone's first push compares every file once (about 5 s). **Not covered:** a rebase made
  on this computer gives its own commits' files the time of the rebase, so they go by time as before; and a file
  that is sent still carries the time git wrote it, so work another computer wrote before that time and sends
  later is refused as 「newer on the hub」 and named there, as it always was.
- **Saves from any computer and on the hub (user, 2026-12-29).** The user: 「save should be made to work on any
  computer like the pm question save, same for other buttons」; where a Save made on the hub should go: 「save it on
  the hub, is it possible to send a https package back or something to the related device to mark them saved?」;
  which of the buttons the hub refused: 「All of them」. This reverses the earlier lines that kept the table's Save
  with the computer running the server, refused table saves and library marks on the hub (「The hub saves nothing」)
  and made Design's buttons copy there.
  **Who may write.** Every write a page makes is accepted from any computer that has the page open, on a working
  computer's pages and on the hub: the table's Save, Design's decisions and scope, AT mark, Not AT-capable, Confirm
  AT, Skip, Link job, a CS issue's version and category, the escaped bugs' tags. Unchanged: nothing from a page of
  another site (`crossSite`), JSON only where the page sends JSON, the passcode session where one is set, the size
  limits (Save and Design bodies 24 MB). 「This computer」 (`atThisComputer` in `lib/local.ts`) still decides what
  the owner alone may do: delete any To do comment or wish, hand over a run plan, skip the passcode. pages.ts marks
  what it forwards for a reader on another computer with `x-spec-agent-v2-remote: 1` (a page's own server sees every
  request as loopback) and drops a client's own copy of the header otherwise; naming oneself remote only gives
  rights up.
  **Whose name.** A write from another computer, or any write on the hub, is recorded under the name its reader
  typed, never silently the owner's; with no name it is 「someone on another computer」 / 「someone at the hub」
  (`writerName`). The pages remember one name per browser (`spec-agent-v2-q-by`: `cbBy`, `cbByKeep` in
  `page-shared.js.tpl`), the same the answers and comments use. **It is set on Settings › Your name, and no page
  carries a standing field for it (user, 2026-12-30:** 「putting it on every page looks really bad」**; from 2026-12-29
  until then the Dashboard, Cases, Design and the AT pages each did).** With none set, and only when `remote` or `hub`,
  Cases and Design ask for it once at Save and keep it (not given: nothing is saved); the Dashboard's and the AT pages'
  marks (`markBy`, `cbBy`) go without one. Design sends it as `x-spec-agent-v2-by`, URI-encoded, passed on as
  `design.ts decide|scope --by`. The forms that sign a comment, a wish or an answer keep their own field. Where it is kept: a table Save in
  `manifest.json › approved_by`, its history entry and the decisions log (`saved_by`); Design in `findings.json ›
  decided` (`<name> <day>`) and `plan.json › scope_review.by`; `cs-corrections.json` and `escapes.<platform>.json`
  in the mark's `by`; the other marks in the hub's journal only. The owner's own write on a working computer is
  recorded as before (`user`, no `approved_by`).
  **On the hub** a write is saved at once in the hub's own folder, where that write normally goes (all of them under
  `library/`), so every reader of the hub sees it, and pages.ts puts it in a journal: it looks at the files that
  kind of save may touch before the write and again after (whichever process writes: review.ts, design.ts or
  pages.ts itself), one write at a time, and keeps what changed as one entry in `<state folder>/hub-saves/` (who,
  what, each file's hash before, its new bytes and its time on the hub; 45 days). A stale Save is refused 409 against
  the hub's own files as anywhere. A Save is checked whole before anything is written (rows with an ID, notes that
  are text, and, from another computer or on the hub, the table it started from: 400 otherwise); its body is taken
  whole first, counted as it arrives (24 MB, also for a body sent in chunks: 413) and within 20 s (408), so the
  turn every hub write waits for is held only while the page's server works. A write its server refused or failed
  is not a save: the hub puts the files back as they were and journals nothing. One table page serves every
  reader, so the same version is written again only by the same writer going on; another writer makes the next
  version, with the one before copied to `history/`.
  **The way back.** The hub cannot reach a working computer, so they ask, as for answers: `GET /__saves?after=<n>` on
  the address in the committed `hub.json`, plain http on the office network, the same passcode rule as
  `/__answers` (a hub that asks other computers for a passcode answers 401 and nothing travels back). Asked by
  `hub.ts push` before it sends, by a running pages server 20 s after its start and every 2 minutes, and by
  `node scripts/hub.ts saves`. An entry is applied whole or not at all (a table Save is cases.csv, manifest.json,
  history/, decisions, the Excel and HTML views, the feature README). Per file: already the hub's, nothing; still
  what the hub's save started from, the hub's bytes with the hub's time (so rsync `-u` sees one file); a view built
  from the others, replaced; a JSON file of many marks that differs, only the marks the hub changed are set, each
  only where this computer still has what the hub had (a table's AT mark and its job link are one mark per
  platform: opposite decisions of the same day are a conflict, never a mix of fields); a file a later save already
  settled here, nothing. Anything else is this computer's own newer work: **a conflict**. Nothing of the entry is
  written, the computer keeps its own, the conflict is kept in `hub-saves-taken.json`, looked at again at every
  fetch (the entries are asked for by id, `GET /__saves?ids=`), shown by `node scripts/hub.ts`, in the server's log
  once and on the pages, and its files are left out of that computer's pushes until a person chooses:
  `node scripts/hub.ts saves take <id>` (the hub's; a design decision, an AT mark and a job link are taken whole)
  or `saves keep <id>` (this computer's, which the next push sends). `take` never puts an older save over a newer
  one: files a later save settled here are left alone, and an older conflict leads on to the later ones. A conflict
  that a later save, taken or kept, covers is one no longer. **Behind is not a conflict of two versions**: a
  checkout whose table is an earlier version of the one the hub saved (its manifest is in the saved manifest's
  history) is told `BEHIND`, its files stay out of its pushes, and `keep` is refused (`keep <id> --older` insists).
  After each fetch the computer tells the hub what it did with each entry (`POST /__saves/ack`), which only
  informs: the lists on the hub's pages are what the computers reported (a name is not taken over from another
  address within a day).
  **Taken is checked again.** A save a checkout took is a change to tracked files, and `git checkout`, `stash` or
  `reset` puts the old files back with new times, which the next push would send over the hub's save. So every
  fetch (and so every push) compares the files of the newest save taken per file with what they were left as: back
  at what they were before the save (or at an earlier state the journal knows), applied again and said; changed to
  anything else, this checkout's own later work, which goes to the hub as before; a mark this computer's own pages
  set or took off since is its own too. A taken save is uncommitted in every checkout until one computer commits
  it: `node scripts/hub.ts` and `hub.ts saves` name those files and the way out (commit on one computer; on the
  others stash or check the files out before `git pull`, nothing is lost, the next fetch puts back what the pull
  did not bring).
  **A push that could not ask.** `hub.ts push` reads the journal first. When it cannot (the hub's pages are down or
  did not answer, another fetch is going), the files a hub save could own (`SAVE_GLOBS`: tables, their views, the
  marks) stay out of that push and one line says so; results, screenshots and the rest go. A hub whose pages run
  code from before the journal has no save to replace, so everything goes. On the hub, a file of a save that a
  push put back to what it was before it (a checkout that never took the save) is named in `node scripts/hub.ts`
  and on the pages, and `node scripts/hub.ts saves restore <id>` puts the save back.
  **Safety of the way back.** A fetched entry writes only the files its kind of save writes (`RULES` in
  `lib/hub-saves.ts`, one pattern list per kind, all under `library/`; a page that starts writing another file gets
  a pattern there), never through an absolute path, a backslash, 「..」 or a link (on the way or as the file), only
  plain files inside `library/` or `at/`, and only bytes whose hash is the one the entry names; the same patterns
  choose what the hub journals. No write a page makes goes to `at/` or to a mark file of the state folder today, so
  no pattern names them. What the hub's address answers is not believed as it is: an answer is read to a size
  limit, an entry that is not shaped as one (or of no known kind) is refused by itself and the later ones are still
  taken, a file's time is never later than now, and a feature's README comes only with that table's own files. The
  files are written beside their places first and then moved in (`*.hubsave.tmp`, never pushed), with a note in the
  state folder that lets the next fetch finish an apply a stopped process left half done. rsync pushes keep a newer
  file on the hub, and `tidy` and `mergeState` touch neither a saved file nor the journal.
  **Who else can write through these routes.** Design's decisions name a run of the table by its name only (never a
  path: a block line naming a folder elsewhere fails the save). 「Link job」 from another computer or on the hub
  takes a suite folder, or a job address on a Jenkins this checkout already names (a suite of `product.json › at`,
  an origin in this computer's credentials file, `JENKINS_URL`); `JENKINS_USER` / `JENKINS_TOKEN` and `RP_TOKEN`
  go only to such an address (`lib/at-results.ts › trustedOrigin`), never to whatever a table's `at.json` holds.
  **What the pages show.** On the hub: the newest save with the computers that have taken it, have not yet, or are
  in conflict or kept their own, earlier ones folded (Cases in the footer beside Save, `hubLine` in
  `templates/table.html`; Design under the tools of both views). **On the Dashboard and the AT pages it is one small
  button in the top bar (user, 2026-12-30:** 「putting it there is taking up too much space」**):** 「Hub saves 3」 opens
  a list of the saves, each with what it was, when, by whom, who has taken it and who has not (short computer names, the
  whole one in the hover); on a working computer it is 「1 hub save not applied」. It takes the warning colour when a
  save needs a person and is not there with nothing to say (`cbHubBox`, from `cbHubLines`, in `page-shared.js.tpl`,
  English and 中文). On a hub that asks other computers for its passcode (`hub_state.closed`) the line says that other computers
  cannot fetch the save, instead of 「not yet taken」; files of a save that a push put back (`replaced`) are said in
  the warning colour with the restore command. On a working computer: each hub save it could not take, in the
  warning colour, with `node scripts/hub.ts saves`. `hub` and `hub_state` count in the __check version, so an acknowledgement redraws the line. No served page
  says it cannot save; a page opened as a file from disk cannot, and says so.
  **Not part of it:** To do comments, step marks, 「Ask for an update」, wishes and Open-question answers stay in the
  state folder of the server that took them, as before. Known limits: a hub with a passcode gives working computers
  nothing back until they can sign in (to be decided: its pages say so, and a push to it sends everything all the
  same, so a table or mark saved there can be replaced by a checkout's file; the hub names the ones a push put back
  and `saves restore` returns them); a checkout that runs code from before this never asks, with the same effect;
  a checkout that is behind by a version the journal and the saved manifest's history do not know reads as a
  conflict; a mark taken from the hub and put back to exactly what it was before by hand or by a script (not on
  this computer's pages) is taken for a file that went back, and set again; two computers with marks of their own
  in one mark file still replace each other's file on the hub by rsync; the journal's labels and a conflict's
  reason are English.
- **Full images where things are compared (user, 2026-11-06).** Coverage boards and Design comparisons stay full quality and
  load in the background behind a small copy; only Design's screen cards use the small copy itself.
- **Usage table stays on top (user, 2026-11-06).** Progress and Design open with the time and plan usage, clear and
  visible on entering the page: make it more compact, never collapse it or move it below the content.
  Design's table lists only runs with design work; spec agent v2 runs that only carried captures share one line pointing to
  Progress, and the five usage tiles sit on one row (user, 2026-12-02: the box had grown to 1.5 screens).
- **Codex usage on Progress (user, 2026-12-15).** A run made with Codex shows its tokens from the run folder's
  `tokens-codex.jsonl`: the tokens tile reads 「AI tokens」 with the total, then a Codex line and a Claude line, each
  with its weighted figure, and every table row gives the same two lines. **A run made mostly with Codex shows Codex's
  % (same day):** the estimate tiles and cells give its share of the Codex plan (「of the Codex plan」, a 「Codex
  plan」 tag in the table; never divided by the seat), a limit the plan does not have shows a dash with the reason,
  the account tile gives the rise of the Codex account's own readings (「2% → 5%」), and the little Claude usage is
  said under each tile as a share of the 6.25× seat. **The estimate's rate is per model (same day, later):** from
  every one-point rise of the reading this computer logged, the approval reviewer's responses left out
  (`lib/codex-usage.ts` › *the Codex plan's limits*); the footnote says how many intervals it rests on. A Claude run with some Codex usage keeps Claude's estimates,
  marked 「Claude only」. A run with no Codex ledger looks as before (`plan-page.ts`, `cbUsageTiles` in `page-shared.js.tpl`).
- **Rounds under way at once are separate runs (user, 2026-12-15).** When `phases.json` › `current` lists two or
  more phases marked `round` (two phones running R5 and R6), Progress never merges them into one 「R5 + R6」 run: the
  run menu has an entry for each, both marked current, the page opens on the first, and each shows only its own
  results, time and usage. Phases of one run (P1 + P2) still share the top of the page (`plan-page.tpl` `splitCur`).
- **Page layout (user, 2026-11-06).** Every tab has the same page width and side gutter (`--gutter` in
  `scripts/page-shared.css.tpl`); Results shows each case in full by default, with Compact list as the option.
- **Usage in a 6.25× seat only (user, 2026-12-10; replaces 2026-12-08).** Every usage strip, table and note (Progress,
  Design) gives its figures as % of a 6.25× Team seat and in no other size: no figure for a smaller account beside it,
  no Seat column, no seat picker in Settings (the seat is fixed; `CB_SEAT` in `scripts/page-shared.js.tpl`, `SEAT` in
  `scripts/lib/settings.ts`). Stored rows keep their `proMultiplier` and are converted (plan-% × it ÷ 6.25).
- **Design tab eBug list (user, 2026-12-08).** One 「[UI] eBugs」 list above the screens: those filed from the design
  check (the screens they came from as plain text, no links) and those filed from spec agent v2 runs; the Dashboard's
  Design bugs figure opens it unfolded (`design/?bugs=1`); open sections stay open across a redraw or reload.
- **Settings › Rules and knowledge (user, 2026-12-08).** `/settings/rules/` (`rules-page.tpl`, `lib/rules.ts`), linked
  from the Settings page and its top bar: what the agent is told and what it knows, read from the repo on every view
  and never changed there. Two views. **Rules:** 「Every session」 (`AGENTS.md`), 「By kind of work」
  (`preferences/<topic>.md`, each folded with its 「Read before …」 line and count), 「Each product's own rules」
  (`library/<product>/profile/`, a one-platform file tagged 「iOS only」), and 「What each skill reads」 (per skill:
  shared files and size, then the files only one platform's work reads). **Knowledge:** every entry of every scope
  (company, product, one feature) grouped by product, then area file or feature, one row per entry (title, then id,
  kind, platforms and tags, the status as a tag: Verified / Not verified yet / Verified long ago / Disputed /
  Superseded), a long body folded, the open inbox items on top. Filters: Product, Platform, Kind (Knowledge only) and
  a search that marks its hits; a box the reader opened stays open across a redraw. Rule and knowledge texts stay
  as recorded (English); the page's own words are in both languages.
- **GAI section (user, 2026-12-28:** "other than the four current product and platform, there needs to be a new
  section for GAI, it should be the same layer as the products but it shouldn't need any plaform"**).** 「GAI」 is the
  last choice of the top bar's first menu, after the products. While it is chosen the platform menu, the tab row,
  the Version menu, the sort and the legend are gone, and the page is one section, 「GAI engines」. **Read from the
  team's sheet (user, 2026-12-28:** "here's a link to some current results, can you include this into the workflow
  to update the GAI tab?"**).** The engines are one tab of the team's workbook on the company's SharePoint
  (`library/gai/source.json` holds the address and the tab). **Microsoft 365 MCP (2026-12-28).** The connected host
  supplies the original workbook to `node scripts/gai.ts xlsx`. It reads the tab and hyperlink targets in memory
  and saves the reading. An unsuccessful import leaves the last reading in place. The pages server watches the
  file without needing its own Microsoft credentials (`gai-engines`, `lib/gai.ts`).
  **The table** keeps the user's four columns in the user's order: **Engine name / Status /
  Schedule / Report link**, one line per engine, newest first (the tab adds at its end). Under the name a muted line
  holds the row's date and the first line of its summary. A field the tab leaves empty shows 「–」. The last column
  holds every link of the row, the report first (Report, Slide, or the cell's own words), each opening in a new
  tab. Status and schedule are the sheet's own words, nothing is computed from them; a status is a badge tinted by
  what it says (closed or done green, under way blue, waiting apricot, blocked or late rose, anything else plain;
  `GAI_TINT`). **Above the table** the search box (name, summary, schedule, status and date) and one chip per
  status with its count under the search: All, the sheet's statuses with the most engines first (seven at most),
  then 「No status」; one chip is chosen at a time, and a status the sheet no longer has falls back to All. **The
  meta line** beside the heading gives the number of engines, when and by whom the tab was read, 「over a week
  old」 in apricot once the reading is more than 7 days old, and 「Sheet ↗」, which opens the team's sheet. With no
  reading the card says to ask the agent for one; with no sheet named it says so. **The saved copy and the
  refresh button (user, 2026-12-28:** "Server watches folder"**).** Another app that holds the Microsoft 365
  connector saves the original .xlsx into a folder of the pages computer; `node scripts/gai.ts file "<path>"`
  names it (`~/.spec-agent-v2/gai-file.json`: this computer only, not in git, not sent to the hub). The pages
  server imports it by itself: shortly after it starts, every 5 minutes, and a few seconds after the copy's
  folder changes; only when the copy is newer than the reading shown, so an older copy never replaces a newer
  reading and a copy is imported once; the reading is signed 「Microsoft 365 (saved copy)」, and the copy is only
  read, never moved or deleted. **The refresh button** (`#gaire`, the Kanban roadmap's refresh icon) sits right
  of 「Sheet ↗」 in the meta line and shows only when a copy is named. It reads the **saved copy** again, not the
  live sheet (its label and tooltip say so, with when the copy was saved), so the tab is as fresh as the last
  save. It posts `/gai/refresh`, redraws, keeps the focus on the button and says the outcome in a toast: read (N
  engines from the copy saved then), nothing newer (that copy is already shown), the copy is not on the pages
  computer, no copy is set up, or 「Not read」 with the reason. Any computer that reached the page may press it,
  the hub included, like the roadmap's refresh: it saves a reading, not the library. A copy that was refused
  (not the engines' tab, no links, still being written) keeps the old reading, and the meta line shows 「saved
  copy not read」 with the reason in its tooltip until a newer copy is read (`lib/gai-file.ts`, `gaiCopy` in
  `pages.ts`, `scripts/test/gai-file.test.ts`). **What is kept:** name, date,
  status, schedule, the summary's first line and the row's links; never the owners' names, the details or the
  benchmark. The reading is one file on the pages computer (`~/.spec-agent-v2/gai/reading.json`), never in git
  (its report links are the team's share links), sent to the hub with the other readings; the page follows the
  file by itself. **Address:** `?prod=gai&q=&gst=` (the search, and the status chosen: a status in lower case, `-`
  for those with none); no platform, tab, version or sort. `library/gai/` holds no `product.json` and no feature:
  it is not a product (no rules, table, roadmap or eCL name; `lib/profile.ts` `products()` leaves it out). Not
  built: a refresh of the live sheet (it needs a person's sign-in; the button reads the saved copy), changing an
  engine on the page, and a history of
  readings (`renderGai` in `scripts/boards-page.tpl`, `lib/gai.ts`, `scripts/test/gai.test.ts`).
- **Wishlist tab (user, 2026-12-28:** "next to the "CS issue" tab put a tab like the comment section of the todo tab
  for people to put in wishlists for different features"; later the same day: "it should not only have feature, it
  should also have "general modification" or "dashboard improvement" etc. putting these as separate sub tabs also
  works"**).** The Dashboard's sixth tab, right of CS issues (`?tab=wish`), for the product and platform chosen: no
  toolbar, no Version menu, no legend. **Add a wish** comes first on its own card: the name (the one signed with on
  To do, remembered by the browser), the **kind** (Feature / General modification / Dashboard improvement / Other),
  for a feature its name (free words, with this product's tables on this platform and the features earlier wishes
  named offered as a list; it may stay empty) and the wish itself (up to 2000 characters); the kind stays chosen for
  the next wish. Under it the wishes, newest first, each a block like a To do comment (initial, name, time, its kind
  as a tag, 「Feature: <name>」 for a feature, the words). **The kinds are the sub tabs**: the count chips above the
  list (「All」 first, then the four kinds, one with no wish dimmed); under All or Feature a second row filters by the
  feature named (「All」 first, the most wished next, 「No feature named」 last; chips up to eight features, a menu
  beyond; a feature is one whatever its capitals). The chosen chip pressed again returns to All, and a wish just
  added shows even when another kind or feature was filtered. **A dashboard improvement is about these pages, not a
  product**: it shows under every product and platform, and stays in the list it was written under, where it is
  deleted and put back. A wish is deleted by the browser that wrote it or by the computer running the pages, with an
  Undo that puts it back with its id and time, in the list it left and still its writer's. A wish being typed
  survives a redraw, belongs to the product and platform it was typed under, and holds back the page's own reload.
  Wishes are information for the team, not instructions to an agent, and are the pages computer's own like the To do
  comments: `~/.spec-agent-v2/wishlist/<product>.<platform>.json` (`SPEC_AGENT_V2_WISH_DIR` to keep them elsewhere),
  never in git and never sent by a hub push (on the hub they are typed on its pages and stay there); at most 500 per
  list. A wish saved before the kinds is a feature's when it named one, else a general modification. Every open
  Dashboard shows a new wish by itself. Not built: a wish's status or votes, editing a wish, and a wishlist for GAI,
  which has no tabs (`renderWish` in `scripts/boards-page.tpl`, `POST /wishlist` in `scripts/pages.ts`,
  `lib/wishlist.ts`, `scripts/test/wishlist.test.ts`).
- **Skipped roadmap items (user, 2026-12-08).** A roadmap item with no table that the team will not give cases
  (small enough, or another reason, to be tested by hand and filed by hand) is marked skipped, per product and
  platform: 「Skip」 beside its 「No table yet」 line on Agentic runs (from any computer that has the page open, and on
  the hub, user 2026-12-29; it asks for the reason,
  optional, and offers an Undo) or `node scripts/skip.ts <product> <platform> "<item title>" [--note "<why>"]`
  (`--off` lists it again). The mark is `library/<product>/skipped.json`, committed (`lib/skipped.ts`); it follows the
  item by its title whatever version the roadmap moves it to, and each platform is its own. On Agentic runs a skipped
  item sits under its version's other items, muted, as 「Skipped · Tested by hand · since 12-08 · <reason>」 with
  「List again」, and the version's heading counts it apart (「3 roadmap items without a table · 2 skipped」). **To do
  leaves it out:** it is not in a card's 「Roadmap items without a table」 figure nor in the facts' `uncovered_items`
  (`skipped_items` names them, so the writer knows not to write a step for them), and marking one makes a summary
  that counted it out of date (「1 roadmap item marked skipped」).

## Audit fixes of 2026-12-28

Standing behaviour set by the pages audit the user asked to have fixed in full (2026-12-28). One rule per line; the
code named in each is where it lives.

- Coverage keeps its built page while the feature's stamp is unchanged, however old (2026-12-28; it was rebuilt after
  30 s); on its own with --serve, with no stamp, it rebuilds when the copy is over 30 s old. One build runs at a time
  beside the page process, shared by every request for the same stamp, so board images are served during a build.
- The page data carries only the first 400 unmatched taps (`unmatched`, without window size and time) and their count
  in `unmatched_total` (2026-12-28); the Taps matched tile counts from the total.
- On Coverage an element's `data-al` names the string its aria-label takes in the reader's language (2026-12-28).
- **Progress carries only the current run's rows (2026-12-28).** Served, the cases of every round that is not current
  come as id, result and why Blocked only; a segment's rows are fetched when it is opened, picked at the top or
  reached by a case link (`segment.json?phase=&seg=`, `plan-page.ts` `slim`), and again only when they changed. The
  static `plan.html` keeps every row inline.
- **Results: a run that could not be read (2026-12-29).** Only a list of cases from an ok answer is kept as a run's
  cases; a refusal (sign-in ended, the run gone, the server stopped) leaves the page on the run it shows, names the
  run in the header's note in both languages, and the next choice of that run asks the server again (`ensure`, `have`
  in `results-page.tpl`).
- **Progress asks again by itself only while a run is going (2026-12-28).** Every 10 seconds while the newest run
  activity (recorded steps and the transcript messages counted for the run) is under 15 minutes old, once a minute
  while the current run still has cases to run, otherwise not at all; a change of the files still arrives at once by
  the stamp (`plan-page.tpl`, the live part).
- **Results: screenshots and the viewer (2026-12-28).** A case's screenshots are one row of 220 px small copies (180
  px on a phone) that scrolls sideways; a press opens the viewer, a modal `<dialog>` over the whole window, dark in
  both themes: ← → step through the case's screenshots, Esc or a click beside the picture closes it, and focus goes
  back to the thumbnail of the screenshot last shown. The rules had been dropped by mistake on 2026-11-25.
- **Results: a redraw keeps keyboard focus (2026-12-28).** A result chip changes in place and only the list is
  redrawn; any redraw (a filter, new results, the language) puts focus back on the same chip or the same control of
  the same case's card; search redraws 120 ms after the last key; the names a screen reader reads for the filters, the
  search field and the viewer follow the page's language.
- **Cases keeps the control in use (2026-12-28).** An edit, a filter chip and Keep / Delete change only what they
  touch (`chipCounts` and the row itself in `templates/table.html`): the filter bar is never rebuilt on a cell's blur,
  a pressed chip or Keep / Delete button keeps the keyboard focus (a row the filters now hide hands it to the next
  row's button), and the search box redraws the list 120 ms after the last key.
- **Cases footer height (2026-12-28).** The fixed footer's measured height is the CSS variable `--foot`; the sheet's
  scroll box, the page's bottom padding and the toast are sized from it, and under 600px the three buttons share one
  row. ID and Decision stay sticky at every width (user, 2026-11-06).
- The static cases.html's own English / 中文 switch sits beside the title and uses the page tokens (no fixed white);
  text on an accent or status fill is `var(--on-accent)`.
- A tab that cannot open (no run plan yet, or a page that failed to start) is a greyed name that takes keyboard focus
  and shows its reason as text of the bar on hover, focus and tap, in English and 中文 and in plain words; file names,
  flags and a failed start's error go to the server's log, never to a hover title (2026-12-28).
- Every mark kept in the library is set from any computer that has the page open, and on the hub (user, 2026-12-29;
  reverses the 2026-12-28 line that refused them on the hub with 「The hub saves nothing」): AT mark, Not AT-capable,
  Confirm AT, Skip, Link job, a CS issue's version and category, and the escaped bugs' tags. The data still carries
  the flags the page scripts read, all true on a served page (`edit` in boards.json, `local` in the AT pages' data,
  `can_set` in quality.json), beside `hub`, `remote` (per reader, the AT pages' data too) and `saves`; `local` in
  boards.json alone still means the pages computer, which may delete any To do comment or wish. 「Confirm AT」 on the
  AT pages is never dimmed and no page says it cannot save (*Saves from any computer and on the hub*, above).
- Every request that is not a GET or HEAD is refused when it comes from a page of another site (Sec-Fetch-Site other
  than same-origin, or an Origin whose host is not the Host asked; `crossSite` in lib/local.ts), on the pages server
  and on review.ts and design-page.ts alone; requests with neither header (curl, scripts, agents) pass as before. The
  Dashboard's POST routes and a table's Save are taken as application/json only (415 otherwise); a new POST route is
  added to JSON_POSTS in pages.ts and its page sends that header. A run plan is handed to a running server (GET
  /__hub?feature=…) only with the x-spec-agent-v2-hand-over header (2026-12-28).
- What the pages server adds to a Cases or Design page's data is added in all three places the data comes from: the
  page, data.json and the in-place update's data (__check?data=1) (2026-12-28). Since 2026-12-29 (user) that is never
  「cannot save」: every served page has `save` true and `save_off` no longer exists. Added are `hub` (these are the
  hub's pages), `hub_state` (on the hub the newest saves of this table with the computers that took each; on a
  working computer the hub's saves it could not take) and, per reader and outside the __check version, `remote` (the
  reader is on another computer, so Save asks for a name). They go in as the last members of the data object (the
  last of a repeated name wins), for the page in the literal after 「const D=」 / 「let D =」, never by replacing a
  member of the body (`addJson`, `addPage` in pages.ts). Only a page opened as a file from disk cannot save, and it
  says so truthfully: Cases beside the Save button and in the note under the table, Design in the title of its
  buttons, which then copy the block (`CANSAVE` in `templates/table.html`; `canSave`, `noSaveFile` in
  `design-page.tpl`). At phone width the Cases footer stays one row of buttons.
- Once a sign-in has ended, background requests answer 401 as JSON ({error, signin:true}); the Dashboard and the AT
  pages then show 「Signed out · Sign in again / 已登出 · 重新登入」 in the top bar (`cbSignin` in
  `scripts/page-shared.js.tpl`), which opens the sign-in in a new tab so typed text is kept (2026-12-28); a button
  press refused this way says to press it and try again, never to reload (the server's own sentence, which says
  reload, is replaced on the page; 2026-12-29).
- A page's process that sends nothing for 120 s, stops before its answer is whole, or does not start within 60 s is an
  error for the request (one retry for a page load), never a wait without end; a page answering a request is not
  stopped to make room for another; page processes start with Node's compile cache
  (node_modules/.cache/spec-agent-v2-compile) (2026-12-28).
- A write (any request that is not a GET or HEAD) to a page whose process is not running is refused 503 as JSON
  ({error: "Nothing was saved: ..."}), and one cut off mid-answer 502 as JSON that says to reload to see whether it
  was saved; a GET still gets the 「not available」 page. Save reads its answer through `saveReply`
  (`templates/table.html`), which gives a sentence for an answer that is not JSON (2026-12-29).
- /quality.json is built once per product and platform for everyone and kept until the quality, dash or crash stamp
  moves, a minute at most; `can_set` is added per request (2026-12-28).
- Text on an accent or status fill (2026-12-28): a rule that puts text on a token background (`--accent`, a status or
  verdict colour, `--new` / `--rem` / `--edit`) writes `color: var(--on-accent, #fff)`, never `#fff`; `--on-accent` is
  defined in `scripts/page-shared.css.tpl` (white in the light palette, the dark page background `#111a1b` in both
  dark blocks, 4.5:1 or more (AA) on every dark fill), and a page with a palette of its own (the QA Report page)
  defines its own. White stays only on fixed dark backgrounds.
- The scope button, like the decisions button, saves wherever the page is served, the hub and another computer
  included (user, 2026-12-29; `canSave`: served live, `save` not false, not `file:`, decided once at load); only a
  file opened from disk copies the DESIGN SCOPE block instead. The in-place update takes the new data as it is.
- Every page sets `document.documentElement.lang` (`zh-Hant` / `en`) when the language changes, and the aria-labels of
  unlabelled menus follow the language; Design and the sign-in page do so since 2026-12-28.
- Coverage's unmatched-taps list ends with 「The first 400 of N are listed.」 when the page carries fewer than the
  total.
