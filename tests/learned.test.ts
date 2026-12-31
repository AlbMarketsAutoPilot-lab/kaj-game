import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHALLENGES } from '../src/challenges/challenges.ts';
import { challengeCountry, challengeFact, countryFlag, factCountry } from '../src/web/countries.ts';

// "What I learned": the flag beside each fact (testers, 2026-12-31: a flag fact showed the lamp).
test('every challenge has the flag of its country, and a flag challenge has the flag asked', () => {
  for (const c of CHALLENGES) {
    if (c.type === 'continent' || c.type === 'currency') continue; // no line in "What I learned"
    const flag = countryFlag(challengeCountry(c));
    assert.ok(flag, c.id);
    if (c.type === 'flag') assert.equal(flag, c.flag, c.id);
  }
});

test('a fact has the flag of the first country it names', () => {
  assert.equal(factCountry(['Sudan', 'South Sudan'], 'Juba is the capital of South Sudan.'), 'South Sudan');
  assert.equal(factCountry(['Guinea', 'Guinea-Bissau'], 'Hippos swim in the islands of Guinea-Bissau.'), 'Guinea-Bissau');
  assert.equal(factCountry(['Spain', 'Andorra'], 'Andorra is a small country between Spain and France.'), 'Andorra');
  assert.equal(factCountry(['Denmark', 'Greenland'], 'Greenland is part of the Kingdom of Denmark.'), 'Denmark');
  assert.equal(factCountry(['Japan'], 'Sumo is a very old style of wrestling.'), 'Japan');
  assert.equal(factCountry(['Spain', 'Portugal'], 'The Alhambra is a palace.'), '');
});

test('the line after a challenge says "the" where the country needs it', () => {
  const line = (id: string) => challengeFact(CHALLENGES.find((c) => c.id === id)!);
  assert.equal(line('flag-nld'), 'This is the flag of the Netherlands. Its capital is Amsterdam.');
  assert.equal(line('capital-phl'), 'Manila is the capital of the Philippines.');
  assert.equal(line('capital-esp'), 'Madrid is the capital of Spain.');
  assert.equal(line('flag-isr'), 'This is the flag of Israel. Its capital is Jerusalem.');
});
