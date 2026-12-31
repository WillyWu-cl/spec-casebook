<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- tab icon (settings: a gear), different on each page so the browser tabs are easy to tell apart -->
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='7' fill='%235b6b6e'/><g stroke='%23fff' stroke-width='3' stroke-linecap='round'><path d='M16 6.5v3M16 22.5v3M6.5 16h3M22.5 16h3M9.3 9.3l2.1 2.1M20.6 20.6l2.1 2.1M9.3 22.7l2.1-2.1M20.6 11.4l2.1-2.1'/></g><circle cx='16' cy='16' r='5' fill='none' stroke='%23fff' stroke-width='3'/></svg>">
<title>Spec Agent v2 settings</title>
<style>
/*__SHARED_CSS__*/
/*__BAR_CSS__*/
body { padding-bottom: 40px }
h1 { font: 700 var(--fs-xl)/1.2 var(--display); margin: 24px 0 4px; letter-spacing: -0.01em }
.lead { margin: 0 0 18px; color: var(--muted); max-width: 760px }
section { background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-lg); padding: 16px 18px; margin: 0 0 16px; max-width: 760px }
h2.grp { font: 700 var(--fs-sm) var(--body); text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin: 24px 0 8px }
h3 { font: 700 var(--fs-lg) var(--display); margin: 0 0 4px }

.opts input[type=radio] { accent-color: var(--accent) }
#qby { font: inherit; color: inherit; background: transparent; border: 1px solid var(--line); border-radius: var(--r-md); padding: 6px 10px; width: min(320px, 100%) }
.kept { margin: 0 0 12px; padding-left: 18px; color: var(--muted); font-size: var(--fs-md) }
.ghost { font: inherit; font-weight: 600; border: 1px solid var(--line); border-radius: var(--r-md); background: var(--panel); color: var(--ink); padding: 6px 14px; cursor: pointer }
.ghost:hover { border-color: var(--muted) } .ghost:disabled { color: var(--muted); cursor: default }
.done { color: var(--pass); font-size: var(--fs-md); margin-left: 8px } .done.bad { color: var(--fail) }
section + h2.grp { margin-top: 32px }
@media (pointer: coarse) { .opts label, .ghost, #qby { min-height: 44px } }
@media (max-width: 600px) { #qby { font-size: max(16px, 1em) } }
.why { margin: 0 0 12px; color: var(--muted); font-size: var(--fs-md); max-width: 70ch }
.opts { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px }
.opts label { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--line); border-radius: var(--r-md); padding: 6px 10px; cursor: pointer }
.opts label:has(input:checked) { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent) }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px }
</style>
</head>
<body>
<nav class="cb-tabs" aria-label="Spec Agent v2"><a class="cb-home" href="/" data-en="All features" data-zh="全部功能">All features</a><b data-en="Settings" data-zh="設定">Settings</b><a href="/settings/rules/" data-en="Rules and knowledge" data-zh="規則與知識">Rules and knowledge</a><span class="cb-note">__NOTE__</span><span class="cb-lang" role="group" aria-label="Language"><button type="button" data-l="en">English</button><button type="button" data-l="zh">中文</button></span></nav>
<h1 id="t"></h1>
<p class="lead" id="lead"></p>
<h2 class="grp" id="g-pc"></h2>
<section>
  <h3 id="seat-h"></h3>
  <p class="why" id="seat-why"></p>
</section>
<section id="hs-sec" hidden>
  <h3 id="hs-h"></h3>
  <p class="why" id="hs-why"></p>
  <div class="opts" id="hs" role="radiogroup"></div><span class="done" id="hs-ok" role="status" hidden></span>
  <p class="why" id="hs-note" style="margin:0"></p>
</section>
<h2 class="grp" id="g-br"></h2>
<section>
  <h3 id="th-h"></h3>
  <p class="why" id="th-why"></p>
  <div class="opts" id="th" role="radiogroup"></div>
</section>
<section>
  <h3 id="lg-h"></h3>
  <p class="why" id="lg-why"></p>
  <div class="opts" id="lg" role="radiogroup"></div>
</section>
<section>
  <h3 id="by-h"></h3>
  <p class="why" id="by-why"></p>
  <input id="qby" type="text" maxlength="60" autocomplete="name"><span class="done" id="by-ok" hidden></span>
</section>
<section>
  <h3 id="rv-h"></h3>
  <p class="why" id="rv-why"></p>
  <ul class="kept" id="rv"></ul>
  <button type="button" class="ghost" id="forget"></button><span class="done" id="rv-ok" hidden></span>
</section>
<h2 class="grp" id="g-ag"></h2>
<section>
  <h3 id="rk-h"></h3>
  <p class="why" id="rk-why"></p>
  <a class="cb-link" id="rk-a" href="/settings/rules/"></a>
