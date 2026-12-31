import { areaById } from './map.ts';
import { randomInt } from './rng.ts';
import { CHALLENGES } from '../challenges/challenges.ts';
import type { Fact } from '../facts/types.ts';
import type { Area, Challenge, GameMap, Player, QuizQuestion } from './types.ts';

// Questions for the airline quiz and the citizenship test: from the area's facts (task C),
// or, for an area without facts (the test maps), placeholder questions made from the map data.

interface Draft {
  text: string;
  // Any of these is a right answer; one of them is used.
  right: string[];
  wrong: string[];
}

function pick<T>(seed: number, list: readonly T[]): [T, number] {
  const [i, next] = randomInt(seed, list.length);
  return [list[i], next];
}

function continentDraft(map: GameMap, area: Area): Draft | null {
  const wrong = [...new Set(map.areas.map((a) => a.continent))].filter((c) => c !== area.continent);
  return { text: `Which continent is ${area.name} in?`, right: [area.continent], wrong };
}

function neighbourDraft(map: GameMap, area: Area): Draft | null {
  if (area.neighbours.length === 0) return null;
  const wrong = map.areas
    .filter((a) => a.id !== area.id && !area.neighbours.includes(a.id))
    .map((a) => a.name);
  const right = area.neighbours.map((id) => areaById(map, id).name);
  return { text: `Which area borders ${area.name}?`, right, wrong };
}

function countryDraft(map: GameMap, area: Area): Draft | null {
  // Skip countries already named in the area name (too easy).
  const own = (area.countries ?? []).filter((c) => !area.name.toLowerCase().includes(c.toLowerCase()));
  if (own.length === 0) return null;
  // Never a country of this area as the wrong answer (big countries have several parts).
  const wrong = map.areas.filter((a) => a.id !== area.id).flatMap((a) => a.countries ?? [])
    .filter((c) => !(area.countries ?? []).includes(c));
  return { text: `Which country is part of ${area.name}?`, right: own, wrong };
}

// ---------- the rotation (version 2.0, step 2.1) ----------

// A fact's id in the rotation: a short hash of its question and right answer, so the same fact
// keeps its id on both maps.
export function factId(fact: Fact): string {
  let h = 0x811c9dc5;
  for (const ch of `${fact.question}|${fact.right}`) h = Math.imul(h ^ ch.codePointAt(0)!, 0x01000193);
  return `f${(h >>> 0).toString(36)}`;
}

// Draw `count` different ids from `pool`, each one evenly among those the player hasn't seen
// (no place in the list is favoured). When the pool is used up it starts again: its ids leave
// the seen list, except the ones just drawn and the last one asked, so a question never comes
// straight back. Returns the ids, the new seen list (oldest first) and the next seed.
export function drawFresh(pool: readonly string[], seen: readonly string[], count: number, seed: number): [string[], string[], number] {
  const ids = [...new Set(pool)];
  let kept = [...seen];
  const picked: string[] = [];
  let rng = seed;
  for (let k = 0; k < Math.min(count, ids.length); k++) {
    let fresh = ids.filter((id) => !kept.includes(id) && !picked.includes(id));
    if (fresh.length === 0) {
      const inPool = new Set(ids);
      const last = [...kept].reverse().find((id) => inPool.has(id));
      kept = kept.filter((id) => !inPool.has(id));
      fresh = ids.filter((id) => !picked.includes(id) && id !== last);
      if (fresh.length === 0) fresh = ids.filter((id) => !picked.includes(id));
    }
    let i: number;
    [i, rng] = randomInt(rng, fresh.length);
    picked.push(fresh[i]);
  }
  return [picked, [...kept.filter((id) => !picked.includes(id)), ...picked], rng];
}

// The challenges about the countries of an area (step 2.1: they join the airline-quiz pool).
export function areaChallenges(area: Area): Challenge[] {
  const countries = new Set(area.countries ?? []);
  return CHALLENGES.filter((c) => countries.has(c.country));
}

// Airline quiz: 1 question in AIRLINE_CHALLENGE_ONE_IN is a challenge about the destination's
// countries, the others are its facts (step 2.3, owner: geography fairly represented, not dominating;
// measured with scripts/geo-count.ts). Each in the player's rotation (`me.seen` is updated).
export const AIRLINE_CHALLENGE_ONE_IN = 10;

