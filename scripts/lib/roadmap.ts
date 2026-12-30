// The Kanban roadmap, read straight from its Google Sheet (user, 2026-12-02): every release's GM date per platform and
// its roadmap items, written to library/<product>/releases.json, and each feature's release.json moved to where the
// roadmap now puts its items. The sheet is readable without a sign-in through its CSV export, which also holds the
// rows the sheet's own view hides (the iOS rows of PDRM Roadmap).
//
// The sheet is named in library/<product>/product.json › roadmap: sheet_id, tab, gid, and `stop` (labels that end the
// last release's items: PDRM 「Pool」, PhDM 「TBD」). Columns are found by the header row (GM date, OS, Version,
// Pri./Priority, Category, Description). A release row has a GM date, an OS and a version; the rows under it with a
// category and a description are its items, until the next release row or a stop label. A row with only a label
// (「AI mini drama - internal 1」) is skipped. A release without a version yet (a GM date only) is left out.
// iOS and Android apart (user, 2026-12-03): a row with only an OS (「iOS」, no GM date, no version) starts a block of that
// OS that is not scheduled yet: its items are left out, never added to the release above it (PDRM put ~30 iOS items
// under Android 17.2 that way). An item with its own OS (「iOS/Android」, 「Android」) goes only to a release of an OS it
// names. A version listed again with no items under it (PDRM iOS 「17.1」 placeholders on later dates) keeps its GM date.
//
// Several sheets for one product (user, 2026-12-29: the Kanbans of the desktop and web products): `roadmap.sources`
// lists more tabs, each `{ sheet_id, tab, gid, platforms, stop? }`. A tab gives only the platforms it names, the first
// tab (the roadmap object itself) its own `platforms` when it names them (a product read from one tab that is not on
// every platform), else the platforms no other tab names, so one tab's rows never reach another platform,
// and a tab that cannot be read keeps what releases.json held for its platforms. The other Kanbans are laid out in
// their own ways, read by the same rules:
//   - heads: 「GM date」 or 「GM」, 「FCS date」 or 「FCS」, 「Version」 or 「Ver. Effort」, 「Pri.」 / 「Priority」 / 「Pr.」 / 「P」,
//     「Category」 or 「Type」, 「Description」 / 「Features/Tasks」 / 「Features」; a priority 「P1」 is kept as 「1」;
//   - a day is m/d/yy or yyyy/m/d; a release with no GM day takes its FCS day and says so (`gm_from: "fcs"`);
//   - a tab with no OS column (one product on one platform, or a web product) gives every release to each of its
//     `platforms`;
//   - a version may sit beside its month (「Jul. (25.0.7)」, 「22.0.11 (Nov.)」) and may have four parts (25.0.10.4, kept
//     as written); 「Aug.」, 「-」, 「v3.9.x」 are no version, so that release is left out with its items, as above;
//   - a release row may carry its first item (a category and a description on the same row);
//   - an item that names its own OS and version (a tab that repeats them on every row) goes to that release, wherever
//     it sits in the sheet;
//   - in a tab with no OS column (where no 「iOS」 row can end a block), a row with no description and text where a
//     release's date goes, or alone in an unnamed first column (「Backlog」, 「2027 Q3」, 「TBD」), ends the scheduled part
//     like a stop label; a stop label written with a closing * (「這是分隔線*」) may go on after its words
//     (「這是分隔線 ----> …」), any other is the whole cell as before.
import { STATE_HOME } from './legacy-names.ts';
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { parseCsv } from './csv.ts';
import { LIBRARY, PLATFORMS } from './library.ts';

/** One tab of a Kanban workbook and the platforms it gives. */
export type RoadmapSource = { sheet_id: string; tab: string; gid: string; stop?: string[]; platforms: string[] };
export type RoadmapConfig = { sheet_id: string; tab: string; gid: string; stop?: string[]; platforms?: string[]; sources?: Partial<RoadmapSource>[] };
export type Item = { priority?: string; category: string; title: string };
/** `gm_from: 'fcs'`: the sheet gives this release no GM day, so `gm` is its FCS day. */
export type Release = { platform: string; version: string; gm: string; gm_from?: 'fcs'; items: Item[] };

