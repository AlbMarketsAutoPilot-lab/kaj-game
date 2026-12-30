# Language audit (Part B, number 1)

Only grammar, spelling, punctuation and phrase formation. The facts themselves are not checked (the owner did that).
Nothing here is changed in the game until the owner approves it.

**Batch 1 and US English: approved and done (owner, 2026-12-30).** The tables of batch 1 show the old text and the approved text
(before US spelling). **Batches 2 and 3: approved and done (owner, 2026-12-30).** Number 1 is finished.

## Progress

| Batch | Files | Read | Found |
|---|---|---|---|
| 1 | `src/facts` (all 1,685 facts and questions, every line) | done, fixed | 36 + 1 group |
| 2 | `src/challenges/challenges.ts` (995 questions: every question sentence and every answer word) | done, fixed | 5 |
| 3 | `src/cards`, wonder stories in `src/web/countries.ts`, `src/web/postcards.ts` | done, fixed | 7 |

In `src/facts`, `tags.ts`, `sort50.ts` and `sort100.ts` hold no text that players see, so they are not part of this check.

**Before fixing:** a fact's id is made from its question and right answer (`factId`). When one of these two changes, its
line in `src/facts/tags.ts` needs the new id. Saved games keep working, but a player may see that question once more.

## Batch 1: clear mistakes or confusing sentences (medium)

| File and line | Now | Proposed | Why |
|---|---|---|---|
| batch3.ts:33 | Confucius was a Chinese teacher, about 2,500 years ago, whose ideas about respect and family are still followed. | Confucius was a Chinese teacher who lived about 2,500 years ago. His ideas about respect and family are still followed. | broken word order |
| batch3.ts:102 | Timor-Leste became independent in 2002, one of the newest countries in the world. | Timor-Leste became independent in 2002 and is one of the newest countries in the world. | the second part has no verb |
| batch3.ts:8 | the highest and largest high plateau on Earth | the highest and largest plateau on Earth | "high" twice |
| batch2.ts:84 | one of the oldest cities in the world where people have always lived | one of the oldest cities in the world where people have lived without a break | "always lived" is unclear |
| batch2.ts:155 | Bhutan measures how well its country is doing | Bhutan measures how well the country is doing | a country does not have a country |
| batch4.ts:86 | In 1885, the last spike of Canada's first railway across the country was hammered in, in British Columbia. | In 1885, in British Columbia, the last spike of Canada's first railway across the country was hammered in. | "in, in" |
| geo-exam.ts:51 | a volcano eruption | a volcanic eruption | wrong form (right answer) |
| geo-exam.ts:159 | About 70% of the Korean Peninsula is mountains. | About 70% of the Korean Peninsula is covered by mountains. | land "is" not mountains; the question on the same line needs the same change |
| batch1.ts:96 | Which animal does not live in the wild in Iceland? | Which animals do not live in the wild in Iceland? | the answer is plural (Snakes); the wrong answer becomes "Arctic foxes" |
| new50.ts:113 | Romanian comes from Latin, the language of ancient Rome, like Italian and Spanish. | Like Italian and Spanish, Romanian comes from Latin, the language of ancient Rome. | "like" stands beside the wrong word |
| new50.ts:170 | small robots controlled by remote | small robots worked by remote control | incomplete expression |
| new50.ts:414 | Ecuador sells more bananas to other countries than any other country. | Ecuador sells more bananas abroad than any other country. | "other countries … other country" is confusing |
| new100.ts:191 | home to more brown bears than any other country in Europe except Russia | home to more brown bears than the forests of any other country in Europe except Russia | compares forests with a country |
| new100.ts:427 | lies more than 2,300 metres high, one of the highest capitals in Africa | lies more than 2,300 metres high and is one of the highest capitals in Africa | the second part has no verb |
| new100.ts:564 | English is the official language of Belize, the only country in Central America where it is. | Belize is the only country in Central America where English is the official language. | hard to follow |

## Batch 1: small polish (low)

