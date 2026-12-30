import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apply, businessAt, destinations, hitchhikeStops, legalActions, mapBusinesses, skipBlock } from '../src/engine/engine.ts';
import { CAR_TICKET_PRICE, PROFILES } from '../src/engine/constants.ts';
import type { Action, GameState, Profile } from '../src/engine/types.ts';
import { map30 } from '../src/maps/map30.ts';
import { map50 } from '../src/maps/map50.ts';
import { seatOf, startedGame } from './helpers.ts';

// The car (task 19, owner's rules): a car rental in Mexico, one way to USA East or (step 2.5) Canada West.
// Nomad pays 1, Business and Luxury 2 (step 2.7; no quiz); the Backpacker hitchhikes, and a car stops only
// when it arrived in Mexico on an even round (a secret). The country's points at once, like the bus.

const USA = ['usa-west', 'alaska', 'usa-east'];

// Player 1 (first in turn order) gets `profile`, starts in West Africa, and stands in `from`
// with `points`, having arrived there on round `arrived`; player 2 starts in Iberia.
function game(profile: Profile, from = 'mexico', points = 10, arrived = 2): GameState {
  const s = startedGame(['west-africa', 'iberia'], 1, map30, [profile, ...PROFILES]);
  seatOf(s, 0).area = from;
  seatOf(s, 0).points = points;
  seatOf(s, 0).arrivedRound = arrived;
  return s;
}

const go = (s: GameState, action: Action) => apply(s, map30, action);
const me = (s: GameState) => seatOf(s, 0);

const cars = (s: GameState) =>
  legalActions(s, map30)
    .flatMap((a) => ((a.type === 'board' || a.type === 'quiz') && a.kind === 'car' ? [`${a.type} ${a.to}`] : a.type === 'hitchhike' ? [`hitchhike ${a.to}`] : []))
    .sort();

// Player 2's turn: a plain walk, so the trip goes on.
function pass(s: GameState): GameState {
  const actions = legalActions(s, map30);
  return go(s, actions.find((a) => a.type === 'walk') ?? actions.find((a) => a.type !== 'buy' && a.type !== 'buyCitizenship')!);
}

test('routes: from Mexico only, one way to USA East or Canada West, on both maps', () => {
  for (const map of [map30, map50]) {
    assert.deepEqual(destinations(map, 'mexico', 'car', 'business').sort(), ['canada-west', 'usa-east']);
    assert.deepEqual(destinations(map, 'canada-west', 'car', 'business'), []);
    assert.deepEqual(destinations(map, 'usa-west', 'car', 'nomad'), []);
    assert.deepEqual(destinations(map, 'usa-east', 'car', 'luxury'), []);
    assert.deepEqual(mapBusinesses(map).filter((b) => b.kind === 'car').map((b) => b.area), ['mexico']);
  }
});

test('the Nomad rents the car for 1 point, Business, Luxury and Kris Ann for 2 (steps 2.7, 2.11), never by quiz; 1 travel turn', () => {
  assert.deepEqual(CAR_TICKET_PRICE, { backpacker: null, business: 2, luxury: 2, nomad: 1, krisann: 2 });
  for (const profile of ['nomad', 'business', 'luxury', 'krisann'] as const) {
    const rent: number = CAR_TICKET_PRICE[profile]!;
    assert.deepEqual(cars(game(profile)), ['board canada-west', 'board usa-east'], profile);
    assert.deepEqual(cars(game(profile, 'mexico', rent - 1)), [], `${profile} with ${rent - 1} points`);
    const s = go(game(profile), { type: 'board', kind: 'car', to: 'usa-east' });
    assert.deepEqual(s.payments, [{ reason: 'ticket', from: me(s).seat, to: null, amount: rent, area: 'mexico', business: 'car' }]);
    assert.deepEqual(me(s).travel, { kind: 'car', from: 'mexico', to: 'usa-east', turnsLeft: 1, paid: true });
  }
});

test('the rent goes to the owner of the car rental (1 point to buy, step 2.7)', () => {
  let s = game('business');
  s = go(s, { type: 'buy', business: 'car' });
  assert.equal(me(s).points, 9);
  assert.equal(businessAt(s, 'mexico', 'car')!.owner, me(s).seat);
  s = game('nomad');
  businessAt(s, 'mexico', 'car')!.owner = seatOf(s, 1).seat;
  const before = seatOf(s, 1).points;
  s = go(s, { type: 'board', kind: 'car', to: 'canada-west' });
  assert.equal(seatOf(s, 1).points, before + 1);
});

test('car to USA East: the USA\'s +5 at once without Alaska, only USA East marked visited', () => {
  let s = go(game('business'), { type: 'board', kind: 'car', to: 'usa-east' });
  s = pass(s);
  const before = me(s).points;
  s = go(s, { type: 'travel' });
  assert.equal(me(s).area, 'usa-east');
  assert.deepEqual(USA.filter((id) => me(s).visitedAreas.includes(id)), ['usa-east']);
  assert.deepEqual(me(s).bigCountries, ['United States']);
  assert.equal(me(s).points - before, 5 + 2); // the USA, and North America
});

const CANADA = ['canada-west', 'canada-central', 'canada-east'];

test('car to Canada West (step 2.5): Canada\'s +5 at once, only Canada West marked visited; its other parts +1 each', () => {
  let s = go(game('luxury'), { type: 'board', kind: 'car', to: 'canada-west' });
  s = pass(s);
  s = go(s, { type: 'travel' });
  assert.equal(me(s).area, 'canada-west');
  assert.deepEqual(CANADA.filter((id) => me(s).visitedAreas.includes(id)), ['canada-west']);
  assert.deepEqual(me(s).bigCountries, ['Canada']);
  assert.equal(me(s).points, 10 - 2 + 5 + 2); // rent, Canada, North America
  s = go(pass(s), { type: 'walk', to: 'canada-central' });
  assert.equal(me(s).points, 16); // the other parts still give +1 (M5)
});

