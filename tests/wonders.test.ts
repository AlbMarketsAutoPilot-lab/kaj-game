import assert from 'node:assert/strict';
import { test } from 'node:test';
import { map30 } from '../src/maps/map30.ts';
import { map50 } from '../src/maps/map50.ts';
import { map100 } from '../src/maps/map100.ts';
import { WONDER_NAME, WONDER_PLACE, WONDER_STORY } from '../src/web/countries.ts';

// Wonder stories (owner, 2026-12-25).

test('every wonder on every map has a name, a place and a short story', () => {
  for (const map of [map30, map50, map100]) {
    for (const a of map.areas.filter((x) => x.wonder)) {
      assert.ok(WONDER_NAME[a.id] && WONDER_PLACE[a.id], a.id);
      const story = WONDER_STORY[a.id] ?? '';
      assert.ok(story.length > 0 && story.length <= 200, `${a.id}: ${story.length} characters`);
    }
  }
});
