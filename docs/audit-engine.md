# Rules and engine audit (Part B, number 4)

**Done (owner, 2026-12-30):** A1, A2, A4 and A5 are fixed, B is agreed (it stays, now written in `rules-now.md`), and C and D are done.
**Open:** A3 and A6 (robots), for the session with the last fairness test: see `docs/work-plan.md`, "For the next fairness test".
Line numbers are of `src/engine/engine.ts` before the fixes, unless another file is named.

**Read line by line:** all 11 files of `src/engine/`, and in `src/maps/`: `index.ts`, `map30.ts`, `map50.ts`, `map100.ts`, `shapes.ts`; `docs/rules-now.md`
and `docs/KAJ-v1-scope.md`. **Not read line by line:** the files made by scripts (`shapes30/50/100.ts`, `centres.ts`, `colours.ts`: only their start),
the texts of the facts, questions and cards (numbers 1 to 3), the older sections of `docs/engine.md`, `docs/KAJ-rules-v7.md`, and the screens (number 5).

**How it was checked**

- A second scorer, written only from `docs/rules-now.md`, checked every move of about 7,650 full games (30, 50 and 100 turns; 2 to 4 players; random
  play, players kept at 0 or 1 point, and robots of all three levels; with Skip Turn; saved and loaded every 10 moves).
- Rare situations were built by hand and played with the real engine.
- 634 games saved by the real older versions (2.0.0, 2.1.0, and the one just before the hitchhiking change) were continued to the end.
- All 276 tests and the type check pass.

## A. Problems

| # | How serious | Where | What is wrong | How it happens in a game | Proposed fix |
|---|---|---|---|---|---|
| A1 | **Medium** | 244 | Skip Turn is possible two turns in a row, or right after a turn lost to a card. | Backpacker in Mexico: skips; next turn tries to hitchhike, no car stops; that failed try counts as a "real move", so Skip Turn works again. Found in the 30, 50 and 100-turn games. | A failed hitchhike no longer clears the "skipped" note. One line. |
| A2 | **Medium** | 911, 959–967 | News cards always name the **first** country of an area. The rule (`rules-now.md` 8, `cards.md`) says the countries take turns. The code counts the cards of the last move only, which is always 0. | 2,739 of 2,739 cards checked: news from the Middle East is always about Syria, from Central America always about Guatemala. 79 countries can never come in the news on the 30-turn map, 67 on the 50, 36 on the 100. | Count the cards of the whole game from the turns each player already has saved. No new saved field; points and card draws stay the same, only the country in the text changes. |
| A3 | **Low to medium** (robots only) | `planner.ts` 39, 50 | Normal and hard robots don't see that the car (from Mexico) and the bus (from Mongolia) give the whole country's points even if they were already in that part (+5 or +3). | A robot walks USA East → Mexico. The car back to USA East would give +5. In 684 games played only by robot players, this offer came on 175 turns, in 146 games: taken 0 times. | The planner counts these points. **This changes how robots play, so fairness must be measured in the lab first.** The lab's copy (`scripts/balance-lab/planner.ts`) has the same gap. |
| A4 | **Very low** | 242 | The count towards "go home +2" (3 turns blocked by money) starts again when the Business Traveler takes the free 2nd citizenship, although that is not a move. A failed hitchhike does the same. | Business Traveler with 0 points, 3rd turn blocked, sees "go home"; takes the citizenship; "go home" is gone and the count is 0. Proven by hand, never met in the games. | Same place and same kind of fix as A1. |
| A5 | **Very low** | 703–711 | A car ticket the player can't pay is not counted as "closed by money" (the comment says tickets are counted). | 4 players: someone with 0 points in Mexico, the three others in all 3 neighboring areas, for 3 turns in a row. Proven by hand, never met in the games. | Leave the rule; correct the comment. |
| A6 | **Very low** (robots only) | `normal-robot.ts` 277–288 | The easy robot counts 0 for the bus or car to a new part of a country it has already finished; the game gives +1. | An easy robot may miss 1 point. | Together with A3, or leave. |

