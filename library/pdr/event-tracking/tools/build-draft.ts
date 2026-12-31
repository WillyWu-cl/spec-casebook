// Builds one platform's draft (requirements.md, draft.csv, draft.zh-Hant.csv, questions.zh-Hant.json, update-plan.md)
// from the parsed tracking sheet and the journeys. Usage: node build-draft.ts <ios|android> <draft folder>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JOURNEYS, SECTIONS, PRE, type T, type J } from './journeys.ts';

type Plat = 'ios' | 'android';
type Val = { raw: string; kind: string; row: number; tab: string; note?: string; state: Record<Plat, string>; cell: Record<Plat, { rd: string; qa: string }> };
type Param = { name: string; row: number; sameAs?: string; values: Val[] };
type Ev = { name: string; tab: string; row: number; desc?: string; params: Param[]; state: Record<Plat, string>; cell?: Val['cell']; flags: Record<string, unknown> };
const plat = process.argv[2] as Plat, out = process.argv[3];
if (!['ios', 'android'].includes(plat) || !out) throw new Error('usage: build-draft.ts <ios|android> <draft folder>');
const root = join(import.meta.dirname, '..');
const data = JSON.parse(readFileSync(join(root, 'specs/2026-12-31/extracted/events.json'), 'utf8')) as { events: Ev[]; globals: Param[]; issues: { tab: string; row: number; event: string; issue: string }[] };
const os = plat === 'ios' ? 'iOS' : 'Android';
const IN = new Set(['pending', 'retest', 'legacy', 'regression', 'unflagged']);
const CODE: Record<string, string> = { 'Super property': 'SP', 'Timeline': 'TL', 'Launcher & Shortcut': 'LS', 'Features Overall Usage': 'FO', 'Monetize': 'MO', 'Template': 'TP', 'AI Mini Drama': 'MD', 'Credit System': 'CR', 'Mine (& VIP Benefit)': 'MI', 'Push': 'PU', 'Sound Fx Room': 'SF', 'Music Room': 'MU', 'Open Intro': 'OI', 'Cloud Storage': 'CL', 'ReachedQuota': 'RQ', 'Account': 'AC', 'Global': 'GL', 'Produce_Fail': 'PF' };
const TAB = Object.fromEntries(Object.entries(CODE).map(([k, v]) => [v, k]));

const TICKET: Record<string, T> = {
  'DRA262608-0142': ['open, Assigned', '未關單，Assigned'], 'DRA262612P0211': ['open: RD asks for the definition', '未關單，RD 要求定義'], 'DRI251719-0064': ['open', '未關單'], 'DRI261889-0001': ['open, Assigned', '未關單，Assigned'],
  'DRA262611P0063': ['Cancelled', '已取消'], 'DRA262601-0079': ['Not Reproducible', '無法重現'], 'DRA252507-0177': ['Not a Bug', '非 bug'], 'DRI251815-0005': ['Not a Bug', '非 bug'],
  'DRA262607-0021': ['Won\'t Fix', '不修'], 'DRA262607-0025': ['Won\'t Fix', '不修'],
};
for (const [t, b] of Object.entries({ 'DRA262601-0089': '2601141', 'DRA262609P0074': '2609241', 'DRA262607-0160': '2607271', 'DRA262607-0162': '2607242', 'DRA262612P0213': '2612161', 'DRA262607-0163': '2607242', 'DRA262607-0164': '2607242', 'DRA262604-0033': '2605082', 'DRA262604-0034': '2605082', 'DRA252507-0174': '2507142', 'DRA252507-0175': '2507142', 'DRA262604-0043': '2604221', 'DRA252502-0069': '2502180', 'DRA262608-0143': '2608252', 'DRA262607-0167': '2607241', 'DRA262606-0287': '2606303', 'DRA262611P0064': '2611161', 'DRA262611P0065': '2611301', 'DRA262611P0066': '2612101', 'DRA262611P0067': '2611121', 'DRA262607-0169': '2607241', 'DRA262607-0171': '2607271', 'DRA262607-0026': '2607241', 'DRA262604-0044': '2605111', 'DRA262608-0139': '2608252', 'DRI251699-0019': '169980', 'DRI251699-0021': '169980', 'DRI261881-0034': '188318', 'DRI261831-0018': '183228', 'DRI261872-0015': '187316', 'DRI251815-0023': '183499', 'DRI261831-0021': '183267', 'DRI261881-0036': '188477', 'DRI251816-0012': '182857', 'DRI261849-0024': '185409', 'DRI251815-0004': '181921' })) TICKET[t] = [`closed on ${b}`, `已於 ${b} 關單`];

