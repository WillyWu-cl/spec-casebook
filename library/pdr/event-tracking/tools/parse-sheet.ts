// Reads the PowerDirector tracking sheet (「PDRM Mixpanel Event」) into the events.json that scripts/log-check.ts uses.
// The sheet has its own layout: headers with a leading *, an unnamed Event column, and RD / QA cells that hold
// 「V (date)」 or an eBug number instead of TRUE / FALSE, so log-check.ts parse finds no event in it.
// Run from the repo root: node library/pdr/event-tracking/tools/parse-sheet.ts <sheet.xlsx> <events.json>
import { writeFileSync } from 'node:fs';
import ExcelJS from 'exceljs';

type P = 'ios' | 'android';
export type State = 'unflagged' | 'pending' | 'retest' | 'legacy' | 'regression' | 'untestable' | 'notimpl' | 'other' | 'retired';
type Flags = { iosRd?: boolean; iosQa?: boolean; andRd?: boolean; andQa?: boolean; only?: P };
type Kind = 'literal' | 'any' | 'number' | 'bool' | 'array' | 'note';
type Value = { raw: string; kind: Kind; literals?: string[]; tab: string; row: number; date?: string; desc?: string; note?: string; flags: Flags;
  state: Record<P, State>; cell: Record<P, { rd: string; qa: string }> };
type Param = { name: string; values: Value[]; sameAs?: string; row: number };
type Ev = { name: string; tab: string; row: number; params: Param[]; desc?: string; date?: string; flags: Flags; state?: Record<P, State> };
type Issue = { tab: string; row: number; event?: string; issue: string };

const [file, out] = process.argv.slice(2);
const SKIP = new Set(['Android', 'iOS', 'Needed Event(未整理)', '⚙', 'Log完成追蹤規範', '131', 'Shortcut']);
const text = (v: unknown): string => {
  if (v == null) return '';
  if (v instanceof Date) return v.toISOString();
  if (typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (Array.isArray(o.richText)) return (o.richText as { text: string }[]).map(r => r.text).join('');
    if ('result' in o) return text(o.result);
    if ('text' in o) return text(o.text);
    if ('hyperlink' in o) return String(o.hyperlink);
    return '';
  }
  return String(v);
};
const ticked = (s: string) => /(^|[\s\n])[vVＶ](?![a-zA-Z])/.test(s);
const TICKET = /\b[A-Z]{2,3}\d{6}[-P]\d{3,4}\b/g;

// Cells whose real values are in the Note column, or that mix an old and a new name.
const SHORT = 'ai_anime_video video_upscaler super_slow_motion my_credits photo_enhancer face_reshape body_reshape ai_music image_to_video auto_edit image_to_image motion_swap text_to_video cinematic_reel_creator video_to_video'.split(' ');
const FIX: Record<string, string[]> = {
  'Monetize|26': ['Mine'],
  'Monetize|38': [...SHORT.map(x => `shortcut_${x}`), 'shortcut_object_removal (iOS)', 'shortcut_ai_mini_drama (Android)', 'shortcut_hsl (Android)'],
  'Monetize|62': ['trending_image_to_video', 'whats_new_image_to_video'],
  'Monetize|71': ['launcher_ai_mini_drama'],
  'Monetize|205': [...'tti ai_anime_video video_upscaler super_slow_motion my_credits ai_video_enhancer speed_curve ai_music talking_avatar tts_cloud Image-to-Video Image_to_image vip_benefit motion_swap ai_storytelling text_to_video voice_clone video_to_video cinematic_reel_creator mine'.split(' '), 'object_removal (iOS)', 'ai_mini_drama (Android)'],
};
const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(file);
const events: Ev[] = [], globals: Param[] = [], issues: Issue[] = [];
const qaCells: Record<string, Partial<Record<P, string>>> = {};
const legacyValues: { tab: string; row: number; event: string; param: string; values: string[] }[] = [];

