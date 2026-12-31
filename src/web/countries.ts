// Flags and capitals for the area details (task 14 B1), read from the challenge data
// (mledoze/countries, ODbL 1.0; flags from flag-icons, MIT). Nothing new is downloaded.

import { CHALLENGES } from '../challenges/challenges.ts';
import { withThe } from '../engine/quiz.ts';
import type { Challenge } from '../engine/types.ts';

const flagCode = new Map<string, string>();
const capitals = new Map<string, string>();
for (const c of CHALLENGES) {
  const answer = c.options[c.correct];
  if (c.type === 'flag' && c.flag) flagCode.set(answer, c.flag);
  if (c.type === 'capital') {
    const m = /^What is the capital of (?:the )?(.+)\?$/.exec(c.question);
    if (m) capitals.set(m[1], answer);
  }
}

// Capitals the challenges leave out (the name gives the answer away, or there is more than one); shown only, never asked.
const MORE_CAPITALS: Record<string, string> = {
  Andorra: 'Andorra la Vella', Bolivia: 'Sucre (government in La Paz)', Djibouti: 'Djibouti', Guatemala: 'Guatemala City', Kuwait: 'Kuwait City',
  Luxembourg: 'Luxembourg', Mexico: 'Mexico City', Monaco: 'Monaco', Panama: 'Panama City', 'San Marino': 'City of San Marino', Singapore: 'Singapore',
  'South Africa': 'Pretoria, Cape Town and Bloemfontein', 'Vatican City': 'Vatican City',
};
for (const [country, name] of Object.entries(MORE_CAPITALS)) if (!capitals.has(country)) capitals.set(country, name);

export const countryFlag = (country: string): string | undefined => flagCode.get(country);
export const countryCapital = (country: string): string | undefined => capitals.get(country);

// The country a fact is about, for its flag in "What I learned": the first one it names that has a flag ("South Sudan", not
// "Sudan"), or the area's only one ('' if neither).
export function factCountry(countries: readonly string[], text: string): string {
  const at = (c: string) => text.indexOf(c);
  const named = countries.filter((c) => at(c) >= 0 && flagCode.has(c)).sort((a, b) => at(a) - at(b) || b.length - a.length);
  return named[0] ?? (countries.length === 1 ? countries[0] : '');
}
// The country the line after a challenge is about: the one asked about for a capital, else the right answer.
export const challengeCountry = (c: Challenge): string => (c.type === 'capital' ? c.country : c.options[c.correct]);
// A line that teaches something after a challenge answer.
export function challengeFact(c: Challenge): string {
  const right = c.options[c.correct];
  const cap = countryCapital(right);
  if (c.type === 'flag') return `This is the flag of ${withThe(right)}.${cap ? ` Its capital is ${cap}.` : ''}`;
  if (c.type === 'capital') return `${right} is the capital of ${withThe(c.country)}.`;
  return cap ? `${right}: its capital is ${cap}.` : '';
}

// The wonder in each wonder area. Draft names, to be checked by the owner.
export const WONDER_NAME: Record<string, string> = {
  italy: 'the Colosseum',
  india: 'the Taj Mahal',
  japan: 'Mount Fuji',
  egypt: 'the Pyramids of Giza',
  mexico: 'Chichén Itzá',
  'peru-bolivia': 'Machu Picchu',
  'new-zealand': 'Milford Sound',
  // The 50-turn map (task M4, owner-approved names).
  greece: 'the Parthenon',
  jordan: 'Petra',
  'cambodia-laos-vietnam': 'Angkor Wat',
  tanzania: 'Mount Kilimanjaro',
  peru: 'Machu Picchu',
  // The 100-turn map (step 2.12 J5): Angkor Wat's area is Cambodia alone.
  cambodia: 'Angkor Wat',
};

// Where each wonder is, under its name on the wonder poster (task M6).
export const WONDER_PLACE: Record<string, string> = {
  italy: 'Rome · Italy',
  india: 'Agra · India',
  japan: 'Honshu · Japan',
  egypt: 'Giza · Egypt',
  mexico: 'Yucatán · Mexico',
  'peru-bolivia': 'Cusco · Peru',
  'new-zealand': 'Fiordland · New Zealand',
  greece: 'Athens · Greece',
  jordan: 'Wadi Musa · Jordan',
  'cambodia-laos-vietnam': 'Siem Reap · Cambodia',
  tanzania: 'Kilimanjaro · Tanzania',
  peru: 'Cusco · Peru',
  cambodia: 'Siem Reap · Cambodia',
};

// What each wonder is, when it was built or formed, and its story, on the wonder poster (owner-approved texts, 2026-12-25;
// sources in docs/engine.md, "Wonder stories").
const MACHU_PICCHU = 'An Inca town high in the Andes, built around 1450 for the emperor Pachacuti. The stones of its main walls fit so tightly that they need no mortar. The Incas left it in the 1500s.';
const ANGKOR_WAT = 'A huge temple, built by the Khmer king Suryavarman II from about 1116 to 1150. First it honored the Hindu god Vishnu; later it became Buddhist. Its towers stand for the home of the gods.';
export const WONDER_STORY: Record<string, string> = {
  italy: 'A giant arena, opened in AD 80 after about 10 years of work. About 50,000 people could watch shows and gladiators here. A huge cloth roof, held by ropes, gave them shade.',
  india: 'A white marble tomb, built from about 1632 to 1648. Emperor Shah Jahan was heartbroken when his wife, Mumtaz Mahal, died, and he built it in her memory.',
  japan: 'A volcano and Japan’s highest mountain. Today’s cone began to grow about 10,000 years ago, and it last erupted in 1707. People climb it as a sacred mountain, and artists love to paint it.',
  egypt: 'Tombs of the kings of Egypt, built about 4,500 years ago. The biggest, for King Khufu, was 147 meters high and stayed the tallest building in the world for about 3,800 years.',
  mexico: 'A great Maya city. Its step pyramid, about 1,000 years old, honors the snake god Kukulkan. Around the equinoxes, in March and September, evening shadows look like a snake sliding down the stairs.',
  'peru-bolivia': MACHU_PICCHU,
  'new-zealand': 'A deep inlet of the sea, carved by glaciers over the last 2 million years. In Māori legend, Tū-te-raki-whānoa cut its cliffs with his adze, and it was his best work.',
  greece: 'A marble temple for the goddess Athena, built from 447 to 432 BC. Inside stood a statue of her about 12 meters tall, covered in gold and ivory. The statue is lost today.',
  jordan: 'A city carved into pink cliffs by the Nabataeans, more than 2,000 years ago. Camel caravans brought incense and spices, and channels cut in the rock carried water to the desert city.',
  'cambodia-laos-vietnam': ANGKOR_WAT,
  tanzania: 'Africa’s highest mountain, made of three volcanoes that began to form over 2 million years ago. Climbers first reached the top in 1889. It is near the equator, but has ice on top.',
  peru: MACHU_PICCHU,
  cambodia: ANGKOR_WAT,
};

// The 50-turn Peru shows the Machu Picchu drawing of the 30-turn Peru & Bolivia (task M4); the 100-turn
// Cambodia shows the Angkor Wat drawing of the 50-turn Cambodia, Laos & Vietnam (step 2.12 J5).
export const WONDER_ART: Record<string, string> = { peru: 'peru-bolivia', cambodia: 'cambodia-laos-vietnam' };

// The surprise's fact (owner, M5; a safer figure than "150,000 species", which varies by source).
export const SURPRISE_FACT: Record<string, string> = {
  madagascar: 'About 9 in 10 of its plants and animals live nowhere else on Earth.',
};