test('the Backpacker hitchhikes to Canada West on both maps: Canada\'s +5, and the even-round secret holds', () => {
  for (const map of [map30, map50]) {
    const starts = map === map30 ? ['west-africa', 'iberia'] : ['egypt', 'spain'];
    let s = startedGame(starts, 1, map, ['backpacker', ...PROFILES]);
    seatOf(s, 0).area = 'mexico';
    seatOf(s, 0).arrivedRound = 2;
    s = apply(s, map, { type: 'hitchhike', to: 'canada-west' });
    assert.equal(s.hitchhiked?.stopped, true);
    const other = legalActions(s, map).find((a) => a.type === 'walk') ?? legalActions(s, map)[0];
    s = apply(apply(s, map, other), map, { type: 'travel' });
    assert.equal(seatOf(s, 0).area, 'canada-west');
    assert.deepEqual(seatOf(s, 0).bigCountries, ['Canada']);
    let odd = startedGame(starts, 1, map, ['backpacker', ...PROFILES]);
    seatOf(odd, 0).area = 'mexico';
    seatOf(odd, 0).arrivedRound = 3;
    odd = apply(odd, map, { type: 'hitchhike', to: 'canada-west' });
    assert.equal(odd.hitchhiked?.stopped, false);
  }
});

test('the Backpacker hitchhikes: free, and a car stops after arriving on an even round', () => {
  assert.deepEqual(cars(game('backpacker')), ['hitchhike canada-west', 'hitchhike usa-east']);
  const s = go(game('backpacker', 'mexico', 0, 4), { type: 'hitchhike', to: 'canada-west' });
  assert.deepEqual(s.hitchhiked, { seat: me(s).seat, to: 'canada-west', stopped: true });
  assert.deepEqual(s.payments, []);
  assert.equal(me(s).points, 0);
  assert.deepEqual(me(s).travel, { kind: 'car', from: 'mexico', to: 'canada-west', turnsLeft: 1, paid: false });
  assert.notEqual(s.turnOrder[s.current], me(s).seat);
});

test('no car stops after an odd round: nothing happens, no second try, the player must move', () => {
  const start = game('backpacker', 'mexico', 3, 3);
  start.round = 4; // arrived in round 3, first try in round 4
  let s = go(start, { type: 'hitchhike', to: 'usa-east' });
  assert.deepEqual(s.hitchhiked, { seat: me(s).seat, to: 'usa-east', stopped: false });
  assert.equal(me(s).area, 'mexico');
  assert.equal(me(s).travel, null);
  assert.equal(me(s).points, 3);
  assert.equal(s.turnOrder[s.current], me(s).seat); // still its turn
  assert.deepEqual(cars(s), []);
  const moves = legalActions(s, map30).filter((a) => a.type === 'walk').map((a) => (a as { to: string }).to).sort();
  assert.ok(moves.length > 0);
  assert.ok(!legalActions(s, map30).some((a) => a.type === 'blocked'));
  // The rest of the visit too (owner, 2026-12-30): no car would stop, so the button doesn't come back.
  const later = structuredClone(s);
  later.round = 7;
  assert.deepEqual(cars(later), []);
  s = go(s, { type: 'walk', to: moves[0] });
  assert.notEqual(me(s).area, 'mexico');
  assert.equal(me(s).hitchFailedRound, null); // a new visit gives a new try
});

test('the arrival round: walking in sets it, the start area counts as round 1', () => {
  let s = game('backpacker', 'central-america', 10, 1);
  s.round = 6;
  s = go(s, { type: 'walk', to: 'mexico' });
  assert.equal(me(s).arrivedRound, 6);
  assert.equal(hitchhikeStops(me(s)), true);
  s = startedGame(['mexico', 'iberia'], 1, map30, ['backpacker', ...PROFILES]);
  assert.equal(seatOf(s, 0).arrivedRound, 1);
  assert.equal(hitchhikeStops(seatOf(s, 0)), false);
});

test('robots in Mexico: a car or a walk, never stuck after a failed hitchhike', async () => {
  const { robotAction } = await import('../src/engine/normal-robot.ts');
  for (const profile of PROFILES) {
    for (const arrived of [1, 2]) {
      let s = game(profile, 'mexico', 6, arrived);
      let seed = 7;
      for (let i = 0; i < 6 && s.turnOrder[s.current] === me(s).seat; i++) {
        const [a, next] = robotAction(s, map30, seed);
        seed = next;
        s = go(s, a);
      }
      assert.notEqual(s.turnOrder[s.current], me(s).seat, `${profile} arrived ${arrived}`);
    }
  }
});

// Audit B4 (owner, 2026-12-30): a hitchhike that finds no car is not a move.
test('a failed hitchhike allows no second Skip Turn in a row, and keeps the "go home" count', () => {
  for (const waited of ['skip', 'lost'] as const) {
    const s = game('backpacker', 'mexico', 10, 1);
    me(s).waited = waited;
    me(s).broke = 1;
    const after = go(s, { type: 'hitchhike', to: 'usa-east' });
    assert.equal(after.hitchhiked!.stopped, false);
    assert.equal(skipBlock(after, map30), waited === 'skip' ? 'twice' : 'lost');
    assert.equal(me(after).broke, 1);
    // Walking away is a move: both start again.
    const walked = go(after, { type: 'walk', to: 'central-america' });
    assert.equal(me(walked).waited, null);
    assert.equal(me(walked).broke, 0);
  }
});
