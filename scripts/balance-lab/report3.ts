// Balance lab 3: reports for the results of lab3.ts.
// node scripts/balance-lab/report3.ts <label> [<label after>] [--sources]
// Per line and profile: wins (% of its games), average score, turns without points; then boredom, lead changes and games won by 3 or
// less. ❌ = outside the owner's target (2 players 40–60%, 4 players 20–30%; 3 players 27–40%, the same share around a third).
// --sources: every profile's average points by source.
import { readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const PROFILES = ['backpacker', 'business', 'luxury', 'nomad', 'krisann'];
const TARGET: Record<number, [number, number]> = { 2: [40, 60], 3: [80 / 3, 40], 4: [20, 30] };
interface Sum { games: number; wins: number; score: number; dull: number; turns: number; src: Record<string, number> }
interface Line { games: number; players: number; lead: number; close: number; dull: number; turns: number; pro: Record<string, Sum> }

function load(label: string): Map<string, Line> {
  const dir = join(tmpdir(), 'kaj-lab3', label);
  const lines = new Map<string, Line>();
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.gz')).sort()) {
    const key = file.split('.')[0].replaceAll('_', '/');
    const l = lines.get(key) ?? { games: 0, players: 0, lead: 0, close: 0, dull: 0, turns: 0, pro: {} };
    lines.set(key, l);
    for (const row of gunzipSync(readFileSync(join(dir, file))).toString().trim().split('\n')) {
      const g = JSON.parse(row);
      l.games++; l.players = g.p.length; l.lead += g.ch; if (g.m <= 3) l.close++;
      for (const p of g.p) {
        const q = (l.pro[p.f] ??= { games: 0, wins: 0, score: 0, dull: 0, turns: 0, src: {} });
        q.games++; q.wins += p.w; q.score += p.s; q.dull += p.t.zero; q.turns += p.t.n;
        l.dull += p.t.zero; l.turns += p.t.n;
        const all = { ...p.src, 'businesses at the end': p.b, 'most wonders': p.bw, 'most Business Points': p.bb };
        for (const [k, v] of Object.entries<number>(all)) q.src[k] = (q.src[k] ?? 0) + v;
      }
    }
  }
  return lines;
}

const args = process.argv.slice(2);
const labels = args.filter((x) => !x.startsWith('--'));
if (labels.length === 0) throw new Error('usage: node scripts/balance-lab/report3.ts <label> [<label after>] [--sources]');
const runs = labels.map(load);
const share = (q: Sum) => (100 * q.wins) / q.games;
const fair = (q: Sum, players: number) => share(q) >= TARGET[players][0] && share(q) <= TARGET[players][1];
runs.forEach((run, i) => {
  let ok = 0, all = 0, ka = 0;
  for (const l of run.values()) for (const [name, q] of Object.entries(l.pro)) { all++; if (fair(q, l.players)) { ok++; if (name === 'krisann') ka++; } }
  console.log(`**${labels[i]}: ${ok} of ${all} fair; Kris Ann ${ka} of ${run.size}**`);
});
console.log('\n| Line | Backpacker | Business | Luxury | Nomad | Kris Ann | Boredom | Lead changes | Won by ≤3 |\n|---|---|---|---|---|---|---|---|---|');
for (const key of runs[0].keys()) {
  const ls = runs.map((r) => r.get(key)).filter((l) => l !== undefined);
  const cell = (f: (l: Line) => string) => ls.map(f).join(' → ');
  console.log(`| ${key} (${cell((l) => String(l.games))} games) | ` + PROFILES.map((p) => cell((l) => {
    const q = l.pro[p];
    return q ? `${share(q).toFixed(0)}%${fair(q, l.players) ? '' : ' ❌'} (${(q.score / q.games).toFixed(1)}; ${((100 * q.dull) / q.turns).toFixed(0)}% without points)` : '—';
  })).join(' | ') + ` | ${cell((l) => `${((100 * l.dull) / l.turns).toFixed(0)}%`)} | ${cell((l) => (l.lead / l.games).toFixed(1))} | ${cell((l) => `${((100 * l.close) / l.games).toFixed(0)}%`)} |`);
}
if (args.includes('--sources')) for (const [i, run] of runs.entries()) for (const [key, l] of run) for (const p of PROFILES) {
  const q = l.pro[p];
  if (q) console.log(`${labels[i]} ${key} ${p}: ` + Object.entries(q.src).map(([k, v]) => `${k} ${(v / q.games).toFixed(1)}`).join(', '));
}