export function makeQuestion(map: GameMap, to: string, seed: number, me?: Player): [QuizQuestion, number] {
  const facts = map.facts?.[to] ?? [];
  if (facts.length === 0) return placeholderQuestion(map, to, seed);
  const challenges = areaChallenges(areaById(map, to));
  const [roll, seed2] = randomInt(seed, AIRLINE_CHALLENGE_ONE_IN);
  const pool = challenges.length > 0 && roll === 0 ? challenges.map((c) => c.id) : facts.map(factId);
  const [[id], seen, rng] = drawFresh(pool, me?.seen ?? [], 1, seed2);
  if (me) me.seen = seen;
  const challenge = challenges.find((c) => c.id === id);
  if (challenge) {
    const q: QuizQuestion = { text: challenge.question, options: [...challenge.options], correct: challenge.correct, id };
    if (challenge.flag) q.flag = challenge.flag;
    return [q, rng];
  }
  return factQuestion(facts.find((f) => factId(f) === id)!, rng);
}

// Step 2.12c (owner, 2026-11-25): the visa test also asks the challenges about the area's countries, so it repeats
// less. Owner's choice A (measured with scripts/geo-count.ts): capital, neighbour and money only, so geography stays
// within 35–40% of the questions asked (all 5 types: 42%); never flags (a study line can't show the flag). Each one is
// read first as a study line made from its answer. challengeStudyLine also covers continent and bigger.
export const VISA_CHALLENGE_TYPES: readonly Challenge['type'][] = ['capital', 'neighbour', 'currency'];

// Country names that take "the" (as the other challenges write them: "the Netherlands"); the "bigger" options don't.
let THE: Set<string> | null = null;
export function withThe(country: string): string {
  THE ??= new Set(CHALLENGES.flatMap((c) => (c.question.includes(`the ${c.country}?`) || c.question.includes(`the ${c.country} use?`) ? [c.country] : [])));
  return THE.has(country) ? `the ${country}` : country;
}

// The study line of a challenge, from its question and right answer ("The capital of Spain is Madrid.").
export function challengeStudyLine(c: Challenge): string {
  const right = c.options[c.correct];
  const wrong = c.options[1 - c.correct];
  const about = (prefix: string) => c.question.slice(prefix.length, -1);
  const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
  // A money name is a common noun ("the euro"), unless it starts with a country's name ("the Canadian dollar", "the CFA franc").
  const money = (x: string) => (!x.includes(' ') || x.startsWith('Convertible') ? x.charAt(0).toLowerCase() + x.slice(1) : x);
  switch (c.type) {
    case 'capital': return `The capital of ${about('What is the capital of ')} is ${right}${right.endsWith('.') ? '' : '.'}`;
    case 'continent': return `${cap(about('Where is '))} is in ${right}.`;
    case 'neighbour': return `${cap(about('Which country borders '))} borders ${withThe(right)}.`;
    case 'bigger': return `${cap(withThe(right))} is bigger than ${withThe(wrong)}.`;
    case 'currency': return `The money of ${about('What money does ').replace(/ use$/, '')} is the ${money(right)}.`;
    default: throw new Error(`no study line for a ${c.type} challenge`);
  }
}

// One thing the visa test can ask: a fact or a challenge, with its study line.
interface ExamItem { id: string; text: string; ask: (seed: number) => [QuizQuestion, number] }