const STATE = STATE_HOME, CHECKED = join(STATE, 'roadmap-checked.json');
const json = (f: string) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };

/** A tab id is there, also the first tab's 0 written as a number. */
const hasGid = (s: { gid?: unknown } | null | undefined) => s?.gid != null && String(s.gid) !== '';
/** The product's roadmap as product.json names it, or null when it has none (its first tab; `roadmapSources` for all). */
export function roadmapConfig(product: string): RoadmapConfig | null {
  const r = json(join(LIBRARY, product, 'product.json'))?.roadmap;
  return r?.sheet_id && hasGid(r) ? r : null;
}

/** Every tab a roadmap is read from, each with the platforms it gives: the tabs under `sources` the platforms they
 *  name, the first tab its own `platforms`, else the ones no other tab names. A platform belongs to one tab only
 *  (the first that names it); an entry with no sheet, tab id or platform is left out. */
export function sourcesOf(cfg: RoadmapConfig | null | undefined): RoadmapSource[] {
  if (!cfg?.sheet_id || !hasGid(cfg)) return [];
  const known = (list: unknown) => (Array.isArray(list) ? list : []).filter((p): p is string => (PLATFORMS as readonly string[]).includes(p));
  const more = (Array.isArray(cfg.sources) ? cfg.sources : []).filter(s => s?.sheet_id && hasGid(s) && known(s.platforms).length);
  const named = new Set(more.flatMap(s => known(s.platforms)));
  const first = cfg.platforms ? known(cfg.platforms) : PLATFORMS.filter(p => !named.has(p));
  const taken = new Set<string>(), out: RoadmapSource[] = [];
  for (const s of [{ ...cfg, platforms: first }, ...more]) {
    const platforms = known(s.platforms).filter(p => !taken.has(p));
    if (!platforms.length) continue;
    platforms.forEach(p => taken.add(p));
    out.push({ sheet_id: String(s.sheet_id), tab: String(s.tab ?? ''), gid: String(s.gid), ...(Array.isArray(s.stop) && s.stop.length ? { stop: s.stop.map(String) } : {}), platforms });
  }
  return out;
}
export const roadmapSources = (product: string): RoadmapSource[] => sourcesOf(json(join(LIBRARY, product, 'product.json'))?.roadmap);
/** The tab one platform's releases come from. */
export const sourceOf = (product: string, platform: string): RoadmapSource | null => roadmapSources(product).find(s => s.platforms.includes(platform)) ?? null;

const clean = (s: string) => s.replace(/[​‌‍﻿]/g, '').replace(/\s+/g, ' ').trim();
/** a title compared case-, space- and zero-width-insensitively */
export const norm = (s: string) => clean(s).toLowerCase();
const platformOf = (os: string) => /^and/i.test(os.trim()) ? 'android' : /^ios/i.test(os.trim()) ? 'ios' : /^(pc|win)/i.test(os.trim()) ? 'pc' : /^mac/i.test(os.trim()) ? 'mac' : '';
/** every OS a cell names: 「iOS/Android」 → ios, android */
const platformsOf = (os: string) => [...new Set(os.split(/[\/,&+]|\band\b(?!roid)/i).map(platformOf).filter(Boolean))];
const MONTH = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?', NUMBER = 'v?\\d+(?:\\.\\d+){1,3}';
const BY_MONTH = [new RegExp(`^${MONTH}\\s*\\(\\s*(${NUMBER})\\s*\\)$`, 'i'), new RegExp(`^(${NUMBER})\\s*\\(\\s*${MONTH}\\s*\\)$`, 'i')];
/** A version as the library writes it: 「17.2」 and 「v17.2」 → 17.2.0, 「Jul. (25.0.7)」 and 「25.0.7 (Jul.)」 → 25.0.7, a fourth
 *  part kept (25.0.10.4); anything else (「Aug.」, 「-」, 「v3.9.x」, 「15」) is no version: ''. */
