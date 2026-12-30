// Open questions of a table (user, 2026-11-04): the "## Open questions" bullets of its requirements.md and the answers
// reviewers type under them on the Cases page. Answers live in library/<product>/<feature>/question-answers.json
// (those typed on the hub: in its inbox first, see inboxFile).
// New PM questions use a platform-qualified key. Existing answers retain their original Q-id keys, with the
// question text kept so a changed question shows it. The agent applies each "open" answer and sets it "done" with a
// one-line resolution (spec-agent-v2 SKILL.md step 4, Question answers).
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { featureDir, writeJson } from './library.ts';
import { answersInbox, inHubFolder } from './hub.ts';

export type Question = { id: string; text: string; rows: string[] };
export const isPmQuestion = (q: Pick<Question, 'text'>) => /^\[PM\](?:\s|$)/i.test(q.text);
export const pmText = (q: Question) => q.text.replace(/^\[PM\]\s*/i, '').trim();
// An entry with an empty `answer` is a removed answer (see the inbox below): kept so the removal wins over an older
// copy of the answer elsewhere, and never shown.
export type Answer = { question: string; answer: string; by: string; at: string; platform: string; status: 'open' | 'done'; resolution?: string };

// "## Open questions" up to the next "## " heading; each "- Q-n …" bullet (with any indented lines under it) is one question
export function parseQuestions(md: string): Question[] {
  md = md.replace(/\r\n?/g, '\n'); // requirements.md files saved with CRLF
  const start = md.search(/^## Open questions\b.*$/m);
  if (start < 0) return [];
  const rest = md.slice(start).split('\n').slice(1), end = rest.findIndex(l => /^## /.test(l));
  const out: Question[] = [];
  for (const line of end < 0 ? rest : rest.slice(0, end)) {
    const m = line.match(/^[-*]\s+(Q-\d+)\b[\s:.)–-]*(.*)$/);
    if (m) out.push({ id: m[1], text: m[2].trim(), rows: [] });
    else if (out.length && /^\s+\S/.test(line)) out.at(-1)!.text += ' ' + line.trim();
  }
  for (const q of out) q.rows = [...new Set(q.text.match(/\bTC-\d+\b/g) ?? [])];
  return out;
}

// Chinese reading copy of the Open questions (user, 2026-11-10, REQ-004 of phd/cutout): questions.zh-Hant.json beside
// requirements.md (draft folder, copied to the table on Save), { "Q-1": "<question>。假設：<assumption>", … } in
// Traditional Chinese with Taiwan wording. The page's 中文 mode shows it above the English question; requirements.md
// stays English and is what answers are keyed to.
export function readQuestionsZh(dir: string | null): Record<string, string> {
  const p = dir ? join(dir, 'questions.zh-Hant.json') : '';
  return p && existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {};
}

// What a completed run settled about a question on one platform (user, 2026-11-25: no question is left open by a
// completed run): <table>/question-status.json, { "Q-5": { state, by, at, note } }. `determined`: the device, a ruling or
// an existing ticket answers it (the note says how); `filed`: an eBug carries it that the batch files do not link by
// Q-id (`codes` names the tickets); `not-reached`: its rows were blocked or not run (the note says
// why; it stays open); `to-file`: it must go to PM as an eBug and has not yet (it stays open, flagged). Per platform,
// because a device answers for its own app only; question-answers.json holds the team's answers about the spec itself.
export type Settled = { state: 'determined' | 'filed' | 'not-reached' | 'to-file'; by: string; at: string; note: string; codes?: string[] };
export function readSettled(tableDir: string): Record<string, Settled> {
  const p = join(tableDir, 'question-status.json');
  try { return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : {}; } catch { return {}; }
}

const answersFile = (feature: string) => join(featureDir(feature), 'question-answers.json');
type Store = Record<string, Answer>;
const plain = (j: unknown): j is Store => !!j && typeof j === 'object' && !Array.isArray(j);
// for showing: a file that cannot be read shows no answers. For writing (strict): it stops the save, so a file with a
// merge conflict or a slip of the hand in it is never replaced by one that holds only the new answer.
function read(file: string, strict = false): Store {
  if (!existsSync(file)) return {};
  try { const j = JSON.parse(readFileSync(file, 'utf8')); if (plain(j)) return j; } catch { /* below */ }
  if (strict) throw new Error(`${basename(file)} cannot be read (it is not valid JSON), so nothing was saved. It has to be repaired first.`);
  return {};
}

// Anyone who opens the page may save an answer (user, 2026-12-28), on the hub too. The hub's library/ is written by
// the working computers' pushes (rsync, whole files, the newer one wins), so an answer typed on the hub does not go
// into question-answers.json there: it goes to the hub's own inbox, <state folder>/answers/<product>/<feature>.json,
// which no push reaches. (Since 2026-12-29 the hub's pages do save into its library, the table's Save and the marks, and
// the working computers fetch those as whole entries, lib/hub-saves.ts; answers keep this way of their own, which
// merges answer by answer and needs nobody to choose.) Every reader sees the two merged: per answer the entry saved later wins, the library's on a
// tie (it is the one the agent marks done). A working computer fetches the hub's inbox into its own state folder
// (lib/hub.ts fetchHubAnswers) and folds it into question-answers.json when the agent takes the answers
// (scripts/questions.ts), keeping each entry's time, so the pushed file then stands for the inbox entry on the hub.
// Two stores can each get an answer before seeing the other's, so one answer is told from another by platform and
// question id, whatever key its file uses: a legacy `Q-n` entry that names a platform is read as `<platform>:Q-n`.
// A removed answer stays as an entry with an empty `answer`, so the removal outlasts a copy of it in the other store.
export const inboxFile = answersInbox;
const time = (a: Answer | undefined) => Date.parse(String(a?.at)) || 0;
const later = (a: Answer | undefined, b: Answer | undefined) => !!a && (!b || time(a) > time(b));
const BARE = /^Q-\d+$/;
const nameOf = (key: string, a: Answer) => BARE.test(key) && a?.platform ? `${a.platform}:${key}` : key;
type View = Record<string, { key: string; a: Answer }>;
function view(store: Store): View {
  const out: View = {};
  for (const [key, a] of Object.entries(store)) {
    if (!a || typeof a !== 'object') continue;
    const n = nameOf(key, a);
    if (out[n] && out[n].key === n && key !== n) continue;   // within one file the platform's own key stands
    out[n] = { key, a };
  }
  return out;
}
function merged(feature: string): Record<string, Answer> {
  const all: Record<string, Answer> = {};
  for (const [n, { a }] of Object.entries(view(read(answersFile(feature))))) all[n] = a;
  for (const [n, { a }] of Object.entries(view(read(inboxFile(feature))))) if (later(a, all[n])) all[n] = a;
  return all;
}
const byNumber = (o: Store) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => Number(a.split('-').at(-1)) - Number(b.split('-').at(-1))));