</section>
<script>
/*__SHARED_JS__*/
let D = __DATA__;
let L = 'en'; try { if (localStorage.getItem('spec-agent-v2-lang') === 'zh') L = 'zh'; } catch (e) {}
const $ = id => document.getElementById(id), tx = (en, zh) => L === 'zh' ? zh : en;
function render() {
  document.documentElement.lang = L === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('.cb-tabs [data-zh]').forEach(e => e.textContent = e.dataset[L]);
  document.querySelectorAll('.cb-lang button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.l === L)));
  $('t').textContent = tx('Settings', '設定');
  $('lead').textContent = tx('What holds for this computer is the same for every table and run on it. This browser\'s settings stay in this browser and apply at once.', '「這台電腦」的項目對這台電腦上的每份表格與每次執行都相同。「這個瀏覽器」的設定只存在這個瀏覽器，變更後立即生效。');
  $('g-pc').textContent = tx('This computer', '這台電腦');
  $('g-br').textContent = tx('This browser', '這個瀏覽器');
  $('g-ag').textContent = tx('The agent', 'Agent');
  $('rk-h').textContent = tx('Rules and knowledge', '規則與知識');
  $('rk-why').textContent = tx('What the agent is told and what it knows: the team\'s rules by kind of work, each product\'s own rules, and the knowledge learned about the apps, by product and platform. Read from the repo; nothing is changed there.', 'Agent 被告知的規則與它知道的知識：依工作種類分的團隊規則、各產品自己的規則，以及依產品與平台整理、關於 app 的知識。直接讀自 repo，該頁不會修改任何內容。');
  $('rk-a').textContent = tx('Open Rules and knowledge', '開啟「規則與知識」');
  $('seat-h').textContent = tx(`Usage is shown as a share of a ${CB_SEAT}× Team seat`, `用量以 ${CB_SEAT}× Team 席位的比例顯示`);
  $('seat-why').textContent = tx(`The team works on ${CB_SEAT}× seats only, so the seat is fixed and there is nothing to set here: every usage reading is taken on that seat, and Progress and Design give every figure as a share of it. An older reading taken on another account size is converted to it.`,
    `團隊只使用 ${CB_SEAT}× 席位，所以席位是固定的，這裡沒有需要設定的項目：每筆用量讀數都取自這個席位，Progress 與 Design 頁的每個數字都是它的比例。在其他大小的帳號上取得的舊讀數會換算成它。`);
  hubSend();
  browser();
}
// Files to the hub (user, 2026-12-30): the team's rule is that they go by themselves, and it stays the default; a
// person may set their own computer to be asked first or to send by hand. Shown where a hub is named and these are
// not the hub's own pages; changed only on the computer itself (the server refuses the others).
const HS = [['always', 'By itself', '自動傳送'], ['ask', 'Ask me first', '先問我'], ['manual', 'By hand only', '僅手動']];
let hsSaid = '', hsBad = false;
function hubSend() {
  const h = D.hub ?? {}; $('hs-sec').hidden = !h.named || h.is_hub; if ($('hs-sec').hidden) return;
  $('hs-h').textContent = tx('Files to the hub', '傳送檔案到 Hub');
  $('hs-why').textContent = tx('How this computer sends its results, screenshots and logs to the shared Dashboard. The team\'s rule is 「By itself」: during a run and at its wrap-up, with nothing to confirm. 「Ask me first」 sends nothing in the background; the agent shows the list of files and waits for your yes. 「By hand only」 sends nothing until you run the push or ask for it. It holds for this computer only.',
    '這台電腦如何把結果、截圖與紀錄傳到共用的 Dashboard。團隊規則是「自動傳送」：執行期間與收尾時自動傳送，不需確認。「先問我」不會在背景傳送任何檔案；Agent 會先列出檔案清單，等你同意後才傳送。「僅手動」則在你自己執行或要求傳送之前都不會傳送。此設定只對這台電腦有效。');
  $('hs').setAttribute('aria-label', tx('Files to the hub', '傳送檔案到 Hub'));
  $('hs').innerHTML = HS.map(([v, en, zh]) => `<label><input type="radio" name="hubsend" value="${v}"${h.send === v ? ' checked' : ''}${D.local ? '' : ' disabled'}> ${tx(en, zh)}</label>`).join('');
  $('hs-note').textContent = D.local ? tx('From a terminal: node scripts/hub.ts send <always|ask|manual>. Files already sent stay on the hub.', '也可在終端機設定：node scripts/hub.ts send <always|ask|manual>。已傳送的檔案會留在 Hub 上。')
    : tx('Shown for the computer that serves these pages. It is changed on that computer itself.', '此為提供這些頁面的電腦的設定，只能在那台電腦上變更。');
  $('hs-ok').hidden = !hsSaid; $('hs-ok').textContent = hsSaid; $('hs-ok').classList.toggle('bad', hsBad);
}
$('hs').onchange = async e => {
  const was = D.hub.send, mode = e.target.value;
  try {
    const r = await fetch('/settings/hub-send', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode }) }), j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
    D.hub.send = j.send; hsSaid = tx('Saved', '已儲存'); hsBad = false;
  } catch (x) { D.hub.send = was; hsSaid = tx(`Not saved: ${x.message}`, `未儲存：${x.message}`); hsBad = true; }
  hubSend();
};
// This browser (user, 2026-11-27): kept in this browser's storage, so they work from any computer that opens the pages
// and never reach the repo or this computer's settings file. Each applies at once; there is nothing to save.
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); return true; } catch (e) { return false; } };
const pills = (name, cur, list) => list.map(([v, en, zh]) => `<label><input type="radio" name="${name}" value="${v}"${cur === v ? ' checked' : ''}> ${tx(en, zh)}</label>`).join('');
// what the pages remember about how they were last looked at; 「Forget」 clears these and nothing else (never the
// language, the theme, your name, or answers typed and not yet saved)
const VIEWS = [['spec-agent-v2-dash', 'Dashboard: tab, and the version chosen for each product, platform and tab', 'Dashboard：分頁，以及各產品、平台與分頁所選的版本'], ['spec-agent-v2-sort', 'Dashboard: sort', 'Dashboard：排序'],
  ['spec-agent-v2-fold', 'Dashboard: versions folded or opened', 'Dashboard：收合或展開的版本'],
  ['spec-agent-v2-seen', 'The page each feature opened on last', '每個功能上次開啟的頁面'], ['cases-wide', 'Cases: Spec Ref and Notes shown', 'Cases：顯示規格對應與備註'],
  ['results-compact', 'Results: compact list', 'Results：精簡清單'], ['design-sort', 'Design: plan order', 'Design：計畫排序'], ['design-rsort', 'Design: result order', 'Design：結果排序']];
