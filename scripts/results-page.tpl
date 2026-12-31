<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<!-- tab icon (results: a check over a frame), different on each page so the browser tabs are easy to tell apart -->
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%232f7d4f'/><path d='M9 16.5l4.5 4.5L23 11' stroke='white' stroke-width='3.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;650;750&family=Source+Sans+3:wght@400;600&family=JetBrains+Mono:wght@400;600&family=Noto+Sans+TC:wght@400;600;700&display=swap">
<style>
/*__SHARED_CSS__*/
/* Layout: a run picker and filters, then one card per case — what was done, what should happen, what happened and the
   screenshots that show it. Same palette as the run plan. */
body { padding-block: 28px 56px }
.wrap { display: grid; gap: 20px }
h1 { font: 750 var(--fs-2xl) var(--display); margin: 0; letter-spacing: -0.01em; text-wrap: balance }
.eyebrow { font: 600 var(--fs-xs)/1 var(--mono); text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted) }
.top { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap }
.lang { display: inline-flex; border: 1px solid var(--line); border-radius: var(--r-pill); overflow: hidden; background: var(--panel) }
.lang button { font: 600 var(--fs-sm) var(--body); border: 0; background: transparent; color: var(--ink); padding: 5px 14px; cursor: pointer }
.lang button[aria-pressed="true"] { background: var(--ink); color: var(--panel) }
.meta { color: var(--muted); font-size: var(--fs-md) }   /* a shared .cb-meta line */
.meta b { color: var(--ink); font-weight: 600 }
/* the run: one dropdown however many runs there are (user, 2026-12-03: a card per run had grown to two rows) */
.runrow { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center }
.runpick { display: inline-flex; gap: 8px; align-items: center; font-weight: 600; min-width: 0; max-width: 100% }
#run { font-weight: 600; font-size: var(--fs-md); padding: 7px 10px }
.bar { display: flex; height: 12px; border-radius: var(--r-sm); overflow: hidden; background: var(--chip-bg) }
.bar span { display: block; height: 100% }
.tools { position: sticky; top: 0; z-index: 5; background: var(--bg); padding: 10px 0; display: grid; gap: 8px; border-bottom: 1px solid var(--line) }
/* two rows: what results to show (chips, then the count and the list's look), then where to look (filters, search) */
.trow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; min-width: 0 }
.trow .end { margin-left: auto; display: inline-flex; gap: 14px; align-items: center }
.chip { font: 600 var(--fs-sm) var(--body); border: 1px solid var(--line); background: var(--panel); color: var(--ink); border-radius: var(--r-pill); padding: 5px 12px; cursor: pointer; display: inline-flex; gap: 6px; align-items: center }
.chip i { width: 9px; height: 9px; border-radius: var(--r-sm); display: inline-block }
.chip[aria-pressed="true"] { background: var(--ink); color: var(--panel); border-color: var(--ink) }
.chip .n { font: var(--fs-xs) var(--mono); opacity: 0.8 }
select, input[type="search"] { font: var(--fs-md) var(--body); color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-md); padding: 6px 8px; min-width: 0 }
select { max-width: 100% }
input[type="search"] { flex: 1 1 200px }
label.only { font-size: var(--fs-sm); color: var(--muted); display: inline-flex; gap: 6px; align-items: center }
.count { font: var(--fs-sm) var(--mono); color: var(--muted) }
.list { display: grid; gap: 10px }
.seg-h { font: 650 var(--fs-md) var(--display); margin: 14px 0 0; color: var(--muted) }
.case { background: var(--panel); border: 1px solid var(--line); border-left: 4px solid var(--notrun); border-radius: var(--r-md); scroll-margin-top: 70px }
/* the result's column holds 「Observation」 on one line (6.6rem since 2026-12-30, 5.6rem before); a UI Difference is
   labelled 「UI diff」 here, as its Dashboard column is, with the whole word on hover and on its chip */
.case > summary { list-style: none; cursor: pointer; display: grid; grid-template-columns: 5.2rem 6.6rem minmax(0, 1fr) auto auto; gap: 10px; align-items: baseline; padding: 9px 16px }
.case > summary::-webkit-details-marker { display: none }
.case > summary:hover { background: var(--chip-bg) }
.case .one { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--fs-md) }
.case .facts { display: none; min-width: 0; gap: 4px 12px; flex-wrap: wrap; align-items: baseline }
.case[open] .one, .case[open] > summary .bug, .case[open] > summary > .disp { display: none }
.case[open] .facts { display: flex }
.case .facts > * { min-width: 0; overflow-wrap: anywhere }   /* a long token (a fixture name in mono) breaks at 320px */
.case > summary .res { margin-left: 0; justify-self: start; white-space: nowrap }
.cbody { display: grid; gap: 10px; padding: 0 16px 14px } .cbody:empty { display: none }
.case.Pass { border-left-color: var(--pass) } .case.Fail { border-left-color: var(--fail) } .case.Blocked { border-left-color: var(--blocked) } .case.Inconclusive, .case.Other { border-left-color: var(--inc) } .case.UIDifference { border-left-color: var(--uidiff) } .case.Observation { border-left-color: var(--obs) }
.case.focus { box-shadow: 0 0 0 2px var(--accent) }
.head { display: flex; flex-wrap: wrap; gap: 6px 12px; align-items: baseline }
.cid { font: 600 var(--fs-md) var(--mono) }
.sec { color: var(--muted); font-size: var(--fs-md) }
.res { font: 600 var(--fs-xs) var(--mono); text-transform: uppercase; letter-spacing: 0.05em; padding: 3px 8px; border-radius: var(--r-sm); background: var(--chip-bg); margin-left: auto }
.res.Pass { color: var(--pass) } .res.Fail { color: var(--fail) } .res.Blocked { color: var(--blocked) } .res.Inconclusive, .res.Other { color: var(--inc) } .res.UIDifference { color: var(--uidiff) } .res.Observation { color: var(--obs) }
.disp { font: var(--fs-xs) var(--mono); color: var(--muted) }
.xl { display: flex; gap: 10px; font-size: var(--fs-sm) }
.xl a { color: var(--accent); text-decoration: none } .xl a:hover { text-decoration: underline }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 16px }
.grid h4 { margin: 0 0 2px; font: 600 var(--fs-xs) var(--mono); text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted) }
.grid p { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere }
.grid > div { padding: 10px 0 }
/* The two parts a reader looks for stand out (user, 2026-11-25): the Problem, a plain statement on top of the card across
   its width, and What happened, the run's own record, in a tinted box of the result's colour. */
