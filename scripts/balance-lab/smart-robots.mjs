// Balance lab 3, TEST ONLY: robots that can play for the most wonders (w), the most Business Points (b) and use Skip Turn (k).
// node smart-robots.mjs <copy>, after speed.mjs. Written for the code of 951a33c. The game's robots don't do this.
// Second version: the +1s count only in the last 10 rounds (chasing them from the first turn lost games). "+r" is in measure3.ts.
import { readFileSync, writeFileSync } from 'node:fs';
const dir = process.argv[2];
const edit = (f, reps) => { let t = readFileSync(`${dir}/${f}`, 'utf8'); for (const [a, b] of reps) { if (t.split(a).length !== 2) throw new Error(`${f}: ${t.split(a).length - 1}× ${a}`); t = t.replace(a, () => b); } writeFileSync(`${dir}/${f}`, t); };
edit('src/engine/planner.ts', [
 ["import { canPayAfterQuiz, continentReward, destinations, entryFees, feeTotal } from './engine.ts';",
  "import { businessPoints, canPayAfterQuiz, continentReward, destinations, entryFees, feeTotal, finalScore, ownsNo, skipBlock, wonderCount } from './engine.ts';"],
 ['import { bigCountryReward,', 'import { BUSINESS_PRICE, bigCountryReward,'],
 ['\n// Points for arriving in `to` (as', `
// TEST ONLY: robots that play for the new rules. w: the +1 for the most wonders; b: the +1 for the most Business Points; k: Skip Turn.
export const smart = { w: false, b: false, k: false };
// Chance to end as the single most, when ahead by d now (sigma: how much can still change).
const chance = (d: number, sigma: number) => 1 / (1 + Math.exp(-(d - 0.5) / sigma));
// What one more wonder (or n more Business Points) is worth: my own chance of the +1, and the rival's chance taken away.
function raise(mine: number, others: number[], n: number, sigma: number): number {
  const top = Math.max(0, ...others), rest = [...others].sort((a, b) => b - a)[1] ?? 0;
  const own = chance(mine + n - top, sigma) - chance(mine - top, sigma);
  const taken = chance(top - Math.max(rest, mine), sigma) - chance(top - Math.max(rest, mine + n), sigma);
  return own + Math.max(0, taken) / Math.max(1, others.length);
}
export function businessRaise(state: GameState, me: Player, price: number): number {
  const f = (state.totalRounds - state.round + 1) / state.totalRounds;
  return raise(businessPoints(state.businesses, me.seat), state.players.filter((p) => p.seat !== me.seat).map((p) => businessPoints(state.businesses, p.seat)), price, 0.25 + 3 * f);
}
export function wonderRaise(state: GameState, me: Player): number {
  const f = (state.totalRounds - state.round + 1) / state.totalRounds;
  return raise(wonderCount(state.businesses, me), state.players.filter((p) => p.seat !== me.seat).map((p) => wonderCount(state.businesses, p)), 1, 0.2 + f);
}
export const LATE = 10; // the last 10 rounds
let extra = new Map<string, number>();
export function setExtra(state: GameState, map: GameMap, me: Player): Map<string, number> {
  extra = new Map();
  if (smart.w && state.totalRounds - state.round < LATE) { const v = wonderRaise(state, me); for (const b of state.businesses) if (b.kind === 'tours') extra.set(b.area, v); }
  if (smart.b && state.totalRounds - state.round < LATE && !ownsNo(me.profile) && state.round < state.totalRounds) for (const b of state.businesses) if (b.owner === null && b.area !== me.area && me.points >= BUSINESS_PRICE[b.kind]) extra.set(b.area, (extra.get(b.area) ?? 0) + businessRaise(state, me, BUSINESS_PRICE[b.kind]));
  return extra;
}
// What standing still here takes from a rival who could come here before my next turn.
export function blockValue(state: GameState, map: GameMap, me: Player): number {
  const last = state.round === state.totalRounds; let v = 0; const keep = extra; extra = new Map();
  const best = Math.max(...state.players.filter((p) => p.seat !== me.seat).map((p) => finalScore(state, p)));
  for (const r of state.players) {
    if (r.seat === me.seat || r.travel || !r.area || r.loseTurn) continue;
    if (last && state.turnOrder.indexOf(r.seat) < state.current) continue;
    const kind = areaById(map, r.area).neighbours.includes(me.area!) ? 'walk' : ROUTE_KINDS.find((k) => destinations(map, r.area!, k, r.profile!).includes(me.area!));
    if (!kind || (last && kind !== 'walk')) continue;
    const fee = feeTotal(entryFees(state, r, r.area, me.area!)); if (fee > r.points) continue;
    const g = arrive(map, r, simOf(r), me.area!, kind !== 'walk' && wholeCountryTrip(kind))[0] - fee;
    if (g <= 0) continue;
    v += g * (last ? 1 : 1 - GAMMA) * (state.players.length === 2 || finalScore(state, r) === best ? 1 : 1 / (state.players.length - 1));
  }
  extra = keep; return v;
}
function simOf(me: Player): Sim { return { area: me.area!, visited: new Seen(new Set(me.visitedAreas), []), conts: new Set(me.visitedContinents), bigs: new Set(me.bigCountries), full: new Set(me.fullContinents), points: me.points }; }

// Points for arriving in \`to\` (as`],
 ['    n.visited = n.visited.plus(to);', '    n.visited = n.visited.plus(to);\n    bonus1 = extra.get(to) ?? 0;'],
 ['  let gain = 0;\n', '  let gain = 0, bonus1 = 0;\n'],
 ['  return [gain, n];', '  return [gain + bonus1, n];'],
 ['  let choice: Action | null = null, bestValue = -Infinity;', '  setExtra(state, map, me);\n  let choice: Action | null = null, bestValue = -Infinity; const lastTurn = turnsLeft <= 1; let bestGain = -Infinity;'],
 ['    if (value > bestValue + 1e-9)', '    bestGain = Math.max(bestGain, st.gain);\n    if (value > bestValue + 1e-9)'],
 ['  return bestValue > 0.05 ? choice : null;', `  if (smart.k && skipBlock(state, map) === null) {
    const block = blockValue(state, map, me);
    if (lastTurn ? block > bestGain + 1e-9 || bestGain < 0 : bestValue <= 0) return { type: 'skip' };
  }
  return bestValue > 0.05 ? choice : null;`],
]);
edit('src/engine/engine.ts', [['\nexport function businessCount(', '\nexport const ownsNo = ownsNoBusiness;\nexport function businessCount(']]);
edit('src/engine/normal-robot.ts', [
 ["import { nomadTripValue, planMove } from './planner.ts';", "import { blockValue, businessRaise, nomadTripValue, planMove, setExtra, smart } from './planner.ts';\nimport { skipBlock } from './engine.ts';"],
 ['  if (buy) return buy;', `  if (buy) return buy;
  // TEST ONLY: near the end, buy below the reserve when it wins (or takes away) the +1; a business costs nothing in the final score.
  if (smart.b) { const left = state.totalRounds - state.round;
    const b2 = BUY_ORDER.map((kind) => actions.find((a) => a.type === 'buy' && a.business === kind)).find((a) => a && (left === 0 || (left <= 5 && me.points - BUSINESS_PRICE[(a as any).business as BusinessKind] >= 1)) && businessRaise(state, me, BUSINESS_PRICE[(a as any).business as BusinessKind]) > 0.3);
    if (b2) return b2; }`],
 ['  if (options.length === 0) return plain[0];', `  if (options.length === 0) return plain[0];
  // TEST ONLY: the Easy robot sees the +1s and may skip when every move costs points or a big arrival of a rival can be closed.
  if (settings.depth === 1 && (smart.w || smart.b || smart.k)) {
    const ex = setExtra(state, map, me); for (const m of options) if (!me.visitedAreas.includes(m.to)) m.gain += ex.get(m.to) ?? 0;
    if (smart.k && skipBlock(state, map) === null && Math.max(...options.map((m) => m.gain)) < (state.round === state.totalRounds ? blockValue(state, map, me) : 0)) return { type: 'skip' };
  }`],
]);