/** Write the inbox entries that are newer than the library's into question-answers.json. Returns the answers written.
 *  Never in the hub's own folder: its library is the working computers' to write. */
export function foldInbox(feature: string): string[] {
  if (inHubFolder()) return [];
  const inbox = view(read(inboxFile(feature)));
  if (!Object.keys(inbox).length) return [];
  const lib = read(answersFile(feature), true), have = view(lib), names: string[] = [];
  for (const [n, { a }] of Object.entries(inbox)) {
    const cur = have[n];
    if (!later(a, cur?.a) || (!a.answer && !cur?.a.answer)) continue;
    lib[cur?.key ?? n] = a;
    names.push(n);
  }
  if (names.length) writeJson(answersFile(feature), byNumber(lib));
  return names;
}

export function readAnswers(feature: string, platform: string): Record<string, Answer> {
  const result: Record<string, Answer> = {}, all = merged(feature), own = platform + ':';
  for (const [n, a] of Object.entries(all)) if (BARE.test(n) && a.answer) result[n] = a;            // legacy entries that name no platform
  for (const [n, a] of Object.entries(all)) if (n.startsWith(own)) { if (a.answer) result[n.slice(own.length)] = a; else delete result[n.slice(own.length)]; }
  return result;
}

export const ANSWER_MAX = 4000, ITEMS_MAX = 200;
type Item = { id: string; answer: string; question: string; base?: string };
// One answer per question id; an emptied box removes that answer, an unchanged one keeps its status, a changed one is
// open again. `base` is the saved answer the edit was started from: when someone else saved another since, the item
// is not written and its id comes back in `conflicts` (anyone may save now, so two people can edit one answer).
// `questions` (id → text, from the table's requirements.md) limits the answers to the questions the table has and
// supplies their text; an answer over ANSWER_MAX characters is not cut: its id comes back in `too_long`.
export function saveAnswers(feature: string, platform: string, body: { by?: string; items?: Item[] }, opt: { inbox?: boolean; questions?: Record<string, string> } = {}) {
  const inbox = opt.inbox ?? inHubFolder(), file = inbox ? inboxFile(feature) : answersFile(feature);
  const store = read(file, true), mine = view(store), answers = merged(feature), conflicts: string[] = [], too_long: string[] = [];
  const items = Array.isArray(body?.items) ? body.items.slice(0, ITEMS_MAX) : [], by = String(body?.by ?? '').trim().slice(0, 80);
  let changed = false;
  for (const it of items) {
    const id = String(it?.id ?? '');
    if (!BARE.test(id) || (opt.questions && opt.questions[id] === undefined)) continue;
    const text = String(it.answer ?? '').trim(), question = opt.questions ? opt.questions[id] : String(it.question ?? '').slice(0, ANSWER_MAX);
    if (text.length > ANSWER_MAX) { too_long.push(id); continue; }
    const scoped = platform + ':' + id, legacy = answers[id];   // `legacy`: an entry that names no platform
    const cur = answers[scoped] ?? legacy, now = cur?.answer ?? '';
    if (typeof it.base === 'string' && it.base.trim() !== now && text !== now) { conflicts.push(id); continue; }
    if (!text && !now) continue;
    if (text && now === text && cur?.question === question) continue;
    // where this file already holds the answer, under the key it has there; a new one under the platform's own key
    const key = mine[scoped]?.key ?? (store[id] && !store[id].platform ? id : scoped);
    // saved after what it replaces whatever the two computers' clocks say, so a save that was accepted is the one shown
    const at = new Date(Math.max(Date.now(), time(cur) + 1)).toISOString();
    store[key] = { question, answer: text, by, at, platform, status: 'open' };
    changed = true;
  }
  if (changed) { mkdirSync(dirname(file), { recursive: true }); writeJson(file, byNumber(store)); }
  return { file, answers: readAnswers(feature, platform), conflicts, too_long };
}