.found { --tone: var(--muted); border: 1px solid color-mix(in srgb, var(--tone) 45%, var(--line)); border-left: 4px solid var(--tone); background: color-mix(in srgb, var(--tone) 7%, var(--panel)); border-radius: var(--r-md); padding: 10px 12px !important }
.found.Fail { --tone: var(--fail) } .found.Blocked { --tone: var(--blocked) } .found.Pass { --tone: var(--pass) } .found.Inconclusive, .found.Other { --tone: var(--inc) } .found.UIDifference { --tone: var(--uidiff) } .found.Observation { --tone: var(--obs) }
.found > h4, .problem > h4 { color: var(--tone); font-size: var(--fs-xs); font-weight: 700; margin-bottom: 6px }
.problem { --tone: var(--fail); border: 1px solid color-mix(in srgb, var(--tone) 55%, var(--line)); border-left: 4px solid var(--tone); background: color-mix(in srgb, var(--tone) 12%, var(--panel)); border-radius: var(--r-md); padding: 10px 12px }
.problem.Blocked { --tone: var(--blocked) } .problem.UIDifference { --tone: var(--uidiff) } .problem.Pass { --tone: var(--pass) } .problem.Ruled { --tone: var(--notrun) }
.problem > h4 { margin: 0 0 6px; font-family: var(--mono); text-transform: uppercase; letter-spacing: 0.06em; display: flex; gap: 6px; align-items: center }
.problem > h4 svg { width: 14px; height: 14px }
.problem .pt { font-weight: 650; font-size: var(--fs-md) }
.problem p { margin: 0; font-weight: 600; overflow-wrap: anywhere }
.problem .sub { margin-top: 4px; font-weight: 400; font-size: var(--fs-sm); color: var(--muted) }
.why { margin-top: 6px; font-size: var(--fs-md); color: var(--blocked) }
.bug { font: 600 0.82em var(--mono); background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-sm); padding: 0 4px; color: inherit; text-decoration: none }
a.bug:hover { border-color: var(--fail); color: var(--fail) }
/* What happened, for a failed case (user, 2026-11-25): first the problems, one line per eBug the case belongs to (its
   title in full, the ticket, how it is linked), then what the run recorded, one line per step when it names steps */
.prob, .steps { margin: 0; padding: 0; list-style: none; display: grid; gap: 5px }
.prob li { overflow-wrap: anywhere; display: flex; flex-wrap: wrap; gap: 2px 8px; align-items: baseline }
.prob .pt { flex: 1 1 18em; min-width: 0 }
/* an eBug's status in eCL, a tag at the right of its line (2026-12-31): red while the case still waits on it, green once
   a fix is there, muted when it ended with no fix or was never read */
.prob .st { margin-left: auto; font: 600 var(--fs-xs) var(--mono); background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-sm); padding: 1px 6px; white-space: nowrap; color: var(--muted) }
.prob .st.open { color: var(--fail) } .prob .st.fixed { color: var(--pass) }
.problem > h4.by { margin-top: 10px }
.prob .kd { font: var(--fs-xs) var(--mono); text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); white-space: nowrap }
.prob .none { color: var(--muted) }
.prob .bug { white-space: nowrap }
/* a phone: the three parts of a case under each other */
@media (max-width: 760px) { .grid { grid-template-columns: minmax(0, 1fr) } }
.steps li { overflow-wrap: anywhere; padding-left: 1.3em; position: relative }
.steps li::before { content: '·'; position: absolute; left: 0.3em; color: var(--muted); font-weight: 700 }
.steps li.ok { color: var(--muted) } .steps li.ok::before { content: '✓'; left: 0; color: var(--pass) }
.steps li.bad::before { content: '✕'; left: 0; color: var(--fail) }
.small { font-size: var(--fs-sm); color: var(--muted) }
.empty { color: var(--muted); padding: 24px 0 }
/* A case's screenshots: one row of small copies, scrolled sideways, each a button that opens the viewer. These rules and
   the viewer's were dropped by mistake on 2026-11-25 and put back 2026-12-28. */
.shots { display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 4px }   /* 2px: room for a thumbnail's focus ring */
.shots button { border: 1px solid var(--line); background: var(--chip-bg); color: inherit; padding: 0; border-radius: var(--r-sm); cursor: zoom-in; flex: none; display: grid }
.shots img { height: 220px; width: auto; display: block; border-radius: var(--r-sm) var(--r-sm) 0 0 }
@media (max-width: 760px) { .shots img { height: 180px } }   /* after the rule it changes: the same weight, the later one wins */
.shots span { font: var(--fs-xs) var(--mono); color: var(--muted); padding: 2px 6px; max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left }
/* The viewer: a modal <dialog> over the whole window (2026-12-28), so the browser keeps focus inside it, closes it on
   Esc and holds the page behind still. Dark in both themes, as a screenshot is judged against black: its colours are
   its own, not the page's tokens. */
