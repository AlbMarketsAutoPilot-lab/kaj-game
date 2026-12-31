// Balance lab 3: plays lines with the lab's or the game's own robots and saves every game.
// node scripts/balance-lab/lab3.ts <label> <line> [<line> …] [--source=<project copy>] [--games=3200] [--first=1] [--patch=smart-robots.mjs]
// A line: turns/players/robots[/Kris Ann's robot[/seat 0's robot]], for example 30/2/Rn, 50/4/Rn/Rh or 30/4/Rh//Rh+k.
// The source is copied to a temporary folder and played there (made faster by speed.mjs, the same games), so nothing is changed.
// Results: <temporary folder>/kaj-lab3/<label>/; chunks already there are not played again. Read them with report3.ts.
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

const args = process.argv.slice(2);
const flag = (name: string) => args.find((x) => x.startsWith(`--${name}=`))?.slice(name.length + 3);
const [label, ...lines] = args.filter((x) => !x.startsWith('--'));
if (!label || lines.length === 0) throw new Error('usage: node scripts/balance-lab/lab3.ts <label> <line> [<line> …]');
const GAMES = Number(flag('games') ?? '3200');
const FIRST = Number(flag('first') ?? '1');
const CHUNKS = 8;
if (!Number.isInteger(FIRST) || FIRST < 1 || !(GAMES > 0) || GAMES % CHUNKS !== 0) throw new Error(`--first from 1, --games a multiple of ${CHUNKS}`);
const here = new URL('.', import.meta.url).pathname;
const source = resolve(flag('source') ?? join(here, '../..'));
const dir = mkdtempSync(join(tmpdir(), 'kaj-lab3-run-'));
cpSync(join(source, 'src'), join(dir, 'src'), { recursive: true });
cpSync(join(source, 'scripts/balance-lab'), join(dir, 'scripts/balance-lab'), { recursive: true });
cpSync(join(here, 'measure3.ts'), join(dir, 'scripts/balance-lab/measure3.ts'));
for (const patch of ['speed.mjs', ...(flag('patch')?.split(',') ?? [])]) execFileSync(process.execPath, [join(here, patch), dir], { stdio: 'inherit' });

const results = join(tmpdir(), 'kaj-lab3', label);
mkdirSync(results, { recursive: true });
const jobs: object[] = [];
for (const line of lines) {
  const [turns, players, driver, ka, seat0] = line.split('/');
  for (let c = 0; c < CHUNKS; c++) {
    const start = FIRST - 1 + (c * GAMES) / CHUNKS;
    const out = join(results, `${line.replaceAll('/', '_')}.${start}.${GAMES / CHUNKS}.gz`);
    if (!existsSync(out)) jobs.push({ turns: Number(turns), players: Number(players), driver, ...(ka ? { ka } : {}), ...(seat0 ? { seat0 } : {}), start, games: GAMES / CHUNKS, out });
  }
}
let next = 0;
let failed = 0;
await Promise.all(Array.from({ length: Math.max(1, cpus().length) }, async () => {
  while (next < jobs.length) {
    const job = jobs[next++];
    await new Promise<void>((done) => {
      spawn(process.execPath, [join(dir, 'scripts/balance-lab/measure3.ts'), JSON.stringify(job)], { stdio: ['ignore', 'inherit', 'inherit'] })
        .on('close', (code) => { if (code !== 0) { failed++; console.log('failed', JSON.stringify(job)); } done(); });
    });
  }
}));
rmSync(dir, { recursive: true, force: true });
console.log(`${jobs.length - failed} chunks played, ${failed} failed; results in ${results}`);
if (failed > 0) process.exitCode = 1;
