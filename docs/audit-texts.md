# Texts audit (Part B, number 3)

**Done (owner, 2026-12-30):** lists A, B and C are fixed. Hitchhiking stays as it is (owner's decision); only its button is fixed (see D).
The line numbers are those before the fixes.

**Read:** every line with a text in `src/web/tutorial.ts`, `main.ts`, `passport.ts`, `records.ts`, the visible texts of `web/index.html`, `privacy.html` and
`copyright.html`, the save messages (`src/engine/save.ts`), and the app names and messages for Android and Windows. The texts were taken out of the code by a script and compared with
`docs/rules-now.md` and, where needed, the code. **Not read here:** the store pages (they are not in this repository) and the program code itself (numbers 4 and 5).
Line numbers are of `src/web/main.ts` unless another file is named.

## A. Wrong grammar, or a text that can mislead (medium)

| # | Line | Now | Proposed |
|---|---|---|---|
| A1 | 1176 | The Pyramids of Giza is 2 steps away! | The Pyramids of Giza are 2 steps away! (the other wonders keep "is") |
| A2 | 2074 | You can buy the Guided Tours of …: it costs 1 Travel Point | …: they cost 1 Travel Point |
| A3 | tutorial 380 | choose a home where many players pass! | choose a home where many players pass through! |
| A4 | 2426 | Blocked 2 turns · 3rd blocked turn = go home +2. | You could not move for 2 turns. If it happens a 3rd time, you go home and get +2 Travel Points. |
| A5 | 3308 | Fastest way: … . If nothing blocks your way. | Fastest way, if nothing blocks you: … |
| A6 | 499, 500, 510 | in an area it stands in · it just pays the visa · it pays visas, but gets none | "you" for the player: in an area you stand in · you just pay the visa · you pay visas, but nobody pays you one |
| A7 | 2033 | +2 for a new continent: Asia (your 3 continents so far). | +2 for a new continent: Asia (your 3rd continent). |
| A8 | 1587 | (France is Kris Ann's citizenship) | (Kris Ann is a citizen of France) |
| A9 | 880 | to enter France, your citizenship country! | to enter France, your home country! (for the Business Traveler's 2nd one: where you are a citizen) |
| A10 | 837 | Your boss appreciates you working hard, so he has changed his mind! | Your boss sees how hard you work, and has a new idea! |
| A11 | 1605, 1606 | Your money has run out · Out of money! | You have too few Travel Points (the game has no "money") |
| A12 | tutorial 308 | fly free to Iceland! / What is the capital of France? | fly free to France! (in the game the question is about the destination) |
| A13 | tutorial 347 | On long trips you can play a challenge. | On trips that take a turn, you can play a challenge. (a 1-turn trip has one too) |
| A14 | 1877 | Last try here for X: Attention! If wrong, you pay the 2-point ticket with your points and travel. | Last try here for X! If you are wrong, you pay 2 Travel Points for the ticket and travel. |

## B. Travel Points, Business Points, points

Proposed rule, the same everywhere:

1. **Travel Points:** everything a player pays, has now, wins or loses during the game, when it is a sentence.
2. **Business Points:** only the price of the businesses a player owns.
3. **Points** alone: only the total (Travel + Business), as in the final result, the records and the passport.
4. **Short signs** stay as they are: "+1 point" on the map, "Right +1, wrong −1", news card badges, "2-point visa".

Business Points are used correctly everywhere. These places still say "points" for Travel Points:

| # | Line | Text |
|---|---|---|
| B1 | tutorial 403 | the guide's counter: 💰 17 points |
| B2 | tutorial 241, 332, 340, 343, 345, 366, 367, 373, 379 | Ticket with points · Points also help you travel faster · Use points · you use your points · Points are fast · the points from the tickets · the points go to you · give 2 points · You keep your points |
| B3 | 895 | the final result: 13 travel + 5 from businesses → 13 Travel Points + 5 Business Points |
| B4 | 95, 502, 508, 509, 511 | traveler cards and businesses: Ticket 2 points; pays you 1 point to enter |
| B5 | 719–722, 1970–1974 | after the 3rd wrong answer: the ticket (2 points); not enough points for the ticket |
| B6 | 1496, 1236, 1238 | offers you the airline for 2 points; bought … for 2 points |
| B7 | 1570, 1584 | A challenge needs at least 1 point; entering costs 2 points |
| B8 | 2058, 2246 | In all: +3 points …. You have 8 points. |
| B9 | 2125–2130, 3092, 3133, 3367 | Ticket 2 points; rent a car for 2 points |
| B10 | 2157, 3031, 3061, 3303, 3369 | you can't pay the 2 points fee; for sale, 2 points; With paid tickets (4 points) |

## C. Small polish (low)

| # | Line | Now | Proposed |
|---|---|---|---|
| C1 | 907 | More businesses wins | the player with more businesses wins |
| C2 | 3067, 3359 | the first visit gives +1 point more | the first visit gives +1 extra point |
| C3 | 1620 | No area you can enter — wait this turn | No area is open to you: wait this turn |
| C4 | 1562 | I'm paying you +1 point to work during trips! | I'm paying you 1 point to work during trips! |
| C5 | 3090, 3130 | Airport of France · Car rental of Mexico | Airport in France · Car rental in Mexico |
| C6 | 3329 | France · capital Paris | France · capital: Paris |
| C7 | 881, 1051, 1057–1059, 2074 | "Guided Tours" and "guided tours" | "guided tours" everywhere |
| C8 | tutorial 342 | Answer right | Answer correctly (as in the quiz) |
| C9 | 2157 | the 2 points fee | the 2-point fee |
| C10 | save.ts 33 | from another version of KAJ | from another version of the game |
| C11 | copyright.html | SIL Open Font Licence | SIL Open Font License (its real name) |

## D. Suitable for all ages

Everything is friendly, except one thing: **hitchhiking**.

**The rule now (the Backpacker, in Mexico):** a car stops only if the player arrived there on an even round; it is a secret. This never changes while the player stays, so after
"No luck this time" every later try from the same visit also fails, but the button comes back each turn. That can mislead.

**Owner's decision (2026-12-30): hitchhiking stays.** Fixed: after "No luck this time" the button stays off until the Backpacker leaves Mexico and comes
back. The opinion and the idea below were not used.

**Opinion:** replace it. A children's game should not show getting into a stranger's car as a good idea.
**Proposed: "A free car to return".** The car rental sometimes needs a car taken back to the USA or Canada, and the Backpacker drives it there for free. Same place, same reward (+5), same time;
only the texts and the picture of the hitchhiker change (the game's red car takes its place). No stranger's car.

- Tap the car: "Ask for a free car": "The car rental needs a car taken to USA East. You drive it there for free!" or "No car to return today."
- The secret rule can stay (balance and saved games are not touched). One small fix: after a "no", the button stays off for the rest of that visit.

Places: main.ts 498, 734, 735, 1546, 1567, 1592, 2049, 2075, 2125, 2178–2181, 2958, 3131–3151, 3366; the hitchhiker in `props.ts` and `scenes.ts`.
