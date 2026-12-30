import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apply, createGame, currentPlayer, legalActions, skipBlock } from '../src/engine/engine.ts';
import { randomRobotAction } from '../src/engine/robot.ts';
import { loadGame, saveGame } from '../src/engine/save.ts';
import type { GameState } from '../src/engine/types.ts';
import { map30 } from '../src/maps/map30.ts';
import { seats } from './helpers.ts';

// Skip Turn (owner, 2026-12-30).

// A real game, played to the start of round 5.
function game(seed = 3): GameState {
  let s = createGame({ seats: seats(2), seed, eventCards: false }, map30);
  let r = seed;
  while (s.phase !== 'play' || s.round < 5 || skipBlock(s, map30) !== null) {
    const [a, n] = randomRobotAction(s, map30, r);
    r = n;
    s = apply(s, map30, a);
  }
  return s;
}
// The other player's turn (or turns): random moves until `seat` is on turn again.
function others(s: GameState, seat: number): GameState {
  let r = 7;
  while (currentPlayer(s).seat !== seat) {
    const [a, n] = randomRobotAction(s, map30, r);
    r = n;
    s = apply(s, map30, a);
  }
  return s;
}

test('a skipped turn: same area and points, the next player is on turn, and the save keeps it', () => {
  const s = game();
  const me = currentPlayer(s);
  const after = apply(s, map30, { type: 'skip' });
  assert.notEqual(currentPlayer(after).seat, me.seat);
  assert.equal(after.players[me.seat].area, me.area);
  assert.equal(after.players[me.seat].points, me.points);
  assert.deepEqual(loadGame(saveGame(after)), { state: after });
});

test('never two in a row; after a move it is allowed again', () => {
  const s = game();
  const seat = currentPlayer(s).seat;
  let t = others(apply(s, map30, { type: 'skip' }), seat);
  assert.equal(skipBlock(t, map30), 'twice');
  assert.throws(() => apply(t, map30, { type: 'skip' }), /Illegal action/);
  const walk = legalActions(t, map30).find((a) => a.type === 'walk')!;
  t = apply(t, map30, walk);
  while (t.visa) t = apply(t, map30, { type: 'visaAnswer', choice: t.visa.questions[t.visa.answers.length].correct as 0 | 1 });
  assert.notEqual(t.players[seat].waited, 'skip');
  t = others(t, seat);
  assert.notEqual(skipBlock(t, map30), 'twice');
});

test('not right after a turn lost to a card, not on a trip, not while blocked', () => {
  const s = game();
  const seat = currentPlayer(s).seat;
  const lost = structuredClone(s);
  currentPlayer(lost).loseTurn = true;
  assert.equal(skipBlock(lost, map30), 'now');
  assert.equal(skipBlock(others(apply(lost, map30, { type: 'lostTurn' }), seat), map30), 'lost');
  const trip = structuredClone(s);
  const p = currentPlayer(trip);
  p.travel = { kind: 'airport', from: p.area!, to: 'japan', turnsLeft: 1, paid: true };
  p.area = null;
  assert.equal(skipBlock(trip, map30), 'now');
});

test('robots never skip: it is not in the list of moves', () => {
  assert.ok(!legalActions(game(), map30).some((a) => a.type === 'skip'));
});
