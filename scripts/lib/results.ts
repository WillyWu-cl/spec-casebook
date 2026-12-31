// The results a case can have in a run, in one place (2026-12-30). run-log.ts records them, run-finish.ts checks them,
// run-import.ts reads other tools' words into them, and the pages count them.
// Pass, Fail, Blocked, Inconclusive and Not run are the log's first five. UI Difference and Observation joined them on
// 2026-12-30 (user: a colleague's desktop run had 12 and 8 of its 76 cases under those two words, and with no place
// for them the run read 「49 Pass, 0 Fail」 and 20 cases showed nowhere). How each behaves is the user's ruling:
//   UI Difference   the function the row checks works, and what the screen shows differs from the spec or the Design:
//                   wording, an icon, layout, colour, size, position. It behaves LIKE A FAIL: it needs a disposition,
//                   links its eBug, counts under 「Needs attention」, is carried forward while its eBug is open and is
//                   counted as Pass once its eBug is closed or ruled not a bug. Behavior that is missing or broken is
//                   still a Fail: UI Difference is only for a look.
//   Observation     the expected result was met, and something else worth a person's look was seen while running the
//                   row. It behaves LIKE A PASS WITH A NOTE: no disposition, nothing to attend to; the note is its
//                   Actual, which says what was seen beyond the expected result. It is a case's own result; a finding
//                   that belongs to no case is still `run-log.ts observe`.
// The order is the order of every bar, legend and column: what passed, what is wrong, what was seen, what could not
// be judged.
export const RESULTS = ['Pass', 'Fail', 'UI Difference', 'Observation', 'Blocked', 'Inconclusive', 'Not run'];
export const DISPOSITIONS = ['defect', 'spec-addition', 'question', 'observability', 'test-data'];
/** Results that record something wrong, or a case that could not be run: each needs a disposition. */
export const NEEDS_DISPOSITION = ['Fail', 'UI Difference', 'Blocked'];
/** A finding against the build that links to eBugs and follows them: a Fail or a UI Difference. Tolerant of case, as
 *  every count on the pages is (a results.csv may be written by hand). */
export const isFinding = (result: string | undefined) => /^(fail|ui difference)/i.test(result ?? '');
export const isFail = (result: string | undefined) => /^fail/i.test(result ?? ''), isUi = (result: string | undefined) => /^ui difference/i.test(result ?? '');
export const isPass = (result: string | undefined) => /^pass/i.test(result ?? ''), isObs = (result: string | undefined) => /^observation/i.test(result ?? '');
export const isBlocked = (result: string | undefined) => /^block/i.test(result ?? '');
/** The case was run and judged: it counts as run on the Dashboard, and a run made only of these is complete. */
export const JUDGED = ['Pass', 'Fail', 'UI Difference', 'Observation', 'Blocked'];
/** The result as the log writes it, from how it was typed: any case, with a hyphen or underscore for the space
 *  (`ui-difference`), or a short form. Undefined when it is no result of the log's. */
const SHORT: Record<string, string> = { 'ui diff': 'UI Difference', uidiff: 'UI Difference', uidifference: 'UI Difference', obs: 'Observation', notrun: 'Not run' };
export function resultOf(typed: string | undefined): string | undefined {
  const k = (typed ?? '').trim().toLowerCase().replace(/[-_\s]+/g, ' ');
  return RESULTS.find(r => r.toLowerCase() === k) ?? SHORT[k] ?? SHORT[k.replace(/ /g, '')];
}
