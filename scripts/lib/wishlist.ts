// The Dashboard's 「Wishlist」 tab (user, 2026-12-28): right of CS issues, per product and platform, where anyone who
// can open the pages leaves a wish for a feature: what they would like the feature, its table, its runs or its pages
// to do. A wish is written like a To do comment (lib/summary.ts): signed with a name, kept with the hash of the
// browser's own secret so only that browser, or the computer running the pages, can delete it.
//
// Wishes are the pages computer's own, like the To do comments: ~/.spec-agent-v2/wishlist/<product>.<platform>.json,
// never in git (the pages server writes them at any moment) and never sent by a hub push (they are typed on the hub's
// own pages and stay there). They are information for the team, not instructions to an agent.
import { createHash, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LIBRARY, PLATFORMS, writeJson } from './library.ts';
import { STATE_HOME } from './legacy-names.ts';

/** What a wish is about (user, 2026-12-28: 「it should not only have feature, it should also have "general modification"
 *  or "dashboard improvement" etc.」): a feature, a general modification, an improvement to these pages, or something else. */
export const WISH_KINDS = ['feature', 'general', 'dashboard', 'other'] as const;
export type WishKind = typeof WISH_KINDS[number];
/** `feature`: for a wish about a feature, its name in the writer's words (may be empty); empty for the other kinds. */
export type Wish = { id: string; at: string; by: string; kind: WishKind; feature: string; text: string; k?: string };
const isKind = (v: unknown): v is WishKind => (WISH_KINDS as readonly unknown[]).includes(v);
export const WISH_MAX = 500;

const dir = () => process.env.SPEC_AGENT_V2_WISH_DIR || join(STATE_HOME, 'wishlist');
const SAFE = /^[a-z0-9-]+$/;
const ok = (product: string, platform: string) => { if (!SAFE.test(product) || !PLATFORMS.includes(platform) || !existsSync(join(LIBRARY, product))) throw new Error(`No such product and platform: ${product} ${platform}`); };
export const wishFile = (product: string, platform: string) => join(dir(), `${product}.${platform}.json`);

const memo = new Map<string, { key: string; value: Wish[] }>();
const isWish = (w: any): w is Wish => !!w && typeof w.id === 'string' && typeof w.at === 'string' && typeof w.text === 'string';
function readFile(file: string): Wish[] {
  let st; try { st = statSync(file); } catch { return []; }
  const key = `${st.mtimeMs}|${st.size}`, was = memo.get(file);
  if (was?.key === key) return was.value;
  let value: Wish[] = [];
  try { const j = JSON.parse(readFileSync(file, 'utf8')); if (Array.isArray(j?.wishes)) value = j.wishes.filter(isWish).map((w: any) => { const feature = String(w.feature ?? ''), kind: WishKind = isKind(w.kind) ? w.kind : feature.trim() ? 'feature' : 'general';   // (saved before the kinds: by whether it named a feature)
      return { ...w, by: String(w.by ?? ''), kind, feature: kind === 'feature' ? feature : '' }; }); } catch {}
  memo.set(file, { key, value }); return value;
}
export const readWishes = (product: string, platform: string): Wish[] => readFile(wishFile(product, platform));
const write = (product: string, platform: string, wishes: Wish[]) => { mkdirSync(dir(), { recursive: true }); writeJson(wishFile(product, platform), { wishes }); };

const line = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const keyOf = (token: string) => createHash('sha256').update(token).digest('hex').slice(0, 20);
const goodToken = (t: unknown): t is string => typeof t === 'string' && /^[\w-]{16,80}$/.test(t);

/** The keys of the wishes just deleted, kept here (never sent to a page) so an Undo gives each back to its writer. */
const gone = new Map<string, string>();
/** Add a wish. `token`: the browser's own secret, kept hashed. `restore`: an undone delete puts the wish back as it was. */
export function addWish(product: string, platform: string, body: { by?: unknown; kind?: unknown; feature?: unknown; text?: unknown; token?: unknown; restore?: any }): Wish {
  ok(product, platform);
  const all = readWishes(product, platform), words = String(body.text ?? '').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, 2000);
  if (!words) throw new Error('The wish is empty.');
  if (body.kind != null && !isKind(body.kind)) throw new Error(`A wish's kind is one of ${WISH_KINDS.join(', ')}.`);
  const feat = line(body.feature, 80), kind: WishKind = isKind(body.kind) ? body.kind : feat ? 'feature' : 'general';
  if (!goodToken(body.token)) throw new Error('This browser could not sign the wish; reload the page.');
  if (all.length >= WISH_MAX) throw new Error(`This wishlist is full (${WISH_MAX} wishes).`);
  // an id is a string and never one the list holds (2026-12-28 review: an id sent as a one-item list passed the check
  // and stored a second wish under another writer's id, which then deleted both); a restored time is never in the future
  const r = body.restore, rid = typeof r?.id === 'string' ? r.id : '', rat = typeof r?.at === 'string' ? Date.parse(r.at) : NaN;
  const back = /^[\w-]{6,40}$/.test(rid) && !all.some(w => w.id === rid) && !Number.isNaN(rat), gk = `${product}.${platform}.${rid}`;
  // an Undo pressed on the pages computer gives the wish back to the browser that wrote it, not to the one that undid it
  const w: Wish = { id: back ? rid : randomBytes(6).toString('hex'), at: new Date(back ? Math.min(rat, Date.now()) : Date.now()).toISOString(),
    by: line(body.by, 60), kind, feature: kind === 'feature' ? feat : '', text: words, k: (back && gone.get(gk)) || keyOf(body.token) };
  if (back) gone.delete(gk);
  write(product, platform, [...all, w].sort((a, b) => a.at.localeCompare(b.at)));
  return w;
}
/** Delete a wish: the browser that wrote it, or (`local`) the computer running the pages. */
export function deleteWish(product: string, platform: string, id: string, token: unknown, local: boolean): Wish {
  ok(product, platform);
  const all = readWishes(product, platform), w = all.find(x => x.id === id);
  if (!w) throw new Error('That wish is already gone.');
  if (!local && !(goodToken(token) && w.k === keyOf(token))) throw new Error('Only the browser that wrote a wish, or the computer running the pages, can delete it.');
  write(product, platform, all.filter(x => x !== w));
  if (w.k) { gone.set(`${product}.${platform}.${id}`, w.k); if (gone.size > 200) gone.delete(gone.keys().next().value!); }
  return w;
}
/** Every wishlist that holds a wish, for the Dashboard: product → platform → wishes, oldest first, without the key. */
export function allWishes(): Record<string, Record<string, Omit<Wish, 'k'>[]>> {
  const out: Record<string, Record<string, Omit<Wish, 'k'>[]>> = {};
  let names: string[] = []; try { names = readdirSync(dir()); } catch {}
  for (const n of names.sort()) {
    const m = /^([a-z0-9-]+)\.([a-z]+)\.json$/.exec(n); if (!m || !PLATFORMS.includes(m[2])) continue;
    const list = readFile(join(dir(), n)); if (list.length) (out[m[1]] ??= {})[m[2]] = list.map(({ k, ...w }) => w);
  }
  return out;
}
