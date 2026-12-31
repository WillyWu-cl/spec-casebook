// At spec review the agent can identify distinct paths and uncertainty, before any table exists.
// Tables hold more cases than a spec reading finds, and every entry route is walked with a small set of its own, which
// the spec seldom lists: the scenarios and the routes are turned into cases by the factors in library/effort-model.json
// (`spec`), measured on finished tables. Keep both counts visible.
import { estimateCounts, type Model } from './effort.ts';
import { MOBILE } from './library.ts';

type Triple = [number, number, number];
type Group = { source: string; normal: Triple; heavy: Triple; routes: Triple; extraMinutes: Triple };

function groupsOf(scope: unknown): Group[] {
  if (!Array.isArray(scope) || !scope.length) throw new Error('Expected a non-empty JSON array of spec groups.');
  const seen = new Set<string>();
  return scope.map((item, i) => {
    const name = `Group ${i + 1}`;
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new Error(`${name}: expected an object.`);
    const source = typeof item.source === 'string' ? item.source.trim() : '';
    if (!source || /[\x00-\x1f\x7f]/.test(source)) throw new Error(`${name}: supply a one-line source and scope.`);
    if (seen.has(source)) throw new Error(`${name}: duplicate source. Give each distinct scope its own label.`);
    seen.add(source);
    if (Object.keys(item).some(k => !['source', 'normal', 'heavy', 'routes', 'extraMinutes'].includes(k)))
      throw new Error(`${name}: allowed fields are source, normal, heavy, routes and extraMinutes.`);
    const triple = (key: string): Triple => {
      const a = item[key];
      if (!Array.isArray(a) || a.length !== 3 || a.some(n => !Number.isSafeInteger(n) || n < 0) || a[0] > a[1] || a[1] > a[2])
        throw new Error(`${name}: ${key} needs [low, likely, high] in ascending order, non-negative whole numbers.`);
      return [a[0], a[1], a[2]];
    };
    const optional = (key: string): Triple => item[key] === undefined ? [0, 0, 0] : triple(key);
    const routes = optional('routes'), onlyRoutes = routes[2] > 0;
    const normal = onlyRoutes ? optional('normal') : triple('normal'), heavy = onlyRoutes ? optional('heavy') : triple('heavy');
    if (!normal[2] && !heavy[2] && !routes[2]) throw new Error(`${name}: no scenarios or routes in this group.`);
    const extraMinutes: Triple = optional('extraMinutes');
    if (extraMinutes.some((v, j) => v > 0 && !normal[j] && !heavy[j] && !routes[j]))
      throw new Error(`${name}: extra wait requires a scenario in the same scope.`);
    return { source, normal, heavy, routes, extraMinutes };
  });
}

/** Apply the existing case model to each coherent scope, then stress the two outer estimates. */
export function estimateSpec(scope: unknown, platform: string, model: Model, week: number) {
  if (!MOBILE.includes(platform) || !model.platforms.includes(platform)) throw new Error('Spec estimates require a supported phone platform (android or ios).');
  const groups = groupsOf(scope);
  const scenario = (i: number) => {
    const sum = (key: keyof Omit<Group, 'source'>) => groups.reduce((s, g) => s + g[key][i], 0);
    const scenarios = sum('normal') + sum('heavy'), routes = sum('routes'), extraMinutes = sum('extraMinutes');
    // a route's cases are heavy as often as the scope's own scenarios are
    const cases = Math.round(scenarios * model.spec.casesPerScenario + routes * model.spec.casesPerRoute);
    const heavy = scenarios ? Math.round(cases * sum('heavy') / scenarios) : 0, normal = cases - heavy;
    const e = estimateCounts(normal, heavy, model, week);
    if (![e.cases, extraMinutes].every(Number.isSafeInteger) || e.tokens > Number.MAX_SAFE_INTEGER)
      throw new Error('Spec scope too large to estimate safely.');
    return { ...e, scenarios, routes, normal, heavy, extraMinutes, hours: e.hours + extraMinutes / 60 };
  };
  const low = scenario(0), likely = scenario(1), high = scenario(2);
  if (!likely.cases) throw new Error('No likely functional scenarios. Clarify the scope first.');
  // Extra wait is an explicit increment over normal run time, so do not scale it with the model.
  const stress = (s: typeof low, i: 0 | 1) => {
    const tokens = s.tokens * model.tokenRange[i];
    return { tokens, weekPct: tokens / week * 100, hours: (s.cases * model.minutesPerCase * model.timeRange[i] + s.extraMinutes) / 60 };
  };
  const cx = model.capacity.codex, codex = { weekPct: likely.cases * cx.pctPer100Cases / 100, hours: (likely.cases * cx.hoursPer100Cases * 60 / 100 + likely.extraMinutes) / 60 };
  const { measured, heavyPoints, tokensPerPoint, minutesPerCase, tokenRange, timeRange } = model;
  return {
    stage: 'spec', agent: 'Claude', platform, groups, low, likely, high,
    codex,
    planning: { low: stress(low, 0), high: stress(high, 1) },
    basis: { measured, heavyPoints, tokensPerPoint, minutesPerCase, tokenRange, timeRange, spec: model.spec, weeklyTokens: week },
    assumption: `Expected cases = scenarios x ${model.spec.casesPerScenario} + entry routes x ${model.spec.casesPerRoute}. Excludes MUI, spec analysis and table writing. Planning bounds are scenarios, not confidence limits.`,
  };
}