function examItems(map: GameMap, areaId: string): ExamItem[] {
  // The area's facts plus its test-only geography facts (step 2.3), then the challenges (step 2.12c). Owner (step
  // 2.13): a part of a big country asks about the whole country (the visa is for all its parts), this part first.
  const area = map.areas.find((a) => a.id === areaId);
  const parts = area?.bigCountry ? [area, ...map.areas.filter((a) => a.bigCountry === area.bigCountry && a.id !== areaId)] : [];
  const ids = parts.length ? parts.map((a) => a.id) : [areaId];
  const facts = ids.flatMap((id) => [...(map.facts?.[id] ?? []), ...(map.examFacts?.[id] ?? [])]);
  const challenges = (parts.length ? parts : area ? [area] : []).flatMap((a) => areaChallenges(a))
    .filter((c, i, list) => VISA_CHALLENGE_TYPES.includes(c.type) && list.findIndex((x) => x.id === c.id) === i);
  return [
    ...facts.map((fact) => ({ id: factId(fact), text: fact.text, ask: (seed: number) => factQuestion(fact, seed) })),
    ...challenges.map((c) => ({
      id: c.id,
      text: challengeStudyLine(c),
      ask: (seed: number): [QuizQuestion, number] => [{ text: c.question, options: [...c.options], correct: c.correct, id: c.id }, seed],
    })),
  ].filter((x, i, list) => list.findIndex((y) => y.id === x.id) === i);
}

// A study line the player has read in a visa notebook, kept in the same memory as the questions (owner, step 2.13).
const READ = 'read:';

// The visa test (citizenship test before step 2.6): `studied` lines of the area to read, then `count` questions
// about `count` of them. The questions come from the player's rotation (step 2.1, `me.seen` is updated). Owner (step
// 2.13): the other study lines rotate too, the lines least recently read first (marked `read:` in `me.seen`, so they
// are kept on the device across games), and every line shown counts as read. The study lines keep the area's own
// order (facts, then challenges), so they don't show which ones are asked. An area with nothing to ask (the test maps)
// gets placeholder questions, each with its answer as the study line.
export function makeExam(map: GameMap, areaId: string, count: number, studied: number, seed: number, me?: Player): [{ questions: QuizQuestion[]; study: string[] }, number] {
  const all = examItems(map, areaId);
  const ids = all.map((x) => x.id);
  let [asked, seen, rng] = drawFresh(ids, me?.seen ?? [], Math.min(count, studied), seed);
  const picked = asked.map((id) => ids.indexOf(id));
  const need = Math.min(studied, all.length) - picked.length;
  if (need > 0) {
    let extra: string[];
    [extra, seen, rng] = drawFresh(ids.filter((id) => !asked.includes(id)).map((id) => READ + id), seen, need, rng);
    picked.push(...extra.map((r) => ids.indexOf(r.slice(READ.length))));
  }
  // The asked lines are read too: they go to the end of the reading memory.
  const readAsked = asked.map((id) => READ + id);
  seen = [...seen.filter((id) => !readAsked.includes(id)), ...readAsked];
  if (me) me.seen = seen;
  const questions: QuizQuestion[] = [];
  const study: string[] = [];
  for (let k = 0; k < count; k++) {
    let q: QuizQuestion;
    if (k < asked.length) {
      [q, rng] = all[picked[k]].ask(rng);
    } else {
      [q, rng] = placeholderQuestion(map, areaId, rng);
      study.push(`${q.text} ${q.options[q.correct]}.`);
    }
    questions.push(q);
  }
  study.unshift(...[...picked].sort((a, b) => a - b).map((i) => all[i].text));
  return [{ questions, study }, rng];
}

function factQuestion(fact: Fact, seed: number): [QuizQuestion, number] {
  const [correct, rng] = randomInt(seed, 2);
  const options: [string, string] = correct === 0 ? [fact.right, fact.wrong] : [fact.wrong, fact.right];
  return [{ text: fact.question, options, correct: correct as 0 | 1, id: factId(fact) }, rng];
}

export function placeholderQuestion(map: GameMap, to: string, seed: number): [QuizQuestion, number] {
  const area = areaById(map, to);
  const drafts = [continentDraft, neighbourDraft, countryDraft]
    .map((make) => make(map, area))
    .filter((d): d is Draft => d !== null && d.wrong.length > 0);

  let [draft, rng] = pick(seed, drafts);
  let right: string;
  [right, rng] = pick(rng, draft.right);
  let wrong: string;
  [wrong, rng] = pick(rng, draft.wrong);
  let correct: number;
  [correct, rng] = randomInt(rng, 2);
  const options: [string, string] = correct === 0 ? [right, wrong] : [wrong, right];
  return [{ text: draft.text, options, correct: correct as 0 | 1 }, rng];
}
