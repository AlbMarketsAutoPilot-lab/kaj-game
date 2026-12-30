import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mapFor } from '../src/maps/index.ts';
import { fastestWay } from '../src/web/ways.ts';

const map = mapFor(30);

test('the turns of one trip: plane 1 paid, 2 by quiz; ship 2 paid, 3 by quiz', () => {
  assert.equal(fastestWay(map, 'business', 'india', 'maritime-asia', 'paid')!.turns, 1);
  assert.equal(fastestWay(map, 'business', 'india', 'maritime-asia', 'quiz')!.turns, 2);
  assert.equal(fastestWay(map, 'business', 'southern-africa', 'australia-west', 'paid')!.turns, 2);
  assert.equal(fastestWay(map, 'business', 'southern-africa', 'australia-west', 'quiz')!.turns, 3);
});

test('walking: one turn a step, and no way over the sea', () => {
  assert.equal(fastestWay(map, 'business', 'italy', 'india', 'walk')!.turns, 5);
  assert.equal(fastestWay(map, 'business', 'france', 'japan', 'walk'), null);
});

test('the Backpacker never pays, and every area can be reached on every map', () => {
  assert.equal(fastestWay(map, 'backpacker', 'italy', 'brazil-south', 'paid'), null);
  for (const turns of [30, 50, 100] as const) {
    const m = mapFor(turns);
    for (const profile of ['backpacker', 'luxury', 'krisann'] as const) {
      for (const a of m.areas) assert.ok(fastestWay(m, profile, m.areas[0].id, a.id, 'quiz'), `${profile} ${a.id}`);
    }
  }
});
