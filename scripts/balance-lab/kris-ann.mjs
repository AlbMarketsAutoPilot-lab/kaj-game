// Balance lab 3, TEST ONLY (Parts 2 and 3): rules or robot notes changed, chosen with the environment variable V; several with a +.
// V=nopay node scripts/balance-lab/lab3.ts p2-nopay 30/2/Rh --patch=kris-ann.mjs   (after speed.mjs; without V: today's game)
// nobb / nobw: no +1 for the most Business Points / wonders. a3 / a3k: the planner sees the car's and bus's points for a part
// already visited (all robots / only Kris Ann). nopay: her tickets, visas and tours go to nobody. free: she pays no visas or tours.
// plane2: her plane costs 2. nokc: without her 8 cards. mix1: her normal card mix. nocu: no catch-up cards for anyone.
// Part 3: a6: the Easy robot sees the +1 for a new part of a finished country. tiebb: every player tied for the most businesses
// gets the +1 (before 2026-12-22). hitch: one hitchhiking try per turn. broke: the go-home count as before the audit (A4).
// Part 4: MIX=option1 (or option2) takes a card mix from docs/card-mix-options.json, with its own mix for 3 players.
import { readFileSync, writeFileSync } from 'node:fs';
const dir = `${process.argv[2]}/src/engine/`;
const edit = (file, list) => { let t = readFileSync(dir + file, 'utf8');
  for (const [a, b] of list) { if (t.split(a).length !== 2) throw new Error(`${file}: not found once: ${a}`); t = t.replace(a, () => b); }
  writeFileSync(dir + file, t); };
edit('constants.ts', [
  ['import type { BusinessKind', "export const VS = new Set((process.env.V ?? '').split('+'));\nimport type { BusinessKind"],
  ['export const MOST_BUSINESS_POINTS_BONUS = 1;', "export const MOST_BUSINESS_POINTS_BONUS = VS.has('nobb') ? 0 : 1;"],
  ['export const MOST_WONDERS_BONUS = 1;', "export const MOST_WONDERS_BONUS = VS.has('nobw') ? 0 : 1;"],
  ['export const KRISANN_PLANE_PRICE = 4;', "export const KRISANN_PLANE_PRICE = VS.has('plane2') ? 2 : 4;"],
  ["export function cardMix(", `const MIXT: any = ${process.env.MIX ? JSON.stringify(JSON.parse(readFileSync(new URL('../../docs/card-mix-options.json', import.meta.url), 'utf8'))[process.env.MIX]) : 'EVENT_MIX'};\nexport function cardMix(`],
  ["  return EVENT_MIX[totalRounds >= 100 ? '100' : totalRounds >= 50 ? '50' : '30'][players <= 2 ? '2' : '4'][profile]", "  const M = MIXT[totalRounds >= 100 ? '100' : totalRounds >= 50 ? '50' : '30'];\n  return (players === 3 && M['3'] ? M['3'] : M[players <= 2 ? '2' : '4'])[profile]"],
  ['totalRounds = 30): CardMix {', "totalRounds = 30): CardMix {\n  if (VS.has('mix1') && profile === 'krisann') return { good: 1, bad: 1 };"],
]);
edit('engine.ts', [
  ["import { randomInt } from './rng.ts';", "import { randomInt } from './rng.ts';\nimport { VS } from './constants.ts';"],
  ['  const fees: Fee[] = [];\n  const citizen', "  const fees: Fee[] = [];\n  if (VS.has('free') && me.profile === 'krisann') return fees;\n  const citizen"],
  ['if (owner !== null) state.players[owner].points = addPoints(state.players[owner].points, ticket);', "if (owner !== null && !(VS.has('nopay') && me.profile === 'krisann')) state.players[owner].points = addPoints(state.players[owner].points, ticket);"],
  ['    f.to.points = addPoints(f.to.points, f.amount);', "    if (!(VS.has('nopay') && me.profile === 'krisann')) f.to.points = addPoints(f.to.points, f.amount);"],
  ['if (!state.catchUp) return mix;', "if (!state.catchUp || VS.has('nocu')) return mix;"],
  ['  return me.hitchFailedRound !== null && me.hitchFailedRound >= me.arrivedRound;', "  if (VS.has('hitch')) return me.hitchFailedRound === hitchNow;\n  return me.hitchFailedRound !== null && me.hitchFailedRound >= me.arrivedRound;"],
  ['export function hitchTried(', 'let hitchNow = 0;\nexport function hitchTried('],
  ['price === null && !hitchTried(me))', 'price === null && (hitchNow = state.round, !hitchTried(me)))'],
  ['  return soleMost(owners.map(', "  if (VS.has('tiebb')) { const n = businesses.filter((b) => b.owner === seat).length; return n > 0 && n === Math.max(...owners.map((o) => businesses.filter((b) => b.owner === o).length)) ? MOST_BUSINESS_POINTS_BONUS : 0; }\n  return soleMost(owners.map("],
  ["  if (!noCar && !['blocked', 'buy', 'buyCitizenship', 'sell', 'sellAnswer', 'lostTurn'].includes(action.type)) me.broke = 0;", "  if (VS.has('broke') ? !['blocked', 'buy', 'sell', 'sellAnswer', 'lostTurn'].includes(action.type) : !noCar && !['blocked', 'buy', 'buyCitizenship', 'sell', 'sellAnswer', 'lostTurn'].includes(action.type)) me.broke = 0;"],
  ["own ? ['country', 'krisann']", "own && !VS.has('nokc') ? ['country', 'krisann']"],
]);
edit('planner.ts', [
  ["from './constants.ts';", "from './constants.ts';\nimport { VS } from './constants.ts';"],
  ['  if (!n.conts.has(area.continent)) {\n', "  else if ((VS.has('a3') || (VS.has('a3k') && me.profile === 'krisann')) && byBus && area.bigCountry && !n.bigs.has(area.bigCountry)) { gain += bigCountryReward(me.profile, parts(map, area.bigCountry).length); n.bigs = new Set(n.bigs).add(area.bigCountry); }\n  if (!n.conts.has(area.continent)) {\n"],
]);
edit('normal-robot.ts', [
  ['function busArrivalValue(', "import { VS } from './constants.ts';\nfunction busArrivalValue("],
  ['  const had = me.bigCountries.includes(area.bigCountry);\n', "  const had = me.bigCountries.includes(area.bigCountry);\n  const more = VS.has('a6') && had && !me.visitedAreas.includes(to) ? 1 : 0;\n"],
  ['  return (had ? 0 : bigCountryReward(', '  return more + (had ? 0 : bigCountryReward('],
]);
