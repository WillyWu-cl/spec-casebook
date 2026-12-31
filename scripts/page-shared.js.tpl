// Shared by the spec agent v2 pages (scripts/lib/page-shared.ts puts it at the top of each page's script).
// Times: every page shows Taipei time and says so (user, 2026-11-06), whatever the viewer's or the data's zone. Input is
// an ISO time or the pages' older `YYYY-MM-DD HH:mm UTC`.
const cbDate = s => { if (!s) return null; const d = new Date(/ UTC$/.test(s) ? String(s).replace(' UTC', 'Z').replace(' ', 'T') : s); return isNaN(d) ? null : d; };
const cbParts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const cbWhen = s => { const d = cbDate(s); if (!d) return String(s ?? ''); const p = Object.fromEntries(cbParts.formatToParts(d).map(x => [x.type, x.value])); return `${p.month}-${p.day} ${p.hour}:${p.minute}`; };
const cbZone = lang => lang === 'zh' ? '台北時間' : 'Taipei time';
const cbWhenZ = (s, lang) => s ? `${cbWhen(s)} ${cbZone(lang)}` : '';
const cbSpan = (a, b, lang) => `${cbWhen(a)} → ${cbWhen(b)} ${cbZone(lang)}`;
const cbEsc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const cbHm = ms => `${Math.floor(ms / 3600000)}h ${String(Math.round(ms / 60000) % 60).padStart(2, '0')}m`;
const cbTok = n => n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n);
const cbPct = v => v < 9.95 ? `${v.toFixed(1)}%` : `${Math.round(v)}%`;
// Usage figures in a 6.25× Team seat only (user, 2026-12-10; replaces 2026-12-08's small figure for a smaller account
// beside it): every usage strip, table and note gives its estimates and account figures as a share of a 6.25× seat, the
// seat the team works on, and no other size is shown. The values handed in are in the stored unit (plan-% × the
// reading's proMultiplier, what the calibration and usage.jsonl hold), so each is divided by CB_SEAT before it is shown.
const CB_SEAT = 6.25;
// The usage strip: time, tokens, the two estimates, then the account's shared total, muted.
// o: { wall, test, idle, gaps, tokens, tokensTitle, wt, est5, estW, noTokens, acct5, acctW, approx, out5, outW, outLabel }
function cbUsageTiles(o, lang) {
  const zh = lang === 'zh', tx = (en, z) => zh ? z : en;
  const pctA = v => v == null ? '—' : `${o.approx ? '≈' : ''}${cbPct(v / CB_SEAT)}`;
  const est = (label, v, approx, title) => {
    const none = v == null ? `<span class="uv unone" style="font-size:var(--fs-md, 15px)">${o.noTokens ? tx('no token data yet', '尚無 token 資料') : '—'}</span>` : '';
    const share = v != null ? v / CB_SEAT : null;
    return `<div class="ut" title="${cbEsc(title)}"><span class="ul">${label}</span>${none || `<span class="uv est">${approx ? '~' : ''}${cbPct(share)}</span>`}`
      + (v != null ? `<span class="us">${tx(`of a ${CB_SEAT}× seat`, `${CB_SEAT}× 席位`)}${o.codex ? tx(' · Claude only', ' · 僅 Claude') : ''}</span><span class="um"><span style="width:${Math.min(100, share)}%"></span></span>` : '') + '</div>';
  };
  const on = o.wall ? Math.min(100, o.test / o.wall * 100) : 0;
  const claudeTiles = `${est(tx('5-hour estimate', '5 小時估計'), o.est5, false, tx('Weighted tokens × the calibrated rate', '加權 token × 校準後的比率'))}
    ${est(tx('Weekly estimate (rough)', '每週估計（粗估）'), o.estW, true, tx('5-hour estimate × the weekly ÷ 5-hour ratio', '5 小時估計 × 每週 ÷ 5 小時比'))}
    <div class="ut acct" title="${cbEsc(tx('Snapshot increments while this was active, including other users of the account', '這段期間帳號用量快照的增加量，包含帳號的其他使用者'))}"><span class="ul">${tx('Account total (shared)', '帳號合計（共用）')}</span>
      <span class="uv">${o.acct5 == null && o.acctW == null ? tx('no readings', '無讀數') : `${pctA(o.acct5)} / ${pctA(o.acctW)}`}</span><span class="us">${o.acct5 == null && o.acctW == null ? '' : tx(`5-hour / weekly of a ${CB_SEAT}× seat`, `${CB_SEAT}× 席位的 5 小時 / 每週`)}${o.out5 != null || o.outW != null ? `${o.acct5 == null && o.acctW == null ? '' : ' · '}${cbEsc(o.outLabel)}: ${pctA(o.out5)} / ${pctA(o.outW)}` : ''}</span></div>`;
  // A run made with Codex: its share of the Codex plan (plan-page.tpl isCodex; the values are the plan's own %, never
  // divided by CB_SEAT), with what little of the Claude seat it used said underneath.
  const cp = o.codex && o.codex.plan;
  const cest = (label, v, approx, none, claude) => `<div class="ut"><span class="ul">${label}</span>${v == null ? `<span class="uv unone" style="font-size:var(--fs-md, 15px)">—</span><span class="us">${none}</span>` : `<span class="uv est">${approx ? '~' : ''}${cbPct(v)}</span><span class="us">${tx('of the Codex plan', 'Codex 方案')}</span><span class="um"><span style="width:${Math.min(100, v)}%"></span></span>`}${claude != null ? `<span class="us">Claude ${approx ? '~' : ''}${cbPct(claude / CB_SEAT)} ${tx(`of a ${CB_SEAT}× seat`, `（${CB_SEAT}× 席位）`)}</span>` : ''}</div>`;
  const codexTiles = !cp ? '' : cest(tx('5-hour estimate', '5 小時估計'), cp.h5, false, tx('5-hour estimate unavailable', '無法估計 5 小時用量'), o.est5) + cest(tx('Weekly estimate (rough)', '每週估計（粗估）'), cp.week, true, tx('weekly estimate unavailable', '無法估計每週用量'), o.estW)
    + `<div class="ut acct" title="${cbEsc(tx("The Codex account's own limit readings at this run's first and last response, anyone else on the account included", '此執行第一則與最後一則回應時 Codex 帳號自己的上限讀數，包含帳號上的其他人'))}"><span class="ul">${tx('Account total (shared)', '帳號合計（共用）')}</span><span class="uv">${cp.acct.h5 == null && cp.acct.week == null ? tx('no readings', '無讀數') : `${cp.acct.h5 == null ? '—' : '+' + cbPct(cp.acct.h5)} / ${cp.acct.week == null ? '—' : '+' + cbPct(cp.acct.week)}`}</span><span class="us">${tx('5-hour / weekly of the Codex plan', 'Codex 方案的 5 小時 / 每週')}${cp.acct.note.length ? ` · ${cbEsc(cp.acct.note.join(', '))}` : ''}</span></div>`;
  const mixedTiles = o.mixed ? [tx('5-hour estimate', '5 小時估計'), tx('Weekly estimate (rough)', '每週估計（粗估）'), tx('Account total (shared)', '帳號合計（共用）')]
    .map(label => `<div class="ut"><span class="ul">${label}</span><span class="uv">—</span><span class="us">${tx('Different plans. See each phase below.', '方案不同，請見下方各階段。')}</span></div>`).join('') : '';
  return `<div class="ustrip">
    <div class="ut"><span class="ul">${tx('Test time', '測試時間')}</span><span class="uv">${cbHm(o.test)}</span>
      <span class="us">${tx(`of ${cbHm(o.wall)} wall`, `總時長 ${cbHm(o.wall)}`)}${o.idle ? tx(` · ${cbHm(o.idle)} idle`, ` · 閒置 ${cbHm(o.idle)}`) : ''}${o.gaps ? tx(` (${o.gaps} gap${o.gaps > 1 ? 's' : ''})`, `（${o.gaps} 段）`) : ''}</span>
      <span class="um" title="${cbEsc(tx('Test time against idle time', '測試時間與閒置時間'))}"><span style="width:${on}%"></span><span class="idle" style="width:${100 - on}%"></span></span></div>
    <div class="ut" title="${cbEsc(o.tokensTitle ?? '')}"><span class="ul">${o.codex ? tx('AI tokens', 'AI token') : tx('Claude tokens', 'Claude token')}</span><span class="uv">${cbTok(o.tokens + (o.codex ? o.codex.tokens : 0))}</span>${o.codex ? `<span class="us">Codex ${cbTok(o.codex.tokens)} · ${tx(`${cbTok(o.codex.wt)} weighted`, `加權 ${cbTok(o.codex.wt)}`)}</span><span class="us">Claude ${cbTok(o.tokens)} · ${tx(`${cbTok(o.wt ?? 0)} weighted`, `加權 ${cbTok(o.wt ?? 0)}`)}</span>` : o.wt != null ? `<span class="us">${tx(`${cbTok(o.wt)} weighted`, `加權 ${cbTok(o.wt)}`)}</span>` : ''}</div>
    ${mixedTiles || (cp ? codexTiles : claudeTiles)}
  </div>`;
}
// A sign-in that ended (the passcode changed, or 30 days passed; the Dashboard 2026-12-28, every page that calls this
// 2026-12-29: the AT pages stopped updating without a word). Every background request then answers 401
// {error, signin: true}: `btn`, the page's 「Signed out · Sign in again」 in its top bar, is shown and opens the sign-in
// in a new tab, so what is typed on the page is kept; the next answer that is not a 401 takes it away again. The
// server's sentence says to reload, which is right for a page of its own but loses a comment being typed, so the
// refusal a button press reads names the button instead (2026-12-29). `lang`: () => 'en' | 'zh'.
const cbSigninWords = lang => lang === 'zh' ? '登入已結束。請按頁面上方的「重新登入」，在開啟的分頁登入後回到這裡再試一次；已輸入的內容會保留。'
  : 'Your sign-in has ended. Press 「Sign in again」 at the top of this page, sign in in the tab it opens, then try again here. What you typed is kept.';
