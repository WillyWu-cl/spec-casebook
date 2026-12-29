// Answers reviewers typed under a table's Open questions on the Cases page (scripts/lib/questions.ts), as text for the
// agent: every answer still "open", and a note when its question changed since.
// Answers saved on the hub's pages are fetched and folded into question-answers.json first (lib/questions.ts).
// Usage: node scripts/questions.ts <product>/<feature> <platform> [--draft <id>] [--all]
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { arg, assertIds, draftsDir, tableDir } from './lib/library.ts';
import { foldInbox, isPmQuestion, parseQuestions, readAnswers } from './lib/questions.ts';
import { fetchHubAnswers } from './lib/hub.ts';
import { queue } from './kc-pm.ts';

const [feature, platform] = process.argv.slice(2);
assertIds(feature, platform);
const draft = arg('draft'), all = process.argv.includes('--all');
const md = draft ? join(draftsDir(feature, platform), draft, 'requirements.md') : join(tableDir(feature, platform), 'requirements.md');
const qs = existsSync(md) ? parseQuestions(readFileSync(md, 'utf8')) : [];
if (qs.some(isPmQuestion)) {
  for (const { q, state, reference } of queue(feature, platform, draft))
    console.log(`${q.id} [${state}] ${reference} · ${q.text}`);
}
// Answers typed on the hub's pages (user, 2026-12-28) are taken first: fetched from the hub, then written into
// question-answers.json with the time they were saved, so the file the agent works in holds every answer.
const got = await fetchHubAnswers();
if (!got.ok) console.log(`note: answers saved on the hub's pages were not fetched (${got.why}); these are the ones this computer has.`);
const folded = foldInbox(feature);
if (folded.length) console.log(`From the hub's pages, now in question-answers.json: ${folded.join(', ')}`);
const list = Object.entries(readAnswers(feature, platform)).filter(([, a]) => all || a.status === 'open');
if (!list.length) console.log(all ? 'No answers.' : 'No open answers.');
for (const [id, a] of list) {
  const now = qs.find(q => q.id === id);
  console.log(`${id} [${a.status}] (${a.platform}, ${a.at}${a.by ? `, ${a.by}` : ''}): ${a.answer}`);
  if (!now) console.log(`  note: ${id} is not an open question in ${md}`);
  else if (now.text !== a.question) console.log(`  note: the question text changed since this answer; answered: ${a.question}`);
  if (a.resolution) console.log(`  done: ${a.resolution}`);
}
