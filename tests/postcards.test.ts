import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { mapFor } from '../src/maps/index.ts';
import { addCards, postcardOf, POSTCARD_AREAS, type Album } from '../src/web/postcards.ts';

const maps = [mapFor(30), mapFor(50), mapFor(100)];

test('every area of every map has a postcard with a fact and pictures', () => {
  const ids = new Set(maps.flatMap((m) => m.areas.map((a) => a.id)));
  assert.deepEqual([...POSTCARD_AREAS].sort(), [...ids].sort());
  for (const m of maps) for (const a of m.areas) {
    const { fact, pictures } = postcardOf(a.id, m.facts?.[a.id] ?? []);
    assert.ok(fact.length > 10 && fact.length <= 130, `${m.id} ${a.id}: ${fact}`);
    assert.ok(pictures.length > 0, a.id);
  }
});

test('every part of a big country has its own picture, no map', () => {
  for (const m of maps) for (const a of m.areas) if (a.bigCountry) assert.ok(existsSync(new URL(`../assets/postcards/${a.id}.svg`, import.meta.url)), a.id);
});

test('the album takes each card once, and only new ones are "new"', () => {
  const album: Album = { italy: 0 };
  assert.deepEqual(addCards(album, ['italy', 'france', 'no-such-area']), ['france']);
  assert.deepEqual(album, { italy: 0, france: 1 });
  assert.deepEqual(addCards(album, ['france']), []);
});

test('a card fits every map that has its area: the same fact, and the flag of a country of the area', () => {
  for (const m of maps) for (const a of m.areas) {
    const first = maps.find((x) => x.areas.some((y) => y.id === a.id))!; // the map the card is drawn from
    const { fact } = postcardOf(a.id, first.facts?.[a.id] ?? []);
    const names = first.areas.find((y) => y.id === a.id)!.countries ?? [];
    assert.ok((m.facts?.[a.id] ?? []).some((f) => f.text === fact), `${m.id} ${a.id}: ${fact}`);
    assert.ok(a.countries?.includes(names.find((c) => fact.includes(c)) ?? names[0]), `${m.id} ${a.id}`);
  }
});
