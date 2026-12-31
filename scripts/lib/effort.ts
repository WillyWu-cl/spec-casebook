// The estimate behind scripts/effort.ts: AI tokens and phone time from a table or a spec scope.
// A case that needs evidence from outside the app's own screens counts for more points than one judged on screen; tokens
// follow the points, phone time follows the number of cases. The figures are in library/effort-model.json, one file for
// every feature, as library/usage-calibration.json is; how they were found: .claude/skills/test-effort/SKILL.md.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { LIBRARY } from './library.ts';
import type { Calibration } from './usage-estimate.ts';

export type Model = { measured: string; heavyPoints: number; tokensPerPoint: number; overhead: number; minutesPerCase: number; tokenRange: [number, number]; timeRange: [number, number]; platforms: string[]; basis: string[]; source: string; spec: { casesPerScenario: number; casesPerRoute: number; source: string }; capacity: Record<'claude' | 'codex', Capacity> };
/** What 100 executed cases take of one agent's week, for "how much can a week run" questions. */
export type Capacity = { pctPer100Cases: number; pctRange: [number, number]; hoursPer100Cases: number; hoursRange: [number, number]; stepsPerCase: number };
export type CaseRow = { ID: string; Section?: string; Action: string };
export type Estimate = { cases: number; heavy: string[]; points: number; tokens: number; hours: number; weekPct: number };

export const readModel = (): Model => JSON.parse(readFileSync(join(LIBRARY, 'effort-model.json'), 'utf8'));

// The model was fitted with exactly this test on the Action text: a change here needs the figures fitted again.
const HEAVY = /ffmpeg|computer|c2pa|content credentials|screen recording|\blogs?\b|metadata|saved (video|file|image|photo)|frames? of|share|instagram|tiktok|reinstall|force.?(stop|quit)|language/i;
export const isHeavy = (r: CaseRow) => HEAVY.test(r.Action ?? '');

/** A seat's weekly allowance in weighted tokens, from the calibration the Progress page uses. */
export function weeklyTokens(cal: Calibration | null, seat: number): number {
  if (!cal?.basisWeightedTokens || !cal.weekPerFiveHour) throw new Error('library/usage-calibration.json lacks basisWeightedTokens or weekPerFiveHour');
  const fiveHour = cal.basisWeightedTokens / (cal.fiveHourPct * (cal.seat ?? 1) / 100) * seat;
  return fiveHour / cal.weekPerFiveHour;
}

/** The calibrated rates already include coordination and typical waits. */
export function estimateCounts(normal: number, heavy: number, m: Model, week: number) {
  const cases = normal + heavy, points = normal + heavy * m.heavyPoints, tokens = points * m.tokensPerPoint;
  return { cases, points, tokens, hours: cases * m.minutesPerCase / 60, weekPct: tokens / week * 100 };
}

/** `heavy` / `light`: case IDs a person has judged, which win over the words of the Action. */
export function estimate(rows: CaseRow[], m: Model, week: number, by: { heavy?: Set<string>; light?: Set<string> } = {}): Estimate {
  const heavy = rows.filter(r => by.heavy?.has(r.ID) || (!by.light?.has(r.ID) && isHeavy(r))).map(r => r.ID);
  return { ...estimateCounts(rows.length - heavy.length, heavy.length, m, week), heavy };
}