dialog.lb { position: fixed; inset: 0; width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; border: 0; padding: 0; background: rgba(5, 10, 12, 0.94); color: #e3ecec; --focus: #9fd6da }
dialog.lb[open] { display: grid; grid-template-rows: auto minmax(0, 1fr) }
.lb .bar2 { display: flex; gap: 10px; align-items: center; padding: 10px 16px; font: var(--fs-sm) var(--mono) }
.lb .bar2 button { font: 600 var(--fs-md) var(--body); background: #2a3a3c; color: #fff; border: 0; border-radius: var(--r-md); padding: 6px 12px; cursor: pointer }
.lb .bar2 .cap { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }
.lb .stage { display: grid; place-items: center; min-height: 0; padding: 0 16px 16px }
.lb .stage img { max-width: 100%; max-height: 100%; min-height: 0; object-fit: contain }
html:has(dialog.lb[open]) { overflow: hidden }
</style>
</head>
<body>
<div class="wrap">
  <header style="display:grid;gap:12px">
    <div class="top"><div class="eyebrow" id="eyebrow"></div><div class="lang" role="group" aria-label="Language"><button type="button" data-l="en">English</button><button type="button" data-l="zh">中文</button></div></div>
    <h1 id="h"></h1>
    <div class="runrow"><label class="runpick"><span id="runl">Run</span><select id="run"></select></label><div class="meta cb-meta" id="meta"></div></div>
    <p class="small" id="note" style="margin:0" hidden></p>
    <div class="bar" id="bar"></div>
  </header>
  <div class="tools" id="tools">
    <div class="trow"><span id="rchips" class="cb-cluster" role="group" aria-label="Result"></span><span class="end"><span class="count" id="count" role="status" aria-live="polite"></span><label class="only"><input type="checkbox" id="compact"> <span id="compactl"></span></label></span></div>
    <div class="trow"><select id="seg" aria-label="Segment"></select><select id="disp" aria-label="Disposition"></select><select id="ev" aria-label="Evidence"></select><select id="bug" aria-label="eBug" hidden></select><input type="search" id="q" autocomplete="off"></div>
  </div>
  <div class="list" id="list"></div>
</div>
<dialog class="lb" id="lb" aria-label="Screenshot"><div class="bar2"><button type="button" id="lbprev" aria-label="Previous screenshot">←</button><button type="button" id="lbnext" aria-label="Next screenshot">→</button><span class="cap" id="lbcap" aria-live="polite"></span><button type="button" id="lbclose" aria-label="Close">✕</button></div><div class="stage"><img id="lbimg" alt=""></div></dialog>
<script>
/*__SHARED_JS__*/
let D = __DATA__;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// Language: English or 中文 for what the page writes itself and the case text (from the table's Chinese copy); what
// the run recorded (What happened, Blocked because) stays as recorded.
// Served by scripts/pages.ts the tab bar holds the switch; a static results.html keeps its own.
let L = 'en';
if (window.SPEC_AGENT_V2) L = window.SPEC_AGENT_V2.lang; else try { if (localStorage.getItem('spec-agent-v2-lang') === 'zh') L = 'zh'; } catch (e) {}
const T = {
  en: { eyebrow: 'Spec Agent v2 results', title: f => `${f} · Results`, run: 'Run', build: 'Build', cases: 'cases', recorded: 'Recorded', all: 'All',
    latest: 'Latest results', latestOpt: 'Latest results (each case at its newest)', runsGroup: n => `Runs, newest first (${n})`, latestMeta: 'Each case at its newest result', fromRuns: 'from', from: 'from', anyEv: 'Any evidence',
    allSeg: 'All segments', allDisp: 'All dispositions', search: 'Search ID, section, action, result or eBug', only: 'With screenshots only',
    compact: 'Compact list', attention: 'Needs attention', other: 'Other', otherT: 'Results that are none of Pass, Fail, UI Difference, Observation and Blocked (what the Dashboard counts as other)', ownT: 'A result word that is not one of the run log\'s: shown as recorded',
    draft: d => `Table not reviewed yet (draft ${d})`, draftT: 'These results were recorded on a draft nobody has saved. The Dashboard shows them marked as such and leaves them out of its totals until the table is saved.', noBugF: 'Fail or UI difference with no eBug', gone: n => `Screenshots for ${n} cases stay on the computer that ran the test, so they are not shown here.`, notHere: 'not on this computer',
    shown: (n, m) => `${n} of ${m}`, pre: 'Precondition', action: 'Action', expected: 'Expected result', actual: 'What happened', why: 'Blocked because',
    files: 'Other evidence', none: 'No case matches these filters.', noRuns: 'No run has recorded results yet (runs/*/results.csv).', runFail: n => `Could not read 「${n}」 from the server: the sign-in may have ended, or the server stopped. Reload the page to try again.`,
    review: 'cases', plan: 'progress', runPlan: 'Progress of this run', spec: 'coverage', report: 'report.md in the run folder', at: 'recorded', prio: 'priority', needs: 'needs', shot: 'screenshots',
    aria: { lang: 'Language', rchips: 'Result', seg: 'Segment', disp: 'Disposition', ev: 'Evidence', bug: 'eBug', lb: 'Screenshot', lbprev: 'Previous screenshot', lbnext: 'Next screenshot', lbclose: 'Close' },
    problem: 'Problem', problems: 'Problems', seen: 'What the run recorded', ebug: 'eBug', kind: { filed: 'filed from this run', known: 'existing ticket', mentioned: 'named in the result' }, noBug: 'No eBug linked', held: 'PM question · not filed', withBug: 'With an eBug',
    kindT: { filed: 'Filed from this run: the eBug draft names this case as a report step.', known: 'An existing ticket this failure repeats (the batch\'s dedupe list), so no new eBug was filed.', mentioned: 'An eBug code named in the recorded result.' },
    noBugT: 'No filed batch names this case and its result names no eBug code.',
    blockedBy: 'Blocked behind', kindTB: { filed: 'Filed from this run: the eBug draft names this case as blocked behind the failure it reports.', known: 'An existing ticket this case is blocked behind (the batch\'s dedupe list, or the table\'s case links).', mentioned: 'An eBug code named in the recorded reason.' },
    unread: 'status not read', stateT: { open: 'Still waiting for a fix in eCL.', fixed: 'Fixed in eCL: RD resolved it, a build or a TR holds the fix, or it is closed.', ended: 'Finished in eCL with no fix.', none: 'Nobody has read this ticket from eCL yet: 「Refresh eBugs」 on the Dashboard reads it.' },
    retestP: { Blocked: 'The eBugs this case waits on are fixed or finished in eCL: run it again on a build that has the fix.', Fail: 'The eBugs of this case are fixed or finished in eCL: check it again on a build that has the fix.' }, retestTag: 'check again',
    allBugs: 'All eBugs', retestF: n => `To check again: eBug fixed (${n})`, bugGroup: { open: n => `Waiting for a fix (${n})`, fixed: n => `Fixed: check its cases again (${n})`, ended: n => `Ended with no fix (${n})` }, bugOpt: (code, status, n) => `${code} · ${status} · ${n} ${n === 1 ? 'case' : 'cases'}`,
    closedH: { fixed: 'eBug closed: counted as Pass', ruled: 'eBug ruled not a bug: counted as Pass' }, closedTag: { fixed: 'eBug closed', ruled: 'eBug ruled not a bug' },
    ruledH: { fixed: 'Fixed and verified again: counted as Pass', ruled: 'Ruled not a bug: counted as Pass' }, ruledTag: { fixed: 'fixed, verified', ruled: 'ruled not a bug' },
    closedP: { fixed: (was, run) => `${run} recorded ${was}, and the case has not been run since. Every eBug it failed on is closed in eCL (the fix was verified), so it counts as Pass.`,
      ruled: (was, run) => `${run} recorded ${was}, and the case has not been run since. Every eBug it failed on is finished in eCL and at least one was ruled not a bug (NAB), so it counts as Pass.` },
    ruledP: { fixed: (was, run) => `${run} recorded ${was}, and the case has not been run since. The eBug review marked its finding fixed and verified again, so no eBug was filed and it counts as Pass.`,
      ruled: (was, run) => `${run} recorded ${was}, and the case has not been run since. The eBug review ruled that this is not a bug, so it counts as Pass.` } },
  zh: { eyebrow: '測試表執行結果', title: f => `${f} · 結果`, run: '執行', build: '版本', cases: '個案例', recorded: '記錄時間', all: '全部',
    latest: '最新結果', latestOpt: '最新結果（各案例的最新一次）', runsGroup: n => `各次執行，由新到舊（${n}）`, latestMeta: '各案例取最新一次的結果', fromRuns: '來自', from: '來自', anyEv: '全部證據',
    allSeg: '全部段落', allDisp: '全部歸類', search: '搜尋 ID、區段、操作、結果或 eBug', only: '只看有截圖的',
    compact: '精簡清單', attention: '需要處理', other: '其他', otherT: '不屬於通過、失敗、介面差異、觀察、受阻的結果（總覽計為「其他」）', ownT: '此結果用詞不是執行紀錄的結果，依記錄原樣顯示',
    draft: d => `表格尚未審閱（草稿 ${d}）`, draftT: '這些結果記錄在尚未儲存的草稿上。總覽會標示為草稿結果，表格儲存前不計入合計。', noBugF: '失敗或介面差異但沒有 eBug', gone: n => `${n} 個案例的截圖留在執行測試的電腦上，這裡不會顯示。`, notHere: '不在這台電腦上',
    shown: (n, m) => `${n} / ${m}`, pre: '前置條件', action: '操作', expected: '預期結果', actual: '實際情況', why: '受阻原因',
    files: '其他證據', none: '沒有符合篩選條件的案例。', noRuns: '還沒有任何執行記錄結果（runs/*/results.csv）。', runFail: n => `無法從伺服器讀取「${n}」：登入可能已過期，或伺服器已停止。請重新載入頁面再試一次。`,
    review: '案例', plan: '進度', runPlan: '這次執行的進度', spec: '覆蓋率', report: '執行資料夾內的 report.md', at: '記錄於', prio: '優先度', needs: '需要', shot: '張截圖',
    aria: { lang: '語言', rchips: '結果', seg: '段落', disp: '歸類', ev: '證據', bug: 'eBug', lb: '截圖', lbprev: '上一張截圖', lbnext: '下一張截圖', lbclose: '關閉' },
    problem: '問題', problems: '問題', seen: '執行紀錄', ebug: 'eBug', kind: { filed: '本次執行開立', known: '既有單', mentioned: '結果中提及' }, noBug: '未連結 eBug', held: 'PM 問題 · 未開單', withBug: '有 eBug 的',
    kindT: { filed: '本次執行開立：eBug 草稿把此案例列為報告步驟。', known: '此失敗重複的既有單（該批的去重清單），因此沒有另開新單。', mentioned: '記錄的結果中提到的 eBug 編號。' },
    noBugT: '沒有任何已開立的批次列出此案例，結果中也沒有 eBug 編號。',
    blockedBy: '受阻於', kindTB: { filed: '本次執行開立：eBug 草稿把此案例列為受該失敗阻擋。', known: '此案例受阻於這張既有單（該批的去重清單，或表格的案例連結）。', mentioned: '記錄的受阻原因中提到的 eBug 編號。' },
    unread: '狀態未讀取', stateT: { open: 'eCL 上仍在等待修正。', fixed: 'eCL 上已修正：RD 已解決、版本或 TR 已含修正，或已關閉。', ended: 'eCL 上已結案，沒有修正。', none: '還沒有人從 eCL 讀取這張單：在總覽按「重新整理 eBug」讀取。' },
    retestP: { Blocked: '此案例所等的 eBug 在 eCL 都已修正或結案：請在含修正的版本上補測。', Fail: '此案例的 eBug 在 eCL 都已修正或結案：請在含修正的版本上再確認。' }, retestTag: '可補測',
    allBugs: '全部 eBug', retestF: n => `可補測：eBug 已修正（${n}）`, bugGroup: { open: n => `等待修正（${n}）`, fixed: n => `已修正：可補測其案例（${n}）`, ended: n => `未修正即結案（${n}）` }, bugOpt: (code, status, n) => `${code} · ${status} · ${n} 個案例`,
    closedH: { fixed: 'eBug 已關閉：計為通過', ruled: 'eBug 判定非 bug：計為通過' }, closedTag: { fixed: 'eBug 已關閉', ruled: 'eBug 判定非 bug' },
    ruledH: { fixed: '已修正並重驗：計為通過', ruled: '判定非 bug：計為通過' }, ruledTag: { fixed: '已修正重驗', ruled: '判定非 bug' },
    ruledP: { fixed: (was, run) => `${run} 記錄為${RES_ZH[was] ?? was}，之後沒有再執行。eBug 審核時此問題已修正並重驗，因此沒有開單，計為通過。`,
      ruled: (was, run) => `${run} 記錄為${RES_ZH[was] ?? was}，之後沒有再執行。eBug 審核時判定這不是 bug，因此計為通過。` },
    closedP: { fixed: (was, run) => `${run} 記錄為${RES_ZH[was] ?? was}，之後沒有再執行。此案例失敗所對應的 eBug 在 eCL 都已關閉（修正已驗證），因此計為通過。`,
      ruled: (was, run) => `${run} 記錄為${RES_ZH[was] ?? was}，之後沒有再執行。此案例失敗所對應的 eBug 在 eCL 都已結案，且至少一張判定非 bug（NAB），因此計為通過。` } },
};
const t = k => T[L][k] ?? T.en[k];
// Ruled: no longer given (user, 2026-12-17: a case ruled not a bug counts as Pass, lib/closed-bugs.ts); kept so an old
// link with res=Ruled still opens
// UI Difference and Observation (user, 2026-12-30; lib/results.ts): a UI Difference is like a Fail (it needs attention,
// shows its eBugs and its Problem block), an Observation like a Pass with a note
const RES = ['Pass', 'Fail', 'UI Difference', 'Ruled', 'Observation', 'Blocked', 'Inconclusive', 'Not run'];   // the order of Progress's bar and legend too
const ATTN = ['Fail', 'UI Difference', 'Blocked', 'Inconclusive'], IMG = /\.(png|jpe?g|webp)$/i, FINDING = ['Fail', 'UI Difference'];
// A result word that is not one of the run log's (2026-12-30: a results.csv written by hand or converted from another
// tool held two words the log did not have yet; 20 of 76 cases had no chip, no share of the bar and no filter). Such a
// word is shown under its own name after the log's own, in the colour of Inconclusive; it needs attention, since the
// run rules have no such verdict; and 「Other」 (res=other, the Dashboard's link) is every result that is none of the
// five the Dashboard's columns count, as it counts them (lib/boards.ts latestTally › other).
const own = r => RES.includes(r), isOther = r => !['Pass', 'Fail', 'UI Difference', 'Ruled', 'Observation', 'Blocked', 'Not run'].includes(r), attn = r => ATTN.includes(r) || !own(r);
const shownRes = c => [...RES.filter(r => c[r]), ...Object.keys(c).filter(r => !own(r)).sort()];
const klass = r => own(r) ? r.replace(/ /g, '') : 'Other';
const RES_ZH = { Pass: '通過', Fail: '失敗', 'UI Difference': '介面差異', Ruled: '非 bug', Observation: '觀察', Blocked: '受阻', Inconclusive: '無法判定', 'Not run': '未執行' };
const resName = r => L === 'zh' ? RES_ZH[r] ?? r : r === 'Ruled' ? 'Not a bug' : r;
const COLOR = r => `var(--${({ Pass: 'pass', Fail: 'fail', 'UI Difference': 'uidiff', Observation: 'obs', Blocked: 'blocked', Inconclusive: 'inc' })[r] ?? (own(r) ? 'notrun' : 'inc')})`;
const PAGES = window.SPEC_AGENT_V2?.pages ?? {};
// served (not a results.html file): the list asks for small copies; the viewer always opens the original
const THUMB = location.protocol === 'file:' ? '' : '?thumb';
const fmt = s => s ? cbWhen(s) : '';
// eBug codes in a result (DRI261898P0001, DRI261893-0124) stand out and open the ticket in eCL (the address the
// ebug-tr-filer skill prescribes)
const ECL = code => `https://ecl.cyberlink.com/Ebug/eBugHandle/HandleMainEbug.asp?BugCode=${encodeURIComponent(code)}`;
const bugs = s => esc(s).replace(/\b([A-Z]{3}\d{6}(?:P|-)\d{4})\b/g, c => `<a class="bug" href="${ECL(c)}" target="_blank" rel="noopener noreferrer">${c}</a>`);
const BUG_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><ellipse cx="8" cy="9.5" rx="3.6" ry="4.5"/><path d="M8 5v9M4.4 8H1.8M14.2 8h-2.6M4.6 11.6l-2 1.6M11.4 11.6l2 1.6M5 6l-1.6-1.6M11 6l1.6-1.6M6 4.6a2 2 0 0 1 4 0"/></svg>';
// the problems of a failed case: one line per eBug it belongs to, with the ticket's title in full
// The Problem block on top of a failed or blocked case: what is wrong, in one plain statement. A failed case names its
// eBugs (the ticket's title in full, the ticket, how it is linked); with no eBug linked it is the first sentence the run
// recorded (run.md: a Fail's text opens with the problem). A blocked case says why.
const firstSentence = x => { const s = String(x || '').replace(/\s+/g, ' ').trim(), m = s.match(/^.{40,}?[.。](?=\s|$)/); return m ? m[0] : s.length > 260 ? `${s.slice(0, 259)}…` : s; };
function problems(c) {
  // Latest results: a Fail counted by what eCL says about its eBugs, with what was recorded and each eBug's status
  if (c.closed) { const x = c.closed, by = x.bugs.length ? 'closed' : 'ruled';   // by its eBugs, or by the eBug review's ruling alone
    const li = [...x.bugs.map(b => { const e = c.ebugs.find(y => y.code === b.code); return `<li>${e?.title ? `<span class="pt">${esc(e.title)}</span> ` : ''}<a class="bug" href="${ECL(b.code)}" target="_blank" rel="noopener noreferrer">${esc(b.code)}</a> <span class="kd">${esc(b.status)}</span></li>`; }),
      ...(x.rulings ?? []).map(r => `<li><span class="pt">${bugs(r.text)}</span>${r.entry ? ` <span class="kd">${esc(r.entry)}</span>` : ''}</li>`)];
    return `<div class="problem Pass"><h4>${BUG_ICON}${t(`${by}H`)[x.state]}</h4><p>${esc(t(`${by}P`)[x.state](x.was, c.fromName ?? ''))}</p><ul class="prob">${li.join('')}</ul></div>`; }
  // a blocked case (2026-12-31): why, in the run's words (the reason written for it, else the first sentence
  // recorded), then the eBugs it is blocked behind, each with its status in eCL
  if (c.result === 'Blocked') { const why = c.why || (c.ebugs.length ? firstSentence(c.actual) : '');
    if (!why && !c.ebugs.length) return '';
    return `<div class="problem Blocked">${why ? `<h4>${t('why')}</h4><p>${bugs(why)}${c.why && c.group ? ` <span class="disp">${esc(c.group)}</span>` : ''}</p>` : ''}${c.ebugs.length ? `<h4${why ? ' class="by"' : ''}>${BUG_ICON}${t('blockedBy')}</h4><ul class="prob">${c.ebugs.map(b => bugLine(c, b)).join('')}</ul>${retestLine(c)}` : ''}</div>`; }
  if (!FINDING.includes(c.result)) return '';
  const li = c.ebugs.map(b => bugLine(c, b));
  const body = li.length ? `<ul class="prob">${li.join('')}</ul>${retestLine(c)}` : `<p>${bugs(firstSentence(c.actual)) || '—'}</p><div class="sub" title="${esc(t('noBugT'))}">${esc(c.disp === 'question' ? t('held') : t('noBug'))}</div>`;
  return `<div class="problem${c.result === 'UI Difference' ? ' UIDifference' : ''}"><h4>${BUG_ICON}${li.length > 1 ? t('problems') : t('problem')}</h4>${body}</div>`;
}
// one eBug of a failed or blocked case: its title, the ticket, how it is linked, and its status in eCL at the right
const bugLine = (c, b) => { const st = b.status ? b.state ?? 'open' : 'none';
  return `<li title="${esc(t(c.result === 'Blocked' ? 'kindTB' : 'kindT')[b.kind])}">${b.title ? `<span class="pt">${esc(b.title)}</span> ` : ''}<a class="bug" href="${ECL(b.code)}" target="_blank" rel="noopener noreferrer">${esc(b.code)}</a> <span class="kd">${esc(t('kind')[b.kind])}</span> <span class="st ${st}" title="${esc(t('stateT')[st])}">${esc(b.status || t('unread'))}</span></li>`; };
// A case to check again (2026-12-31): failed or blocked, with eBugs, none of them still waiting in eCL and at least one
// fixed. One whose tickets all ended with no fix is not: nothing changed in the app, so it needs a ruling, not a run.
const retest = c => (c.result === 'Blocked' || FINDING.includes(c.result)) && c.ebugs.length > 0 && c.ebugs.every(b => b.status && b.state !== 'open') && c.ebugs.some(b => b.state === 'fixed');
const retestLine = c => retest(c) ? `<div class="sub">${esc(t('retestP')[c.result === 'Blocked' ? 'Blocked' : 'Fail'])}</div>` : '';
// what the run recorded: a result that names its steps ("Step 1 (…): … pass. Step 2: … defect …") reads one line per
// step, a step that passed marked ✓ and one the text calls a defect, a failure or a PM question ✕; anything else as written
const STEP = /^steps? \d/i;
function recorded(c) {
  const parts = c.actual.split(/(?<=[.;]\s)(?=[Ss]teps? \d+(?:\s*[–-]\s*\d+)?\s*[(:,])/).map(x => x.trim()).filter(Boolean);
  if (parts.filter(x => STEP.test(x)).length < 2) return `<p>${bugs(c.actual) || '—'}</p>`;
  const kind = x => !STEP.test(x) ? '' : /\bpass(?:ed)?\)?[.;]?$/i.test(x) ? 'ok' : /\b(?:defect|fail(?:s|ed|ure)?|PM question)\b/i.test(x) ? 'bad' : '';
  return `<ul class="steps">${parts.map(x => `<li class="${kind(x)}">${bugs(x)}</li>`).join('')}</ul>`;
}

// ev: the Evidence filter, one of '', 'shots' (with screenshots), 'bug' (with an eBug), 'nobug' (failed with no eBug)
// bug: the eBug filter (2026-12-31), '' or one eBug's code (its failed and blocked cases), or 'retest' (the cases to
// check again, above)
let run = null, res = 'attention', seg = '', disp = '', q = '', ev = '', bug = '', focus = '', shots = [], at = 0;
// every case shows its whole record (user, 2026-11-06); Compact list folds them to one line each. flip: the cases opened
// or closed by hand against that, kept across redraws
let compact = false; try { compact = !!localStorage.getItem('results-compact'); } catch (e) {}
const flip = new Set(), isOpen = id => compact ? flip.has(id) : !flip.has(id);
// another run's cases are fetched when it is opened, and kept (a static results.html has them all)
const loaded = {};
// Only a list of cases is kept (2026-12-29): a refusal (401 { error, signin } once a sign-in ended, 404 for a run that
// is gone) was stored as the run's cases and never asked for again, so the run could not be shown until a reload.
async function ensure(r) { if (!r || r.cases) return; if (!loaded[r.id]) { const x = await fetch(`run.json?id=${encodeURIComponent(r.id)}`, { cache: 'no-store' }), j = x.ok ? await x.json().catch(() => null) : null;
  if (!Array.isArray(j)) throw new Error(`run.json ${x.status}`); loaded[r.id] = j; } r.cases = loaded[r.id]; }
// have(r): r's cases are here. A run that could not be read is named in the header's note (`fail`), the page stays on
// the run it shows, and the next choice of that run asks the server again.
let fail = null;
const have = async r => { try { await ensure(r); fail = null; return true; } catch (e) { fail = r; return false; } };
// Progress shows a run that has a phase (its run-state names one: P1, R2, MUI); design passes and rechecks have none
const planOf = r => PAGES.plan && r.phase ? `${PAGES.plan}?run=${encodeURIComponent(r.phase)}` : '';
const runName = r => r.all ? t('latest') : r.phase || r.id.replace(/^\d{4}-\d{2}-\d{2}-/, '').toUpperCase();
// the runs and, first, 「Latest results」: each case at its newest result from any run (the Dashboard's Pass, Fail, Blocked)
const ALL = () => D.latest ? [D.latest, ...D.runs] : D.runs;
// with no run named the page opens on 「Latest results」 (user, 2026-12-03), as the Dashboard's figures do
const FIRST = () => ALL()[0];

function header() {
  document.documentElement.lang = L === 'zh' ? 'zh-Hant' : 'en';
  $('eyebrow').textContent = t('eyebrow');
  $('h').textContent = t('title')(D.title);
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === L)));
  // the run: 「Latest results」, then every run newest first, each with its date and size; the chosen run's counts are
  // on the result chips below, so the list stays one line per run
  $('runl').textContent = t('run');
  const opt = (r, i) => `<option value="${i}"${r === run ? ' selected' : ''}>${esc(r.all ? t('latestOpt') : `${runName(r)} · ${cbWhen(r.first).slice(0, 5)} · ${r.n} ${t('cases')}`)}</option>`;
  $('run').innerHTML = ALL().map((r, i) => r.all ? opt(r, i) : '').join('') + (D.runs.length ? `<optgroup label="${esc(t('runsGroup')(D.runs.length))}">${ALL().map((r, i) => r.all ? '' : opt(r, i)).join('')}</optgroup>` : '');
  if (!run) { $('meta').textContent = ''; $('bar').innerHTML = ''; $('note').hidden = !fail; $('note').textContent = fail ? t('runFail')(runName(fail)) : ''; return; }
  $('meta').innerHTML = [run.all ? `<span>${esc(t('latestMeta'))}${run.from?.length ? `, ${t('fromRuns')} <b>${esc(run.from.join(', '))}</b>` : ''}</span>` : `<span>${t('run')} <b>${esc(run.id)}</b></span>`, run.build && `<span>${t('build')} <b>${esc(run.build)}</b></span>`,
    `<span>${t('recorded')} <b>${esc(cbSpan(run.first, run.last, L))}</b></span>`, run.report && `<span>${t('report')}</span>`,
    D.draft && `<span class="cb-warn" title="${esc(t('draftT'))}">${esc(t('draft')(D.draft))}</span>`,
    planOf(run) && `<span><a href="${esc(planOf(run))}">${t('runPlan')} →</a></span>`].filter(Boolean).join('');
  const cs = run.cases ?? [], gone = cs.filter(c => !c.shots.length && c.files.some(f => IMG.test(f))).length;
  $('note').hidden = !gone && !fail; $('note').textContent = [fail ? t('runFail')(runName(fail)) : '', gone ? t('gone')(gone) : ''].filter(Boolean).join(' ');
  const n = cs.length || 1, c = tally(cs);
  $('bar').innerHTML = shownRes(c).map(r => `<span style="width:${c[r] / n * 100}%;background:${COLOR(r)}" title="${esc(resName(r))} ${c[r]}"></span>`).join('');
}
const tally = cs => cs.reduce((m, c) => (m[c.result] = (m[c.result] ?? 0) + 1, m), {});
function tools() {
  const cs = run?.cases ?? [], c = tally(cs);
  const nAttn = cs.filter(x => attn(x.result)).length, others = Object.keys(c).filter(isOther), nOther = others.reduce((n, r) => n + c[r], 0);
  // what a screen reader calls each unlabelled control, in the page's language (2026-12-28)
  for (const [id, name] of Object.entries(t('aria'))) (id === 'lang' ? document.querySelector('.lang') : $(id))?.setAttribute('aria-label', name);
  $('q').setAttribute('aria-label', t('search'));
  // a redraw (new results, the language) leaves keyboard focus on the chip it was on (2026-12-28)
  const held = $('rchips').contains(document.activeElement) ? document.activeElement.dataset.r : null;
  // 「Other」 is drawn when the address asks for it (the Dashboard's link) or when it groups more than one word
  $('rchips').innerHTML = `<button type="button" class="chip" data-r="attention" aria-pressed="${res === 'attention'}">${t('attention')} <span class="n">${nAttn}</span></button><button type="button" class="chip" data-r="all" aria-pressed="${res === 'all'}">${t('all')} <span class="n">${cs.length}</span></button>`
    + shownRes(c).map(r => `<button type="button" class="chip" data-r="${esc(r)}" aria-pressed="${res === r}"${own(r) ? '' : ` title="${esc(t('ownT'))}"`}><i style="background:${COLOR(r)}"></i>${esc(resName(r))} <span class="n">${c[r]}</span></button>`).join('')
    + (res === 'other' || others.length > 1 ? `<button type="button" class="chip" data-r="other" aria-pressed="${res === 'other'}" title="${esc(t('otherT'))}">${t('other')} <span class="n">${nOther}</span></button>` : '');
  // a press changes the chips in place and redraws only the list, so focus stays on the chip pressed
  const chips = [...$('rchips').querySelectorAll('button')];
  chips.forEach(b => b.onclick = () => { res = b.dataset.r; chips.forEach(x => x.setAttribute('aria-pressed', String(x === b))); list(); });
  if (held != null) chips.find(b => b.dataset.r === held)?.focus({ preventScroll: true });
  const segs = [...new Set(cs.map(c => c.seg).filter(Boolean))], disps = [...new Set(cs.map(c => c.disp).filter(Boolean))].sort();
  $('seg').innerHTML = `<option value="">${t('allSeg')}</option>` + segs.map(s => `<option${s === seg ? ' selected' : ''}>${esc(s)}</option>`).join('');
  $('disp').innerHTML = `<option value="">${t('allDisp')}</option>` + disps.map(s => `<option${s === disp ? ' selected' : ''}>${esc(s)}</option>`).join('');
  $('q').placeholder = t('search'); $('compactl').textContent = t('compact');
  // Evidence (user, 2026-12-03: three checkboxes made one choice); screenshots only where some are on this computer
  const evs = [['', t('anyEv')], ...(cs.some(c => c.shots.length) || ev === 'shots' ? [['shots', t('only')]] : []), ['bug', t('withBug')], ['nobug', t('noBugF')]];
  $('ev').innerHTML = evs.map(([v, l]) => `<option value="${v}"${v === ev ? ' selected' : ''}>${esc(l)}</option>`).join('');
  // eBug: every ticket the run's failed and blocked cases are linked to, by where it stands in eCL, with how many
  // cases wait on it; first the cases to check again. Shown when the run has a linked eBug.
  const of = new Map();
  for (const c of cs) if (c.result === 'Blocked' || FINDING.includes(c.result)) for (const b of c.ebugs) { const k = b.code.toUpperCase(), e = of.get(k) ?? of.set(k, { code: k, status: b.status, state: b.status ? b.state ?? 'open' : 'open', n: 0 }).get(k); e.n++; }
  const opt = e => `<option value="${esc(e.code)}"${e.code === bug ? ' selected' : ''}>${esc(t('bugOpt')(e.code, e.status || t('unread'), e.n))}</option>`;
  const groups = ['fixed', 'open', 'ended'].map(st => { const es = [...of.values()].filter(e => e.state === st).sort((a, b) => a.code.localeCompare(b.code)); return es.length ? `<optgroup label="${esc(t('bugGroup')[st](es.length))}">${es.map(opt).join('')}</optgroup>` : ''; }).join('');
  $('bug').hidden = !of.size && !bug;
  $('bug').innerHTML = `<option value="">${t('allBugs')}</option><option value="retest"${bug === 'retest' ? ' selected' : ''}>${esc(t('retestF')(cs.filter(retest).length))}</option>${groups}`
    + (bug && bug !== 'retest' && !of.has(bug) ? `<option value="${esc(bug)}" selected>${esc(t('bugOpt')(bug, t('unread'), 0))}</option>` : '');
}
const match = c => (res === 'all' || (res === 'attention' ? attn(c.result) : res === 'other' ? isOther(c.result) : c.result === res)) && (!seg || c.seg === seg) && (!disp || c.disp === disp) && (ev !== 'shots' || c.shots.length)
  && (ev !== 'bug' || c.ebugs.length) && (ev !== 'nobug' || (FINDING.includes(c.result) && !c.ebugs.length))
  && (!bug || (bug === 'retest' ? retest(c) : c.ebugs.some(b => b.code.toUpperCase() === bug)))
  && (!q || [c.id, c.section, c.action, c.expected, ...Object.values(c.zh ?? {}), c.actual, c.why, c.disp, ...c.ebugs.flatMap(b => [b.code, b.title, b.status])].join(' ').toLowerCase().includes(q));
