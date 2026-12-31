// Balance lab 3 (last fairness test, 2026-12-30): one chunk of games, one JSON line per game. Used by lab3.ts.
// node measure3.ts '{"turns","players","driver","ka"?,"seat0"?,"start","games","out"}'
// The same seeds, seats and profile choice as measure2.ts, but every player's points by source, the kinds of turns without
// points, the rounds in the lead and the +1s at the end are kept.
// Drivers: N2, P4 … = the lab's planner (it doesn't see the car: docs/balance-lab.md); Re, Rn, Rh = the game's own Easy,
// Normal and Hard robots. "+w", "+b", "+k" (smart-robots.mjs only): play for the most wonders, the most Business Points, Skip Turn;
// "+r": Skip Turn only when playing the rest of the game out 48 times both ways, with its own dice, says so (slow);
// "+m": the control, the same thinking but another move instead of a skip.
import * as E from '../../src/engine/engine.ts';
import { robotAction } from '../../src/engine/normal-robot.ts';
import { mapFor } from '../../src/maps/index.ts';
import { bigCountryReward, BUSINESS_PRICE } from '../../src/engine/constants.ts';
import { planAction } from './planner.ts';
import { gzipSync } from 'node:zlib';
import { writeFileSync, renameSync } from 'node:fs';
const { apply, createGame, currentPlayer, finalScore, legalActions } = E as any;
const LAB: any = { E: { accuracy: 'easy', depth: 1 }, N: { accuracy: 'normal', depth: 1 }, H: { accuracy: 'hard', depth: 1 },
  N2: { accuracy: 'normal', depth: 2 }, H3: { accuracy: 'hard', depth: 3 }, H4: { accuracy: 'hard', depth: 4 }, P4: { accuracy: 'normal', depth: 4 } };
const REAL: any = { Re: 'easy', Rn: 'normal', Rh: 'hard' };
import * as PL from '../../src/engine/planner.ts';
const SM = (PL as any).smart;
const job = JSON.parse(process.argv[2]);
const map: any = mapFor(job.turns);
const COL = ['red', 'blue', 'green', 'yellow'];
const areaOf = new Map<string, any>(map.areas.map((a: any) => [a.id, a]));
const wonders = new Set(map.areas.filter((a: any) => a.wonder).map((a: any) => a.id));
const biz = (s: any, seat: number) => s.businesses.reduce((n: number, b: any) => n + (b.owner === seat ? (BUSINESS_PRICE as any)[b.kind] : 0), 0);
const acc = (d: string) => REAL[d.split('+')[0]] ?? LAB[d].accuracy;

const MOVES = ['walk', 'board', 'quiz', 'hitchhike'];
const real = (d: string) => REAL[d.split('+')[0]];
// "r": Skip Turn by playing the rest of the game out both ways (same dice for both, never the game's own dice).
let rolls = 0;
function rollout(s: any, first: any, seat: number, seed: number, lvl: any): number {
  let x = apply({ ...s, rng: seed | 0 }, map, first), rs = seed ^ 0x1234567, n = 0; rolls++;
  while (x.phase !== 'finished') { const p = x.offer ? x.players[x.offer.to] : currentPlayer(x); let a: any; [a, rs] = robotAction(x, map, rs, lvl(p)); x = apply(x, map, a); if (++n > 20000) throw new Error('rollout'); }
  const f = x.players.map((p: any) => finalScore(x, p)), o = Math.max(...f.filter((_: any, i: number) => i !== seat));
  return (x.result.winners.length === 1 && x.result.winners[0] === seat ? 1 : 0) + 0.02 * Math.max(-10, Math.min(10, f[seat] - o));
}
function betterToSkip(s: any, a: any, seat: number, key: number, lvl: any): boolean {
  if (!MOVES.includes(a.type) || !(E as any).skipBlock || (E as any).skipBlock(s, map) !== null) return false;
  const me = s.players[seat]; SM.w = SM.b = SM.k = false;
  if (a.type !== 'walk') { if ((PL as any).blockValue(s, map, me) < 0.3) return false; }
  else { const after = apply(s, map, a); if ((PL as any).blockValue(s, map, me) < 0.3 && after.players[seat].points > me.points) return false; }
  let n = 0, sum = 0, sq = 0;
  for (const stage of [12, 36]) { for (let i = 0; i < stage; i++) { const sd = Math.imul(key + 7919 * (n + 1), 2654435761) | 0; const d = rollout(s, { type: 'skip' }, seat, sd, lvl) - rollout(s, a, seat, sd, lvl); n++; sum += d; sq += d * d; }
    const m = sum / n, e = Math.sqrt(Math.max(1e-9, sq / n - m * m) / n); if (m <= (stage === 12 ? 0 : 1.3 * e)) return false; }
  return true;
}
// "m" (control): at the same moments, with the same thinking, choose another move instead of a skip.
function betterMove(s: any, a: any, seat: number, key: number, lvl: any): any {
  if (!MOVES.includes(a.type) || (E as any).skipBlock(s, map) !== null) return null;
  const me = s.players[seat]; SM.w = SM.b = SM.k = false; const bv = (PL as any).blockValue(s, map, me);
  if (a.type !== 'walk') { if (bv < 0.3) return null; } else { const after = apply(s, map, a); if (bv < 0.3 && after.players[seat].points > me.points) return null; }
  const alts = legalActions(s, map).filter((x: any) => MOVES.includes(x.type) && JSON.stringify(x) !== JSON.stringify(a)); if (!alts.length) return null;
  const sd = (i: number) => Math.imul(key + 7919 * (i + 1), 2654435761) | 0; const A: number[] = []; const ra = (i: number) => A[i] ??= rollout(s, a, seat, sd(i), lvl);
  let top: any = null, tm = 0;
  for (const x of alts) { let m = 0; for (let i = 0; i < 12; i++) m += rollout(s, x, seat, sd(i), lvl) - ra(i); if (m / 12 > tm) { tm = m / 12; top = x; } }
  if (!top) return null; let n = 0, sum = 0, sq = 0; for (let i = 12; i < 60; i++) { const d = rollout(s, top, seat, sd(i), lvl) - ra(i); n++; sum += d; sq += d * d; }
  const m = sum / n, e = Math.sqrt(Math.max(1e-9, sq / n - m * m) / n); return m > 1.3 * e ? top : null;
}
function sole(sc: number[]): number | null { const b = Math.max(...sc); return sc.filter((x) => x === b).length === 1 ? sc.indexOf(b) : null; }