function cbSignin(btn, lang) {
  const ask = window.fetch.bind(window);
  btn.onclick = () => window.open('/', '_blank');
  window.fetch = async (...a) => { const r = await ask(...a); btn.hidden = r.status !== 401; if (r.status !== 401) return r;
    let j; try { j = await r.clone().json(); } catch (e) { return r; } if (!j || !j.signin) return r;
    return new Response(JSON.stringify({ ...j, error: cbSigninWords(lang()) }), { status: 401, headers: { 'content-type': 'application/json' } }); };
}
// Who a write is recorded under, and what became of a save made on the hub (user, 2026-12-29: 「save should be made to
// work on any computer like the pm question save, same for other buttons」; the hub saves too and the working computers
// fetch what it saved, lib/hub-saves.ts). For the Dashboard and the AT pages; Cases has the same in its own words.
// cbBy: the one name a browser remembers (the answers', the comments' and the table Save's: spec-agent-v2-q-by). Every
// mark sends it as `by`; the server uses it for a reader on another computer and on the hub, and records such a write
// with no name as 「someone on another computer」 / 「someone at the hub」, never as the owner's.
const cbBy = () => { try { return localStorage.getItem('spec-agent-v2-q-by') || ''; } catch (e) { return ''; } };
const cbByKeep = v => { try { localStorage.setItem('spec-agent-v2-q-by', String(v ?? '').trim().slice(0, 60)); } catch (e) {} };
// cbHubLines(S, lang): one sentence per item of a page's hub state (pages.ts › hubState), newest first, as
// { id, text, warn }. On the hub (S.hub): each recent save with the working computers that took it, have not yet, or
// kept their own (as those computers reported it). S.closed: the hub asks other computers for its passcode, so none of
// them can fetch a save, and the line says that instead of 「not yet taken」. v.replaced: files of the save that a later
// push put back to what they were before it. On a working computer: each save made on the hub that this checkout
// could not take, because what it holds is not what that save started from; nothing of it was applied, and a person
// chooses with hub.ts saves.
const cbHubClosed = lang => lang === 'zh' ? '其他電腦無法取回：這個 Hub 要求它們輸入通行碼' : 'other computers cannot fetch it, because this hub asks them for its passcode';
const cbHubReplaced = (v, lang) => { const n = v.replaced.length; return lang === 'zh' ? `之後有電腦送來的舊檔把其中 ${n} 個檔案改回儲存前的內容（在 Hub 上執行 node scripts/hub.ts saves restore ${v.id} 可還原）`
  : `a later push put ${n} of its files back to what ${n > 1 ? 'they were' : 'it was'} before this save (on the hub, node scripts/hub.ts saves restore ${v.id} puts it back)`; };