function cardBody(c) {
  const links = [PAGES.review && `<a href="${esc(PAGES.review)}#${encodeURIComponent(c.id)}">${t('review')} →</a>`,
    PAGES.plan && `<a href="${esc(planOf(run) || PAGES.plan)}#case=${encodeURIComponent(c.id)}">${t('plan')} →</a>`,
    PAGES.coverage && `<a href="${esc(PAGES.coverage)}#case=${encodeURIComponent(c.id)}">${t('spec')} →</a>`].filter(Boolean).join('');
  return `${problems(c)}<div class="grid">
    <div>${c.pre ? `<h4>${t('pre')}</h4><p class="small">${esc(ZT(c, 'pre'))}</p>` : ''}<h4>${t('action')}</h4><p>${esc(ZT(c, 'action'))}</p></div>
    <div><h4>${t('expected')}</h4><p>${esc(ZT(c, 'expected'))}</p></div>
    <div class="found ${klass(c.closed?.was ?? c.result)}"><h4>${t('actual')}</h4>${recorded(c)}${c.files.length ? `<div class="small" style="margin-top:6px">${t('files')}: ${c.files.map(esc).join(' ')}${!c.shots.length && c.files.some(f => IMG.test(f)) ? ` (${t('notHere')})` : ''}</div>` : ''}</div>
  </div>
  ${c.shots.length ? `<div class="shots">${c.shots.map((s, i) => `<button type="button" data-c="${esc(c.id)}" data-i="${i}" title="${esc(s.name)}"><img loading="lazy" src="${esc(s.src)}${THUMB}" alt="${esc(c.id)} ${esc(s.name)}"><span>${esc(s.name)}</span></button>`).join('')}</div>` : ''}
  <div class="xl">${links}<span class="disp" style="margin-left:auto">${esc(c.seg)} · ${t('at')} ${fmt(c.at)}</span></div>`;
}
// one line per case (a failed case: its eBug's title, the problem), the whole record when it is opened: the finding and
// its eBug can be scanned down the page
// the table's Chinese reading copy of a case field in 中文 mode (cases.zh-Hant.csv, fresh rows only), else the English
const ZT = (c, k) => (L === 'zh' && c.zh?.[k]) || c[k];
const oneLine = c => { const s = String(((FINDING.includes(c.result) || c.closed) && c.ebugs.find(b => b.title)?.title) || (c.result === 'Blocked' && c.why) || c.actual || c.why || '').replace(/\s+/g, ' ').trim(), m = s.match(/^.{40,}?[.。](?=\s|$)/);
  const x = m ? m[0] : s; return x.length > 170 ? `${x.slice(0, 169)}…` : x; };