function play(seed: number) {
  const n = job.players;
  const base = (seat: number) => (seat === 0 && job.seat0 ? job.seat0 : job.driver);
  const drv = (p: any) => (p.profile === 'krisann' && job.ka ? job.ka : base(p.seat));
  let s = createGame({ seats: Array.from({ length: n }, (_, i) => ({ kind: i === 0 ? 'human' : 'robot', colour: COL[i], level: acc(base(i)) })), seed }, map);
  let rs = seed ^ 0x5bd1e995, steps = 0;
  const R = Array.from({ length: n }, () => ({ src: {} as any, t: { n: 0, zero: 0, blk: 0, lost: 0, trip: 0, quiz: 0, visa: 0, walk0: 0, skip: 0, sk: 0 } as any, lead: 0, tie: 0, paid: 0, free: 0, hh: 0, near5: 0 }));
  const add = (seat: number, k: string, v: number) => { if (v) R[seat].src[k] = (R[seat].src[k] ?? 0) + v; };
  let key = '', tSeat = -1, tStart = 0, tDull = false, why = '';
  let lastRound = 0, lead: number | null = null, changes = 0, late = 0; let at5: number[] | null = null;
  const close = () => {
    if (tSeat < 0) return;
    const t = R[tSeat].t; t.n++;
    if (tDull || finalScore(s, s.players[tSeat]) <= tStart) { t.zero++; t[why || 'walk0']++; }
  };
  while (s.phase !== 'finished') {
    if (s.phase === 'play' && !s.offer) {
      const k = `${s.round}:${s.current}`;
      if (k !== key) {
        close();
        key = k; tSeat = currentPlayer(s).seat; tStart = finalScore(s, currentPlayer(s)); tDull = false; why = '';
        if (s.round !== lastRound) {
          const sc = s.players.map((p: any) => finalScore(s, p));
          const now = sole(sc);
          if (lastRound > 0 && now !== null && lead !== null && now !== lead) { changes++; if (s.round > s.totalRounds - 5) late++; }
          if (now !== null) lead = now;
          if (lastRound > 0) { const b = Math.max(...sc); sc.forEach((x: number, i: number) => { if (x === b) (now === null ? R[i].tie++ : R[i].lead++); }); }
          if (s.round === s.totalRounds - 4) at5 = sc;
          lastRound = s.round;
        }
      }
    }
    const actor = s.offer ? s.players[s.offer.to] : currentPlayer(s);
    const d = drv(actor);
    let a: any;
    if (s.phase === 'chooseProfile' && actor.seat === 0) {
      const o = legalActions(s, map); a = o[Math.floor((((seed * 2654435761) >>> 0) / 2 ** 32) * o.length)];
    } else if (REAL[d.split('+')[0]]) { const f = d.split('+')[1] ?? ''; if (SM) { SM.w = f.includes('w'); SM.b = f.includes('b'); SM.k = f.includes('k'); } else if (f) throw new Error('no smart robots here'); [a, rs] = robotAction(s, map, rs, REAL[d.split('+')[0]]); if (f.includes('r') && s.phase === 'play' && !s.offer) { if (betterToSkip(s, a, actor.seat, seed * 131 + steps, (p: any) => real(drv(p)))) a = { type: 'skip' }; } if (f.includes('m') && s.phase === 'play' && !s.offer) { const x = betterMove(s, a, actor.seat, seed * 131 + steps, (p: any) => real(drv(p))); if (x) { a = x; R[actor.seat].t.sk++; } } }
    else [a, rs] = s.offer ? robotAction(s, map, rs, LAB[d].accuracy) : planAction(s, map, rs, LAB[d]);
    if (a.type === 'blocked' || a.type === 'lostTurn') tDull = true;
    const me0 = actor.seat, before = s, was = s.players[me0];
    if (a.type === 'skip') { why = 'skip'; R[me0].t.sk = (R[me0].t.sk ?? 0) + 1; } else if (a.type === 'blocked') why = 'blk'; else if (a.type === 'lostTurn') why = 'lost';
    else if (a.type === 'travel' || a.type === 'board' || a.type === 'hitchhike') why = 'trip';
    else if (a.type === 'answer') why = a.choice === s.quiz.question.correct ? 'trip' : 'quiz';
    if (a.type === 'board') R[me0].paid++; else if (a.type === 'quiz') R[me0].free++; else if (a.type === 'hitchhike') R[me0].hh++;
    s = apply(s, map, a);
    if (s.visaTested && !s.visaTested.passed) why = 'visa';
    // Where every point came from (or went).
    const know = s.players.map(() => 0);
    const put = (seat: number, k: string, v: number) => { add(seat, k, v); know[seat] += v; };
    for (const p of s.payments) {
      put(p.from, p.reason + '-', -p.amount); if (p.to !== null) put(p.to, p.reason + '+', p.amount);
    }
    for (const c of s.drawn) put(c.seat, c.change > 0 ? 'card+' : 'card-', c.change);
    if (s.challenged) put(s.challenged.seat, 'chal', s.challenged.change);
    for (const r of s.rewards) put(r.seat, r.kind === 'continent' ? 'whole' : r.kind, r.points);
    const now = s.players[me0];
    if (a.type === 'chooseStart') put(me0, 'welcome', now.points - know[me0]);
    else {
      const newBig = now.bigCountries.length > was.bigCountries.length ? now.bigCountries[now.bigCountries.length - 1] : null;
      const newArea = now.visitedAreas.length > was.visitedAreas.length ? now.visitedAreas[now.visitedAreas.length - 1] : null;
      if (newBig) { const parts = map.areas.filter((x: any) => x.bigCountry === newBig).length; const std = parts >= 3 ? 5 : 3; put(me0, 'big', std); put(me0, 'big3', (bigCountryReward as any)(now.profile, parts) - std); }
      else if (newArea) { const ar = areaOf.get(newArea); if (!ar.bigCountry || was.bigCountries.includes(ar.bigCountry)) put(me0, 'area', 1); if (ar.wonder) put(me0, 'wonder', 1); }
      if (now.visitedContinents.length > was.visitedContinents.length) { put(me0, 'cont', 2); if (now.profile === 'backpacker' && now.visitedContinents.length === 3) put(me0, 'bp7', 7); }
    }
    s.players.forEach((p: any, i: number) => { const rest = p.points - before.players[i].points - know[i]; if (rest) add(i, p.profile === 'nomad' && rest > 0 ? 'nomad' : 'floor', rest); });
    if (++steps > 20000) throw new Error('never ends');
  }
  close();
  const fin = s.players.map((p: any) => finalScore(s, p));
  const win = s.result.winners.length === 1 ? s.result.winners[0] : null;
  const sorted = [...fin].sort((x, y) => y - x);
  const mw = (E as any).mostWondersBonus;
  return { g: seed, ch: changes, late, m: sorted[0] - sorted[1], p: s.players.map((p: any, i: number) => {
    const b = biz(s, i), w = mw ? mw(s.players, s.businesses, i) : 0;
    return { f: p.profile, o: s.turnOrder.indexOf(i), s: fin[i], w: win === i ? 1 : 0, b, bw: w, bb: fin[i] - p.points - b - w, a5: at5 ? at5[i] : null,
      ar: p.visitedAreas.length, co: p.visitedContinents.length, wo: p.visitedAreas.filter((x: string) => wonders.has(x)).length, bg: p.bigCountries.length, ...R[i] };
  }) };
}
const lines: string[] = [];
for (let g = job.start; g < job.start + job.games; g++) lines.push(JSON.stringify(play(g * 7919 + 3)));
writeFileSync(job.out + '.tmp', gzipSync(lines.join('\n') + '\n')); renameSync(job.out + '.tmp', job.out);