function cbHubLines(S, lang) {
  const zh = lang === 'zh', tx = (en, z) => zh ? z : en, when = a => cbWhenZ(a, lang), list = a => a.join(zh ? '、' : ', ');
  if (!S) return [];
  if (S.hub) return (S.saves || []).map(v => { const taken = v.taken || [], waiting = v.waiting || [], conflicts = v.conflicts || [], parts = [];
    if (taken.length) parts.push(tx(`taken by ${taken.length} computer${taken.length > 1 ? 's' : ''} (${list(taken)})`, `${taken.length} 台電腦已取回（${list(taken)}）`));
    if (S.closed) parts.push(cbHubClosed(lang));
    else if (waiting.length) parts.push(tx(`not yet taken by ${list(waiting)}`, `尚未取回：${list(waiting)}`));
    for (const c of conflicts) parts.push(c.why === 'kept its own' ? tx(`${c.computer} kept its own`, `${c.computer} 保留了自己的版本`) : tx(`conflict on ${c.computer}, which keeps its own (${c.why})`, `${c.computer} 有衝突，保留了自己的版本（${c.why}）`));
    if ((v.replaced || []).length) parts.push(cbHubReplaced(v, lang));
    if (!parts.length) parts.push(tx('no working computer has asked for it yet', '還沒有工作電腦來取'));
    return { id: v.id, warn: conflicts.length > 0 || (v.replaced || []).length > 0, text: tx(`${v.label}. Saved on the hub ${when(v.at)}${v.by ? ` by ${v.by}` : ''}: ${parts.join('; ')}.`, `${v.label}。${when(v.at)} 已在 Hub 儲存${v.by ? `（${v.by}）` : ''}：${parts.join('；')}。`) }; });
  return (S.conflicts || []).map(c => ({ id: c.id, warn: true,
    text: tx(`A save made on the hub ${when(c.at)}${c.by ? ` by ${c.by}` : ''} was not applied to this computer (${c.label}): what this computer holds is not what that save started from, so it keeps its own and nothing of the save was written. To choose one of the two, run node scripts/hub.ts saves on this computer.`,
      `${when(c.at)} 在 Hub 儲存的變更${c.by ? `（${c.by}）` : ''}沒有套用到這台電腦（${c.label}）：這台電腦的內容和那次儲存的起點不同，所以保留了自己的版本，那次儲存的內容完全沒有寫入。要選擇其中一邊，請在這台電腦執行 node scripts/hub.ts saves。`) }));
}
// cbHubBox(el, S, lang): that state behind one small button in the top bar (user, 2026-12-30: the sentences over the
// page took up too much space): <details class="cb-hub"> whose summary says how many saves there are, in the warning
// colour when one needs a person, and whose panel lists each save, what it was, when and by whom, who has it and who
// has not. A computer is shown by its short name, the whole one in its hover. Drawn again only when it changed, so an
// open panel stays open; Escape or a press outside closes it. Hidden with nothing to say.
function cbHubBox(el, S, lang) {
  const zh = lang === 'zh', tx = (en, z) => zh ? z : en, lines = cbHubLines(S, lang), key = JSON.stringify([lang, lines]), hub = !!(S && S.hub), warn = lines.some(x => x.warn), n = lines.length;
  if (el.dataset.k === key) return; el.dataset.k = key;
  el.hidden = !n; if (!n) el.open = false;
  const [sum, box] = [el.querySelector('summary'), el.querySelector('div')];
  sum.textContent = !n ? '' : hub ? tx(`Hub saves ${n}`, `Hub 儲存 ${n}`) : tx(`${n} hub save${n > 1 ? 's' : ''} not applied`, `${n} 筆 Hub 儲存未套用`);
  sum.classList.toggle('cb-warn', warn);
  const names = a => a.map(c => `<span title="${cbEsc(c)}">${cbEsc(c.split('.')[0])}</span>`).join(zh ? '、' : ', ');
  const row = v => { const taken = v.taken || [], waiting = S.closed ? [] : v.waiting || [], bad = (v.conflicts || []).map(c => c.why === 'kept its own' ? tx(`${c.computer} kept its own`, `${c.computer} 保留了自己的版本`) : tx(`Conflict on ${c.computer}, which keeps its own (${c.why})`, `${c.computer} 有衝突，保留了自己的版本（${c.why}）`));
    if ((v.replaced || []).length) bad.push(cbHubReplaced(v, lang));
    const facts = [taken.length ? `${tx('Taken by', '已取回：')} ${names(taken)}` : '', waiting.length ? `${tx('Not yet:', '尚未取回：')} ${names(waiting)}` : '', S.closed ? cbEsc(cbHubClosed(lang)) : ''].filter(Boolean);
    if (!facts.length && !bad.length) facts.push(tx('No working computer has asked for it yet', '還沒有工作電腦來取'));
    return `<li><b>${cbEsc(v.label)}</b><small>${cbEsc(cbWhenZ(v.at, lang))}${v.by ? ` · ${cbEsc(v.by)}` : ''}</small>${facts.map(f => `<p>${f}</p>`).join('')}${bad.map(b => `<p class="cb-warn">${cbEsc(b)}</p>`).join('')}</li>`; };
  box.innerHTML = !n ? '' : `<ul>${hub ? S.saves.map(row).join('') : lines.map(x => `<li><p class="cb-warn">${cbEsc(x.text)}</p></li>`).join('')}</ul>`;
  if (el.dataset.on) return; el.dataset.on = '1';
  document.addEventListener('click', e => { if (el.open && !el.contains(e.target)) el.open = false; });
  // where the bar wraps, the button may stand at its left end: the panel then moves right, to stay on the page
  el.addEventListener('toggle', () => { box.style.right = ''; if (el.open) { const x = box.getBoundingClientRect().left; if (x < 12) box.style.right = `${x - 12}px`; } });
  el.addEventListener('keydown', e => { if (e.key === 'Escape' && el.open) { el.open = false; sum.focus(); } });
}