export const versionOf = (v: string) => {
  const s = clean(v), m = (BY_MONTH.map(re => s.match(re)?.[1]).find(Boolean) ?? s).match(/^v?(\d+)\.(\d+)(?:\.(\d+))?(?:\.(\d+))?$/i);
  return m ? `${m[1]}.${m[2]}.${m[3] ?? '0'}${m[4] ? `.${m[4]}` : ''}` : '';
};
/** A day written m/d/yy, m/d/yyyy or yyyy/m/d, as yyyy-mm-dd; anything else (「-」, 「TBD」, 「2026 Jun (6/11)」) is no day. */
const dateOf = (d: string) => {
  const s = d.trim(), us = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})$/), iso = us ? null : s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
  const [y, mo, da] = us ? [us[3].length === 2 ? `20${us[3]}` : us[3], us[1], us[2]] : iso ? [iso[1], iso[2], iso[3]] : ['', '', ''];
  return y && +mo >= 1 && +mo <= 12 && +da >= 1 && +da <= 31 ? `${y}-${mo.padStart(2, '0')}-${da.padStart(2, '0')}` : '';
};
const byRelease = (a: Release, b: Release) => a.platform.localeCompare(b.platform) || a.gm.localeCompare(b.gm) || a.version.localeCompare(b.version, 'en', { numeric: true });
const HEADS = { gm: ['gm date', 'gm'], fcs: ['fcs date', 'fcs'], os: ['os'], ver: ['version', 'ver. effort'], pri: ['pri.', 'priority', 'pr.', 'p'], cat: ['category', 'type'], desc: ['description', 'features/tasks', 'features'] };

/** A dated row left out because its version cell holds no version number (「Dec.」, 「-」, empty): its day and that cell. */
export type LeftOut = { platform: string; day: string; text: string };
/** The releases of one roadmap tab, from its CSV export. `platforms`: the platforms of a tab with no OS column (every
 *  release goes to each of them); a tab with an OS column says the platform itself. `left`: filled with the dated
 *  rows left out for want of a version number. */
