// Balance lab 3: makes a copy of the project faster, with the same games (checked: identical results). node speed.mjs <copy>
import { readFileSync, writeFileSync } from 'node:fs';
const dir = process.argv[2];
const edit = (f, reps) => { let t = readFileSync(`${dir}/${f}`, 'utf8'); for (const [a, b] of reps) { if (t.split(a).length !== 2) throw new Error(`${f}: ${t.split(a).length - 1}× ${a}`); t = t.replace(a, () => b); } writeFileSync(`${dir}/${f}`, t); };
const V = `
// A set plus the few areas added by the plan (scratch speed-up).
class Seen { base: Set<string>; extra: string[]; constructor(b: Set<string>, e: string[]) { this.base = b; this.extra = e; } has(x: string): boolean { return this.base.has(x) || this.extra.includes(x); } plus(x: string): Seen { return new Seen(this.base, [...this.extra, x]); } }
const contCache = new WeakMap<GameMap, Map<string, string[]>>();
function contAreas(map: GameMap, c: string): string[] { let m = contCache.get(map); if (!m) { m = new Map(); contCache.set(map, m); } let l = m.get(c); if (!l) { l = map.areas.filter((a) => a.continent === c).map((a) => a.id); m.set(c, l); } return l; }
interface Sim {`;
const planner = [
  ['\ninterface Sim {', V],
  ['visited: Set<string>;', 'visited: Seen;'],
  ['visited: new Set(s.visited), conts: new Set(s.conts), bigs: new Set(s.bigs), full: new Set(s.full) };', '};'],
  ['n.visited.add(to);', 'n.visited = n.visited.plus(to);'],
  ['n.bigs.add(c); }', 'n.bigs = new Set(n.bigs).add(c); }'],
  ['map.areas.every((a) => a.continent !== area.continent || n.visited.has(a.id))', 'contAreas(map, area.continent).every((id) => n.visited.has(id))'],
  ['n.full.add(area.continent);', 'n.full = new Set(n.full).add(area.continent);'],
  ['n.conts.add(area.continent);', 'n.conts = new Set(n.conts).add(area.continent);'],
  ['visited: new Set(me.visitedAreas),', 'visited: new Seen(new Set(me.visitedAreas), []),'],
];
edit('src/engine/planner.ts', planner); edit('scripts/balance-lab/planner.ts', planner);
edit('src/engine/engine.ts', [['structuredClone(state)', 'fastClone(state)'], ['\nexport function createGame(', `
function fastClone<T>(x: T): T { if (x === null || typeof x !== 'object') return x; if (Array.isArray(x)) { const n = x.length; if (n && typeof x[0] !== 'object') return x.slice() as T; const o = new Array(n); for (let i = 0; i < n; i++) o[i] = fastClone(x[i]); return o as T; } const o: any = {}; for (const k in x) o[k] = fastClone(x[k]); return o; }
export function createGame(`]]);
edit('src/engine/map.ts', [['export function areaById(map: GameMap, id: string): Area {\n  const area = map.areas.find((a) => a.id === id);', 'const byId = new WeakMap<GameMap, Map<string, Area>>();\nexport function areaById(map: GameMap, id: string): Area {\n  let m = byId.get(map); if (!m) { m = new Map(map.areas.map((a) => [a.id, a])); byId.set(map, m); }\n  const area = m.get(id);']]);
