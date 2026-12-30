// The fastest way from one area to another, for the country popup of the world map (owner-approved, 2026-12-30).
// An estimate for planning: every quiz answered right, nobody in the way, no event cards; visa and tour fees not counted.
import { ROUTE_KINDS, ticketPrice, travelTurns } from '../engine/constants.ts';
import { destinations } from '../engine/engine.ts';
import type { GameMap, Profile, RouteKind } from '../engine/types.ts';

export interface Way { turns: number; points: number; legs: { to: string; by: 'walk' | RouteKind }[] }

// `how`: on foot only; also with free quiz tickets; or also with paid tickets. Fewest turns first, then fewest points. null: no way.
export function fastestWay(map: GameMap, profile: Profile, from: string, to: string, how: 'walk' | 'quiz' | 'paid'): Way | null {
  const neighbours = new Map(map.areas.map((a) => [a.id, a.neighbours]));
  const best = new Map<string, Way>([[from, { turns: 0, points: 0, legs: [] }]]);
  const done = new Set<string>();
  const shorter = (a: Way, b: Way) => a.turns < b.turns || (a.turns === b.turns && a.points < b.points);
  for (;;) {
    let at: string | null = null;
    for (const [id, w] of best) if (!done.has(id) && (at === null || shorter(w, best.get(at)!))) at = id;
    if (at === null) return null;
    const here = best.get(at)!;
    if (at === to) return here;
    done.add(at);
    const leg = (id: string, by: 'walk' | RouteKind, turns: number, points: number) => {
      const way = { turns: here.turns + turns, points: here.points + points, legs: [...here.legs, { to: id, by }] };
      const old = best.get(id);
      if (!old || shorter(way, old)) best.set(id, way);
    };
    for (const id of neighbours.get(at) ?? []) leg(id, 'walk', 1, 0);
    if (how === 'walk') continue;
    for (const kind of ROUTE_KINDS) {
      const price = ticketPrice(profile, kind);
      const paid = how === 'paid';
      if (paid ? price === null : kind === 'car') continue; // the car has no quiz, and hitchhiking is luck
      // The turn of boarding, then the travel turns; the player acts from the new area on the turn after.
      for (const id of destinations(map, at, kind, profile)) leg(id, kind, 1 + travelTurns(profile, kind, paid), paid ? price! : 0);
    }
  }
}