export function parseRoadmap(csv: string, stop: string[] = [], { platforms = [], left }: { platforms?: string[]; left?: LeftOut[] } = {}): Release[] {
  const rows = parseCsv(csv), stops = stop.map(norm).filter(Boolean), starts = stops.filter(s => s.endsWith('*')).map(s => s.slice(0, -1).trim()).filter(Boolean);
  const head = rows.findIndex(r => { const h = r.map(norm); return h.some(c => HEADS.gm.includes(c) || HEADS.fcs.includes(c)) && h.some(c => HEADS.desc.includes(c)); });
  if (head < 0) throw new Error('no header row (GM date … Description) in the roadmap tab');
  // a column by its head: the first of the names the row has (「Category」 before 「Type」)
  const h = rows[head].map(c => norm(c)), col = (names: string[]) => names.map(n => h.indexOf(n)).find(k => k >= 0) ?? -1;
  const C = { gm: col(HEADS.gm), fcs: col(HEADS.fcs), os: col(HEADS.os), ver: col(HEADS.ver), pri: col(HEADS.pri), cat: col(HEADS.cat), desc: col(HEADS.desc) };
  const fixed = C.os < 0 ? platforms : [];   // no OS column: the tab's own platforms
  if ([C.ver, C.cat, C.desc].some(i => i < 0) || C.os < 0 && !fixed.length) throw new Error(`roadmap header lacks a column: ${JSON.stringify(C)}`);
  const named = new Set(Object.values(C)), byKey = new Map<string, Release>();
  // the releases the rows now belong to: one, or one per platform of a tab with no OS column
  let cur: Release[] = [], later: { gm: string; fcs: boolean } | null = null;
  // a stop label is the whole cell, as it always was; one written with a closing * (「這是分隔線*」) may go on after its words
  const isStop = (label: string) => stops.includes(label) || starts.some(s => label.startsWith(s));
  rows.forEach((r, i) => {
    if (i === head) return;
    const at = (k: number) => k >= 0 ? clean(r[k] ?? '') : '';
    const gm = dateOf(at(C.gm)), day = gm || dateOf(at(C.fcs)), platform = platformOf(at(C.os));
    const pri = at(C.pri), cat = at(C.cat), title = at(C.desc);
    const on = C.os < 0 ? fixed : platform ? [platform] : [];
    const release = !!day && on.length > 0;
    if (release) {   // a release row (the header row sits mid-sheet on PDRM, so rows above it count too)
      const version = versionOf(at(C.ver));
      later = null;
      if (!version) { cur = []; for (const p of on) left?.push({ platform: p, day, text: at(C.ver) }); return; }
      const was = on.map(p => byKey.get(`${p}|${version}`)).filter((x): x is Release => !!x);
      // a version listed twice (PDRM 16.7.5 on 10/07 and 10/29): the later GM date once items sit under it, the items of both
      if (was.length === on.length) { cur = was; later = day > was[0].gm ? { gm: day, fcs: !gm } : null; }
      else cur = on.map(p => { const rel: Release = { platform: p, version, gm: day, ...(gm ? {} : { gm_from: 'fcs' as const }), items: [] }; byKey.set(`${p}|${version}`, rel); return rel; });
      // its own category and description are its first item (the desktop Kanbans): read on below
    } else {
      // an OS with no date and no item (「iOS」): a block of that OS not scheduled yet, apart from the release above
      if (platform && !title) { cur = []; later = null; return; }
      // a dated row with no OS and no item (the desktop tabs' server-side updates): a block of its own too, never the
      // release above (a tab with no OS column takes such a row as a release with no version, to the same end)
      if (C.os >= 0 && day && !title) { cur = []; later = null; return; }
      // a tab with no OS column has no such row: there a label where a release's date goes, or in a first column the
      // reader does not read (「Backlog」, 「2027 Q3」, 「TBD … Q4~」), ends the scheduled part; a label has no category
      // (a half-filled item row with its owner's name where the date goes is not one)
      if (C.os < 0 && !title && !cat && (at(C.gm) || at(C.fcs) || !named.has(0) && clean(r[0] ?? ''))) { cur = []; later = null; return; }
      const shown = [pri, cat, title].filter(Boolean);
      if (shown.length === 1 && isStop(norm(shown[0]))) { cur = []; return; }
    }
    if (!cat || !title) return;
    let into = cur;
    if (C.os >= 0) {
      const own: string[] = platformsOf(at(C.os)), version = release ? '' : versionOf(at(C.ver));
      // an item with its own OS and version goes to that release (PC rows listed under a Mac release at the sheet's end)
      const its = own.length && version ? own.map(p => byKey.get(`${p}|${version}`)).filter((x): x is Release => !!x) : [];
      // (to that release or nowhere: its release row may have no date yet, and the release above is not it)
      into = own.length && version ? its : own.length ? cur.filter(c => own.includes(c.platform)) : cur;   // never an item of the other OS
    }
    if (!into.length) return;
    // the later date of a version listed again counts once an item sits under that listing
    if (later && into.every(c => cur.includes(c))) { for (const c of cur) { c.gm = later.gm; if (later.fcs) c.gm_from = 'fcs'; else delete c.gm_from; } later = null; }
    const item: Item = { ...(pri ? { priority: pri.replace(/^p(?=\d+$)/i, '') } : {}), category: cat, title };
    for (const c of into) if (!c.items.some(x => norm(x.title) === norm(title))) c.items.push({ ...item });
  });
  return [...byKey.values()].sort(byRelease);
}

