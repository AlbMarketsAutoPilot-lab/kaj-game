// Balance lab 3, TEST ONLY (Part 2, Kris Ann): one rule or robot note changed at a time, chosen with the environment variable V.
// V=nopay node scripts/balance-lab/lab3.ts p2-nopay 30/2/Rh --patch=kris-ann.mjs   (after speed.mjs; without V: today's game)
// nobb / nobw: no +1 for the most Business Points / wonders. a3 / a3k: the planner sees the car's and bus's points for a part
// already visited (all robots / only Kris Ann). nopay: her tickets, visas and tours go to nobody. free: she pays no visas or tours.
// plane2: her plane costs 2. nokc: without her 8 cards. mix1: her normal card mix. nocu: no catch-up cards for anyone.
import { readFileSync, writeFileSync } from 'node:fs';
const dir = `${process.argv[2]}/src/engine/`;
const edit = (file, list) => { let t = readFileSync(dir + file, 'utf8');
  for (const [a, b] of list) { if (t.split(a).length !== 2) throw new Error(`${file}: not found once: ${a}`); t = t.replace(a, () => b); }
  writeFileSync(dir + file, t); };
edit('constants.ts', [
  ['import type { BusinessKind', "export const V: string = process.env.V ?? '';\nimport type { BusinessKind"],
  ['export const MOST_BUSINESS_POINTS_BONUS = 1;', "export const MOST_BUSINESS_POINTS_BONUS = V === 'nobb' ? 0 : 1;"],
  ['export const MOST_WONDERS_BONUS = 1;', "export const MOST_WONDERS_BONUS = V === 'nobw' ? 0 : 1;"],
  ['export const KRISANN_PLANE_PRICE = 4;', "export const KRISANN_PLANE_PRICE = V === 'plane2' ? 2 : 4;"],
  ['totalRounds = 30): CardMix {', "totalRounds = 30): CardMix {\n  if (V === 'mix1' && profile === 'krisann') return { good: 1, bad: 1 };"],
]);
edit('engine.ts', [
  ["import { randomInt } from './rng.ts';", "import { randomInt } from './rng.ts';\nimport { V } from './constants.ts';"],
  ['  const fees: Fee[] = [];\n  const citizen', "  const fees: Fee[] = [];\n  if (V === 'free' && me.profile === 'krisann') return fees;\n  const citizen"],
  ['if (owner !== null) state.players[owner].points = addPoints(state.players[owner].points, ticket);', "if (owner !== null && !(V === 'nopay' && me.profile === 'krisann')) state.players[owner].points = addPoints(state.players[owner].points, ticket);"],
  ['    f.to.points = addPoints(f.to.points, f.amount);', "    if (!(V === 'nopay' && me.profile === 'krisann')) f.to.points = addPoints(f.to.points, f.amount);"],
  ['if (!state.catchUp) return mix;', "if (!state.catchUp || V === 'nocu') return mix;"],
  ["own ? ['country', 'krisann']", "own && V !== 'nokc' ? ['country', 'krisann']"],
]);
edit('planner.ts', [
  ["from './constants.ts';", "from './constants.ts';\nimport { V } from './constants.ts';"],
  ['  if (!n.conts.has(area.continent)) {\n', "  else if ((V === 'a3' || (V === 'a3k' && me.profile === 'krisann')) && byBus && area.bigCountry && !n.bigs.has(area.bigCountry)) { gain += bigCountryReward(me.profile, parts(map, area.bigCountry).length); n.bigs = new Set(n.bigs).add(area.bigCountry); }\n  if (!n.conts.has(area.continent)) {\n"],
]);