for (const ws of wb.worksheets) {
  const tab = ws.name;
  if (SKIP.has(tab)) continue;
  const H: Record<string, number> = {};
  ws.getRow(1).eachCell((c, i) => { const t = text(c.value).trim().toLowerCase(); if (t && !(t in H)) H[t] = i; });
  const col = (...n: string[]) => { for (const x of n) for (const k in H) if (k.startsWith(x)) return H[k]; return 0; };
  const by = col('*trigger by');
  const sup = tab === 'Super property';
  const C = { ev: sup ? 0 : col('event') || by - 1, by, act: col('*trigger action'), pn: sup ? 3 : col('*paramname'), pv: sup ? 4 : col('*paramvalue'),
    note: sup ? 5 : col('*note'), gm: col('gm'), iosRd: col('rd ios'), andRd: col('rd android'), iosQa: col('qa ios'), andQa: col('qa android') };
  let ev: Ev | null = null, par: Param | null = null;
  ws.eachRow({ includeEmpty: false }, (r, row) => {
    if (row === 1 || (sup && row > 11)) return;
    const own = (i: number) => { if (!i) return ''; const c = r.getCell(i); return c.isMerged && c.master.address !== c.address ? '' : text(c.value).trim(); };
    const any = (i: number) => (i ? text(r.getCell(i).isMerged ? r.getCell(i).master.value : r.getCell(i).value).trim() : '');
    const struck = (i: number) => { if (!i) return false; const c = r.getCell(i); return !!(c.isMerged ? c.master : c).font?.strike; };
    const e = own(C.ev), pnRaw = own(C.pn), pvRaw = own(C.pv), note = any(C.note), gm = any(C.gm);
    const t = { iosRd: any(C.iosRd), andRd: any(C.andRd), iosQa: any(C.iosQa), andQa: any(C.andQa) };
    if (!e && !pnRaw && !pvRaw && !Object.values(t).some(Boolean)) return;
    if (e) {
      const name = tab === 'Global' ? e : e.split(/[\s\n(]/)[0];
      ev = { name, tab, row, params: [], desc: any(C.by) || undefined, date: gm || undefined, flags: {} };
      const dup = events.find(x => x.name === name);
      if (dup) issues.push({ tab, row, event: name, issue: `Event also defined at ${dup.tab} row ${dup.row}` });
      if (!/^(?:_?[A-Z][a-zA-Z0-9]+){3}$/.test(name)) issues.push({ tab, row, event: name, issue: 'Event name breaks the sheet\'s own rule (three capitalised words joined by _)' });
      events.push(ev); par = null;
    }
    const raw = `${e}\n${pnRaw}\n${pvRaw}`;
    const retired = struck(C.pv) && !!pvRaw || struck(C.pn) && !!pnRaw || /停送|retire/i.test(`${e}\n${pnRaw}\n${gm}`) || (/停送/.test(pvRaw) && !/[\n\/]/.test(pvRaw)) || (ev && /停送/.test(text(ws.getRow(ev.row).getCell(C.ev).value)));
    const ctx = `${pnRaw}\n${pvRaw.length < 60 ? pvRaw : ''}\n${note}\n${gm}`;
    let only: P | undefined;
    if (tab === 'Cloud Storage' || /ios only|only ios|android (not support|沒做|沒有)|android not support|\(iOS 無\)^/i.test(ctx) && !/android only/i.test(ctx)) only = 'ios';
    else if (/android only|only android|^\[Android\]/i.test(ctx)) only = 'android';
    // A tick for the other platform beats an 「only」 remark left from an older release.
    if (only === 'ios' && ticked(t.andRd)) only = undefined;
    if (only === 'android' && ticked(t.iosRd)) only = undefined;
    if (tab === 'Monetize' && row === 38) only = undefined;   // 「hsl - android only」 there is about one value, which FIX marks
    const st = (p: P): State => {
      const rd = p === 'ios' ? t.iosRd : t.andRd, qa = p === 'ios' ? t.iosQa : t.andQa;
      if (retired) return 'retired';
      if (p === 'android' && tab === 'Credit System' && row === 37) return 'other';   // Object Removal is iOS only; the Android QA tick there is a slip (asked in the Open questions)
      if (only && only !== p || /^x$/i.test(rd)) return 'other';
      if (!C.iosRd) return 'unflagged';
      if (/N\/A|無法測試/.test(qa)) return 'untestable';
      if (ticked(qa)) return 'regression';
      if (qa) return 'retest';
      if (!ticked(rd)) return 'notimpl';
      return /20\d\d|\d\/\d/.test(rd) ? 'pending' : 'legacy';
    };
    const state = { ios: st('ios'), android: st('android') };
    const f = (p: P) => ({ rd: !['notimpl', 'other', 'retired', 'untestable'].includes(state[p]), qa: state[p] === 'regression' });
    const flags: Flags = { iosRd: f('ios').rd, iosQa: f('ios').qa, andRd: f('android').rd, andQa: f('android').qa, ...(only ? { only } : {}) };
    qaCells[`${tab}|${row}`] = { ios: C.iosQa ? r.getCell(C.iosQa).address : undefined, android: C.andQa ? r.getCell(C.andQa).address : undefined };
    if (ev && e) { ev.flags = flags; ev.state = state; }
    for (const p of ['ios', 'android'] as P[]) {
      const rd = p === 'ios' ? t.iosRd : t.andRd, qa = p === 'ios' ? t.iosQa : t.andQa;
      if (ticked(qa) && !ticked(rd)) issues.push({ tab, row, event: ev?.name, issue: `${p === 'ios' ? 'iOS' : 'Android'}: QA is ticked but RD is not` });
    }
    // ---- param
    if (pnRaw) {
      const name = pnRaw.replace(/^\[Android\]\s*/i, '').replace(/^.*->\s*/, '').replace(/\s*\((?!same).*$/s, '').trim() || pnRaw;
      if (/_ | _/.test(name)) issues.push({ tab, row, event: ev?.name, issue: `Param 「${name}」 has a space inside its name` });
      const list = ev ? ev.params : globals;
      const old = list.find(x => x.name === name);
      if (old && old !== par) issues.push({ tab, row, event: ev?.name, issue: `Param 「${name}」 listed twice (also row ${old.row})` });
      par = old ?? { name, values: [], row };
      if (!old) list.push(par);
    } else if (pvRaw && !par && ev) { issues.push({ tab, row, event: ev.name, issue: `Value 「${pvRaw.slice(0, 40)}」 has no ParamName` }); par = { name: '(no name)', values: [], row }; ev.params.push(par); }
    if (!par) return;
    const base = { tab, row, date: gm || undefined, note: note || undefined, flags, state, cell: { ios: { rd: t.iosRd, qa: t.iosQa }, android: { rd: t.andRd, qa: t.andQa } } };
    const [cur, before] = (FIX[`${tab}|${row}`]?.join('\n') ?? pvRaw).split(/\n-{10,}\n?/);
    if (before) legacyValues.push({ tab, row, event: ev?.name ?? '', param: par.name, values: before.split('\n').map(s => s.trim()).filter(s => s && !/^\(Before/.test(s)) });
    const push = (raw: string, kind: Kind, o?: P, lits?: string[]) => par!.values.push({ ...base, raw, kind, ...(lits ? { literals: lits } : {}),
      ...(o && o !== only ? { flags: { ...flags, only: o }, state: { ios: o === 'ios' ? state.ios : 'other', android: o === 'android' ? state.android : 'other' } } : {}) });
    if (!cur) { push('(set when it happens)', 'any'); return; }
    if (/^\(?(同|same)/i.test(cur)) { par.sameAs = /subs/i.test(cur) ? 'Monetize_Subscription_Success' : ev!.name.replace(/_[^_]+$/, '_Appear'); push(cur, 'any'); return; }
    if (/^(sec|counts?|conuts|\[number\]|song number)$/i.test(cur) || /…/.test(cur)) { push(cur, 'number'); return; }
    if (/guid|prompt|^<?\[?\$|languages|style id|style ID|List|^text$|^name$|error msg|setting$|feature type|transition id|profile id|tutorial_url|shortcut items|aspect ratio|倍數|e\.g\.|\$/i.test(cur) && !/^Features Name/.test(cur) && !/\n.*\n.*\n/.test(cur)) { push(cur, 'any'); return; }
    if (/^\[.*\]$/s.test(cur)) { push(cur, 'any'); return; }
    const parts = cur.replace(/^Features Name\([^\n]*\n/, '').split(/\n|(?<!\d)\/(?!\d*[EMB]\b)|\/(?=\s)/).map(s => s.trim()).filter(Boolean);
    for (const x of parts) {
      if (/停送|移除/.test(x)) continue;
      let o: P | undefined;
      if (tab === 'Features Overall Usage' && row === 107 && x === 'tts') o = 'ios';   // the note: iOS keeps tts, Android sends tts_professional / tts_casual
      const par2 = /\(([^)]*)\)/.exec(x)?.[1] ?? '';
      if (/^\(Android\)|only android/i.test(x)) o = 'android';
      else if (/android (not support|還沒做)|only ios/i.test(par2)) o = 'ios';
      else if (/\bios\b/i.test(par2) && !/\band(roid)?\b/i.test(par2)) o = 'ios';
      else if (!/motion_tracking/.test(x) && /\band(roid)?\b/i.test(par2) && !/\bios\b/i.test(par2)) o = 'android';
      const v = x.replace(/^\([^)]*\)\s*/, '').replace(/\s*\((?!gen).*$/, '').trim();
      if (!v || /[^\x00-\x7F]/.test(v)) continue;
      const b = /^\$?(true|false)$/i.exec(v);
      push(v, b ? 'bool' : 'literal', o, [b ? b[1].toLowerCase() : v]);
    }
  });
}
const tickets = new Set<string>();
for (const e of [...events.flatMap(x => x.params), ...globals]) for (const v of e.values) for (const p of ['ios', 'android'] as P[]) for (const m of v.cell[p].qa.match(TICKET) ?? []) tickets.add(m);
writeFileSync(out, JSON.stringify({ source: 'PDRM Mixpanel Event', parsed_at: new Date().toISOString(), events, globals, issues, qaCells, legacyValues }, null, 1));
console.log(`${events.length} events, ${events.reduce((n, e) => n + e.params.length, 0)} params, ${events.flatMap(e => e.params).reduce((n, p) => n + p.values.length, 0)} values, ${issues.length} sheet issues, ${tickets.size} tickets`);
for (const p of ['android', 'ios'] as P[]) {
  const rows = new Map<string, State>();
  for (const x of [...events.flatMap(e => e.params.length ? e.params.flatMap(q => q.values) : [{ tab: e.tab, row: e.row, state: e.state! }]), ...globals.flatMap(g => g.values)])
    { const k = `${x.tab}|${x.row}`; if (!rows.has(k) || rows.get(k) === 'other') rows.set(k, x.state[p]); }
  const n: Record<string, number> = {}; for (const s of rows.values()) n[s] = (n[s] ?? 0) + 1;
  const evs = (s: State[]) => events.filter(e => (e.params.length ? e.params.flatMap(q => q.values) : [{ state: e.state! }]).some(v => s.includes(v.state[p]))).length;
  console.log(p, 'sheet rows', JSON.stringify(n), '| events: new/retest', evs(['pending', 'retest']), ', + legacy', evs(['pending', 'retest', 'legacy']), ', + regression', evs(['pending', 'retest', 'legacy', 'regression']));
}