export async function fetchRoadmapCsv(cfg: Pick<RoadmapSource, 'sheet_id' | 'gid'>): Promise<string> {
  const res = await fetch(`https://docs.google.com/spreadsheets/d/${cfg.sheet_id}/export?format=csv&gid=${cfg.gid}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`roadmap sheet: HTTP ${res.status}`);
  const text = await res.text();
  if (/^\s*<!doctype html/i.test(text)) throw new Error('roadmap sheet: a sign-in page came back instead of the CSV (the sheet is no longer shared by link?)');
  return text;
}

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date());
const daysAgo = (d: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date(Date.now() - d * 86_400_000));
/** Items are kept for releases whose GM is at most ITEM_DAYS past (older ones keep only their date), and releases
 *  whose GM is more than KEEP_DAYS past are left out (a table tested on one is placed by its version number). */
const ITEM_DAYS = 90, KEEP_DAYS = 365;

/** The words of a title that tell items apart: lower case, plural s dropped, filler and short words left out. */
const FILLER = new Set('the a an of in to for and with add adds support supports new as on by from use using all more is be can into'.split(' '));
export const wordsOf = (s: string) => new Set((norm(s).match(/[\p{L}\p{N}]+/gu) ?? []).map(w => w.replace(/(?<=..)s$/, '')).filter(w => w.length > 2 && !FILLER.has(w)));
/** How alike two titles are: the shared words, and the share of the shorter title's words they make. */
export function likeness(a: string, b: string): { shared: number; share: number } {
  const x = wordsOf(a), y = wordsOf(b), shared = [...x].filter(w => y.has(w)).length;
  return { shared, share: shared / Math.max(1, Math.min(x.size, y.size)) };
}
/** A renamed item (user, 2026-12-09): the sheet rewrote the title (「Swipe Collage supports Custom & Cutout」 →
 *  「Swipe Collage: support Custom & Cutout when adding image」), so neither starts with the other. Taken only when one
 *  item alone shares at least 3 words and 3/4 of the shorter title's words, and no other item comes as close. */
const RENAMED = (l: { shared: number; share: number }) => l.shared >= 3 && l.share >= 0.75;

/** A feature item matched to the roadmap: the same title, else one that starts with the other (a title the sheet
 *  later lengthened, 「… [Portrait] (Also support 雲控)」), when only one release item does, else one renamed item
 *  (RENAMED, above). */
export function findItem(title: string, rels: Release[], prefer: string): { rel: Release; item: Item } | null {
  const n = norm(title), all = rels.flatMap(rel => rel.items.map(item => ({ rel, item })));
  const pick = (hits: typeof all) => hits.find(h => h.rel.version === prefer) ?? hits.sort((a, b) => b.rel.gm.localeCompare(a.rel.gm))[0] ?? null;
  const exact = all.filter(h => norm(h.item.title) === n);
  if (exact.length) return pick(exact);
  if (n.length < 12) return null;
  const near = all.filter(h => { const m = norm(h.item.title); return m.startsWith(n) || n.startsWith(m) && m.length >= 12; });
  const titles = new Set(near.map(h => norm(h.item.title)));
  if (titles.size === 1) return pick(near);
  if (titles.size) return null;
  const scored = all.map(h => ({ h, l: likeness(title, h.item.title) })).filter(x => RENAMED(x.l));
  const best = new Set(scored.map(x => norm(x.h.item.title)));
  return best.size === 1 ? pick(scored.map(x => x.h)) : null;
}

export type FeatureChange = { feature: string; platform: string; from?: string; to?: string; renamed: [string, string][]; missing: string[] };
/** A tab that could not be read: its name, the platforms it gives, and why. */
export type SourceError = { tab: string; platforms: string[]; error: string };
/** `errors`: the tabs (or a tab's platform) not read; `failed`: nothing was read at all; `left`: the rows dated today
 *  or later that are left out because the sheet gives them no version number (their items with them). */
export type RoadmapResult = { product: string; changed: boolean; releases: number; added: string[]; moved: string[]; removed: string[]; features: FeatureChange[]; errors: SourceError[]; failed: boolean; left: (LeftOut & { tab: string })[] };
/** How a source is named in a file's `source` line. */
export const sourceLabel = (s: Pick<RoadmapSource, 'sheet_id'>) => `Kanban roadmap (Google Sheets ${s.sheet_id})`;

/** Each tab's releases, for its own platforms only: `rels` every release the tabs that could be read give, `got` the
 *  platforms they cover, `errors` the tabs that could not be read (their platforms keep what is stored). A tab that
 *  gives no release at all counts as not read, so a sheet that changed its layout never empties a platform. */
export async function readSources(sources: RoadmapSource[], read: (s: RoadmapSource) => Promise<string> = fetchRoadmapCsv): Promise<{ rels: Release[]; got: Set<string>; errors: SourceError[]; left: (LeftOut & { tab: string })[] }> {
  const rels: Release[] = [], got = new Set<string>(), errors: SourceError[] = [], left: (LeftOut & { tab: string })[] = [];
  for (const s of sources) {
    try {
      const out: LeftOut[] = [];
      const mine = parseRoadmap(await read(s), s.stop ?? [], { platforms: s.platforms, left: out }).filter(r => s.platforms.includes(r.platform));
      left.push(...out.filter(x => s.platforms.includes(x.platform)).map(x => ({ ...x, tab: s.tab })));
      if (!mine.length) throw new Error('no release with a date and a version in the tab');
      rels.push(...mine); s.platforms.forEach(p => got.add(p));
    } catch (e) { errors.push({ tab: s.tab, platforms: s.platforms, error: String((e as Error).message ?? e) }); }
  }
  return { rels, got, errors, left };
}

/** Read the roadmap and write releases.json and the features' release.json; `dry` writes nothing. Every tab of the
 *  product is read; one that fails is reported in `errors` and changes nothing for its platforms. */
export async function updateRoadmap(product: string, { dry = false, read }: { dry?: boolean; read?: (s: RoadmapSource) => Promise<string> } = {}): Promise<RoadmapResult> {
  const sources = roadmapSources(product);
  if (!sources.length) throw new Error(`${product}: no roadmap in product.json`);
  const { rels, got, errors, left } = await readSources(sources, read);
  const file = join(LIBRARY, product, 'releases.json'), old = json(file) ?? {}, oldRels: any[] = old.releases ?? [];
  // a tab that still gives one of its platforms and no longer any release of another (its rows moved to a tab of their
  // own, its OS cells emptied): that platform counts as not read too, so its stored rows are never dropped unsaid
  for (const s of sources) for (const p of s.platforms) if (got.has(p) && !rels.some(r => r.platform === p) && oldRels.some(o => o.platform === p)) {
    got.delete(p); errors.push({ tab: s.tab, platforms: [p], error: `no release of ${p} in the tab any more` });
  }
  const keep = daysAgo(ITEM_DAYS), oldest = daysAgo(KEEP_DAYS), failed = new Set(errors.flatMap(e => e.platforms));
  const out = [...oldRels.filter(o => failed.has(o.platform)),   // a tab that could not be read: its platforms as stored
    ...rels.filter(r => r.gm >= oldest).map(r => ({ platform: r.platform, version: r.version, gm: r.gm, ...(r.gm_from ? { gm_from: r.gm_from } : {}), ...(r.gm >= keep && r.items.length ? { items: r.items } : {}) }))].sort(byRelease);
  const key = (r: any) => `${r.platform} ${r.version}`;
  const word = (r: any) => r.gm_from === 'fcs' ? 'FCS' : 'GM';   // the day's own word: a release with no GM day is dated by its FCS day
  const added = out.filter(r => !oldRels.some(o => key(o) === key(r))).map(r => `${key(r)} (${word(r)} ${r.gm}${r.items?.length ? `, ${r.items.length} items` : ''})`);
  const moved = out.filter(r => oldRels.some(o => key(o) === key(r) && o.gm !== r.gm)).map(r => `${key(r)}: ${word(r)} ${oldRels.find(o => key(o) === key(r)).gm} → ${r.gm}`);
  const removed = oldRels.filter(o => !out.some(r => key(r) === key(o))).map(key);
  const changed = JSON.stringify(oldRels) !== JSON.stringify(out);
  if (changed && !dry) writeFileSync(file, JSON.stringify({
    _note: 'The GM date of each app version per platform and its roadmap items (priority, category, title as on the sheet), read from the Kanban roadmap by scripts/roadmap.ts (user, 2026-12-02; the pages server re-reads it every few hours). Items are kept for releases whose GM is at most 90 days past, releases up to a year past; a priority the sheet writes 「P1」 is kept as 1. A release marked gm_from "fcs" has no GM date on its sheet: gm is its FCS date. sources: the tab each platform is read from (user, 2026-12-29). Do not edit by hand: the next read replaces it.',
    source: sourceLabel(sources[0]), tab: sources[0].tab, sources: sources.map(s => ({ platforms: s.platforms, sheet_id: s.sheet_id, tab: s.tab })), read: today(), releases: out }, null, 1) + '\n');

  // each feature's release.json: its items' titles as on the sheet now, and the version the roadmap now lists them under
  const features: FeatureChange[] = [];
  for (const f of readdirSync(join(LIBRARY, product), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name).sort()) {
    const rf = join(LIBRARY, product, f, 'release.json'); if (!existsSync(rf)) continue;
    const rj = json(rf); if (!rj) continue;
    let touched = false;
    for (const [platform, v] of Object.entries<any>(rj)) {
      if (!v || typeof v !== 'object' || !Array.isArray(v.items) || !v.items.length) continue;
      if (!got.has(platform)) continue;   // its tab was not read: nothing to compare with
      const mine = rels.filter(r => r.platform === platform), cur = versionOf(String(v.version ?? ''));
      const hits = v.items.map((t: string) => ({ t, hit: findItem(t, mine, cur) }));
      const renamed: [string, string][] = hits.filter((h: any) => h.hit && h.hit.item.title !== h.t).map((h: any) => [h.t, h.hit.item.title]);
      const missing: string[] = hits.filter((h: any) => !h.hit).map((h: any) => h.t);
      const versions = [...new Set(hits.filter((h: any) => h.hit).map((h: any) => h.hit.rel.version))] as string[];
      // all its items in one release: the feature goes there; split over releases, the latest one it is in
      const to = versions.length === 1 ? versions[0] : versions.length ? versions.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1)! : '';
      const move = to && to !== cur;
      if (!renamed.length && !missing.length && !move) continue;
      features.push({ feature: f, platform, ...(move ? { from: cur, to } : {}), renamed, missing });
      if (renamed.length || move) { touched = true; v.items = hits.map((h: any) => h.hit?.item.title ?? h.t); if (move) v.version = to; }
    }
    if (touched && !dry) { rj.read = today(); writeFileSync(rf, JSON.stringify(rj, null, 2) + '\n'); }
  }
  return { product, changed, releases: out.length, added, moved, removed, features, errors, failed: !got.size, left: left.filter(x => x.day >= today()) };
}

/** When each product's roadmap was last read on this computer (kept outside the repo, so a check that changes
 *  nothing changes no file). `error`: the read failed as a whole; `errors`: per platform, why its tab could not be
 *  read while others were (2026-12-29). */
export function roadmapChecked(): Record<string, { at: string; error?: string; errors?: Record<string, string> }> { return json(CHECKED) ?? {}; }
/** The tabs that failed, as `markChecked` keeps them: per platform, the tab and why. */
export const errorsByPlatform = (errors: SourceError[]): Record<string, string> => Object.fromEntries(errors.flatMap(e => e.platforms.map(p => [p, `${e.tab}: ${e.error}`])));
export function markChecked(product: string, error?: string, errors?: Record<string, string>) {
  const all = roadmapChecked(); all[product] = { at: new Date().toISOString(), ...(error ? { error } : {}), ...(errors && Object.keys(errors).length ? { errors } : {}) };
  try { mkdirSync(STATE, { recursive: true }); writeFileSync(CHECKED, JSON.stringify(all, null, 1)); } catch {}
}