| File and line | Now | Proposed | Why |
|---|---|---|---|
| batch3.ts:114 | one of the best-kept ruins | one of the best-preserved ruins | right word for ruins |
| new50.ts:141 | some of the best-kept ruins | some of the best-preserved ruins | same |
| batch1.ts:144 | that can live 100 years | that can live for 100 years | smoother |
| batch1.ts:134 | Plitvice Lakes in Croatia are 16 lakes | The Plitvice Lakes in Croatia are 16 lakes | "The" is missing, also in the question |
| batch2.ts:108 | saffron, a red spice that is the most expensive spice of all | saffron, a red spice that is the most expensive of all | "spice" twice |
| batch4.ts:97 | 'Maori' | 'Māori' | batch5.ts writes Māori |
| batch4.ts:151 | The White House in Washington, D.C. is | The White House in Washington, D.C., is | second comma after D.C. |
| batch4.ts:158 | The Smithsonian museums in Washington, D.C. are | The Smithsonian museums in Washington, D.C., are | same |
| batch4.ts:172 | The Chicxulub crater in Yucatán | The Chicxulub crater in the Yucatán | line 170 says "The Yucatán" |
| batch5.ts:8 | between the Atlantic and the Pacific Ocean. | between the Atlantic and Pacific Oceans. | two oceans |
| batch5.ts:96 | called the pampas | called the Pampas | geo-exam.ts writes Pampas |
| geo-exam.ts:136 | the Himalaya, the Karakoram | the Himalayas, the Karakoram | Himalayas everywhere else |
| geo-exam.ts:212 | Mount Fogo on Cabo Verde is | Mount Fogo in Cabo Verde is | a country: "in" (question) |
| geo-exam.ts:217 | cross in the sea of the Gulf of Guinea | cross in the Gulf of Guinea | a gulf is sea |
| new50.ts:95 | red brick towers | red-brick towers | hyphen |
| new50.ts:440 | one of the biggest makers of electricity from water in the world | one of the world's biggest makers of electricity from water | "water in the world" |
| new50.ts:441 | on its front and on its back | on the front and on the back | smoother |
| new100.ts:137 | Mărțișor tokens are which colours? | Which colours are mărțișor tokens? | normal question order |
| new100.ts:273 | Flying kites, and kite fighting, are popular | Kite flying and kite fighting are popular | same form for both |
| new100.ts:474 | Some pictures made in the Central African Republic are made from butterfly wings. | Some artists in the Central African Republic make pictures from butterfly wings. | "made" twice |
| new100.ts:475 | stand hundreds of ancient standing stones | there are hundreds of ancient standing stones | "stand … standing"; also in the question |

## Batch 1: one group (low)

River names have a small "river" in some lines ("the Tigris river") and a capital in others ("the Congo River").
Proposed: "River" when it is part of a name. Lines: geo-exam.ts:11, geo-exam.ts:58, geo-exam.ts:63, geo-exam.ts:66, geo-exam.ts:111, geo-exam.ts:128, geo-exam.ts:139, geo-exam.ts:171, new50.ts:229, new100.ts:294, new100.ts:645, new100.ts:689, new100.ts:723, new100.ts:779.

## Batch 2: challenges (fixed)

The questions are made by `scripts/challenges-make.ts` from 10 sentence patterns, so each fix is one place. The pairs of question and
right answer are data, not language: they were not checked.

| File and line | Now | Proposed | How serious |
|---|---|---|---|
| src/engine/quiz.ts:129 | The capital of the United States is Washington D.C.. | one period at the end | medium (visa test note) |
| scripts/challenges-make.ts:35 | What is the capital of Dominican Republic? | What is the capital of the Dominican Republic? (also in the "Where is", "borders" and "money" questions and the visa test notes) | medium |
| src/engine/quiz.ts, visa test notes | Canada borders United States. | Canada borders the United States. (7 notes; found while fixing) | medium |
| scripts/challenges-make.ts | The money of Spain is the Euro. | The money of Spain is the euro. (all money names with a small letter inside this sentence) | low |
| scripts/challenges-make.ts, scripts/card-countries.ts (the data file itself stays as it is) | Washington D.C. | Washington, D.C. (US style) | low |

## Batch 3: cards, wonder stories, postcards (fixed)

The postcards have no text of their own: they show facts from batch 1.

| File and line | Now | Proposed | How serious |
|---|---|---|---|
| src/cards/cards.ts, k6 | Travel Points come from new countries | Travel Points come from new areas | medium (the rule is one point for each new area) |
| src/cards/cards.ts, k5 | Answer correctly 2 of 3 questions about the country | Answer 2 of 3 questions about the country correctly | medium |
| scripts/card-countries.ts:12 | in DR Congo; in Gambia | in the DR Congo; in the Gambia (as in the questions) | medium |
| src/cards/countries.ts | The Euro falls against other currencies. | The euro falls against other currencies. | low |
| src/cards/cards.ts, k7 | On a long trip Kris Ann accepts a challenge! | On a long trip, Kris Ann accepts a challenge! | low |
| src/cards/cards.ts, k2 | gives 1 point more | gives 1 extra point | low |
| src/web/countries.ts, Milford Sound | A deep sea inlet, carved by glaciers | A deep inlet of the sea, carved by glaciers | low ("deep sea" reads as the deep ocean) |

## US English (approved and done, 2026-12-30)

The texts were in British spelling. In `src/facts`, 105 facts have a British spelling and 32 have a British word
(some have both). Where the question or the right answer changes, the tag id changes too.

- **Spelling:** metres, kilometres, colour, favourite, centre, theatre, harbour, neighbour, travelling, traveller,
  jewellery, sulphur, aluminium, civilisation, defence, chilli, tonnes, south-west, and similar.
- **Words:** football, footballer (soccer, soccer player), maize (corn), autumn (fall), rubbish (trash), motorways
  (highways), holiday resorts (vacation resorts), state schools (public schools), poo (poop), a herbal (an herbal),
  furniture shop (furniture store), St (St.).
- **Keep:** names such as Sydney Harbour Bridge; "underground railway" in London (in the USA, "Underground Railroad" is
  something else); metres and kilometres stay the units, only the spelling changes.
- **Also changed:** sweets (candy), beetroot (beets), mobile phones (cell phones), 60 tonnes (60 metric tons), 17 March (March 17), power cut
  (power outage), roadworks (road work), cash machines (ATMs), check-up (checkup), licence (license), the date on the privacy page.