// ---- the sheet, one entry per (event, param, value) ----
type Item = { ev: Ev | null; evName: string; param: string; text: string; code: string; row: number; tab: string; state: string; cell?: { rd: string; qa: string } };
const PNAME: Record<string, string> = { 'RD自己定義': '<param defined by RD>', 'After/Collage/BeforeAfter': 'After / Collage / BeforeAfter' };
// Events without params have no value cell in events.json: the eBug the sheet holds for them, read from the sheet.
const EVCELL: Record<string, string> = { 'android Mine_Wall_View': 'DRA262608-0139', 'ios ChurnRecovery_Dialog_Appear': 'DRI251815-0004' };
const items: Item[] = [];
const show = (v: Val, p: Param): string => {
  const first = v.raw.split('\n')[0]!.trim();
  if (/same_as_appear/.test(first)) return '<same as the Appear event>';
  if (/^\(同/.test(first) || p.sameAs) return `<same as ${p.sameAs ?? 'Monetize_Subscription_Success'}>`;
  if (/set when it happens/.test(first)) return '<set>';
  if (/倍數/.test(first)) return '<speed, e.g. 0.5x>';
  if (/^\$(true|false)$/i.test(first)) return first.slice(1).toLowerCase();
  if (/RD自己/.test(first)) return '<reason defined by RD>';
  if (v.kind === 'number' && !/^\d/.test(first)) return `<number: ${first}>`;
  if (v.kind === 'any' && !/^[<[]/.test(first)) return `<${first}>`;
  return first;
};
for (const e of data.events) {
  if (!e.params.length) items.push({ ev: e, evName: e.name, param: '', text: '', code: CODE[e.tab]!, row: e.row, tab: e.tab, state: e.state[plat], cell: e.cell?.[plat] ?? { rd: '', qa: EVCELL[`${plat} ${e.name}`] ?? '' } });
  for (const p of e.params) for (const v of p.values) items.push({ ev: e, evName: e.name, param: PNAME[p.name] ?? p.name, text: show(v, p), code: CODE[e.tab]!, row: v.row, tab: e.tab, state: v.state[plat], cell: v.cell?.[plat] });
}
for (const p of data.globals) for (const v of p.values) items.push({ ev: null, evName: '', param: p.name, text: show(v, p), code: 'SP', row: v.row, tab: 'Super property', state: v.state[plat], cell: v.cell?.[plat] });

const parseRows = (s: string): Set<string> => {
  const r = new Set<string>(); let code = '';
  for (const part of s.split(',').filter(Boolean)) {
    const m = /^([A-Z]{2})?(\d+)(?:-(\d+))?$/.exec(part.trim()); if (!m) throw new Error(`bad rows: ${part}`);
    code = m[1] ?? code; for (let i = +m[2]!; i <= +(m[3] ?? m[2]!); i++) r.add(`${code}${i}`);
  }
  return r;
};
const ranges = (n: number[]): string => {
  const s = [...new Set(n)].sort((a, b) => a - b), o: string[] = [];
  for (let i = 0; i < s.length; i++) { let j = i; while (s[j + 1] === s[j]! + 1) j++; o.push(j > i ? `${s[i]}–${s[j]}` : `${s[i]}`); i = j; }
  return o.join(', ');
};
const rowsText = (its: Item[]): string => [...new Set(its.map(i => i.tab))].map(t => `${t} ${ranges(its.filter(i => i.tab === t).map(i => i.row))}`).join('; ');

// ---- open questions, numbered per platform ----
const stopped = [...new Set(items.filter(i => i.state === 'retired').map(i => i.param ? `${i.evName || 'every event'} · ${i.param} = ${i.text}` : i.evName))];
const tickedNoRd = data.issues.filter(i => i.issue.startsWith(`${os}: QA is ticked but RD is not`));
const byTab = [...new Set(tickedNoRd.map(i => i.tab))].map(t => `${t} ${ranges(tickedNoRd.filter(i => i.tab === t).map(i => i.row))}`).join('; ');
type Q = { key: string; on?: Plat; pm: boolean; en: string; zh: string };
const QS: Q[] = ([
  { key: 'typo', pm: true, en: 'Some values and params in the tracking sheet look misspelled: transform_ill, audio_voice_chnager, mangnifier, shorcut_…, local_notificaiton, 「text_to_image_editor_ choice」 and 「editor_ choice」 (a space inside the name), and AIStorytelling_Generate_Suceess. Must the app send the sheet\'s spelling or the corrected one? Assumption: either spelling passes, and the one sent is recorded.', zh: 'sheet 裡有些值和參數看起來拼錯：transform_ill、audio_voice_chnager、mangnifier、shorcut_…、local_notificaiton、「text_to_image_editor_ choice」與「editor_ choice」（名稱裡有空格）、AIStorytelling_Generate_Suceess。App 該送 sheet 的拼法，還是修正後的拼法？假設：兩種都算通過，並記下實際送出的拼法。' },
  { key: 'names', pm: true, en: 'Several events break the sheet\'s own naming rule (three capitalised words joined by _), such as Launcher_custom_shortcut, Launcher_custom_more, Popup_Appear and 「Push Notification Consent」. Are these the real names? Assumption: the names stay as the sheet writes them.', zh: '有些事件不符合 sheet 自己的命名規則（三個大寫開頭的字以 _ 連接），例如 Launcher_custom_shortcut、Launcher_custom_more、Popup_Appear、「Push Notification Consent」。這些是實際的名稱嗎？假設：以 sheet 寫的名稱為準。' },
  { key: 'rdblank', pm: true, en: `On ${os} these rows are ticked by QA while the RD tick is blank: ${byTab}. Are they implemented? Assumption: yes, the RD tick was forgotten, so they are tested as regression.`, zh: `${os} 有些列 QA 已打勾，但 RD 沒勾：${byTab}。這些已實作了嗎？假設：已實作，只是 RD 忘了打勾，所以當作回歸項目測試。` },
  { key: 'banner', on: 'android', pm: true, en: 'When a user taps a Launcher top banner that opens a feature and then subscribes inside that feature, is Monetize_Subscription_Success · from the banner (launcher_top_banner_<guid>) or the feature? RD asked for this definition in DRA262612P0211. Assumption: only a banner that opens the paywall directly sends launcher_top_banner_<guid>.', zh: '使用者點 Launcher 上方 banner 進到某個功能，再於功能內訂閱時，Monetize_Subscription_Success 的 from 要記 banner（launcher_top_banner_<guid>）還是功能？RD 在 DRA262612P0211 要求定義。假設：只有直接開啟付費頁的 banner 才送 launcher_top_banner_<guid>。' },
  { key: 'case', pm: true, en: 'The from values Mine and Mine_bubble start with a capital letter while the naming rule asks for lower case. Is the capital intended? Assumption: the sheet\'s spelling is right and letter case is recorded, not failed.', zh: 'from 的值 Mine 和 Mine_bubble 是大寫開頭，但命名規則要求小寫。大寫是刻意的嗎？假設：以 sheet 的拼法為準；大小寫不同只記錄，不判失敗。' },
  { key: 'legacy', pm: true, en: `Many ${os} rows are ticked by RD but were never ticked by QA, most of them older events. Are all of them still wanted? Assumption: yes, they are tested at the lowest priority.`, zh: `${os} 有許多列 RD 已打勾，但 QA 從未打勾，多半是較舊的事件。這些都還需要嗎？假設：都需要，以最低優先度測試。` },
  { key: 'plan', on: 'android', pm: true, en: 'The sheet says Android keeps subscription_plan = free / paid, but the Android RD tick is blank. Does Android send this property on every event? Assumption: not implemented, so it is not tested; if it is seen, its value is recorded.', zh: 'sheet 註明 Android 維持 subscription_plan = free / paid，但 Android 的 RD 沒勾。Android 每個事件都會送這個屬性嗎？假設：尚未實作，所以不測；若看到就記下值。' },
  { key: 'cancelled', on: 'android', pm: true, en: 'Two reports on Android values were closed without a fix: ai_mini_drama missing in Shortcut_Produce_Save (DRA262611P0063, Cancelled) and the push id missing (DRA262607-0021, DRA262607-0025, Won\'t Fix). Should the sheet still ask for these values? Assumption: no; a missing value there is noted, not reported again.', zh: '兩個 Android 的回報沒修就結案：Shortcut_Produce_Save 缺 ai_mini_drama（DRA262611P0063，Cancelled），以及缺少推播 ID（DRA262607-0021、DRA262607-0025，Won\'t Fix）。sheet 還要保留這些值嗎？假設：不用；缺少時只註記，不再回報。' },
  { key: 'objrm', on: 'android', pm: true, en: 'Credit_Generate_Success for Object Removal (Credit System row 37) is ticked by QA on Android, although the Object Removal events are iOS only. Does Android have this tool with credits? Assumption: no, the tick is a slip and the row is not tested on Android.', zh: 'Object Removal 的 Credit_Generate_Success（Credit System 第 37 列）在 Android 的 QA 欄有打勾，但 Object Removal 的其他事件只有 iOS。Android 有這個扣點數的工具嗎？假設：沒有，是誤勾，Android 不測這一列。' },
  { key: 'trial', on: 'android', pm: false, en: 'Does Monetize_TrialEnd_Pay arrive when a Google Play test trial ends? The sheet marks part of these rows 「Android 無法測試」, while a Google Play test trial ends much sooner than a real one (about 3 minutes was seen, though one test plan stayed active for a day). Requirement {R:Monetize_TrialEnd_Pay}, observed by {TC:MO138}. Assumption: it is sent once the app is opened after the first payment.', zh: 'Google Play 測試試用結束時，會收到 Monetize_TrialEnd_Pay 嗎？sheet 將其中部分列標為「Android 無法測試」，但 Google Play 的測試試用比真實試用短很多（曾看到約 3 分鐘，但也有一個測試方案一天後仍有效）。需求 {R:Monetize_TrialEnd_Pay}，由 {TC:MO138} 觀察。假設：第一次付款後再開啟 App 就會送出。' },
  { key: 'project', on: 'ios', pm: false, en: 'Which Mixpanel project receives the events of an iOS test build? The Android tickets name the Stage live view, the iOS tickets only say 「Check Mixpanel」. Requirement R-001, observed by {TC:LS29}. Assumption: the Stage project, as on Android.', zh: 'iOS 測試版的事件會進到哪個 Mixpanel 專案？Android 的單寫的是 Stage live view，iOS 的單只寫「Check Mixpanel」。需求 R-001，由 {TC:LS29} 觀察。假設：與 Android 相同，都是 Stage 專案。' },
] as Q[]).filter(q => !q.on || q.on === plat);
const qid = (k: string): string => { const i = QS.findIndex(q => q.key === k); if (i < 0) throw new Error(`no question ${k}`); return `Q-${i + 1}`; };

// ---- requirements ----
const evs = data.events.filter(e => items.some(i => i.ev === e && IN.has(i.state)));
const rOf = new Map<string, string>(); evs.forEach((e, i) => rOf.set(e.name + e.row, `R-${101 + i}`));
const rid = (e: Ev): string => rOf.get(e.name + e.row)!;

// ---- rows ----
type Row = { id: string; j: J; its: Item[]; en: string[]; zh: string[] };
const pick = (l: T[]): T[] => l.filter(([a]) => !/^[ia]:/.test(a) || a[0] === plat[0]).map(([a, b]) => [a.replace(/^[ia]:/, ''), b.replace(/^[ia]:/, '')]);
const num = (l: string[]): string => l.length > 1 ? l.map((x, i) => `${i + 1}. ${x}`).join('\n') : l[0]!;
const rows: Row[] = [], dropped: string[] = [], covered = new Set<string>();
const NEVER = new Set(['feature_type']);
for (const j of JOURNEYS) {
  if (j.only && j.only !== plat) continue;
  const want = parseRows(j.rows), its = items.filter(i => want.has(i.code + i.row) && IN.has(i.state));
  if (j.rows && !its.length) { dropped.push(`${j.s}: ${j.do[0]![0]} (${j.rows})`); continue; }
  its.forEach(i => covered.add(i.code + i.row));
  const map = new Map<number, number>(); let n = 0;
  j.do.forEach(([a], i) => { if (!/^[ia]:/.test(a) || a[0] === plat[0]) map.set(i + 1, ++n); });
  // expected lines from the sheet: one line per param, events with the same param and values share it
  const groups = new Map<string, { evs: string[]; tail: string }>();
  for (const name of [...new Set(its.map(i => i.evName))]) {
    const e = its.filter(i => i.evName === name);
    for (const p of [...new Set(e.map(i => i.param))]) {
      const vals = [...new Set(e.filter(i => i.param === p).map(i => i.text))];
      const tail = !p ? '' : NEVER.has(p) && vals.length > 25 ? `${p} = [the features used in the project]` : `${p} = ${vals.join(' / ')}`;
      const k = tail || name; const g = groups.get(k) ?? { evs: [], tail }; g.evs.push(name); groups.set(k, g);
    }
  }
  const lines: T[] = [...groups.values()].map(g => g.tail
    ? [`${g.evs.filter(Boolean).join(' and ') || 'Every event'} · ${g.tail}`, `${g.evs.filter(Boolean).join(' 與 ') || '每個事件'} · ${g.tail}`]
    : [`${g.evs.join(' and ')} is sent`, `送出 ${g.evs.join(' 與 ')}`]);
  const remap = (x: string, zh: boolean): string | null => {
    let ok = true;
    const y = x.replace(zh ? /步驟 (\d+)/g : /[Ss]tep (\d+)/g, (m, d) => { const k = map.get(+d); if (!k) ok = false; return m.replace(d, String(k)); });
    return ok ? y : null;
  };
  const extra = pick(j.exp ?? []).filter(([a]) => remap(a, false) !== null);
  const own = j.s === 'Capture and rules';   // these rows state their check in words
  const all = [...(own && j.exp && j.rows !== 'LS29' ? [] : lines), ...extra.map(([a, b]) => [remap(a, false)!, remap(b, true)!] as T)];
  if (/stopped/.test(j.do.map(d => d[0]).join(' '))) {
    const g = new Map<string, string[]>();
    for (const i of items.filter(i => i.state === 'retired')) { const k = i.param ? `${i.evName} · ${i.param}` : i.evName; const l = g.get(k) ?? []; if (i.text && !l.includes(i.text)) l.push(i.text); g.set(k, l); }
    for (const [k, l] of g) { const x = l.length ? `${k} = ${l.join(' / ')}` : k; all.push([x, x]); }
  }
  rows.push({ id: '', j, its, en: all.map(l => l[0]), zh: all.map(l => l[1]) });
}
rows.sort((a, b) => Object.keys(SECTIONS).indexOf(a.j.s) - Object.keys(SECTIONS).indexOf(b.j.s));
rows.forEach((r, i) => { r.id = `TC-${String(i + 1).padStart(3, '0')}`; });
const miss = [...new Set(items.filter(i => IN.has(i.state) && !covered.has(i.code + i.row)).map(i => i.code + i.row))];
if (miss.length) { console.error('NOT COVERED', miss.join(' ')); process.exitCode = 1; }

const fill = (s: string): string => s.replace(/\{Q:(\w+)\}/g, (_, k) => qid(k)).replace(/\{R:(\w+)\}/g, (_, k) => rid(evs.find(e => e.name === k)!))
  .replace(/\{TC:(\w+)\}/g, (_, k) => rows.find(r => parseRows(r.j.rows).has(k))!.id);
const cell = (s: string): string => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
const pre = (r: Row): T[] => r.j.pre.map(k => { const p = PRE[k]; if (!p) { const [a, b] = k.split('|'); if (!b) throw new Error(`pre ${k}`); return [a!, b]; } return Array.isArray(p) ? p : p[plat]; });
const count = { pending: 0, retest: 0, P1: 0, P2: 0, P3: 0 } as Record<string, number>;
const en: string[][] = [], zh: string[][] = [];
for (const r of rows) {
  const st = new Set(r.its.map(i => i.state));
  const pr = r.j.p ?? (st.has('pending') || st.has('retest') ? 'P1' : st.has('regression') || st.has('unflagged') ? 'P2' : 'P3');
  count[pr]!++;
  const nEn: string[] = [], nZh: string[] = [];
  if (r.its.length) { nEn.push(`Sheet rows: ${rowsText(r.its)}`); nZh.push(`sheet 列號：${rowsText(r.its)}`); }
  const lst = (s: string): string => rowsText(r.its.filter(i => i.state === s));
  if (st.has('pending')) { count.pending!++; nEn.push(`New, RD done and QA not yet: ${lst('pending')}`); nZh.push(`新項目，RD 已完成、QA 未驗：${lst('pending')}`); }
  if (st.has('retest')) {
    count.retest!++;
    const tk = [...new Set(r.its.filter(i => i.state === 'retest').flatMap(i => [...`${i.cell?.rd ?? ''} ${i.cell?.qa ?? ''}`.matchAll(/DR[AI]\d{6}[-P]?\d{4}|(?<!D)RA\d{6}P\d{4}/g)].map(m => m[0].startsWith('D') ? m[0] : `D${m[0]}`)))];
    nEn.push(`Retest, the sheet holds an eBug instead of a QA tick: ${lst('retest')}${tk.length ? ` (${tk.map(t => TICKET[t] ? `${t} ${TICKET[t]![0]}` : t).join(', ')})` : ' (the QA cell reads 「x (2026/03/11)」, with no eBug)'}`);
    nZh.push(`複驗，sheet 的 QA 欄是 eBug 而不是打勾：${lst('retest')}${tk.length ? `（${tk.map(t => TICKET[t] ? `${t} ${TICKET[t]![1]}` : t).join('、')}）` : '（QA 欄寫「x (2026/03/11)」，沒有 eBug）'}`);
    for (const t of tk) if (!TICKET[t]) console.error('unknown ticket', t);
  }
  if (st.size === 1 && st.has('legacy')) { nEn.push(`Older event QA never ticked (${qid('legacy')})`); nZh.push(`QA 從未打勾的舊事件（${qid('legacy')}）`); }
  for (const [a, b] of pick(r.j.note ?? [])) { nEn.push(a); nZh.push(b); }
  if (r.its.some(i => i.param === 'feature_type' && i.evName.startsWith('Timeline_Produce'))) { nEn.push('feature_type has 92 names: the full list is in the Timeline tab, rows 38 and 126'); nZh.push('feature_type 共 92 個名稱：完整清單在 Timeline 分頁第 38、126 列'); }
  const steps = pick(r.j.do), ps = pre(r);
  const ref = new Set<string>([...new Set(r.its.filter(i => i.ev).map(i => rid(i.ev!)))]);
  if (r.j.s === 'Capture and rules') {
    const a = r.j.do.map(d => d[0]).join(' ');
    if (r.j.rows === 'LS29') { ref.add('R-001'); if (plat === 'ios') ref.add('R-006'); }
    if (/distinct events/.test(a)) ['R-002', 'R-003', 'R-007'].forEach(x => ref.add(x));
    if (/stopped/.test(a)) ref.add('R-005');
    if (r.j.rows.startsWith('SP2')) ref.add('R-004');
    if (r.j.rows.startsWith('SP8')) ref.add('R-008');
  }
  if ((r.j.pre.includes('paid') || r.j.pre.includes('free')) && plat === 'android') ref.add('R-006');
  const refs = [...ref].sort().join(', ');
  en.push([r.id, r.j.s, num(ps.map(p => p[0])), num(steps.map(x => x[0])), r.en.join('\n'), pr, refs, nEn.join('\n'), 'new', 'New table'].map(fill));
  zh.push([r.id, SECTIONS[r.j.s]!, num(ps.map(p => p[1])), num(steps.map(x => x[1])), r.zh.join('\n'), pr, refs, nZh.join('\n'), '新增', '新建表格'].map(fill));
}
const csv = (head: string[], l: string[][]): string => '\ufeff' + [head, ...l].map(x => x.map(cell).join(',')).join('\n') + '\n';
writeFileSync(join(out, 'draft.csv'), csv(['ID', 'Section', 'Precondition', 'Action', 'Expected Result', 'Priority', 'Spec Ref', 'Notes', 'Change', 'Change Reason'], en));
writeFileSync(join(out, 'draft.zh-Hant.csv'), csv(['編號', '區塊', '前置條件', '操作步驟', '預期結果', '優先度', '規格對應', '備註', '變更', '變更原因'], zh));
writeFileSync(join(out, 'questions.zh-Hant.json'), JSON.stringify(Object.fromEntries(QS.map((q, i) => [`Q-${i + 1}`, fill(q.zh)])), null, 2) + '\n');

// ---- requirements.md ----
const md: string[] = [`# Event tracking (Mixpanel) — requirements (${plat})`,
  'Spec: PDRM-Mixpanel-Event.xlsx (「PDRM Mixpanel Event」, https://docs.google.com/spreadsheets/d/1JoPw6qjqp43wYxC-fnWyyQMlrfW3MpR68B5UyDNPD00), parsed to specs/2026-12-31/extracted/events.json', '',
  `How to read: the sheet is shared by PowerDirector Android and iOS; only the ${os} ticks are used here. Every event the ${os} RD ticked has a requirement with the params and values asked for on ${os}. \`<…>\` is a value that changes, such as an ID or a count.`, '',
  '## Capture and rules',
  `- R-001 [KB: ${plat === 'android' ? 'DRA262612P0213' : 'DRI261889-0001'}; Sheet: all tabs] Every event the app sends can be read in the Mixpanel live view for the test device, with its params.`,
  '- R-002 [Sheet: naming rule] Event names follow 「^(?:_?[A-Z][a-zA-Z0-9]+){3}$」 and param names 「^[a-z](?:_?[a-z0-9]+)+$」, except the names the sheet itself spells differently.',
  '- R-003 [Sheet: all tabs] The app sends no event and no param that the sheet does not list.',
  plat === 'ios' ? '- R-004 [Sheet: Super property rows 2–4] Every event carries subscription_plan = free, pro or pro_plus, the tier of the user.' : `- R-004 [Sheet: Super property rows 2–4] Every event carries subscription_plan = free or paid on Android. — NOT TESTABLE: the Android RD tick is blank (${qid('plan')})`,
  `- R-005 [Sheet: rows marked 「停送」] The events and params the sheet stopped are no longer sent: ${stopped.join('; ')}.`,
  plat === 'ios' ? '- R-006 [Sheet: rows marked 「only iOS」] Rows for iOS only are expected on iOS.' : '- R-006 [KB: product tiers] Android has Free and Pro only, so values that name Pro+ are not expected on Android.',
  `- R-007 [Req: REQ-001] Every event, param and value the ${os} RD ticked is produced by a row of this table.`,
  '- R-008 [Sheet: Super property rows 8–11] Every event carries display_mode_setting = light_mode, dark_mode, device_settings_light or device_settings_dark, the appearance in use.'];
for (const t of Object.keys(CODE)) {
  const l = evs.filter(e => e.tab === t); if (!l.length) continue;
  md.push('', `## ${t}`);
  for (const e of l) {
    const its = items.filter(i => i.ev === e && IN.has(i.state));
    const ps = [...new Set(its.map(i => i.param))].filter(Boolean).map(p => `${p} = ${[...new Set(its.filter(i => i.param === p).map(i => i.text))].join(' / ')}`);
    const s = ['pending', 'retest', 'regression', 'legacy', 'unflagged'].map(k => [k, new Set(its.filter(i => i.state === k).map(i => i.row)).size] as const).filter(x => x[1]);
    md.push(`- ${rid(e)} [Sheet: ${t} row ${e.row}] 「${e.name}」 is sent${ps.length ? ` with ${ps.join('; ')}` : ' with no param'}. Sheet rows: ${s.map(([k, n]) => `${{ pending: 'new', retest: 'retest', regression: 'regression', legacy: 'never ticked by QA', unflagged: 'no tick columns' }[k]} ${n}`).join(', ')}.`);
  }
}
md.push('', '## In the sheet, not tested here');
const WHY: Record<string, string> = { notimpl: `the ${os} RD tick is blank, so it is not implemented yet`, other: `the sheet gives it to ${plat === 'ios' ? 'Android' : 'iOS'} only`, untestable: `the sheet says it cannot be tested on ${os}` };
let k = 901; const notAdded: string[] = [];
for (const [st, why] of Object.entries(WHY)) for (const t of Object.keys(CODE)) {
  const l = items.filter(i => i.state === st && i.tab === t && !(plat === 'android' && i.param === 'subscription_plan')); if (!l.length) continue;
  const names = [...new Set(l.map(i => i.evName || i.param))].map(n => { const v = l.filter(i => (i.evName || i.param) === n); const whole = !items.some(i => (i.evName || i.param) === n && i.tab === t && i.state !== st); return whole ? n : `${n} (${[...new Set(v.map(i => i.param))].join(', ')}: rows ${ranges(v.map(i => i.row))})`; });
  md.push(`- R-${k} [Sheet: ${t} rows ${ranges(l.map(i => i.row))}] ${names.join('; ')}. — NOT TESTABLE: ${why}`);
  notAdded.push(`- ${t} rows ${ranges(l.map(i => i.row))} (R-${k}): ${why}.`); k++;
}
md.push('', '## Open questions'); QS.forEach((q, i) => md.push(`- Q-${i + 1} ${q.pm ? '[PM] ' : ''}${fill(q.en)}`));
const pat = (e: Ev): string => { const l = rows.filter(r => r.its.some(i => i.ev === e)).map(r => r.id); return l.join(', '); };
md.push('', '### Hidden clauses', '', '| Requirement | Hidden clause | Observed through | Rows |', '|---|---|---|---|');
const live = 'The Mixpanel (Stage) live view, filtered on the test device';
const cap = (re: RegExp): string => rows.find(r => r.j.s === 'Capture and rules' && re.test(r.j.do.map(d => d[0]).join(' ')))!.id;
md.push(`| R-005 | Nothing on screen shows that a stopped event is no longer sent | ${live} | ${cap(/stopped/)} |`);
for (const e of evs) md.push(`| ${rid(e)} | The event is sent in the background: nothing on screen shows it or its params | ${live} | ${pat(e)} |`);
if (plat === 'android') md.push('', '### Variants', '', '| Requirement | Variant | Rows |', '|---|---|---|', `| R-006 | Free | ${rows.filter(r => r.j.pre.includes('free')).map(r => r.id).join(', ')} |`, `| R-006 | Pro | ${rows.filter(r => r.j.pre.includes('paid')).map(r => r.id).join(', ')} |`, '| R-006 | Pro+ | n/a (Android has no Pro+) |');
const rules = ['KP-007', ...(plat === 'android' ? ['KP-066'] : []), 'KP-139', 'KP-140', 'KP-143', 'KP-144'];
md.push('', '### Domain rules', '', '| Entry | Requirements |', '|---|---|', ...rules.map(x => `| ${x} | n/a (feature behaviour, not an event the tracking sheet lists) |`));
md.push('', '### Request ledger coverage', '| Ledger entry | Requirements |', '|---|---|', '| REQ-001 | R-007 |', '| REQ-002 | R-007 |', '');
writeFileSync(join(out, 'requirements.md'), md.join('\n'));
writeFileSync(join(out, 'update-plan.md'), [`# Update plan (${plat})`, '', `New table built from the tracking sheet by \`tools/build-draft.ts\`: ${rows.length} rows, one user journey per row.`, '', '## Not added (value check)', ...notAdded,
  '- One row per value: a value is checked by the journey that produces it, so no row exists for a single value.', '- The hidden legacy inventory tabs (Android, iOS, Needed Event, ⚙, 131): old lists with no tick columns, replaced by the tabs used here.', ''].join('\n'));
console.log(plat, 'rows', rows.length, JSON.stringify(count), 'events', evs.length, 'dropped:', dropped.length ? '\n  ' + dropped.join('\n  ') : 'none');