A1, A2 and A4 were tried on a copy outside the project: the second scorer finds no problem any more (2,802 games), the news names all countries
(the first one in 31% of the cards), and the 90 tests of these rules pass.

## B. One question for the owner

**Hitchhiking after a lost visa test.** `rules-now.md` says "one try per visit". When **no** car stops, the button is gone for the visit (correct). When a car
**stops** but the Backpacker loses the visa test, the button is there again next turn, and a car stops again. Recommendation: keep it (every other trip
can also be tried again after a lost visa test) and add one sentence to `rules-now.md`.

## C. Where the documents disagree

The code follows `rules-now.md` everywhere except A1 and A2. Two places in it are not exact:

- Section 2, "blocked for the 3rd turn in a row": the code counts only turns blocked by **money**; a turn blocked only by other players starts the count
  again. (A turn lost to a card leaves the count as it is.)
- Section 4, one try per visit: see B.

`KAJ-v1-scope.md` is older. In all these places the code follows `rules-now.md`:

| `KAJ-v1-scope.md` | The game now |
|---|---|
| Android only, one 30-turn map | web, Android and Windows; 30, 50 and 100 turns |
| 4 profiles (section 9) | 5 profiles, everyone chooses |
| Easy robots answer 50% right | 65% (30 turns), 70% (50 and 100 turns); set by the owner on 2026-10-11 |
| Nomad +5 for 3 continents, +1 for every trip | no +5; +1 only for a trip of at least 1 turn to a new area |
| Business +6 for citizenship, Backpacker's helper cards | both removed |
| The first player at a wonder has the right to buy its tours | whoever stands there may buy, while nobody owns them |
| Up to 3 destinations per airport or port | 1 or 2 on every map (the code allows 3) |
| No passport | passport and records |

Proposed: one line at the top of the scope document: "`rules-now.md` wins over this file". `CLAUDE.md` still says that the scope document wins for v1.

## D. Unused code and old comments (no effect on the game)

- `normal-robot.ts` 41–48 and 221–228: the Nomad's rush to a 3rd continent, dead since its +5 was removed. Proposed: remove.
- `src/index.ts`: used by nothing. Proposed: remove.
- `businessValue` and `businessPoints` (600, 615) do the same. Proposed: keep one.
- `cardsFrom` and the cards' own-area filter: no card uses them. `docs/engine.md` says they stay on purpose. Proposed: leave.
- Old comments: 441 and 775 (the bus is also for Kris Ann); 703 (tickets, see A5); `types.ts` 130 (one hitchhiking try per **visit**, not per turn);
  `stuck-check.ts` 7 (quiz tries are not unlimited: after 3 the player pays or goes home); `normal-robot.ts` 277 (see A6).

## E. Checked, no problem found

- **Visas and no-money entry:** every entry from outside, by foot and every trip; Business free but tested, Luxury pays without a test; a lost test costs
  nothing but the turn and doesn't count as a quiz try; no entry without the money for visa, tour fee and ticket together.
- **Big countries:** 0 for a part, +3 or +5 for the last one, Kris Ann +3 more, bus and car at once, +1 for each later part, never paid twice.
- **Tickets and businesses:** all prices, travel turns and owners' income; the forced paid trip after the 3rd wrong answer; the Nomad's +1 and boss alerts.
- **Selling:** one offer per turn, never to Kris Ann, a traveling player, or someone who can't pay.
- **Going home:** +2 every time, to the start or the nearest free area. Leaving any area costs at most 3 points (visa and tour fee), so two times home is always enough.
- **End:** both +1 bonuses only for a single winner, all three tie-breaks, draws.
- **Points** never below 0; never two players in or on the way to the same area; every game ends.
- **Stuck-state checker:** 0 problems on the three maps. The same land borders on all three maps; numbers of areas, wonders, airports and ports as in `rules-now.md`.
- **One hitchhiking try per visit:** correct after leaving and coming back, for people and robots. All 634 old saves continued without an error; 11 of them were
  saved right after a failed try, and the button was gone in all 11.
- **Cards:** the 45 cards' points, Kris Ann's 8 and the table of good and bad cards are as in `rules-now.md`.