let forgot = false;
function browser() {
  $('th-h').textContent = tx('Appearance', '外觀');
  $('th-why').textContent = tx('Light or dark on every spec agent v2 page in this browser. System follows the computer\'s setting and changes with it.', '這個瀏覽器中每個 spec agent v2 頁面使用淺色或深色。「跟隨系統」依電腦的設定，並隨之切換。');
  $('th').setAttribute('aria-label', tx('Appearance', '外觀'));
  $('th').innerHTML = pills('theme', get('spec-agent-v2-theme'), [['', 'System', '跟隨系統'], ['light', 'Light', '淺色'], ['dark', 'Dark', '深色']]);
  $('lg-h').textContent = tx('Language', '語言');
  $('lg-why').textContent = tx('The language of every spec agent v2 page in this browser; the switch in each page\'s top bar sets the same thing. Run results stay as recorded.', '這個瀏覽器中每個 spec agent v2 頁面的語言；每頁上方列的切換鈕設定的是同一項。執行結果維持原本紀錄的文字。');
  $('lg').setAttribute('aria-label', tx('Language', '語言'));
  $('lg').innerHTML = pills('lang', L, [['en', 'English', 'English'], ['zh', '中文 (Traditional Chinese)', '中文']]);
  $('by-h').textContent = tx('Your name', '你的名字');
  $('by-why').textContent = tx('Kept with what you save from another computer or on the hub: tables, design decisions, AT and CS marks. Also signs your comments and your answers to Open questions, so the team sees who ruled.', '從其他電腦或在 Hub 上儲存時，會與儲存的內容一起保存：表格、設計決定、AT 與 CS 標記。留言與待答問題的回答也用它署名，讓團隊知道是誰決定的。');
  $('qby').placeholder = tx('Optional', '選填');
  if (document.activeElement !== $('qby')) $('qby').value = get('spec-agent-v2-q-by');
  $('rv-h').textContent = tx('Remembered views', '記住的檢視');
  $('rv-why').textContent = tx('The pages remember how you last looked at them. Forget them to open every page as it starts; your language, appearance, name and unsaved answers stay.', '各頁會記住你上次的檢視方式。清除後，每頁都從預設狀態開啟；語言、外觀、名字與尚未儲存的答案會保留。');
  const kept = VIEWS.filter(([k]) => get(k));
  $('rv').innerHTML = kept.length ? kept.map(([, en, zh]) => `<li>${tx(en, zh)}</li>`).join('') : `<li>${tx('Nothing remembered', '沒有記住任何檢視')}</li>`;
  $('forget').textContent = tx('Forget remembered views', '清除記住的檢視');
  $('forget').disabled = !kept.length;
  $('rv-ok').hidden = !forgot; $('rv-ok').textContent = tx('Forgotten', '已清除');
}
$('th').onchange = e => { put('spec-agent-v2-theme', e.target.value); window.cbTheme?.(); };
$('lg').onchange = e => { L = e.target.value; put('spec-agent-v2-lang', L); render(); };
$('qby').oninput = e => { const ok = put('spec-agent-v2-q-by', e.target.value.trim()); $('by-ok').hidden = false; $('by-ok').textContent = ok ? tx('Saved', '已儲存') : tx('This browser does not keep it', '這個瀏覽器無法保存'); };
$('forget').onclick = () => { VIEWS.forEach(([k]) => put(k, '')); forgot = true; browser(); };
document.querySelectorAll('.cb-lang button').forEach(b => b.onclick = () => { L = b.dataset.l; try { localStorage.setItem('spec-agent-v2-lang', L); } catch (e) {} render(); });
render();
</script>
</body>
</html>