function card(c) {
  const k = klass(c.result), on = isOpen(c.id), bug = c.ebugs[0];
  return `<details class="case ${k}${c.id === focus ? ' focus' : ''}" id="c-${esc(c.id)}" data-id="${esc(c.id)}"${on ? ' open' : ''}><summary><span class="cid">${esc(c.id)}</span><span class="res ${k}"${c.result === 'UI Difference' ? ` title="${esc(resName(c.result))}"` : ''}>${esc(c.result === 'UI Difference' && L !== 'zh' ? 'UI diff' : resName(c.result))}</span><span class="one">${esc(oneLine(c))}</span><span class="facts">${c.from ? `<span class="disp" title="${esc(c.from)}">${t('from')} ${esc(c.fromName)}</span>` : ''}<span class="sec">${esc(ZT(c, 'section'))}</span>${c.prio ? `<span class="disp">${t('prio')} ${esc(c.prio)}</span>` : ''}${c.needs ? `<span class="disp">${t('needs')} ${esc(c.needs)}</span>` : ''}${c.disp ? `<span class="disp">${esc(c.disp)}</span>` : ''}${c.closed ? `<span class="disp">${esc(t(c.closed.bugs.length ? 'closedTag' : 'ruledTag')[c.closed.state])}</span>` : ''}${retest(c) ? `<span class="disp">${esc(t('retestTag'))}</span>` : ''}</span>${bug ? `<a class="bug" href="${ECL(bug.code)}" target="_blank" rel="noopener noreferrer">${esc(bug.code)}</a>${c.ebugs.length > 1 ? `<span class="disp">+${c.ebugs.length - 1}</span>` : ''}` : ''}</summary><div class="cbody">${on ? cardBody(c) : ''}</div></details>`;
}
function list() {
  if (!run) { $('list').innerHTML = `<p class="empty">${t('noRuns')}</p>`; $('count').textContent = ''; return; }
  // the run the page opened on could not be read: say so where its cases would be, not 「no case matches」
  if (!run.cases) { $('list').innerHTML = `<p class="empty">${esc(t('runFail')(runName(run)))}</p>`; $('count').textContent = ''; return; }
  const cs = run.cases.filter(match);
  $('count').textContent = t('shown')(cs.length, run.cases.length);
  let html = '', last = null;
  for (const c of cs) { if (c.seg !== last) { html += `<h3 class="seg-h">${esc(c.seg || '—')}</h3>`; last = c.seg; } html += card(c); }
  // a redraw leaves keyboard focus where it was (2026-12-28): the same control, by its place, in the same case's card
  const a = document.activeElement, card0 = $('list').contains(a) ? a.closest('details.case') : null, STOPS = 'summary, a, button';
  const held = card0 && { id: card0.id, i: [...card0.querySelectorAll(STOPS)].indexOf(a) };
  $('list').innerHTML = html || `<p class="empty">${t('none')}</p>`;
  if (held) { const d = document.getElementById(held.id); (d?.querySelectorAll(STOPS)[held.i] ?? d?.querySelector('summary'))?.focus({ preventScroll: true }); }
  saveView();
}
// The view (run, filters, search) is kept in the address, so a reload or a shared link opens it again, and for this
// browser tab, so leaving Results for another page and coming back keeps it too.
const VIEW = `results-view:${D.feature}:${D.platform}`;
function saveView() {
  const u = new URLSearchParams();
  if (run && run !== FIRST()) u.set('run', run.id);
  for (const [k, v] of [['res', res === 'attention' ? '' : res], ['seg', seg], ['disp', disp], ['ebug', bug], ['q', $('q').value.trim()]]) if (v) u.set(k, v);
  if (ev) u.set({ shots: 'shots', bug: 'bugs', nobug: 'nobug' }[ev], '1');
  const s = u.toString();
  try { history.replaceState(history.state, '', location.pathname + (s ? `?${s}` : '') + location.hash); sessionStorage.setItem(VIEW, s); } catch (e) {}
}
async function loadView() {
  let s = location.search.slice(1); if (!s && !location.hash) try { s = sessionStorage.getItem(VIEW) ?? ''; } catch (e) {}
  const u = new URLSearchParams(s);
  run = ALL().find(r => r.id === u.get('run')) ?? FIRST();
  if (run && !await have(run)) run = ALL().find(r => r.cases) ?? run;   // the newest run's cases came with the page
  res = u.get('res') || 'attention'; seg = u.get('seg') ?? ''; disp = u.get('disp') ?? '';
  $('q').value = u.get('q') ?? ''; q = $('q').value.trim().toLowerCase();
  ev = u.has('nobug') ? 'nobug' : u.has('bugs') ? 'bug' : u.has('shots') ? 'shots' : '';
  bug = u.get('ebug') ?? ''; if (bug !== 'retest') bug = bug.toUpperCase();
}
function render() { header(); tools(); list(); }
// screenshot viewer, a modal <dialog> (2026-12-28): arrows step through the case's screenshots, Esc or a click beside
// the picture closes, and focus goes back to the thumbnail of the screenshot last shown
let cap = '';
function open(list, i, id) { shots = list; at = i; cap = id; if (!$('lb').open) $('lb').showModal(); showShot(); $('lbclose').focus(); }
function showShot() { at = Math.min(at, shots.length - 1); const s = shots[at]; $('lbimg').src = s.src; $('lbimg').alt = s.name; $('lbcap').textContent = `${cap} · ${s.name} (${at + 1}/${shots.length})`; $('lbprev').hidden = $('lbnext').hidden = shots.length < 2; }
const step = d => { if (shots.length < 2) return; at = (at + d + shots.length) % shots.length; showShot(); };
const close = () => $('lb').close();
$('lbprev').onclick = () => step(-1); $('lbnext').onclick = () => step(1); $('lbclose').onclick = close;
$('lb').onclick = e => { if (e.target === $('lb') || e.target.classList.contains('stage')) close(); };
$('lb').addEventListener('close', () => [...document.querySelectorAll('.shots button')].find(b => b.dataset.c === cap && +b.dataset.i === at)?.focus());
$('lb').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
$('seg').onchange = e => { seg = e.target.value; list(); };
$('disp').onchange = e => { disp = e.target.value; list(); };
// search redraws once typing pauses, not on every key (2026-12-28: about 0.1 s a key on a 500-case run)
let qT = 0;
$('q').oninput = e => { q = e.target.value.trim().toLowerCase(); clearTimeout(qT); qT = setTimeout(list, 120); };
$('ev').onchange = e => { ev = e.target.value; list(); };
$('bug').onchange = e => { bug = e.target.value; list(); };
$('run').onchange = async e => { const r = ALL()[+e.target.value];
  if (!await have(r)) { header(); return; }   // the picker goes back to the run shown, with the note saying why
  run = r; seg = disp = bug = ''; flip.clear(); render(); };
$('list').addEventListener('toggle', e => { const d = e.target; if (!d.matches?.('details.case')) return; const id = d.dataset.id;
  if (d.open === compact) flip.add(id); else flip.delete(id);
  if (d.open) { const c = run.cases.find(x => x.id === id), b = d.querySelector('.cbody'); if (c && !b.firstChild) b.innerHTML = cardBody(c); } }, true);
$('compact').checked = compact;
$('compact').onchange = e => { compact = e.target.checked; flip.clear(); try { localStorage.setItem('results-compact', compact ? '1' : ''); } catch (x) {} list(); };
$('list').addEventListener('click', e => { const b = e.target.closest('.shots button'); if (b) open(run.cases.find(c => c.id === b.dataset.c).shots, +b.dataset.i, b.dataset.c); });
// #case=TC-012 (a link from the other pages): the newest run that recorded the case, filters cleared, scrolled to it
async function showCase() {
  const m = location.hash.match(/^#case=(.+)$/); if (!m) return;
  focus = decodeURIComponent(m[1]);
  // the run the link names (?run=), when it recorded the case; else the newest run that did
  const want = D.runs.find(r => r.id === new URLSearchParams(location.search).get('run'));
  const r = want?.ids.includes(focus) ? want : D.runs.find(r => r.ids.includes(focus)); if (!r) return;
  if (!await have(r)) { header(); return; }
  if (compact) flip.add(focus); else flip.delete(focus);
  run = r; res = 'all'; seg = disp = q = ev = bug = ''; $('q').value = '';
  render(); document.getElementById(`c-${focus}`)?.scrollIntoView({ block: 'start' });
}
const setLang = l => { L = l; try { localStorage.setItem('spec-agent-v2-lang', l); } catch (e) {} render(); };
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
if (window.SPEC_AGENT_V2) { document.querySelector('.lang')?.remove(); addEventListener('spec-agent-v2-lang', e => { L = e.detail; render(); }); }
addEventListener('hashchange', showCase);
// served by scripts/pages.ts: new results are drawn in place, on the same run and filters
// (「Latest results」 that could not be read anew keeps the cases it showed, under the header's note; 2026-12-29)
if (window.SPEC_AGENT_V2) SPEC_AGENT_V2.onData = d => { const old = run?.cases, oldId = run?.id; if (run?.cases && !run.all) loaded[run.id] = run.cases; D = d; for (const r of D.runs) if (!r.cases && loaded[r.id]) r.cases = loaded[r.id]; delete loaded.latest; run = ALL().find(r => r.id === run?.id) ?? FIRST(); if (run?.all && !run.cases) { const r = run; have(r).then(ok => { if (!ok && old && r.id === oldId) r.cases = old; render(); }); return; } run.cases ??= []; if (shots.length && $('lb').open) { const now = run?.cases.find(c => c.id === cap)?.shots; if (now?.length) { shots = now; showShot(); } } render(); };
loadView().then(() => { render(); showCase(); });
</script>
</body>
</html>
