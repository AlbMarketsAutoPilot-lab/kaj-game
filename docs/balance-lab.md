# Balance lab — numbers before any change (owner, 2026-10-11)

Made by `node scripts/balance-lab/run.ts` and `node scripts/balance-lab/report.ts`. **The game is not changed:**
every rule package is played on a temporary copy of `src/`. Robots play every seat; profiles are given at random.
Owner's targets: each profile wins **20–30%** of 4-player games and **40–60%** of 2-player games (✅ inside, ❌ outside),
at 30 and 50 turns, with today's normal robots (N) and with planning robots (P4: normal answers, plans 4 moves).
With 400 games per line a win share is accurate to about ±2–4 points.

**Extended lab (step 2.7), for every fairness report from now on:**
`node scripts/balance-lab/lab2.ts <label> [games per line, default 1600] [source folder]` plays the 8 lines
(30 and 50 turns, 2 and 4 players, normal and planning robots) on a temporary copy of the source folder (default:
this project; give a scratch copy with a changed rule to measure that rule) and also counts go home, blocked turns,
the longest blocked streak, failed visa tests, draws and how often robots pay (the robot check). About 7–20 minutes.
`node scripts/balance-lab/report2.ts <label>` prints the full report; `report2.ts <before> <after>` compares two.
**Step 2.12 (J2, owner-approved in J1):** `lab2.ts … --lines=100` plays the 4 lines of the 100-turn game instead (2 and 4
players, normal and planning robots); `--first=<game>` starts at that game number (default 1; `--first=3201` plays new
games). `report2.ts` counts fair results of the lines given (of 40 for 30 and 50 turns, of 20 for 100 turns).
Results are kept in the system's temporary folder (`kaj-lab2/`), not in the project.

## Robots: head to head (2 players, today's rules)

| Game | A | B | A wins | B wins | Average score A – B |
|---|---|---|---|---|---|
| 30 turns | easy | normal | 33% | 67% | 41.1 – 47.1 |
| 30 turns | normal | hard | 41% | 59% | 47.7 – 51.3 |
| 30 turns | normal | normal answers, plans 4 moves | 34% | 66% | 47.0 – 51.5 |
| 30 turns | hard | hard, plans 4 moves | 36% | 64% | 49.9 – 53.4 |
| 30 turns | normal | normal, plans 2 moves | 51% | 49% | 48.3 – 48.2 |
| 30 turns | easy | normal, plans 2 moves | 28% | 72% | 41.9 – 48.6 |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 32% | 68% | 47.7 – 53.2 |
| 30 turns | easy | hard, plans 4 moves | 12% | 88% | 40.6 – 53.6 |
| 30 turns | normal, plans 2 moves | hard, plans 4 moves | 35% | 65% | 48.5 – 52.7 |
| 30 turns | easy | hard, plans 3 moves | 11% | 89% | 40.6 – 54.4 |
| 50 turns | easy | normal | 21% | 79% | 61.3 – 70.6 |
| 50 turns | normal | hard | 38% | 62% | 70.1 – 74.8 |
| 50 turns | normal | normal answers, plans 4 moves | 26% | 74% | 69.4 – 77.8 |
| 50 turns | hard | hard, plans 4 moves | 36% | 64% | 74.9 – 79.8 |
| 50 turns | normal | normal, plans 2 moves | 39% | 61% | 69.8 – 73.5 |
| 50 turns | easy | normal, plans 2 moves | 16% | 84% | 60.1 – 74.1 |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 32% | 68% | 72.5 – 79.3 |
| 50 turns | normal, plans 2 moves | hard, plans 4 moves | 29% | 72% | 71.8 – 79.0 |
| 50 turns | easy | hard, plans 3 moves | 6% | 95% | 59.9 – 80.4 |
| 50 turns | easy | hard, plans 4 moves | 5% | 95% | 60.1 – 80.9 |

## Package "today": the game as it is now

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (today) | 18% ❌ (42.1) | 43% ✅ (45.9) | 81% ❌ (52.2) | 57% ✅ (49.0) | — | — | |
| 30 turns, 4 players | normal (today) | 9% ❌ (42.7) | 15% ❌ (43.2) | 53% ❌ (50.5) | 24% ✅ (44.8) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 41% ✅ (50.4) | 39% ❌ (49.2) | 72% ❌ (54.9) | 49% ✅ (50.3) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 9% ❌ (47.1) | 19% ❌ (49.2) | 55% ❌ (55.8) | 17% ❌ (50.1) | — | — | |
| 50 turns, 2 players | normal (today) | 27% ❌ (65.7) | 44% ✅ (68.8) | 71% ❌ (73.9) | 56% ✅ (71.2) | — | — | |
| 50 turns, 4 players | normal (today) | 10% ❌ (63.4) | 14% ❌ (65.4) | 39% ❌ (70.9) | 37% ❌ (72.2) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 42% ✅ (76.2) | 30% ❌ (72.4) | 58% ✅ (77.8) | 71% ❌ (80.7) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 14% ❌ (72.2) | 14% ❌ (71.2) | 40% ❌ (76.9) | 32% ❌ (76.5) | — | — | 9/32 |

**9 of 32** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "D": Luxury 5-continent bonus removed; Backpacker 3 continents +8; Business citizenship +5; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (today) | 28% ✅ (47.4) | 21% ✅ (44.9) | 29% ✅ (46.5) | 23% ✅ (44.5) | — | — | |
| 30 turns, 2 players | normal (today) | 36% ❌ (46.4) | 47% ✅ (48.0) | 60% ✅ (48.0) | 57% ✅ (49.5) | — | — | |
| 50 turns, 4 players | normal (today) | 24% ✅ (68.6) | 17% ❌ (67.1) | 18% ❌ (66.2) | 41% ❌ (72.5) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 61% ❌ (54.2) | 51% ✅ (51.6) | 48% ✅ (50.5) | 41% ✅ (50.1) | — | — | |
| 50 turns, 2 players | normal (today) | 51% ✅ (70.4) | 47% ✅ (70.5) | 44% ✅ (68.1) | 59% ✅ (72.8) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 26% ✅ (51.4) | 26% ✅ (51.2) | 29% ✅ (50.6) | 19% ❌ (49.5) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 46% ✅ (78.3) | 37% ❌ (74.9) | 52% ✅ (74.7) | 66% ❌ (78.5) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 41% ❌ (77.8) | 17% ❌ (71.7) | 16% ❌ (72.2) | 25% ✅ (74.6) | — | — | 21/32 |

**21 of 32** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "F": Luxury 5 continents +2; Backpacker 3 continents +6; Business citizenship +5; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (today) | 27% ❌ (44.8) | 47% ✅ (47.8) | 70% ❌ (50.0) | 55% ✅ (49.3) | — | — | |
| 30 turns, 4 players | normal (today) | 20% ✅ (45.4) | 22% ✅ (45.0) | 36% ❌ (48.2) | 22% ✅ (44.6) | — | — | |
| 50 turns, 4 players | normal (today) | 17% ❌ (66.8) | 18% ❌ (67.1) | 25% ✅ (68.2) | 40% ❌ (72.1) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 46% ✅ (52.5) | 49% ✅ (51.6) | 57% ✅ (53.4) | 47% ✅ (50.5) | — | — | |
| 50 turns, 2 players | normal (today) | 39% ❌ (68.6) | 45% ✅ (70.1) | 56% ✅ (70.5) | 59% ✅ (73.0) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 19% ❌ (49.2) | 30% ✅ (51.6) | 32% ❌ (51.7) | 20% ✅ (49.5) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 45% ✅ (76.8) | 39% ❌ (75.2) | 50% ✅ (75.3) | 67% ❌ (78.6) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 27% ✅ (75.5) | 22% ✅ (73.1) | 28% ✅ (74.0) | 23% ✅ (74.6) | — | — | 21/32 |

**21 of 32** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "G": Luxury 5 continents +2; Backpacker 3 continents +6; Business citizenship +6; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (today) | 18% ❌ (45.4) | 27% ✅ (45.9) | 35% ❌ (48.1) | 21% ✅ (44.6) | — | — | |
| 30 turns, 2 players | normal (today) | 26% ❌ (44.8) | 50% ✅ (48.4) | 69% ❌ (49.9) | 53% ✅ (49.3) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 45% ✅ (52.5) | 54% ✅ (52.7) | 56% ✅ (53.5) | 43% ✅ (50.4) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 18% ❌ (49.3) | 33% ❌ (52.4) | 30% ✅ (51.7) | 19% ❌ (49.5) | — | — | |
| 50 turns, 4 players | normal (today) | 16% ❌ (66.8) | 22% ✅ (67.8) | 24% ✅ (68.4) | 38% ❌ (72.1) | — | — | |
| 50 turns, 2 players | normal (today) | 39% ❌ (68.6) | 47% ✅ (70.8) | 56% ✅ (70.5) | 58% ✅ (72.9) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 45% ✅ (76.8) | 40% ✅ (76.0) | 48% ✅ (75.3) | 67% ❌ (78.6) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 27% ✅ (75.5) | 23% ✅ (74.0) | 27% ✅ (74.0) | 23% ✅ (74.5) | — | — | 21/32 |

**21 of 32** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "H": Luxury 5 continents +3; Backpacker 3 continents +6; Business citizenship +6; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (today) | 18% ❌ (45.4) | 26% ✅ (45.8) | 37% ❌ (48.8) | 20% ✅ (44.7) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 17% ❌ (50.2) | 31% ❌ (52.3) | 35% ❌ (52.7) | 17% ❌ (49.4) | — | — | |
| 30 turns, 2 players | normal (today) | 26% ❌ (44.9) | 51% ✅ (48.5) | 69% ❌ (50.5) | 53% ✅ (49.1) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 47% ✅ (52.4) | 53% ✅ (52.3) | 58% ✅ (54.1) | 41% ✅ (50.4) | — | — | |
| 50 turns, 2 players | normal (today) | 38% ❌ (68.7) | 47% ✅ (71.3) | 58% ✅ (71.2) | 56% ✅ (72.9) | — | — | |
| 50 turns, 4 players | normal (today) | 14% ❌ (66.7) | 19% ❌ (67.9) | 29% ✅ (69.6) | 38% ❌ (72.4) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 45% ✅ (77.5) | 37% ❌ (75.0) | 52% ✅ (76.3) | 67% ❌ (78.6) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 25% ✅ (75.2) | 25% ✅ (74.7) | 26% ✅ (75.1) | 24% ✅ (74.8) | — | — | 18/32 |

**18 of 32** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "I": Luxury 5 continents +0; Backpacker 3 continents +6; Business citizenship +6; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (today) | 18% ❌ (45.5) | 28% ✅ (45.7) | 31% ❌ (46.5) | 23% ✅ (44.4) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 19% ❌ (49.3) | 31% ❌ (52.0) | 30% ✅ (50.5) | 21% ✅ (49.5) | — | — | |
| 30 turns, 2 players | normal (today) | 27% ❌ (44.6) | 54% ✅ (48.6) | 62% ❌ (48.0) | 56% ✅ (49.5) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 51% ✅ (52.1) | 59% ✅ (52.6) | 48% ✅ (50.5) | 42% ✅ (50.1) | — | — | |
| 50 turns, 4 players | normal (today) | 18% ❌ (66.5) | 21% ✅ (67.8) | 19% ❌ (66.3) | 42% ❌ (72.4) | — | — | |
| 50 turns, 2 players | normal (today) | 41% ✅ (68.4) | 53% ✅ (71.2) | 46% ✅ (68.1) | 60% ✅ (72.7) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 39% ❌ (76.2) | 39% ❌ (75.7) | 53% ✅ (74.7) | 69% ❌ (78.5) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 33% ❌ (75.8) | 21% ✅ (72.4) | 18% ❌ (72.2) | 28% ✅ (74.6) | — | — | 18/32 |

**18 of 32** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "easy60": robot ladder only: easy answers 60% right, keeps 5 points

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal | 44% | 56% |
| 30 turns | easy | normal, plans 2 moves | 36% | 64% |
| 30 turns | normal, plans 2 moves | hard, plans 4 moves | 35% | 65% |
| 50 turns | easy | normal | 32% | 69% |
| 50 turns | easy | normal, plans 2 moves | 20% | 80% |
| 50 turns | normal, plans 2 moves | hard, plans 4 moves | 29% | 72% |

## Robot variant "easy65": robot ladder only: easy answers 65% right, keeps 4 points

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal | 46% | 54% |
| 30 turns | easy | normal, plans 2 moves | 43% | 58% |
| 50 turns | easy | normal | 41% | 59% |
| 30 turns | normal, plans 2 moves | hard, plans 4 moves | 35% | 65% |
| 50 turns | easy | normal, plans 2 moves | 27% | 73% |
| 50 turns | normal, plans 2 moves | hard, plans 4 moves | 29% | 72% |

## Package "T1": 30 turns: Luxury 5 continents +0; Backpacker 3 continents +7; Business citizenship +5; Nomad ticket 1

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 54% ✅ (51.4) | 49% ✅ (48.9) | 43% ✅ (47.9) | 53% ✅ (50.4) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 33% ❌ (50.7) | 18% ❌ (45.7) | 29% ✅ (48.8) | 21% ✅ (48.1) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 59% ✅ (53.7) | 49% ✅ (51.6) | 47% ✅ (50.4) | 45% ✅ (50.8) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 23% ✅ (50.5) | 28% ✅ (51.2) | 26% ✅ (50.3) | 23% ✅ (50.3) | — | — | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "T2": 30 turns: Luxury 5 continents +0; Backpacker 3 continents +7; Business citizenship +5; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (plans 2) | 30% ✅ (50.4) | 23% ✅ (46.5) | 28% ✅ (48.9) | 20% ✅ (47.8) | — | — | |
| 30 turns, 2 players | normal (plans 2) | 64% ❌ (52.0) | 46% ✅ (47.9) | 45% ✅ (48.3) | 44% ✅ (48.5) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 55% ✅ (53.1) | 53% ✅ (51.9) | 47% ✅ (50.6) | 45% ✅ (50.5) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 24% ✅ (50.7) | 28% ✅ (51.3) | 29% ✅ (50.5) | 19% ❌ (49.4) | — | — | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "T3": 30 turns: Luxury 5 continents +1; Backpacker 3 continents +7; Business citizenship +5; Nomad ticket 1

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (plans 2) | 33% ❌ (50.8) | 17% ❌ (45.4) | 30% ✅ (49.0) | 19% ❌ (48.1) | — | — | |
| 30 turns, 2 players | normal (plans 2) | 51% ✅ (51.3) | 47% ✅ (48.8) | 49% ✅ (48.9) | 52% ✅ (50.4) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 58% ✅ (53.6) | 48% ✅ (51.9) | 50% ✅ (51.6) | 45% ✅ (50.8) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 21% ✅ (50.3) | 29% ✅ (51.6) | 29% ✅ (51.0) | 21% ✅ (50.1) | — | — | 13/16 |

**13 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "U1": 50 turns: Luxury 5 continents +2; Backpacker 3 continents +7; Business citizenship +6; Nomad ticket 3; Nomad needs 3 continents (or −5)

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 26% ✅ (71.4) | 24% ✅ (70.3) | 38% ❌ (72.8) | 12% ❌ (67.6) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 59% ✅ (75.6) | 44% ✅ (70.8) | 59% ✅ (73.8) | 38% ❌ (70.6) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 51% ✅ (78.8) | 47% ✅ (75.5) | 51% ✅ (75.6) | 52% ✅ (75.9) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 33% ❌ (76.9) | 24% ✅ (74.1) | 26% ✅ (74.2) | 17% ❌ (72.8) | — | — | 11/16 |

**11 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "U2": 50 turns: Luxury 5 continents +2; Backpacker 3 continents +7; Business citizenship +6; Nomad ticket 2; Nomad needs 4 continents (or −5)

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 22% ✅ (71.8) | 19% ❌ (69.6) | 35% ❌ (73.0) | 23% ✅ (71.3) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 58% ✅ (75.5) | 37% ❌ (70.1) | 56% ✅ (74.0) | 49% ✅ (75.8) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 49% ✅ (78.7) | 47% ✅ (76.0) | 49% ✅ (75.5) | 55% ✅ (77.1) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 32% ❌ (76.7) | 27% ✅ (74.7) | 23% ✅ (73.5) | 19% ❌ (73.9) | — | — | 11/16 |

**11 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "U3": 50 turns: Luxury 5 continents +2; Backpacker 3 continents +7; Business citizenship +6; Nomad ticket 3; Nomad needs 4 continents (or −5)

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 26% ✅ (71.9) | 24% ✅ (70.7) | 34% ❌ (72.4) | 16% ❌ (69.5) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 57% ✅ (75.5) | 38% ❌ (69.9) | 58% ✅ (74.2) | 47% ✅ (74.0) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 49% ✅ (78.4) | 48% ✅ (76.0) | 53% ✅ (75.5) | 50% ✅ (75.8) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 32% ❌ (76.3) | 25% ✅ (74.2) | 25% ✅ (74.2) | 18% ❌ (72.4) | — | — | 11/16 |

**11 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "T4": 30 turns: Luxury 5 continents +0; Backpacker 3 continents +6; Business citizenship +5; Nomad ticket 2

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 60% ✅ (51.0) | 48% ✅ (47.9) | 46% ✅ (48.3) | 45% ✅ (48.5) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 26% ✅ (49.4) | 24% ✅ (46.5) | 29% ✅ (49.0) | 21% ✅ (47.8) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 50% ✅ (52.1) | 55% ✅ (51.9) | 49% ✅ (50.6) | 46% ✅ (50.5) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 20% ✅ (49.7) | 29% ✅ (51.3) | 31% ❌ (50.5) | 20% ✅ (49.4) | — | — | 15/16 |

**15 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "T5": 30 turns: Luxury 5 continents +0; Backpacker 3 continents +6; Business citizenship +5; Nomad ticket 1

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (plans 2) | 28% ✅ (49.7) | 19% ❌ (45.7) | 31% ❌ (48.8) | 23% ✅ (48.1) | — | — | |
| 30 turns, 2 players | normal (plans 2) | 49% ✅ (50.4) | 50% ✅ (48.9) | 45% ✅ (47.9) | 56% ✅ (50.4) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 54% ✅ (52.7) | 51% ✅ (51.6) | 49% ✅ (50.4) | 47% ✅ (50.8) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 20% ✅ (49.5) | 29% ✅ (51.2) | 27% ✅ (50.3) | 24% ✅ (50.3) | — | — | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "V1": 50 turns: Luxury 5 continents +1; Backpacker 3 continents +6; Business citizenship +7; Nomad ticket 2; Nomad needs 4 continents (or −5)

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 23% ✅ (71.2) | 23% ✅ (69.7) | 28% ✅ (70.9) | 26% ✅ (71.4) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 55% ✅ (74.7) | 44% ✅ (70.7) | 49% ✅ (72.0) | 51% ✅ (75.2) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 39% ❌ (76.8) | 52% ✅ (76.5) | 55% ✅ (75.3) | 55% ✅ (77.0) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 28% ✅ (76.0) | 30% ✅ (74.6) | 19% ❌ (72.3) | 24% ✅ (73.6) | — | — | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "V2": 50 turns: Luxury 5 continents +0; Backpacker 3 continents +6; Business citizenship +7; Nomad ticket 2; Nomad needs 4 continents (or −5)

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 28% ✅ (71.9) | 22% ✅ (70.3) | 24% ✅ (69.8) | 27% ✅ (71.5) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 56% ✅ (74.8) | 46% ✅ (70.8) | 48% ✅ (70.6) | 50% ✅ (75.2) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 40% ✅ (76.9) | 50% ✅ (76.5) | 56% ✅ (75.0) | 54% ✅ (76.8) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 31% ❌ (75.9) | 29% ✅ (74.4) | 16% ❌ (71.3) | 23% ✅ (73.6) | — | — | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "X1": 30 turns: no Luxury continent bonus; Backpacker 3 continents +6; Business citizenship +5; Nomad ticket 1, needs 3 continents or −5; Backpacker cards b1–b8; easy robot 65%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 38% | 62% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 34% | 66% |

## Package "X1": 30 turns: no Luxury continent bonus; Backpacker 3 continents +6; Business citizenship +5; Nomad ticket 1, needs 3 continents or −5; Backpacker cards b1–b8; easy robot 65%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 41% ✅ (48.9) | 52% ✅ (48.5) | 48% ✅ (47.4) | 58% ✅ (50.3) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 23% ✅ (48.3) | 21% ✅ (45.8) | 32% ❌ (48.6) | 23% ✅ (48.1) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 46% ✅ (50.9) | 51% ✅ (51.3) | 50% ✅ (50.3) | 52% ✅ (50.8) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 15% ❌ (47.9) | 31% ❌ (51.3) | 28% ✅ (50.2) | 25% ✅ (50.2) | — | — | 13/16 |

**13 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "W1": 50 turns: no Luxury continent bonus; Backpacker 3 continents +6; Business citizenship +7; Nomad ticket 1, needs 4 continents or −5; Backpacker cards b1–b8; easy robot 65%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 23% | 77% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 31% | 69% |

## Package "W1": 50 turns: no Luxury continent bonus; Backpacker 3 continents +6; Business citizenship +7; Nomad ticket 1, needs 4 continents or −5; Backpacker cards b1–b8; easy robot 65%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 45% ✅ (72.9) | 42% ✅ (70.4) | 42% ✅ (70.1) | 71% ❌ (78.9) | — | — | |
| 50 turns, 4 players | normal (plans 2) | 21% ✅ (70.5) | 25% ✅ (70.9) | 23% ✅ (70.0) | 31% ❌ (73.2) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 28% ❌ (74.8) | 53% ✅ (76.5) | 53% ✅ (74.7) | 65% ❌ (79.0) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 24% ✅ (74.4) | 27% ✅ (74.3) | 19% ❌ (71.8) | 30% ✅ (75.4) | — | — | 11/16 |

**11 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "W2": 50 turns: no Luxury continent bonus; Backpacker 3 continents +6; Business citizenship +7; Nomad ticket 1, needs 4 continents or −8; Backpacker cards b1–b8; easy robot 65%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 23% | 77% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 31% | 69% |

## Package "W2": 50 turns: no Luxury continent bonus; Backpacker 3 continents +6; Business citizenship +7; Nomad ticket 1, needs 4 continents or −8; Backpacker cards b1–b8; easy robot 65%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 21% ✅ (70.5) | 25% ✅ (70.9) | 23% ✅ (70.0) | 31% ❌ (73.2) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 45% ✅ (72.9) | 42% ✅ (70.4) | 42% ✅ (70.1) | 71% ❌ (78.9) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 32% ❌ (74.5) | 55% ✅ (76.4) | 55% ✅ (74.8) | 57% ✅ (77.1) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 26% ✅ (74.5) | 28% ✅ (73.9) | 21% ✅ (72.4) | 25% ✅ (74.5) | — | — | 13/16 |

**13 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "Y1": 30 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b8; Business citizenship +5; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 65%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 39% | 61% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 36% | 64% |
| 30 turns | normal, plans 2 moves | hard, plans 4 moves | 38% | 62% |

## Package "Y1": 30 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b8; Business citizenship +5; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 65%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 59% ✅ (50.8) | 54% ✅ (48.4) | 50% ✅ (47.2) | 37% ❌ (46.0) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 34% ❌ (50.3) | 23% ✅ (45.9) | 34% ❌ (48.4) | 8% ❌ (43.4) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 58% ✅ (52.7) | 58% ✅ (51.4) | 54% ✅ (50.4) | 30% ❌ (46.6) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 26% ✅ (49.8) | 34% ❌ (51.2) | 30% ✅ (50.1) | 10% ❌ (46.2) | — | — | 9/16 |

**9 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "Y2": 30 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b15; Business citizenship +5; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 65%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 40% | 60% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 36% | 64% |
| 30 turns | normal, plans 2 moves | hard, plans 4 moves | 39% | 61% |

## Package "Y2": 30 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b15; Business citizenship +5; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 65%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 4 players | normal (plans 2) | 43% ❌ (52.2) | 21% ✅ (45.8) | 29% ✅ (48.3) | 7% ❌ (43.5) | — | — | |
| 30 turns, 2 players | normal (plans 2) | 66% ❌ (52.5) | 53% ✅ (48.5) | 47% ✅ (47.1) | 34% ❌ (45.9) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 64% ❌ (54.6) | 56% ✅ (51.5) | 52% ✅ (50.2) | 28% ❌ (46.6) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 30% ✅ (51.7) | 33% ❌ (51.2) | 28% ✅ (50.3) | 9% ❌ (46.2) | — | — | 8/16 |

**8 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "Z1": 50 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b8; Business citizenship +7; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 70%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 29% | 71% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 33% | 67% |
| 50 turns | normal, plans 2 moves | hard, plans 4 moves | 24% | 76% |

## Package "Z1": 50 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b8; Business citizenship +7; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 70%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 70% ❌ (75.5) | 52% ✅ (71.0) | 50% ✅ (70.0) | 29% ❌ (68.2) | — | — | |
| 50 turns, 4 players | normal (plans 2) | 35% ❌ (72.3) | 28% ✅ (70.7) | 32% ❌ (70.9) | 5% ❌ (63.9) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 39% ❌ (76.1) | 50% ✅ (75.7) | 56% ✅ (74.4) | 55% ✅ (75.3) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 38% ❌ (76.5) | 28% ✅ (74.0) | 21% ✅ (71.9) | 13% ❌ (70.6) | — | — | 8/16 |

**8 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "Z2": 50 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b15; Business citizenship +7; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 70%

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 29% | 71% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 34% | 66% |
| 50 turns | normal, plans 2 moves | hard, plans 4 moves | 25% | 75% |

## Package "Z2": 50 turns: no Luxury continent bonus; Backpacker 3 continents +8, cards b1–b15; Business citizenship +7; Nomad ticket 1, no challenge on travel turns, 3 continents or −5; easy robot 70%

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 39% ❌ (73.9) | 27% ✅ (70.8) | 30% ✅ (70.7) | 4% ❌ (63.8) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 72% ❌ (76.8) | 51% ✅ (71.1) | 50% ✅ (70.1) | 27% ❌ (68.1) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 48% ✅ (78.4) | 47% ✅ (75.8) | 56% ✅ (74.4) | 50% ✅ (75.4) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 45% ❌ (78.2) | 26% ✅ (74.1) | 17% ❌ (71.9) | 11% ❌ (70.7) | — | — | 9/16 |

**9 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "FINAL-30": no Luxury continent bonus; Backpacker 3 continents +7, cards b1–b8; Business citizenship +6; Nomad ticket 1, no challenges, +5 for 3 continents

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 38% | 62% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 35% | 65% |

## Package "FINAL-30": no Luxury continent bonus; Backpacker 3 continents +7, cards b1–b8; Business citizenship +6; Nomad ticket 1, no challenges, +5 for 3 continents

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 43% ✅ (49.8) | 55% ✅ (49.3) | 42% ✅ (47.2) | 59% ✅ (50.9) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 25% ✅ (49.2) | 24% ✅ (46.7) | 29% ✅ (48.4) | 21% ✅ (48.5) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 47% ✅ (51.8) | 55% ✅ (52.3) | 48% ✅ (50.4) | 50% ✅ (51.6) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 16% ❌ (48.8) | 33% ❌ (51.9) | 25% ✅ (50.0) | 26% ✅ (51.5) | — | — | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "FINAL-50": no Luxury continent bonus; Backpacker 3 continents +7, cards b1–b8; Business citizenship +6; Nomad ticket 1, no challenges, +5 for 3 continents

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 25% | 75% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 30% | 70% |

## Package "FINAL-50": no Luxury continent bonus; Backpacker 3 continents +7, cards b1–b8; Business citizenship +6; Nomad ticket 1, no challenges, +5 for 3 continents

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 61% ❌ (74.5) | 44% ✅ (70.2) | 47% ✅ (70.0) | 48% ✅ (73.2) | — | — | |
| 50 turns, 4 players | normal (plans 2) | 30% ✅ (71.7) | 23% ✅ (69.7) | 31% ❌ (70.9) | 15% ❌ (68.9) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 29% ❌ (75.0) | 43% ✅ (74.9) | 53% ✅ (74.3) | 74% ❌ (80.5) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 30% ✅ (75.4) | 22% ✅ (73.0) | 19% ❌ (71.9) | 29% ✅ (75.7) | — | — | 10/16 |

**10 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "LIFT-30": final candidate + Nomad +1 per trip (not per travel turn) + Backpacker lift once per continent

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 73% ❌ (55.4) | 51% ✅ (49.3) | 34% ❌ (46.6) | 41% ✅ (48.9) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 53% ❌ (53.9) | 16% ❌ (46.1) | 18% ❌ (47.0) | 13% ❌ (46.5) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 75% ❌ (58.5) | 43% ✅ (52.4) | 37% ❌ (50.5) | 45% ✅ (52.7) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 40% ❌ (54.9) | 24% ✅ (51.8) | 19% ❌ (50.4) | 16% ❌ (50.9) | — | — | 5/16 |

**5 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Package "LIFT-50": final candidate + Nomad +1 per trip (not per travel turn) + Backpacker lift once per continent

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 47% ❌ (76.3) | 19% ❌ (69.5) | 21% ✅ (69.6) | 13% ❌ (68.8) | — | — | |
| 50 turns, 2 players | normal (plans 2) | 72% ❌ (78.0) | 39% ❌ (69.2) | 45% ✅ (70.2) | 44% ✅ (72.5) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 68% ❌ (81.6) | 36% ❌ (74.8) | 43% ✅ (74.4) | 52% ✅ (78.4) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 53% ❌ (81.1) | 14% ❌ (72.4) | 18% ❌ (73.3) | 15% ❌ (73.8) | — | — | 5/16 |

**5 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "SHIPPED-30": the balanced game as it is now in src/ (no patches), 30 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 39% | 61% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 35% | 65% |

## Package "SHIPPED-30": the balanced game as it is now in src/ (no patches), 30 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 47% ✅ (50.0) | 59% ✅ (49.5) | 42% ✅ (47.1) | 52% ✅ (49.0) | — | — | |
| 30 turns, 4 players | normal (plans 2) | 28% ✅ (49.3) | 23% ✅ (46.3) | 29% ✅ (48.1) | 20% ✅ (47.1) | — | — | |
| 30 turns, 2 players | planning (plans 4) | 43% ✅ (51.6) | 53% ✅ (52.8) | 44% ✅ (50.5) | 60% ✅ (53.5) | — | — | |
| 30 turns, 4 players | planning (plans 4) | 17% ❌ (49.2) | 30% ✅ (51.4) | 27% ✅ (50.5) | 26% ✅ (51.2) | — | — | 15/16 |

**15 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "SHIPPED-50": the balanced game as it is now in src/ (no patches), 50 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 30% | 70% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 32% | 68% |

## Package "SHIPPED-50": the balanced game as it is now in src/ (no patches), 50 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 60% ✅ (74.8) | 43% ✅ (69.9) | 47% ✅ (70.1) | 49% ✅ (73.0) | — | — | |
| 50 turns, 4 players | normal (plans 2) | 29% ✅ (71.5) | 23% ✅ (69.6) | 27% ✅ (70.4) | 21% ✅ (69.2) | — | — | |
| 50 turns, 2 players | planning (plans 4) | 34% ❌ (75.0) | 47% ✅ (75.5) | 52% ✅ (74.7) | 67% ❌ (78.9) | — | — | |
| 50 turns, 4 players | planning (plans 4) | 33% ❌ (75.9) | 21% ✅ (72.5) | 21% ✅ (72.5) | 26% ✅ (74.2) | — | — | 13/16 |

**13 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.1-BEFORE-30": before step 2.1 (question rotation), 30 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 42% | 59% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 35% | 65% |

## Package "2.1-BEFORE-30": before step 2.1 (question rotation), 30 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 43% ✅ (49.9) | 57% ✅ (50.2) | 44% ✅ (47.9) | 55% ✅ (49.3) | 32% | 2.7 lead changes, 28% won by ≤3 | |
| 30 turns, 4 players | normal (plans 2) | 27% ✅ (49.2) | 20% ✅ (46.0) | 31% ❌ (47.6) | 23% ✅ (47.3) | 36% | 4.5 lead changes, 43% won by ≤3 | |
| 30 turns, 2 players | planning (plans 4) | 47% ✅ (52.4) | 55% ✅ (53.0) | 37% ❌ (50.5) | 60% ✅ (54.0) | 36% | 2.8 lead changes, 29% won by ≤3 | |
| 30 turns, 4 players | planning (plans 4) | 17% ❌ (49.4) | 31% ❌ (51.2) | 28% ✅ (50.7) | 24% ✅ (50.7) | 35% | 4.7 lead changes, 46% won by ≤3 | 12/16 |

**12 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.1-BEFORE-50": before step 2.1 (question rotation), 50 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 38% | 63% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 33% | 68% |

## Package "2.1-BEFORE-50": before step 2.1 (question rotation), 50 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 61% ❌ (75.3) | 44% ✅ (70.2) | 50% ✅ (71.1) | 45% ✅ (73.3) | 28% | 3.3 lead changes, 22% won by ≤3 | |
| 50 turns, 4 players | normal (plans 2) | 29% ✅ (71.7) | 24% ✅ (70.0) | 27% ✅ (70.4) | 20% ✅ (69.1) | 27% | 5.6 lead changes, 31% won by ≤3 | |
| 50 turns, 2 players | planning (plans 4) | 39% ❌ (75.6) | 44% ✅ (75.4) | 46% ✅ (73.8) | 70% ❌ (79.0) | 28% | 3.6 lead changes, 23% won by ≤3 | |
| 50 turns, 4 players | planning (plans 4) | 33% ❌ (75.9) | 21% ✅ (71.8) | 19% ❌ (72.5) | 28% ✅ (74.9) | 29% | 6.0 lead changes, 35% won by ≤3 | 11/16 |

**11 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.1-AFTER-30": after step 2.1 (question rotation), 30 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 39% | 61% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 40% | 60% |

## Package "2.1-AFTER-30": after step 2.1 (question rotation), 30 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 47% ✅ (50.6) | 54% ✅ (50.5) | 48% ✅ (48.3) | 51% ✅ (49.2) | 32% | 2.7 lead changes, 27% won by ≤3 | |
| 30 turns, 4 players | normal (plans 2) | 27% ✅ (49.9) | 21% ✅ (46.9) | 30% ✅ (48.9) | 23% ✅ (47.3) | 35% | 4.9 lead changes, 39% won by ≤3 | |
| 30 turns, 2 players | planning (plans 4) | 51% ✅ (52.4) | 48% ✅ (52.4) | 43% ✅ (50.8) | 58% ✅ (53.3) | 36% | 2.9 lead changes, 28% won by ≤3 | |
| 30 turns, 4 players | planning (plans 4) | 20% ✅ (49.9) | 29% ✅ (52.3) | 23% ✅ (50.6) | 29% ✅ (52.1) | 35% | 4.7 lead changes, 46% won by ≤3 | 16/16 |

**16 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.1-AFTER-50": after step 2.1 (question rotation), 50 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 34% | 66% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 30% | 71% |

## Package "2.1-AFTER-50": after step 2.1 (question rotation), 50 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 60% ✅ (75.1) | 45% ✅ (70.4) | 48% ✅ (70.7) | 48% ✅ (73.2) | 28% | 3.3 lead changes, 28% won by ≤3 | |
| 50 turns, 4 players | normal (plans 2) | 32% ❌ (71.8) | 24% ✅ (69.9) | 27% ✅ (70.1) | 17% ❌ (69.0) | 28% | 5.7 lead changes, 37% won by ≤3 | |
| 50 turns, 2 players | planning (plans 4) | 38% ❌ (75.1) | 44% ✅ (75.5) | 45% ✅ (73.9) | 72% ❌ (78.9) | 28% | 3.5 lead changes, 21% won by ≤3 | |
| 50 turns, 4 players | planning (plans 4) | 31% ❌ (76.3) | 19% ❌ (72.0) | 23% ✅ (73.1) | 27% ✅ (74.8) | 29% | 6.4 lead changes, 43% won by ≤3 | 10/16 |

**10 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.3-AFTER-30": after step 2.3 (airline quiz 1 challenge in 10, test-only geography facts), 30 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 42% | 59% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 37% | 63% |

## Package "2.3-AFTER-30": after step 2.3 (airline quiz 1 challenge in 10, test-only geography facts), 30 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 47% ✅ (50.3) | 55% ✅ (50.0) | 50% ✅ (47.3) | 46% ✅ (48.7) | 32% | 2.5 lead changes, 26% won by ≤3 | |
| 30 turns, 4 players | normal (plans 2) | 23% ✅ (49.0) | 26% ✅ (46.5) | 32% ❌ (48.4) | 20% ✅ (46.7) | 36% | 4.6 lead changes, 41% won by ≤3 | |
| 30 turns, 2 players | planning (plans 4) | 49% ✅ (52.5) | 49% ✅ (52.2) | 43% ✅ (50.0) | 59% ✅ (53.7) | 36% | 2.8 lead changes, 25% won by ≤3 | |
| 30 turns, 4 players | planning (plans 4) | 19% ❌ (49.5) | 30% ✅ (51.4) | 28% ✅ (50.8) | 22% ✅ (50.9) | 35% | 4.8 lead changes, 44% won by ≤3 | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.3-AFTER-50": after step 2.3 (airline quiz 1 challenge in 10, test-only geography facts), 50 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 36% | 64% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 30% | 70% |

## Package "2.3-AFTER-50": after step 2.3 (airline quiz 1 challenge in 10, test-only geography facts), 50 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 54% ✅ (74.6) | 41% ✅ (70.7) | 54% ✅ (72.0) | 51% ✅ (73.1) | 27% | 3.1 lead changes, 20% won by ≤3 | |
| 50 turns, 4 players | normal (plans 2) | 28% ✅ (71.8) | 20% ✅ (69.5) | 33% ❌ (71.5) | 20% ✅ (68.9) | 27% | 5.6 lead changes, 34% won by ≤3 | |
| 50 turns, 2 players | planning (plans 4) | 36% ❌ (75.2) | 49% ✅ (75.8) | 44% ✅ (73.9) | 70% ❌ (78.9) | 28% | 3.6 lead changes, 23% won by ≤3 | |
| 50 turns, 4 players | planning (plans 4) | 39% ❌ (76.8) | 18% ❌ (72.2) | 20% ✅ (72.8) | 23% ✅ (74.3) | 29% | 6.3 lead changes, 40% won by ≤3 | 11/16 |

**11 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.3-FINAL-30": step 2.3 final (also travel challenges geography 1 in 3), 30 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 41% | 59% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 38% | 63% |

## Package "2.3-FINAL-30": step 2.3 final (also travel challenges geography 1 in 3), 30 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 53% ✅ (51.0) | 51% ✅ (49.6) | 50% ✅ (47.7) | 46% ✅ (49.2) | 32% | 2.5 lead changes, 29% won by ≤3 | |
| 30 turns, 4 players | normal (plans 2) | 25% ✅ (49.3) | 26% ✅ (46.9) | 29% ✅ (48.1) | 21% ✅ (47.1) | 36% | 4.6 lead changes, 40% won by ≤3 | |
| 30 turns, 2 players | planning (plans 4) | 49% ✅ (53.3) | 50% ✅ (52.0) | 39% ❌ (49.7) | 61% ❌ (53.6) | 36% | 2.8 lead changes, 25% won by ≤3 | |
| 30 turns, 4 players | planning (plans 4) | 19% ❌ (49.4) | 27% ✅ (51.4) | 28% ✅ (50.4) | 27% ✅ (51.3) | 35% | 4.8 lead changes, 45% won by ≤3 | 13/16 |

**13 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.3-FINAL-50": step 2.3 final (also travel challenges geography 1 in 3), 50 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 36% | 64% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 31% | 69% |

## Package "2.3-FINAL-50": step 2.3 final (also travel challenges geography 1 in 3), 50 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 2 players | normal (plans 2) | 57% ✅ (74.7) | 42% ✅ (69.8) | 55% ✅ (71.4) | 48% ✅ (72.8) | 27% | 3.1 lead changes, 19% won by ≤3 | |
| 50 turns, 4 players | normal (plans 2) | 30% ✅ (72.3) | 27% ✅ (70.5) | 26% ✅ (70.5) | 18% ❌ (69.4) | 27% | 5.7 lead changes, 32% won by ≤3 | |
| 50 turns, 2 players | planning (plans 4) | 45% ✅ (76.4) | 44% ✅ (75.6) | 44% ✅ (73.8) | 66% ❌ (79.4) | 27% | 3.6 lead changes, 25% won by ≤3 | |
| 50 turns, 4 players | planning (plans 4) | 38% ❌ (76.9) | 16% ❌ (71.7) | 20% ✅ (72.5) | 26% ✅ (74.8) | 29% | 6.3 lead changes, 39% won by ≤3 | 12/16 |

**12 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.4-AFTER-30": after step 2.4 (new plane and ship routes), 30 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 30 turns | easy | normal, plans 2 moves | 28% | 73% |
| 30 turns | normal, plans 2 moves | hard, plans 3 moves | 33% | 67% |

## Package "2.4-AFTER-30": after step 2.4 (new plane and ship routes), 30 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 46% ✅ (49.4) | 51% ✅ (49.6) | 52% ✅ (49.9) | 50% ✅ (47.9) | 34% | 2.6 lead changes, 25% won by ≤3 | |
| 30 turns, 4 players | normal (plans 2) | 26% ✅ (49.2) | 36% ❌ (49.8) | 25% ✅ (47.8) | 13% ❌ (45.8) | 35% | 4.4 lead changes, 42% won by ≤3 | |
| 30 turns, 2 players | planning (plans 4) | 38% ❌ (50.9) | 54% ✅ (50.7) | 66% ❌ (53.0) | 40% ✅ (49.8) | 33% | 2.6 lead changes, 27% won by ≤3 | |
| 30 turns, 4 players | planning (plans 4) | 20% ✅ (50.2) | 30% ✅ (50.4) | 34% ❌ (51.2) | 16% ❌ (47.6) | 34% | 4.7 lead changes, 45% won by ≤3 | 10/16 |

**10 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)

## Robot variant "2.4-AFTER-50": after step 2.4 (new plane and ship routes), 50 turns

| Game | A | B | A wins | B wins |
|---|---|---|---|---|
| 50 turns | easy | normal, plans 2 moves | 35% | 65% |
| 50 turns | normal, plans 2 moves | hard, plans 3 moves | 26% | 74% |

## Package "2.4-AFTER-50": after step 2.4 (new plane and ship routes), 50 turns

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement | Fair? |
|---|---|---|---|---|---|---|---|---|
| 50 turns, 4 players | normal (plans 2) | 29% ✅ (71.1) | 27% ✅ (69.5) | 26% ✅ (67.4) | 18% ❌ (68.8) | 28% | 5.6 lead changes, 35% won by ≤3 | |
| 50 turns, 2 players | normal (plans 2) | 52% ✅ (72.6) | 56% ✅ (71.3) | 40% ✅ (68.6) | 52% ✅ (71.7) | 27% | 3.3 lead changes, 24% won by ≤3 | |
| 50 turns, 2 players | planning (plans 4) | 45% ✅ (78.5) | 60% ✅ (77.2) | 52% ✅ (75.3) | 42% ✅ (75.5) | 28% | 3.2 lead changes, 26% won by ≤3 | |
| 50 turns, 4 players | planning (plans 4) | 33% ❌ (74.8) | 23% ✅ (72.2) | 23% ✅ (71.7) | 21% ✅ (72.2) | 27% | 5.6 lead changes, 41% won by ≤3 | 14/16 |

**14 of 16** profile results inside the target. (Wins %, with the average final score in brackets.)


## Step 2.7 (2026-11-19): paid trips fast, new prices, go home +2, card mix D1 — before and after

Measured during the session with scratch copies of the game (not with `run.ts`, so not in `results.json`): 1,600 games
per line, the same seeds for every version, robots in every seat, normal robots (plans 2) and planning robots (plans 4).
At 1,600 games a 4-player win share is accurate to about ±1 point, a 2-player one to about ±1.5.

### Before: the game of step 2.6

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement |
|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 48% ✅ (50.4) | 49% ✅ (48.9) | 50% ✅ (48.9) | 53% ✅ (50.6) | 34% | 3.0 lead changes, 28% won by ≤3 |
| 30 turns, 2 players | planning (plans 4) | 43% ✅ (51.8) | 48% ✅ (50.5) | 54% ✅ (51.7) | 55% ✅ (53.2) | 31% | 3.0 lead changes, 27% won by ≤3 |
| 30 turns, 4 players | normal (plans 2) | 25% ✅ (48.8) | 29% ✅ (49.1) | 27% ✅ (48.3) | 20% ❌ (48.5) | 33% | 4.5 lead changes, 40% won by ≤3 |
| 30 turns, 4 players | planning (plans 4) | 16% ❌ (49.2) | 30% ✅ (51.7) | 29% ✅ (51.0) | 25% ✅ (51.3) | 32% | 4.7 lead changes, 39% won by ≤3 |
| 50 turns, 2 players | normal (plans 2) | 44% ✅ (72.1) | 47% ✅ (70.6) | 51% ✅ (71.0) | 58% ✅ (74.0) | 28% | 3.9 lead changes, 24% won by ≤3 |
| 50 turns, 2 players | planning (plans 4) | 52% ✅ (77.7) | 59% ✅ (76.6) | 43% ✅ (73.7) | 47% ✅ (76.7) | 27% | 3.8 lead changes, 25% won by ≤3 |
| 50 turns, 4 players | normal (plans 2) | 26% ✅ (70.8) | 22% ✅ (68.6) | 31% ❌ (69.6) | 21% ✅ (70.7) | 27% | 5.8 lead changes, 39% won by ≤3 |
| 50 turns, 4 players | planning (plans 4) | 30% ✅ (75.1) | 24% ✅ (72.9) | 21% ✅ (72.4) | 25% ✅ (74.5) | 27% | 5.7 lead changes, 39% won by ≤3 |

**29 of 32** inside the target. (Wins %, with the average final score in brackets.)

### After: the owner's final rules, without the Luxury +5, card mix D1, robots weighing paid against quiz trips (2.5)

| Game | Robots | Backpacker | Business | Luxury | Nomad | Boredom | Excitement |
|---|---|---|---|---|---|---|---|
| 30 turns, 2 players | normal (plans 2) | 55% ✅ (50.9) | 44% ✅ (47.3) | 45% ✅ (48.1) | 56% ✅ (49.8) | 28% | 2.2 lead changes, 25% won by ≤3 |
| 30 turns, 2 players | planning (plans 4) | 57% ✅ (55.5) | 51% ✅ (51.4) | 43% ✅ (50.7) | 49% ✅ (52.4) | 26% | 2.5 lead changes, 26% won by ≤3 |
| 30 turns, 4 players | normal (plans 2) | 28% ✅ (49.8) | 25% ✅ (48.3) | 25% ✅ (48.1) | 22% ✅ (47.7) | 28% | 3.9 lead changes, 39% won by ≤3 |
| 30 turns, 4 players | planning (plans 4) | 18% ❌ (50.6) | 32% ❌ (53.2) | 24% ✅ (51.1) | 26% ✅ (51.6) | 27% | 4.4 lead changes, 38% won by ≤3 |
| 50 turns, 2 players | normal (plans 2) | 60% ✅ (73.3) | 43% ✅ (67.7) | 53% ✅ (69.9) | 44% ✅ (70.2) | 23% | 3.0 lead changes, 20% won by ≤3 |
| 50 turns, 2 players | planning (plans 4) | 60% ✅ (77.3) | 48% ✅ (75.8) | 48% ✅ (74.8) | 44% ✅ (75.5) | 23% | 3.5 lead changes, 23% won by ≤3 |
| 50 turns, 4 players | normal (plans 2) | 31% ❌ (72.8) | 23% ✅ (69.3) | 25% ✅ (70.0) | 20% ✅ (68.8) | 23% | 5.5 lead changes, 33% won by ≤3 |
| 50 turns, 4 players | planning (plans 4) | 25% ✅ (74.4) | 24% ✅ (73.6) | 25% ✅ (73.1) | 26% ✅ (73.6) | 24% | 5.7 lead changes, 37% won by ≤3 |

**29 of 32** inside the target. (Wins %, with the average final score in brackets.)

Go home after 3 turns without money: 0 in every line; go home after a 3rd wrong quiz answer 15–58 per 1,600 games;
longest blocked streak 2; failed visa tests 15–18%; draws 0–1 per 1,600 games; robots pay for 39–59% of their trips.

### How the answer was found

- **Robots first.** With the owner's rules the old robot paid for only 2–12% of its trips. 5 ways of choosing between
  paying and the quiz were measured (average score per profile, every line): counting a saved turn as 2.5 points scored
  highest for every profile on average; checked again without the Luxury +5.
- **The owner's rules with the Luxury +5:** 11 of 32 (Luxury 39–48% of 4-player wins, 70–83% of 2-player wins).
- **One change undone at a time** (fair results / points outside the target): Luxury +5 26 / 8; car price 13 / 174;
  train price 11 / 172; the most-businesses +1 and tie order 11 / 164; go home +2 11 / 174; business prices 10 / 151;
  Nomad +5 for 3 continents 7 / 207; travel times 6 / 380; Nomad trip points 1 / 296.
- **Card mixes tried:** with the +5, 26, 27, 27 and 28 of 32 (the best gives Luxury 78% bad cards with 2 players);
  without the +5: D1 29 of 32 (largest bad share 63%), two mixes inside 45–59% bad cards 27 of 32.
- **Also measured, not adopted:** 8 rule simplifications together 26 of 32; one mission per player 26 of 32.
- **Misses no card mix can fix:** in 30 turns, 4 players, planning, the Backpacker is weak and Business strong; in 50
  turns, 4 players, normal, the reverse. The card mix is the same on both maps.

## Step 2.8 (2026-11-20): news cards everywhere, one card mix per map — before and after

Extended lab (`lab2.ts`, 1,600 games per line, the same seeds). Before: the game on main (`before28`); after: the 45
news cards drawn everywhere with mix N1 (`N1`, scratch copy; the game in `src/` is the same, checked file by
file).

**Before: 29 of 32**, 5 points outside the target (the same as step 2.7, line for line). **After: 30 of 32**, 1 point
outside. Robot check: robots pay for 39–59% of their trips, before and after.

| Line | Backpacker | Business | Luxury | Nomad |
|---|---|---|---|---|
| 30 turns, 2 players, normal | 55% ✅ → 56% ✅ (51.3) | 44% ✅ → 48% ✅ (48.3) | 45% ✅ → 42% ✅ (48.5) | 56% ✅ → 54% ✅ (50.0) |
| 30 turns, 2 players, planning | 57% ✅ → 57% ✅ (56.7) | 51% ✅ → 52% ✅ (52.2) | 43% ✅ → 45% ✅ (52.0) | 49% ✅ → 46% ✅ (52.6) |
| 30 turns, 4 players, normal | 28% ✅ → 31% ❌ (51.1) | 25% ✅ → 21% ✅ (48.3) | 25% ✅ → 27% ✅ (49.1) | 22% ✅ → 21% ✅ (48.1) |
| 30 turns, 4 players, planning | 18% ❌ → 20% ✅ (51.8) | 32% ❌ → 28% ✅ (53.1) | 24% ✅ → 25% ✅ (51.5) | 26% ✅ → 26% ✅ (51.9) |
| 50 turns, 2 players, normal | 60% ✅ → 58% ✅ (73.7) | 43% ✅ → 43% ✅ (68.8) | 53% ✅ → 53% ✅ (71.1) | 44% ✅ → 45% ✅ (71.0) |
| 50 turns, 2 players, planning | 60% ✅ → 54% ✅ (77.6) | 48% ✅ → 48% ✅ (76.4) | 48% ✅ → 50% ✅ (75.2) | 44% ✅ → 48% ✅ (76.4) |
| 50 turns, 4 players, normal | 31% ❌ → 30% ❌ (73.1) | 23% ✅ → 23% ✅ (69.6) | 25% ✅ → 26% ✅ (71.0) | 20% ✅ → 21% ✅ (69.9) |
| 50 turns, 4 players, planning | 25% ✅ → 23% ✅ (74.9) | 24% ✅ → 22% ✅ (74.3) | 25% ✅ → 25% ✅ (73.9) | 26% ✅ → 29% ✅ (75.0) |

(After: average final score in brackets.) Boredom 23–28% before and after; lead changes 2.2–5.7 → 2.3–5.7; won by 3
or less 20–39% → 22–39%; draws 0–1 per line; go home 15–58 → 15–54 per line (after 3 turns without money 0); blocked
turns 0–56 → 0–48; longest blocked streak 2; failed visa tests 15–18% → 14–17%. Most single changes are within
chance (±1 point with 4 players, ±1.5 with 2). The two misses (Backpacker, 4 players, normal robots) are just over
30%, while the planning robots' Backpacker on the same maps is at 20–23%: a card mix can't move one without the other.
Not measured (owner chose N1): a smaller weight for the 5 "lose a turn" cards, the only card lever for boredom.

## Step 2.9 (2026-11-20): three new wonders — measured, not adopted

Extended lab (`lab2.ts`, 1,600 games per line). Before: the game on main (`before29`). After (`wonders3`, scratch copy,
only these 3 lines changed): Petra (Middle East) and Angkor Wat (Indochina) wonders on the 30-turn map, Victoria Falls
(Zambezi) on the 50-turn map; their guided tours come with them.

**Before: 30 of 32** (as in step 2.8). **After: 22 of 32**, 37 points outside the target (before 1). Robot check: robots
pay for 39–59% → 39–58% of their trips. **Owner: no new wonders.**

| Line | Backpacker | Business | Luxury | Nomad |
|---|---|---|---|---|
| 30 turns, 2 players, normal | 56% ✅ → 65% ❌ (54.3) | 48% ✅ → 31% ❌ (48.1) | 42% ✅ → 49% ✅ (50.4) | 54% ✅ → 55% ✅ (51.5) |
| 30 turns, 2 players, planning | 57% ✅ → 65% ❌ (58.8) | 52% ✅ → 36% ❌ (51.4) | 45% ✅ → 48% ✅ (52.9) | 46% ✅ → 51% ✅ (54.4) |
| 30 turns, 4 players, normal | 31% ❌ → 31% ❌ (53.2) | 21% ✅ → 17% ❌ (48.6) | 27% ✅ → 31% ❌ (51.8) | 21% ✅ → 21% ✅ (49.4) |
| 30 turns, 4 players, planning | 20% ✅ → 29% ✅ (54.6) | 28% ✅ → 22% ✅ (53.0) | 25% ✅ → 25% ✅ (52.8) | 26% ✅ → 24% ✅ (52.4) |
| 50 turns, 2 players, normal | 58% ✅ → 67% ❌ (75.8) | 43% ✅ → 42% ✅ (68.8) | 53% ✅ → 47% ✅ (70.7) | 45% ✅ → 43% ✅ (71.7) |
| 50 turns, 2 players, planning | 54% ✅ → 52% ✅ (78.3) | 48% ✅ → 41% ✅ (75.2) | 50% ✅ → 60% ❌ (77.8) | 48% ✅ → 48% ✅ (77.4) |
| 50 turns, 4 players, normal | 30% ❌ → 28% ✅ (73.8) | 23% ✅ → 23% ✅ (70.2) | 26% ✅ → 22% ✅ (71.1) | 21% ✅ → 28% ✅ (71.4) |
| 50 turns, 4 players, planning | 23% ✅ → 25% ✅ (75.6) | 22% ✅ → 24% ✅ (75.0) | 25% ✅ → 20% ✅ (73.0) | 29% ✅ → 32% ❌ (76.6) |

(After: average final score in brackets.) Boredom 23–28% before and after; lead changes 2.3–5.7 → 2.3–5.4; won by 3 or
less 22–39% → 20–36%; draws 0–1 per line; go home 15–54 → 12–52 per line (after 3 turns without money 0); blocked turns
0–48 → 0–59; longest blocked streak 2; failed visa tests 13.8–16.9% → 15.3–17.6%. The biggest shifts (Business −16,
Backpacker +9 on the 30-turn map with 2 players; Luxury +10 with one wonder on the 50-turn map) are far beyond chance
(±1.5 points with 2 players). The cause was not measured.

## Step 2.11 (2026-11-21): Kris Ann, the 5th profile — before and after

Extended lab (`lab2.ts`, 1,600 games per line). Lab changes (owner-approved): seat 0 stands for the person and chooses
a profile at random among the free ones; the robots take Kris Ann first, so she is in every robot game; the report
counts the old 4 profiles of 32 and Kris Ann apart (of 8). With 2 players each old profile plays only about 400 games
per line: about ±2.5 points by chance (4 players ±1.2). Before: the game on main (`before211`); after: the built game
(`build211`), identical to the scratch version KA5 in all 40 results.

**Before: 30 of 32** (as in step 2.8). **After: old profiles 26 of 32, Kris Ann 8 of 8, 34 of 40.** Robot check: robots
pay for 39–59% → 42–56% of their trips.

| Line | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|
| 30 turns, 2 players, normal | 56% ✅ → 42% ✅ (57.9) | 48% ✅ → 56% ✅ (53.7) | 42% ✅ → 48% ✅ (52.5) | 54% ✅ → 57% ✅ (56.4) | 49% ✅ (55.1) |
| 30 turns, 2 players, planning | 57% ✅ → 54% ✅ (61.1) | 52% ✅ → 45% ✅ (58.1) | 45% ✅ → 45% ✅ (57.4) | 46% ✅ → 44% ✅ (57.9) | 53% ✅ (59.9) |
| 30 turns, 4 players, normal | 31% ❌ → 29% ✅ (52.4) | 21% ✅ → 26% ✅ (50.5) | 27% ✅ → 26% ✅ (50.9) | 21% ✅ → 24% ✅ (51.8) | 21% ✅ (51.3) |
| 30 turns, 4 players, planning | 20% ✅ → 24% ✅ (54.8) | 28% ✅ → 27% ✅ (54.9) | 25% ✅ → 22% ✅ (54.1) | 26% ✅ → 23% ✅ (55.2) | 28% ✅ (56.4) |
| 50 turns, 2 players, normal | 58% ✅ → 56% ✅ (77.9) | 43% ✅ → 35% ❌ (74.0) | 53% ✅ → 41% ✅ (74.7) | 45% ✅ → 57% ✅ (81.5) | 53% ✅ (78.2) |
| 50 turns, 2 players, planning | 54% ✅ → 43% ✅ (84.7) | 48% ✅ → 68% ❌ (85.5) | 50% ✅ → 56% ✅ (84.3) | 48% ✅ → 41% ✅ (84.2) | 48% ✅ (85.0) |
| 50 turns, 4 players, normal | 30% ❌ → 36% ❌ (75.8) | 23% ✅ → 19% ❌ (70.8) | 26% ✅ → 26% ✅ (73.3) | 21% ✅ → 24% ✅ (73.4) | 20% ✅ (74.1) |
| 50 turns, 4 players, planning | 23% ✅ → 16% ❌ (76.0) | 22% ✅ → 30% ❌ (79.5) | 25% ✅ → 24% ✅ (77.5) | 29% ✅ → 30% ✅ (80.3) | 25% ✅ (79.6) |

(After: average final score in brackets.) Boredom 23–28% → 22–32% (average 25.3% → 26.2%); lead changes 2.3–5.7 →
3.0–6.6 (average 3.84 → 4.60); won by 3 or less 22–39% → 25–38% (29.5% → 31.8%); draws 0–1 → 0 per line; go home
15–54 → 4–48 per line (after 3 turns without money 0); blocked turns 0–48 → 0–50; longest blocked streak 2; failed
visa tests 13.8–16.9% → 14.4–16.4%. The 6 misses (all on the 50-turn map) are profiles doing well with one robot type
and badly with the other (Business 35% / 68%, Backpacker 36% / 16%, Business 19% / 30%); a card mix moves both
together, so it can't fix them. Checked with a point breakdown (300–800 games): in 2-player games Kris Ann's opponent
owns every business and earns her paid tickets; the Backpacker is the only profile that gains nothing from planning.

**Every version measured** (1,600 games per line; old profiles of 32 / Kris Ann of 8 / points outside the target /
average boredom / lead changes / won by 3 or less; "mix" = card mix tuned per map, profile and player count):

| Version | Kris Ann's rules and cards | Old | KA | Outside | Boredom | Lead | Close |
|---|---|---|---|---|---|---|---|
| F1–F5 | the starting design + one lever each (no business; plane 4; helper cards; bus; +1 per part) | 5–18 | 0–6 | 152–530 | 22.3–27.7% | 3.9–4.6 | 25–31% |
| TA | no business, plane 4 + mix | 25 | 7 | 32 | 27.7% | 4.63 | 32.1% |
| TB | + 1 point per big-country part + mix | 16 | 2 | 98 | 23.8% | 4.64 | 30.3% |
| TC / TD | TA + helper cards / + bus, mix | 21 / 24 | 8 / 8 | 43 / 21 | 27.6 / 27.0% | 4.6 | 32% |
| TE / TF | TA / TC + "lose a turn" half as often, mix | 23 / 19 | 7 / 8 | 35 / 29 | 26.9 / 26.8% | 4.6 | 31–32% |
| **TG** | **TD + "lose a turn" half as often, mix** | **26** | **8** | **22** | **26.2%** | **4.56** | **31.3%** |
| TH | TD + helper cards (old points), mix | 26 | 8 | 21 | 27.0% | 4.55 | 32.3% |
| GF2 / MF2 | tickets 1 above the dearest, quiz trips as fast as paid, her cards tuned; from TG / from N1 | 17 / 22 | 7 / 8 | 49 / 37 | 25.7 / 26.5% | 3.8 | 31% |
| GS2 / MS2 | the same with normal quiz times | 20 / 22 | 5 / 5 | 58 / 56 | 26.5 / 27.3% | 4.2 | 31% |
| FT / FR | TG with tickets 1 above the dearest, her cards; FR with robots counting each big-country part | 22 / 23 | 5 / 7 | 53 / 34 | 27.4 / 28.6% | 4.2 / 4.5 | 31 / 33% |
| TX2 | TG + her cards, normal "lose a turn" cards | 24 | 8 | 39 | 27.0% | 4.57 | 31.6% |
| KA1 / KA2 | TG + her cards, points adding up to 0 | 25 / 25 | 7 / 7 | 25 / 23 | 26.2% | 4.6 | 31.8% |
| KA3 | TG + her cards, 50-turn points a little kinder | 26 | 8 | 24 | 26.2% | 4.60 | 31.9% |
| KA4 | KA1 with her cards half as often on the 50-turn map | 24 | 8 | 22 | 26.2% | 4.59 | 31.5% |
| **KA5 (built)** | **KA3, none of her cards twice in a game** | **26** | **8** | **24** | **26.2%** | **4.60** | **31.8%** |

## Step 2.12, part J1 (2026-11-21/22): the 100-turn game and catch-up cards — measured, owner's final decision

Extended lab (`lab2.ts`), every run in scratch copies outside the project; nothing in `src/` changed. Test-only changes
in the scratch copies: a draft 126-area map (`scripts/map100-review.ts`, facts borrowed from the 50-turn areas), a lab
option for the 100-turn lines and for the first game number (to play new games), and the catch-up rule. Exact card
mixes: `docs/card-mix-2.12.json`. They come into the game in J2 (owner-approved).

**Today's game at more games (main, unchanged):** 34 of 40 at 1,600 games per line (step 2.11), **32 of 40 at 3,200**,
32 of 40 on 3,200 and on 6,400 new games (games 3,201–9,600). The 34 had two borderline results inside by luck (Business
20%, Luxury 39%, 50 turns); it was also the best of about 30 versions measured on the same 1,600 games, so a little
flattering. Averages: boredom 26.2–26.3%, lead changes 4.57–4.59, won by 3 or less 31.9%.

**100 turns** (lines 100 turns × 2 and 4 players × normal and planning robots; fair of 20):

| Version | Games per line | Fair | Boredom | Lead changes | Won by ≤3 |
|---|---|---|---|---|---|
| First run: cards every 10, the 50-turn card mix | 3,200 | 7 | 24–26% | 4.2–8.6 | 16–30% |
| Cards every 5, card mix tuned (6 tries) | 800 | best 13 | 25.1% | 6.6 | 22% |
| + catch-up ×1 / ×2 / ×3 / ×5 (4–6 tries each) | 800 | best 12 / 14 / 15 / 14 | 25.1% | 8.6 / 9.7 / 10.5 / 11.4 | 37 / 46 / 48 / 55% |
| **F3-2 (frozen): every 5, its mix, catch-up ×3** | **3,200** | **16** | **25.1%** | **10.5** | **50.2%** |
| F3-2, first half of the same games | 1,600 | 15 | 25.1% | 10.5 | 50% |
| F3-2, new games 3,201–6,400 / 3,201–9,600 | 3,200 / 6,400 | 16 / 15 | 25.1% | 10.5 | 50% |
| Business extra catch-up, 4 players (3 tries) | 800 | 13–15 | 25.1% | 10.6–10.8 | 48–50% |

F3-2 at 3,200 (average score in brackets): 2 players normal: Backpacker 51% (128.9), Business 42% (119.2), Luxury 54%
(121.9), Nomad 43% (123.7), Kris Ann 53% (125.4); 2 players planning: 49%, 60%, 46%, 57%, 47%; 4 players normal: 30%,
**17%** ❌, 26%, 21%, 29%; 4 players planning: **20%** ❌ (just under), **32%** ❌, 22%, **31%** ❌, 21%. Robot check: robots pay
for 38–58% of their trips. Go home after 3 turns without money 0; longest blocked streak 2 (3 on 6,400 new games); failed
visa tests 15–16%. Bad-card shares of the 100-turn mix: Kris Ann 28–31%, the others 41–66%. On 6,400 new games the misses
are Business 4 players 17% / 33%, Business 2 players planning 63%, Backpacker 4 players normal 31%, Kris Ann 4 players
planning 19.5%.

Why the first run was unfair (point split, scratch script, 60–300 games): in 2-player games Kris Ann's opponent owns every
business, so her tickets, visas and tour fees (about 10 points a game) go to the opponent; her +3 per big country does not
grow with the game. The misses left after tuning are a profile doing well with one robot type and badly with the other:
the planning Business uses its cheap fast trips better (about 83 areas a game against 75). Card rules can't separate them.

**30 and 50 turns with catch-up** (fair of 40, 3,200 games per line):

| Version | Fair | Boredom | Lead changes | Won by ≤3 |
|---|---|---|---|---|
| Today (TG) | 32 | 26.2% | 4.59 | 31.9% |
| Catch-up ×1 / ×2 / ×3, today's mix | 26 / 23 / 22 | 26.1–26.2% | 5.43 / 5.91 / 6.19 | 42.4 / 47.8 / 50.0% |
| **K1-3: catch-up ×1, card mix tuned (tries 3–6 the same)** | **33** | **26.2%** | **5.40** | **42.9%** |
| K1-3, first half of the same games (1,600) | 31 | 26.2% | 5.40 | 42.9% |
| K1-3, new games 3,201–6,400 / 3,201–9,600 | 32 / 32 | 26.2–26.3% | 5.38–5.39 | 42.4–42.6% |

Try 1 of the tuning repeated the earlier catch-up ×1 run exactly (0 differences in 8 lines). On new games today's game
and K1-3 are equally fair (32 of 40); K1-3 is clearly more exciting. K1-3 misses (6,400 new games): 30 turns 2 players
normal Business 60.3%; 50 turns 2 players normal Nomad 61.4%; 2 players planning Business 64.2%, Luxury 61.1%; 4 players
normal Backpacker 35.0%, Business 19.2%; 4 players planning Backpacker 17.4%, Business 31.3%. Bad-card shares of K1-3:
30 turns 28–62%, 50 turns 37–66%.

**Owner's final decision (2026-11-22):** the 30- and 50-turn games adopt catch-up ×1 (K1-3); the 100-turn game F3-2.
Fairness about 80% at 3,200 games per line is accepted (the 34 of 40 at 1,600 stays the aim).

## Step 2.12, part J2 (2026-11-22): the built game measures as J1

The game with the 100-turn map, the three card mixes and catch-up built in (`src/`), measured once per map with the
lab options of J2 (`lab2.ts <label> 3200` and `lab2.ts <label> 3200 --lines=100`, games 1–3,200 per line, the same
seeds as J1). Both match the J1 scratch versions exactly.

**30 and 50 turns (K1-3): old profiles 25 of 32, Kris Ann 8 of 8, 33 of 40.** Robot check: robots pay for 42–56% of
their trips. Averages: boredom 26.2%, lead changes 5.40, won by 3 or less 42.9%.

| Line | Backpacker | Business | Luxury | Nomad | Kris Ann | Boredom | Excitement |
|---|---|---|---|---|---|---|---|
| 30 turns, 2 players, normal | 47% ✅ (59.0) | 59% ✅ (52.9) | 49% ✅ (53.0) | 52% ✅ (56.3) | 48% ✅ (55.5) | 29% | 4.0 lead changes, 41% won by ≤3 |
| 30 turns, 2 players, planning | 48% ✅ (61.4) | 46% ✅ (57.5) | 53% ✅ (58.8) | 44% ✅ (59.2) | 52% ✅ (60.0) | 32% | 4.6 lead changes, 38% won by ≤3 |
| 30 turns, 4 players, normal | 30% ✅ (52.1) | 23% ✅ (50.3) | 25% ✅ (51.2) | 26% ✅ (51.8) | 22% ✅ (51.5) | 27% | 4.9 lead changes, 48% won by ≤3 |
| 30 turns, 4 players, planning | 22% ✅ (54.3) | 27% ✅ (54.9) | 24% ✅ (54.7) | 25% ✅ (55.5) | 27% ✅ (56.6) | 27% | 5.4 lead changes, 48% won by ≤3 |
| 50 turns, 2 players, normal | 49% ✅ (77.4) | 39% ❌ (74.4) | 42% ✅ (75.8) | 59% ✅ (81.8) | 52% ✅ (78.7) | 23% | 4.9 lead changes, 41% won by ≤3 |
| 50 turns, 2 players, planning | 52% ✅ (86.0) | 66% ❌ (84.7) | 60% ✅ (84.5) | 40% ❌ (84.2) | 46% ✅ (85.2) | 26% | 5.4 lead changes, 37% won by ≤3 |
| 50 turns, 4 players, normal | 34% ❌ (75.2) | 19% ❌ (71.7) | 26% ✅ (73.6) | 22% ✅ (73.3) | 25% ✅ (74.8) | 22% | 6.6 lead changes, 45% won by ≤3 |
| 50 turns, 4 players, planning | 17% ❌ (76.4) | 31% ❌ (79.6) | 23% ✅ (78.1) | 28% ✅ (79.9) | 25% ✅ (79.8) | 24% | 7.4 lead changes, 46% won by ≤3 |

Go home 12–94 per line (after 3 turns without money 0); blocked turns 0–105; longest blocked streak 2; failed visa tests
15.1–16.1%; draws 0–1 per line.

**100 turns (F3-2): old profiles 12 of 16, Kris Ann 4 of 4, 16 of 20.** Robot check: robots pay for 38–58% of their
trips. Averages: boredom 25.1%, lead changes 10.52, won by 3 or less 50.2%.

| Line | Backpacker | Business | Luxury | Nomad | Kris Ann | Boredom | Excitement |
|---|---|---|---|---|---|---|---|
| 100 turns, 2 players, normal | 51% ✅ (128.9) | 42% ✅ (119.2) | 54% ✅ (121.9) | 43% ✅ (123.7) | 53% ✅ (125.4) | 26% | 8.6 lead changes, 44% won by ≤3 |
| 100 turns, 2 players, planning | 49% ✅ (131.7) | 60% ✅ (131.6) | 46% ✅ (134.6) | 57% ✅ (133.5) | 47% ✅ (133.4) | 24% | 10.0 lead changes, 55% won by ≤3 |
| 100 turns, 4 players, normal | 30% ✅ (122.3) | 17% ❌ (116.8) | 26% ✅ (120.5) | 21% ✅ (119.9) | 29% ✅ (121.4) | 26% | 11.0 lead changes, 50% won by ≤3 |
| 100 turns, 4 players, planning | 20% ❌ (126.6) | 32% ❌ (128.7) | 22% ✅ (127.6) | 31% ❌ (129.0) | 21% ✅ (128.2) | 24% | 12.4 lead changes, 52% won by ≤3 |

Go home 40–138 per line (after 3 turns without money 0); blocked turns 0–75; longest blocked streak 2; failed visa tests
15.4–16.0%; draws 0. Time on this machine (4 cores): 11 minutes (30 and 50 turns), 26 minutes (100 turns).

## Step 2.12, part J4 (2026-11-25): the 100-turn facts change nothing in robot games

After J4 (every 100-turn area with its own 12 facts and 2 test-only geography facts), the 4 lines of the 100-turn game
were measured again (owner-approved): `lab2.ts J4 3200 --lines=100`, games 1–3,200 per line, the same seeds as J2.
**Every line is identical to J2**: 16 of 20 (old profiles 12 of 16, Kris Ann 4 of 4), the same win shares, average scores,
boredom (24–26%), lead changes (8.6–12.4), won by 3 or less (44–55%), go home, blocked turns and failed visa tests
(15.4–16.0%). Robots answer at a fixed rate whatever the question, so which fact is drawn does not change their games.
The 30- and 50-turn maps were not run (their facts did not change).

## Step 2.12c (2026-11-26): the visa test with challenges

The visa test also asks the capital, neighbour and money challenges about the area's countries (owner's choice A). Robots
answer at the same rate, so only which questions are drawn changes, and with it the dice. Measured (owner-approved) with
`lab2.ts C2 3200` and `lab2.ts C2-100 3200 --lines=100`, games 1–3,200 per line, the same seeds as J2:
**30 and 50 turns 34 of 40** (J2: 33; old profiles 26 of 32, Kris Ann 8 of 8), **100 turns 18 of 20** (J2: 16). Every win
share is within 2 points of J2 (the dice change with the questions drawn); the lines that changed fair/unfair were at the
edge of the target (30 turns, 2 players, normal: Business 59% → 61% ❌; 50 turns, 2 players, planning: Nomad 40% ✅;
50 turns, 4 players, normal: Business 19% → 20% ✅; 100 turns, 4 players: Backpacker 20% ✅, Nomad 31% → 30% ✅).
Boredom 22–32% and 24–26%, lead changes 4.0–7.4 and 8.7–12.3, won by 3 or less 37–49% and 44–55%: the same as J2. Failed
visa tests 14.8–16.2% (J2 15.1–16.1%); longest blocked streak 2, once 3 on 100 turns.

## Step 2.12 J6 (2026-11-26): the owner's route changes, measured and taken back

The owner's new routes were measured (owner-approved) with `lab2.ts J6 3200` and `lab2.ts J6-100 3200 --lines=100`, games
1–3,200 per line, the same seeds as J2. 30 and 50 turns, with only Alaska ✈️ USA East instead of USA West: **29 of 40**
(2.12c: 34; old profiles 21 of 32, Kris Ann 8 of 8); the misses were mostly 2 players and 50 turns (Business 65–71%, Nomad
and Luxury 30–35% with planning robots). 100 turns, with 11 more route changes (22 airports, 16 ports, 26 routes): **12 of
20** (2.12c: 18; old profiles 9 of 16, Kris Ann 3 of 4). Boredom 21–30% and 22–26%, lead changes 4.0–7.2 and 8.9–12.1, won
by 3 or less 35–46% and 45–54%: about the same as 2.12c. The owner took every route change back, so the 2.12c numbers stand
(the lab was not run again).

## The last fairness test, Part 1 (2026-12-30): the game now against 3f45862 ("R13")

Measure only; nothing in `src/` changed. Two copies outside the project: 3f45862 and the game of 951a33c. `lab2.ts` on 3f45862 gives **34 of 40**
again for 30 and 50 turns; the 100-turn lines were played with a more detailed scratch tool (same seeds and seats, 0 differences from `lab2.ts`
on the 8 lines of 30 and 50 turns) and give **18 of 20** again. Every line was played twice: games 1–3,200 and new games 3,201–6,400.

**The lab robots are not the game's robots.** The lab's planner (`scripts/balance-lab/planner.ts`) counts a whole country for the bus only
(`kind === 'bus'`), not for the car, so the lab robots take the car from Mexico on 0–20% of the offers, the real Normal and Hard robots on 66–80%
(20–40 games per map). The normal lab robot (N2) otherwise makes the same move as the real Normal robot 97–99% of the time; the planning lab robot (P4) the
same as the real Hard robot only 79–83% (all lab robots play with Normal's accuracy, Hard answers 90% right). Proof: with the car counted in a
copy, N2 plays exactly as the real Normal robot (30 turns, 2 and 4 players, 1,600 games each, identical results). So every result above this
section, and the card mixes K1-3 and F3-2 tuned on it, stand for robots that don't take the car.

**Fair results** (targets: 40–60% with 2 players, 20–30% with 4):

| Robots | Map | 3f45862, games 1–3,200 | now | 3f45862, new games | now | 3f45862, all 6,400 | now |
|---|---|---|---|---|---|---|---|
| lab (N2, P4) | 30 turns | 19 of 20 | 19 of 20 | 20 of 20 | 20 of 20 | 20 of 20 | 20 of 20 |
| lab (N2, P4) | 50 turns | 15 of 20 | 13 of 20 | 13 of 20 | 13 of 20 | 13 of 20 | 13 of 20 |
| lab (N2, P4) | 100 turns | 18 of 20 | 16 of 20 | 12 of 20 | 12 of 20 | 15 of 20 | 13 of 20 |
| real (Easy, Normal, Hard) | 30 turns | 12 of 30 | 11 of 30 | 11 of 30 | 11 of 30 | 12 of 30 | 11 of 30 |
| real (Easy, Normal, Hard) | 50 turns | 15 of 30 | 14 of 30 | 16 of 30 | 16 of 30 | 15 of 30 | 15 of 30 |
| real (Easy, Normal, Hard) | 100 turns | 21 of 30 | 17 of 30 | 21 of 30 | 21 of 30 | 22 of 30 | 20 of 30 |

A line with the lab robots on 100 turns moves between 12 and 18 of 20 from one set of games to the other, so 18 of 20 was partly luck.

**Every profile, all 6,400 games per line: wins 3f45862 → now (average score now); ❌ outside the target now**

| Line | Backpacker | Business | Luxury | Nomad | Kris Ann | Boredom | Lead changes | Won by ≤3 |
|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players, lab normal | 47% → 45% (59.1) | 59% → 59% (53.6) | 49% → 50% (53.5) | 55% → 57% (56.9) | 47% → 47% (55.8) | 29% → 29% | 4.0 → 4.4 | 41% → 41% |
| 30 turns, 2 players, lab planning | 50% → 52% (61.9) | 46% → 45% (57.7) | 53% → 54% (59.6) | 44% → 45% (59.8) | 52% → 51% (60.3) | 32% → 32% | 4.5 → 5.0 | 37% → 37% |
| 30 turns, 2 players, Easy | 73% → 73% ❌ (52.6) | 74% → 75% ❌ (47.8) | 74% → 74% ❌ (46.0) | 73% → 74% ❌ (50.5) | 27% → 26% ❌ (44.6) | 32% → 32% | 3.2 → 3.4 | 32% → 32% |
| 30 turns, 2 players, Normal | 46% → 45% (56.8) | 75% → 76% ❌ (58.3) | 73% → 75% ❌ (55.3) | 84% → 84% ❌ (60.2) | 30% → 30% ❌ (54.4) | 27% → 27% | 4.1 → 4.3 | 35% → 35% |
| 30 turns, 2 players, Hard | 29% → 28% ❌ (61.3) | 67% → 70% ❌ (68.1) | 22% → 23% ❌ (58.3) | 67% → 70% ❌ (69.9) | 54% → 53% (65.4) | 35% → 35% | 4.8 → 5.1 | 35% → 35% |
| 30 turns, 4 players, lab normal | 29% → 28% (52.0) | 22% → 23% (50.1) | 25% → 26% (51.4) | 27% → 26% (52.0) | 22% → 22% (51.5) | 27% → 27% | 4.9 → 5.0 | 48% → 47% |
| 30 turns, 4 players, lab planning | 22% → 21% (54.2) | 25% → 26% (55.0) | 25% → 25% (55.1) | 26% → 25% (56.0) | 27% → 27% (56.7) | 27% → 27% | 5.4 → 5.6 | 46% → 46% |
| 30 turns, 4 players, Easy | 27% → 26% (44.1) | 20% → 20% ❌ (42.2) | 29% → 30% (44.6) | 28% → 27% (45.0) | 23% → 22% (43.8) | 33% → 33% | 4.4 → 4.3 | 46% → 45% |
| 30 turns, 4 players, Normal | 19% → 18% ❌ (51.3) | 25% → 25% (51.9) | 28% → 29% (53.6) | 39% → 39% ❌ (55.6) | 17% → 17% ❌ (52.4) | 27% → 27% | 4.9 → 5.0 | 45% → 45% |
| 30 turns, 4 players, Hard | 16% → 15% ❌ (56.0) | 24% → 24% (56.7) | 25% → 26% (58.4) | 22% → 22% (57.1) | 35% → 35% ❌ (60.2) | 31% → 31% | 6.1 → 6.1 | 49% → 49% |
| 50 turns, 2 players, lab normal | 49% → 50% (77.8) | 41% → 42% (75.4) | 43% → 44% (76.3) | 61% → 63% ❌ (82.2) | 52% → 50% (78.8) | 23% → 23% | 5.0 → 5.2 | 41% → 41% |
| 50 turns, 2 players, lab planning | 51% → 52% (86.6) | 64% → 64% ❌ (85.0) | 61% → 64% ❌ (85.5) | 41% → 43% (85.0) | 46% → 44% (85.4) | 26% → 26% | 5.4 → 5.8 | 37% → 37% |
| 50 turns, 2 players, Easy | 75% → 75% ❌ (76.9) | 65% → 66% ❌ (73.4) | 65% → 66% ❌ (71.9) | 71% → 72% ❌ (76.5) | 31% → 30% ❌ (70.7) | 25% → 25% | 5.0 → 5.2 | 32% → 32% |
| 50 turns, 2 players, Normal | 56% → 57% (77.7) | 36% → 36% ❌ (76.9) | 57% → 59% (78.2) | 61% → 63% ❌ (83.4) | 47% → 46% (78.7) | 22% → 22% | 6.0 → 6.1 | 42% → 41% |
| 50 turns, 2 players, Hard | 69% → 71% ❌ (88.0) | 59% → 58% (93.0) | 26% → 27% ❌ (85.8) | 49% → 50% (94.2) | 49% → 48% (91.0) | 25% → 25% | 7.1 → 7.3 | 43% → 42% |
| 50 turns, 4 players, lab normal | 34% → 34% ❌ (75.2) | 19% → 19% ❌ (71.7) | 26% → 27% (73.6) | 23% → 22% (73.4) | 24% → 24% (74.6) | 22% → 22% | 6.6 → 6.7 | 45% → 44% |
| 50 turns, 4 players, lab planning | 18% → 18% ❌ (76.6) | 31% → 31% ❌ (79.7) | 23% → 24% (78.4) | 28% → 28% (80.0) | 25% → 24% (79.9) | 24% → 24% | 7.3 → 7.3 | 46% → 46% |
| 50 turns, 4 players, Easy | 31% → 31% ❌ (68.4) | 25% → 25% (66.9) | 22% → 22% (66.7) | 29% → 29% (69.0) | 20% → 19% ❌ (67.2) | 26% → 26% | 5.9 → 6.1 | 44% → 44% |
| 50 turns, 4 players, Normal | 25% → 24% (75.2) | 27% → 26% (75.1) | 22% → 22% (74.7) | 33% → 34% ❌ (77.3) | 20% → 20% ❌ (75.7) | 22% → 22% | 6.8 → 6.9 | 44% → 44% |
| 50 turns, 4 players, Hard | 14% → 14% ❌ (80.0) | 28% → 29% (83.9) | 28% → 28% (83.9) | 22% → 22% (82.5) | 31% → 31% ❌ (85.9) | 24% → 25% | 8.3 → 8.4 | 44% → 44% |
| 100 turns, 2 players, lab normal | 51% → 50% (129.3) | 41% → 40% ❌ (119.5) | 52% → 51% (121.3) | 42% → 41% (124.0) | 54% → 54% (125.8) | 26% → 26% | 8.7 → 9.0 | 45% → 43% |
| 100 turns, 2 players, lab planning | 50% → 52% (133.0) | 62% → 60% ❌ (132.3) | 45% → 47% (134.9) | 56% → 60% (133.4) | 47% → 45% (133.7) | 24% → 24% | 10.0 → 10.4 | 55% → 54% |
| 100 turns, 2 players, Easy | 60% → 59% (120.5) | 55% → 56% (115.6) | 53% → 54% (114.0) | 56% → 56% (119.0) | 44% → 44% (116.8) | 29% → 29% | 9.2 → 9.4 | 44% → 43% |
| 100 turns, 2 players, Normal | 58% → 56% (130.2) | 37% → 37% ❌ (123.4) | 58% → 60% ❌ (127.9) | 56% → 55% (126.7) | 48% → 48% (128.0) | 25% → 25% | 9.1 → 9.4 | 43% → 42% |
| 100 turns, 2 players, Hard | 49% → 48% (138.8) | 44% → 48% (131.9) | 59% → 60% (135.3) | 50% → 50% (137.4) | 50% → 49% (137.2) | 24% → 24% | 10.6 → 10.7 | 54% → 54% |
| 100 turns, 4 players, lab normal | 31% → 31% ❌ (122.6) | 17% → 17% ❌ (117.0) | 27% → 26% (120.9) | 21% → 21% (120.1) | 28% → 29% (121.9) | 26% → 26% | 11.0 → 11.3 | 50% → 50% |
| 100 turns, 4 players, lab planning | 20% → 21% (126.6) | 33% → 32% ❌ (128.9) | 24% → 24% (127.8) | 30% → 30% ❌ (129.1) | 20% → 20% ❌ (128.1) | 24% → 24% | 12.5 → 12.5 | 52% → 53% |
| 100 turns, 4 players, Easy | 36% → 36% ❌ (116.8) | 25% → 25% (114.2) | 23% → 22% (113.8) | 30% → 30% (116.2) | 15% → 15% ❌ (112.7) | 29% → 29% | 11.1 → 11.2 | 47% → 46% |
| 100 turns, 4 players, Normal | 26% → 26% (123.9) | 20% → 19% ❌ (120.4) | 30% → 29% (123.7) | 24% → 24% (123.6) | 25% → 26% (124.1) | 25% → 25% | 11.5 → 11.7 | 48% → 48% |
| 100 turns, 4 players, Hard | 39% → 38% ❌ (133.2) | 16% → 16% ❌ (126.6) | 39% → 40% ❌ (132.5) | 13% → 13% ❌ (128.6) | 19% → 19% ❌ (131.2) | 24% → 24% | 12.4 → 12.5 | 48% → 48% |

By chance alone a result moves about ±1.2 points for Kris Ann (2 players), ±1.0 (4 players), ±2.5 and ±1.2 for the others.

**Boredom per profile now** (share of their turns that bring 0 points, or are blocked or lost; real robots, average of the 6 lines of a map):

| Map | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|
| 30 turns | 31% | 26% | 31% | 29% | 33% |
| 50 turns | 23% | 22% | 24% | 24% | 26% |
| 100 turns | 26% | 27% | 25% | 25% | 26% |

**Kris Ann at each level, now** (3,200 games per line, games 1–3,200; her wins, average score in brackets):

| Map | Kris Ann | others Easy | others Normal | others Hard |
|---|---|---|---|---|
| 30 turns, 2 players | Easy | 26% (44.6) | 11% (45.2) | 7% (46.9) |
| 30 turns, 2 players | Normal | 58% (52.6) | 29% (54.3) | 26% (56.3) |
| 30 turns, 2 players | Hard | 91% (63.6) | 73% (65.4) | 52% (65.4) |
| 30 turns, 4 players | Easy | 22% (43.8) | 5% (44.7) | 3% (45.7) |
| 30 turns, 4 players | Normal | 56% (52.5) | 16% (52.2) | 12% (53.7) |
| 30 turns, 4 players | Hard | 81% (60.0) | 43% (59.6) | 35% (60.2) |
| 50 turns, 2 players | Easy | 30% (70.7) | 21% (71.5) | 11% (73.2) |
| 50 turns, 2 players | Normal | 57% (77.5) | 45% (78.7) | 21% (79.8) |
| 50 turns, 2 players | Hard | 78% (87.4) | 68% (88.4) | 48% (90.9) |
| 50 turns, 4 players | Easy | 20% (67.2) | 8% (68.9) | 3% (70.1) |
| 50 turns, 4 players | Normal | 45% (74.3) | 20% (75.8) | 10% (77.1) |
| 50 turns, 4 players | Hard | 78% (83.7) | 49% (85.2) | 32% (86.0) |
| 100 turns, 2 players | Easy | 42% (116.6) | 37% (119.5) | 30% (123.6) |
| 100 turns, 2 players | Normal | 59% (124.2) | 48% (128.1) | 53% (132.9) |
| 100 turns, 2 players | Hard | 70% (129.9) | 54% (131.3) | 49% (137.4) |
| 100 turns, 4 players | Easy | 15% (112.4) | 11% (116.5) | 7% (119.2) |
| 100 turns, 4 players | Normal | 32% (119.8) | 26% (123.9) | 17% (128.4) |
| 100 turns, 4 players | Hard | 46% (124.3) | 30% (126.8) | 20% (131.2) |

**Kris Ann, 3f45862 → now:** on average -0.4 points of win share over the 30 lines, -0.3 over the 18 lines with real robots; her average score rises by up
to 0.6 points, and most other profiles gain as much or more. Too small for a player to notice; she was already weak with the
real Easy and Normal robots in 3f45862.

## The last fairness test, Part 1b (2026-12-30): robots that play for the +1s and Skip Turn

Test robots in a copy (`smart-robots.mjs`, `measure3.ts`), never in the game. A first version chased the +1s from the first turn
and lost games by it (−6.1 to +1.1 points of win share on 30 and 50 turns, 3,200 games per line). The second version counts the
+1s only in the last 10 rounds and may buy below its reserve in the last 5. For Skip Turn ("+r") the robot plays the rest of the
game out 48 times both ways with its own dice and skips only if that is better. The changes are paired: the same games as in Part 1
(1 to 3,200). ± is the 95% margin.

**One robot plays for the most wonders, the others as today:**

| Map | games | wins today | change in wins (points of win share) | change in points | change in Kris Ann's wins |
|---|---|---|---|---|---|
| 30 turns, 2 players, Normal | 3200 | 65.6% | +0.4±0.5 | +0.14±0.05 | -0.8±0.5 |
| 30 turns, 2 players, Hard | 3200 | 46.9% | +0.6±0.3 | +0.02±0.02 | -0.5±0.3 |
| 30 turns, 4 players, Normal | 3200 | 27.6% | -0.1±0.6 | +0.08±0.06 | -0.1±0.6 |
| 30 turns, 4 players, Hard | 3200 | 21.0% | -0.1±0.4 | -0.02±0.04 | -0.1±0.5 |
| 50 turns, 2 players, Normal | 3200 | 53.4% | -0.1±0.4 | -0.03±0.03 | -0.1±0.4 |
| 50 turns, 2 players, Hard | 3200 | 50.7% | -0.5±0.5 | -0.10±0.04 | +0.3±0.5 |
| 50 turns, 4 players, Normal | 3200 | 26.8% | +0.6±0.6 | +0.11±0.05 | -0.9±0.6 |
| 50 turns, 4 players, Hard | 3200 | 23.9% | -0.1±0.5 | +0.03±0.03 | -1.0±0.6 |
| 100 turns, 2 players, Normal | 3200 | 52.9% | -0.1±0.2 | +0.01±0.02 | -0.1±0.2 |
| 100 turns, 2 players, Hard | 3200 | 50.1% | +0.4±0.4 | +0.14±0.02 | -0.7±0.4 |
| 100 turns, 4 players, Normal | 3200 | 26.1% | -0.1±0.3 | +0.02±0.02 | -0.1±0.3 |
| 100 turns, 4 players, Hard | 3200 | 26.9% | -0.6±0.4 | -0.04±0.03 | -0.2±0.4 |

Together: 2 players +0.1 ± 0.2, 4 players −0.1 ± 0.2 (19,200 games each).

**One robot plays for the most Business Points, the others as today:**

| Map | games | wins today | change in wins (points of win share) | change in points | change in Kris Ann's wins |
|---|---|---|---|---|---|
| 30 turns, 2 players, Normal | 3200 | 65.6% | -1.5±0.5 | -0.57±0.07 | +1.5±0.5 |
| 30 turns, 2 players, Hard | 3200 | 46.9% | +0.3±0.2 | +0.10±0.02 | -0.3±0.2 |
| 30 turns, 4 players, Normal | 3200 | 27.6% | +0.9±0.5 | +0.10±0.05 | -0.2±0.4 |
| 30 turns, 4 players, Hard | 3200 | 21.0% | -0.0±0.4 | -0.04±0.04 | +0.2±0.4 |
| 50 turns, 2 players, Normal | 3200 | 53.4% | +0.0±0.0 | +0.00±0.00 | +0.0±0.0 |
| 50 turns, 2 players, Hard | 3200 | 50.7% | +0.0±0.0 | +0.00±0.00 | +0.0±0.0 |
| 50 turns, 4 players, Normal | 3200 | 26.8% | +0.2±0.5 | +0.03±0.04 | -0.1±0.4 |
| 50 turns, 4 players, Hard | 3200 | 23.9% | +0.1±0.4 | +0.05±0.04 | +0.3±0.4 |
| 100 turns, 2 players, Normal | 3200 | 52.9% | +0.0±0.0 | +0.00±0.00 | +0.0±0.0 |
| 100 turns, 2 players, Hard | 3200 | 50.1% | +0.0±0.0 | +0.00±0.00 | +0.0±0.0 |
| 100 turns, 4 players, Normal | 3200 | 26.1% | -0.1±0.3 | +0.03±0.02 | +0.1±0.2 |
| 100 turns, 4 players, Hard | 3200 | 26.9% | +0.0±0.4 | +0.00±0.03 | +0.4±0.3 |

Together: 2 players −0.2 ± 0.1, 4 players +0.2 ± 0.2 (19,200 games each). ±0.0: with 2 players it changed nothing there.

**All robots play for both +1s** (3,200 games per line; wins in %): fair 42 → 41 of 90. Kris Ann −0.7 on average.

| Map | fair | Backpacker | Business | Luxury | Nomad | Kris Ann | turns without points % | lead changes | won by ≤ 3 % |
|---|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players, Easy | 0 → 0/5 | 75.6 → 73.6 | 74.5 → 76.8 | 73.8 → 72.4 | 73.2 → 74.7 | 25.7 → 25.6 | 32.2 → 32.2 | 3.40 → 3.40 | 31.4 → 30.1 |
| 30 turns, 2 players, Normal | 1 → 1/5 | 46.6 → 52.9 | 75.9 → 74.1 | 74.8 → 67.8 | 85.3 → 84.4 | 29.5 → 30.3 | 27.1 → 27.2 | 4.33 → 4.34 | 34.4 → 35.8 |
| 30 turns, 2 players, Hard | 1 → 1/5 | 27.5 → 29.3 | 68.6 → 67.7 | 23.6 → 22.1 | 71.1 → 70.4 | 52.5 → 52.8 | 34.9 → 34.6 | 5.05 → 5.01 | 35.7 → 35.2 |
| 30 turns, 4 players, Easy | 4 → 5/5 | 26.3 → 27.2 | 20.3 → 20.4 | 30.2 → 29.1 | 27.1 → 29.3 | 22.0 → 20.5 | 32.6 → 32.9 | 4.39 → 4.40 | 44.6 → 46.8 |
| 30 turns, 4 players, Normal | 2 → 2/5 | 19.1 → 19.0 | 26.1 → 26.3 | 29.3 → 29.6 | 36.8 → 36.0 | 16.4 → 16.6 | 26.8 → 26.7 | 5.00 → 4.99 | 44.3 → 44.2 |
| 30 turns, 4 players, Hard | 3 → 3/5 | 15.4 → 15.1 | 23.3 → 22.7 | 26.2 → 26.9 | 21.7 → 20.7 | 35.1 → 35.9 | 31.3 → 31.3 | 6.13 → 6.13 | 48.5 → 47.8 |
| 50 turns, 2 players, Easy | 0 → 0/5 | 74.6 → 75.3 | 67.6 → 70.5 | 66.4 → 67.9 | 71.9 → 72.5 | 29.8 → 28.4 | 25.3 → 25.3 | 5.16 → 5.16 | 31.7 → 31.6 |
| 50 turns, 2 players, Normal | 2 → 2/5 | 57.4 → 59.1 | 37.4 → 37.7 | 60.3 → 61.9 | 63.3 → 62.2 | 45.3 → 44.6 | 21.7 → 21.7 | 6.05 → 6.06 | 41.4 → 41.1 |
| 50 turns, 2 players, Hard | 3 → 2/5 | 71.5 → 70.3 | 58.6 → 62.3 | 27.4 → 26.2 | 51.5 → 57.4 | 47.7 → 45.9 | 25.4 → 25.5 | 7.24 → 7.26 | 42.5 → 42.3 |
| 50 turns, 4 players, Easy | 3 → 2/5 | 30.4 → 32.4 | 25.7 → 26.8 | 21.6 → 20.1 | 29.6 → 30.8 | 19.6 → 17.5 | 26.1 → 26.2 | 6.12 → 6.13 | 44.7 → 43.4 |
| 50 turns, 4 players, Normal | 3 → 3/5 | 23.2 → 23.6 | 26.3 → 26.5 | 23.1 → 25.2 | 34.0 → 34.3 | 19.9 → 17.7 | 22.0 → 21.9 | 6.91 → 6.90 | 44.6 → 43.5 |
| 50 turns, 4 players, Hard | 3 → 4/5 | 13.8 → 15.7 | 27.9 → 28.0 | 27.4 → 28.1 | 21.1 → 22.1 | 32.4 → 29.6 | 24.5 → 24.4 | 8.42 → 8.44 | 43.8 → 43.7 |
| 100 turns, 2 players, Easy | 5 → 4/5 | 59.9 → 60.4 | 59.1 → 59.1 | 55.3 → 55.4 | 57.4 → 56.9 | 42.1 → 42.1 | 28.9 → 28.9 | 9.45 → 9.45 | 43.0 → 43.2 |
| 100 turns, 2 players, Normal | 3 → 3/5 | 54.4 → 55.1 | 37.6 → 37.4 | 62.7 → 62.8 | 54.0 → 53.2 | 47.8 → 47.8 | 24.8 → 24.8 | 9.31 → 9.31 | 43.1 → 42.3 |
| 100 turns, 2 players, Hard | 4 → 4/5 | 45.5 → 47.7 | 45.4 → 49.9 | 60.9 → 61.0 | 52.0 → 52.7 | 49.0 → 47.2 | 24.1 → 24.1 | 10.64 → 10.65 | 54.8 → 53.8 |
| 100 turns, 4 players, Easy | 2 → 2/5 | 35.8 → 35.0 | 25.9 → 27.1 | 21.2 → 20.3 | 30.4 → 31.7 | 15.0 → 14.5 | 28.6 → 28.7 | 11.24 → 11.26 | 46.7 → 46.4 |
| 100 turns, 4 players, Normal | 3 → 3/5 | 25.1 → 25.8 | 19.7 → 19.5 | 31.1 → 30.6 | 23.4 → 23.6 | 25.6 → 25.3 | 25.4 → 25.4 | 11.69 → 11.70 | 47.7 → 48.4 |
| 100 turns, 4 players, Hard | 0 → 0/5 | 38.5 → 37.9 | 17.0 → 16.8 | 39.6 → 39.6 | 12.3 → 12.8 | 19.6 → 19.8 | 23.7 → 23.8 | 12.47 → 12.48 | 47.4 → 47.8 |

**One robot uses Skip Turn cleverly, the others never skip** (paired, points of win share):

| Map | games | change in wins | change in points | change in Kris Ann's wins | skips a game |
|---|---|---|---|---|---|
| 30 turns, 2 players, Normal | 1600 | +2.6±1.2 | +0.01±0.12 | -2.5±1.2 | 0.26 |
| 30 turns, 2 players, Hard | 1600 | +5.0±1.4 | +0.16±0.13 | -4.6±1.5 | 0.32 |
| 30 turns, 4 players, Normal | 1600 | +3.6±1.3 | +0.37±0.16 | -1.1±1.1 | 0.32 |
| 30 turns, 4 players, Hard | 1600 | +3.3±1.2 | +0.40±0.16 | -0.8±1.3 | 0.32 |
| 50 turns, 2 players, Normal | 1600 | +2.7±1.4 | +0.22±0.14 | -3.3±1.4 | 0.37 |
| 50 turns, 2 players, Hard | 1600 | +3.0±1.6 | +0.04±0.21 | -1.3±1.6 | 0.44 |
| 50 turns, 4 players, Normal | 400 | +2.3±2.7 | +0.88±0.40 | +2.8±2.1 | 0.49 |
| 100 turns, 2 players, Normal | 800 | +7.5±3.1 | -0.05±0.37 | -6.8±3.1 | 1.11 |

Together: 2 players +3.8±0.7 (7200 games); 4 players +3.3±0.9 (3600 games). In 127 skips looked at one by one (120 games on each of 30/2 Hard,
30/4 Hard, 50/2 Normal), 97 replaced a walk that brought 0 points, 2 a walk that cost points, and 28 closed an area to a rival.

**Control ("+m"): the same thinking at the same moments, but it chooses another move instead of a skip.** The same games:

| Map | games | skip | another move | skip minus another move |
|---|---|---|---|---|
| 30 turns, 2 players, Normal | 800 | 2.8±1.7 | 11.0±2.7 | -8.3±2.8 |
| 30 turns, 2 players, Hard | 800 | 5.5±2.1 | 14.8±3.0 | -9.3±2.9 |

So the gain comes from thinking far ahead; Skip Turn is the weaker use of it. (The control chooses the best of several moves, the skip is one.)

**All robots use Skip Turn cleverly** (wins in %; today → all skip, the same games): fair 11 → 13 of 30.

| Map | games | fair | Backpacker | Business | Luxury | Nomad | Kris Ann | Kris Ann's change (95%) | turns without points % | lead changes |
|---|---|---|---|---|---|---|---|---|---|---|
| 30 turns, 2 players, Normal | 1600 | 1 → 1/5 | 49.9 → 52.3 | 77.2 → 78.0 | 72.3 → 72.3 | 86.7 → 86.2 | 28.6 → 27.9 | -0.7±1.4 | 27.0 → 27.4 | 4.38 → 4.38 |
| 30 turns, 2 players, Hard | 1600 | 1 → 1/5 | 26.9 → 33.7 | 68.9 → 60.1 | 26.3 → 24.0 | 68.1 → 70.9 | 52.7 → 52.9 | 0.3±2.0 | 34.9 → 36.4 | 5.06 → 4.91 |
| 30 turns, 4 players, Normal | 1600 | 1 → 2/5 | 19.3 → 17.9 | 27.0 → 23.6 | 30.0 → 29.2 | 35.7 → 38.4 | 15.9 → 18.0 | 2.1±1.8 | 26.8 → 27.3 | 5.03 → 5.06 |
| 30 turns, 4 players, Hard | 800 | 3 → 3/5 | 15.4 → 15.3 | 23.6 → 22.4 | 26.0 → 24.1 | 22.6 → 25.1 | 34.3 → 34.9 | 0.6±3.4 | 31.3 → 31.9 | 6.13 → 6.22 |
| 50 turns, 2 players, Normal | 1600 | 2 → 3/5 | 56.0 → 57.7 | 38.6 → 39.6 | 60.3 → 54.8 | 64.2 → 67.7 | 45.1 → 44.9 | -0.2±1.8 | 21.7 → 22.3 | 6.00 → 5.85 |
| 100 turns, 2 players, Normal | 800 | 3 → 3/5 | 50.3 → 49.7 | 35.4 → 32.8 | 66.5 → 61.4 | 58.7 → 44.7 | 47.3 → 52.9 | 5.6±3.8 | 24.7 → 25.5 | 9.30 → 8.94 |

**Verdict:** no unfair advantage in the rule itself: everyone can use it, and when all use it, fairness doesn't get worse. Largest effect: 100
turns with 2 players, with few games there. **Not tested:** Skip Turn on 50 turns with 4 players (400 games only) or with all Hard, on 100 turns with
Hard robots or 4 players; 3 players; people; teaming up by blocking.

## The last fairness test, Part 2 (2026-12-30): Kris Ann in depth

The game's own robots, every player at the same level, 6,400 games per line with 2 and 4 players, 3,200 with 3. Target for 3 players:
26.7–40% (my choice: the owner's targets are for 2 and 4). Tests in a copy (`kris-ann.mjs`); the game is unchanged.

**Her wins, 3f45862 → now** (change ± 95% margin; none of the 27 changes is bigger than chance):

| Map | players | Easy | Normal | Hard |
|---|---|---|---|---|
| 30 turns | 2 | 26.6 → 26.0% (-0.6±1.5) | 30.4 → 30.0% (-0.4±1.6) | 53.6 → 52.5% (-1.1±1.7) |
| 50 turns | 2 | 30.7 → 30.2% (-0.5±1.6) | 47.3 → 45.9% (-1.4±1.7) | 49.2 → 48.5% (-0.8±1.7) |
| 100 turns | 2 | 43.9 → 43.6% (-0.3±1.7) | 47.7 → 48.1% (0.4±1.7) | 49.5 → 48.6% (-0.9±1.7) |
| 30 turns | 3 | 28.6 → 28.3% (-0.3±2.2) | 28.9 → 27.1% (-1.9±2.2) | 48.0 → 47.4% (-0.6±2.4) |
| 50 turns | 3 | 23.4 → 23.4% (-0.1±2.1) | 30.2 → 28.9% (-1.2±2.2) | 51.1 → 49.3% (-1.8±2.4) |
| 100 turns | 3 | 21.5 → 21.8% (0.3±2.0) | 32.9 → 33.2% (0.3±2.3) | 27.9 → 28.6% (0.8±2.2) |
| 30 turns | 4 | 22.6 → 22.4% (-0.2±1.4) | 17.4 → 16.6% (-0.8±1.3) | 34.8 → 34.7% (-0.1±1.7) |
| 50 turns | 4 | 19.7 → 19.5% (-0.2±1.4) | 19.6 → 19.8% (0.1±1.4) | 31.5 → 30.9% (-0.5±1.6) |
| 100 turns | 4 | 15.3 → 15.5% (0.2±1.2) | 25.2 → 26.2% (1.0±1.5) | 19.3 → 19.1% (-0.2±1.4) |

3 players, all profiles: 25 of 45 fair in both versions.

**Where her points come from, now** (Kris Ann minus the average of the others, 30 / 50 / 100 turns; +1s and the businesses' value,
which is always equal to their price, are 0 to −1):

| Line | big countries | fees (visas, tours, tickets) | new areas | continents | wonders | cards | challenges | profile bonus + welcome | TOTAL |
|---|---|---|---|---|---|---|---|---|---|
| 2 players, Easy | 6.7 / 7.9 / 12.2 | -6.1 / -9.8 / -17.5 | 0.5 / 0.5 / 2.1 | 0.3 / 0.4 / 0.6 | -0.2 / -0.9 / -0.6 | -2.4 / 1.8 / 8.1 | 0.3 / 0.5 / 0.8 | -2.5 / -3.1 / -5.0 | -4.7 / -4.0 / -0.6 |
| 2 players, Normal | 12.0 / 14.3 / 15.1 | -8.5 / -10.3 / -18.7 | -0.1 / -0.2 / 1.7 | -0.8 / -1.4 / -1.1 | -0.7 / -1.1 / -0.6 | -2.1 / 1.6 / 7.9 | 0.5 / 0.7 / 0.2 | -2.0 / -2.3 / -2.3 | -3.3 / -0.4 / 0.9 |
| 2 players, Hard | 20.5 / 20.6 / 17.7 | -8.2 / -14.8 / -18.3 | -2.3 / -1.7 / 2.0 | -1.9 / 0.7 / 1.3 | -0.7 / -0.8 / -1.6 | -2.3 / -0.7 / 3.6 | -0.2 / 1.2 / 1.1 | -2.3 / -2.4 / -3.1 | 1.0 / 0.7 / 1.3 |
| 4 players, Easy | 5.3 / 8.1 / 12.3 | -7.0 / -9.8 / -19.1 | 0.6 / 0.7 / 1.8 | 2.0 / 1.4 / 0.7 | -0.1 / -0.5 / 0.2 | 0.5 / 1.5 / 5.0 | 0.7 / 0.7 / 1.1 | -1.8 / -2.3 / -4.3 | -0.2 / -0.6 / -2.6 |
| 4 players, Normal | 10.7 / 12.7 / 17.0 | -11.1 / -12.0 / -19.3 | -0.2 / -0.5 / 0.7 | 0.1 / -0.2 / -0.8 | -0.3 / -0.4 / 0.3 | 1.3 / 2.0 / 4.1 | 0.8 / 0.7 / 1.3 | -1.4 / -1.6 / -1.9 | -0.7 / 0.2 / 1.2 |
| 4 players, Hard | 17.6 / 23.8 / 21.1 | -10.7 / -18.6 / -21.5 | -1.5 / -3.2 / -1.4 | -0.3 / 1.9 / 1.5 | -1.0 / -1.2 / -0.9 | 1.0 / 1.3 / 3.2 | 0.1 / 1.4 / 1.6 | -1.4 / -1.6 / -2.0 | 3.2 / 3.3 / 1.0 |

In 3f45862 the split is the same within 0.6 points, except the new +1 for the most wonders.

**Each cause alone** (1,600 games per line, 18 lines; A3: 12 lines; change in Kris Ann's wins, points of win share, paired):

| Change | 2 players | 4 players | her points | fair (of 90) |
|---|---|---|---|---|
| No +1 for the most Business Points | +1.3±0.6 | +0.6±0.5 | -0.26±0.05 | 41 → 48 |
| No +1 for the most wonders | +0.6±0.6 | +0.4±0.4 | -0.24±0.04 | 41 → 43 |
| A3 fixed only for her | -0.1±0.1 | +0.0±0.0 | +0.00±0.01 | 28 → 29 of 60 |
| A3 fixed for all | +0.1±0.2 | -0.2±0.4 | +0.03±0.03 | 28 → 31 of 60 |
| What she pays goes to nobody | +11.8±0.7 | +10.3±0.7 | -0.80±0.05 | 41 → 40 |
| She pays no visas and tours | +15.5±0.9 | +31.3±1.0 | +3.74±0.11 | 41 → 24 |
| Her plane costs 2, not 4 | -4.8±0.9 | -5.5±0.7 | -1.05±0.09 | 41 → 35 |
| Without her 8 cards | +0.6±0.9 | +0.6±0.8 | +0.12±0.10 | 41 → 46 |
| Normal card mix for her | -0.6±0.7 | -4.7±0.7 | -1.29±0.08 | 41 → 35 |
| No catch-up cards | +11.0±1.0 | +4.8±0.8 | +1.19±0.10 | 41 → 37 |

Per line (e, n, h = Easy, Normal, Hard):

| Change | 30/2/e | 30/2/n | 30/2/h | 30/4/e | 30/4/n | 30/4/h | 50/2/e | 50/2/n | 50/2/h | 50/4/e | 50/4/n | 50/4/h | 100/2/e | 100/2/n | 100/2/h | 100/4/e | 100/4/n | 100/4/h |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| No +1 for the most Business Points | +1.8±1.6 | +1.9±1.6 | +2.4±1.7 | +1.4±1.1 | +0.6±1.0 | +0.6±1.3 | +1.6±1.6 | +1.8±1.9 | +1.1±1.8 | +0.1±1.3 | +2.4±1.4 | +0.9±1.3 | +2.1±2.2 | -0.2±2.1 | -0.8±2.2 | -0.2±1.6 | -1.1±1.8 | +0.9±1.6 |
| No +1 for the most wonders | +0.4±1.6 | +0.8±1.5 | +1.6±1.6 | +0.7±0.9 | +0.8±0.8 | +0.5±1.0 | +0.7±1.5 | +1.4±1.9 | +0.5±1.9 | +0.4±1.0 | +0.0±1.2 | +0.9±1.1 | +1.3±2.3 | -0.8±2.1 | -0.6±2.2 | +1.3±1.5 | -0.9±1.6 | +0.3±1.4 |
| A3 fixed only for her | – | +0.0±0.0 | -0.1±0.1 | – | +0.0±0.0 | +0.0±0.0 | – | +0.0±0.0 | +0.0±0.0 | – | +0.0±0.0 | +0.1±0.1 | – | -0.3±0.2 | +0.0±0.2 | – | -0.1±0.1 | +0.1±0.2 |
| A3 fixed for all | – | -0.8±0.7 | +0.9±0.8 | – | -0.5±1.0 | -0.6±1.5 | – | +0.0±0.0 | +0.1±0.1 | – | +0.1±0.3 | +0.0±0.3 | – | -0.1±0.9 | +0.2±0.3 | – | -0.1±0.4 | -0.2±1.0 |
| What she pays goes to nobody | +4.0±1.2 | +7.4±1.5 | +9.6±1.7 | +4.8±1.5 | +9.5±1.7 | +10.8±1.9 | +11.6±1.9 | +13.1±2.0 | +20.4±2.2 | +7.8±1.9 | +9.9±1.9 | +18.9±2.3 | +13.3±2.4 | +15.6±2.4 | +11.3±2.3 | +9.1±2.2 | +12.1±2.4 | +10.1±2.3 |
| She pays no visas and tours | +17.1±2.6 | +12.9±2.3 | +20.8±2.2 | +27.6±3.0 | +29.1±2.8 | +41.1±2.9 | +21.5±3.0 | +16.8±2.7 | +23.8±2.7 | +36.2±3.0 | +37.5±2.9 | +45.8±3.0 | +19.8±3.4 | +17.3±2.9 | -10.3±3.3 | +25.8±3.0 | +25.9±2.9 | +13.2±2.9 |
| Her plane costs 2, not 4 | +3.1±1.2 | -4.4±2.5 | -4.1±2.7 | +1.6±1.3 | -2.4±2.0 | -8.9±2.8 | +4.6±1.5 | -7.9±3.1 | -21.3±2.9 | +1.9±1.3 | -5.8±2.3 | -18.8±2.7 | +4.8±2.3 | -2.7±2.9 | -15.3±3.4 | +1.4±1.8 | -6.1±2.7 | -12.1±2.3 |
| Without her 8 cards | +0.3±2.6 | +2.1±2.5 | +0.8±2.5 | +0.1±2.5 | +0.4±2.2 | -0.4±2.8 | -1.9±2.6 | +0.6±2.9 | +1.1±2.8 | +1.4±2.4 | +0.4±2.4 | +1.1±2.6 | +0.7±3.2 | +3.3±2.8 | -1.7±3.0 | +1.0±2.4 | +1.4±2.6 | +0.0±2.4 |
| Normal card mix for her | +7.2±2.3 | +5.1±2.3 | +4.8±2.2 | -1.8±1.9 | -2.8±1.8 | -3.6±2.3 | +0.8±1.2 | +1.3±1.4 | +2.1±1.4 | -2.7±2.0 | -2.8±2.0 | -5.0±2.3 | -7.1±3.0 | -6.2±2.7 | -13.4±2.7 | -6.8±2.1 | -7.9±2.4 | -8.9±2.2 |
| No catch-up cards | +6.1±2.6 | +4.8±2.7 | -4.6±2.6 | +6.4±2.4 | +1.9±2.1 | +2.1±2.6 | +2.8±2.6 | -1.1±2.9 | +10.5±2.7 | +4.3±2.4 | +2.3±2.1 | +3.1±2.3 | +24.4±3.2 | +22.9±2.9 | +33.6±3.0 | +7.9±2.7 | +5.3±2.7 | +10.1±2.6 |

The cheaper plane: her robots then pay for planes instead of trying the free quiz, so they pay the owners more and get fewer challenges.

**Boredom and excitement, Kris Ann / the others** (behind = when 5 rounds are left):

| Line | turns without points % | rounds alone in the lead % | wins % | at most 5 points behind the best, or ahead, % | behind: still wins % | gets the +1 for wonders % |
|---|---|---|---|---|---|---|
| 30 turns, 2 players, Easy | 33.1 / 31.1 | 42 / 47 | 26.0 / 74.0 | 66 / 89 | 11 / 45 | 28 / 45 |
| 30 turns, 2 players, Normal | 28.1 / 26.2 | 37 / 53 | 30.0 / 70.0 | 69 / 90 | 18 / 47 | 21 / 63 |
| 30 turns, 2 players, Hard | 38.3 / 31.5 | 42 / 48 | 52.5 / 47.5 | 79 / 74 | 24 / 21 | 12 / 67 |
| 30 turns, 3 players, Easy | 34.3 / 30.2 | 43 / 23 | 28.3 / 35.8 | 64 / 62 | 9 / 16 | 13 / 26 |
| 30 turns, 3 players, Normal | 28.9 / 25.7 | 32 / 28 | 27.1 / 36.5 | 67 / 62 | 10 / 16 | 3 / 36 |
| 30 turns, 3 players, Hard | 35.9 / 29.1 | 35 / 26 | 47.4 / 26.3 | 71 / 58 | 25 / 11 | 1 / 34 |
| 30 turns, 4 players, Easy | 35.1 / 31.9 | 38 / 16 | 22.4 / 25.9 | 58 / 50 | 7 / 11 | 8 / 17 |
| 30 turns, 4 players, Normal | 29.8 / 25.7 | 25 / 21 | 16.6 / 27.8 | 49 / 52 | 7 / 11 | 2 / 23 |
| 30 turns, 4 players, Hard | 35.3 / 29.9 | 29 / 19 | 34.7 / 21.8 | 63 / 49 | 18 / 9 | 1 / 20 |
| 50 turns, 2 players, Easy | 25.2 / 25.3 | 42 / 49 | 30.2 / 69.8 | 61 / 88 | 11 / 31 | 24 / 58 |
| 50 turns, 2 players, Normal | 21.8 / 21.7 | 42 / 47 | 45.9 / 54.1 | 88 / 77 | 14 / 31 | 14 / 69 |
| 50 turns, 2 players, Hard | 27.8 / 23.1 | 55 / 35 | 48.5 / 51.5 | 92 / 67 | 8 / 30 | 21 / 63 |
| 50 turns, 3 players, Easy | 26.3 / 25.2 | 37 / 26 | 23.4 / 38.3 | 54 / 62 | 6 / 12 | 13 / 30 |
| 50 turns, 3 players, Normal | 22.8 / 21.1 | 32 / 28 | 28.9 / 35.5 | 67 / 62 | 10 / 14 | 9 / 33 |
| 50 turns, 3 players, Hard | 29.0 / 22.7 | 46 / 22 | 49.3 / 25.4 | 85 / 45 | 7 / 11 | 7 / 37 |
| 50 turns, 4 players, Easy | 27.0 / 25.8 | 34 / 18 | 19.5 / 26.8 | 49 / 50 | 5 / 9 | 10 / 19 |
| 50 turns, 4 players, Normal | 23.6 / 21.5 | 25 / 21 | 19.8 / 26.7 | 50 / 50 | 7 / 8 | 6 / 22 |
| 50 turns, 4 players, Hard | 29.0 / 23.0 | 33 / 19 | 30.9 / 23.0 | 68 / 41 | 4 / 7 | 4 / 24 |
| 100 turns, 2 players, Easy | 28.4 / 29.2 | 52 / 39 | 43.6 / 56.4 | 80 / 81 | 14 / 26 | 23 / 53 |
| 100 turns, 2 players, Normal | 25.1 / 24.6 | 53 / 37 | 48.1 / 51.9 | 84 / 74 | 13 / 23 | 34 / 52 |
| 100 turns, 2 players, Hard | 24.1 / 24.0 | 59 / 31 | 48.6 / 51.4 | 90 / 81 | 25 / 27 | 8 / 71 |
| 100 turns, 3 players, Easy | 28.6 / 28.4 | 34 / 28 | 21.8 / 39.1 | 56 / 69 | 6 / 15 | 21 / 25 |
| 100 turns, 3 players, Normal | 25.1 / 25.2 | 35 / 27 | 33.2 / 33.4 | 67 / 60 | 9 / 12 | 25 / 24 |
| 100 turns, 3 players, Hard | 24.9 / 22.4 | 40 / 25 | 28.6 / 35.7 | 72 / 65 | 7 / 12 | 4 / 39 |
| 100 turns, 4 players, Easy | 28.8 / 28.6 | 29 / 20 | 15.5 / 28.2 | 42 / 53 | 4 / 9 | 17 / 16 |
| 100 turns, 4 players, Normal | 25.7 / 25.3 | 28 / 20 | 26.2 / 24.6 | 58 / 49 | 6 / 8 | 20 / 17 |
| 100 turns, 4 players, Hard | 25.5 / 23.1 | 31 / 19 | 19.1 / 27.0 | 57 / 50 | 5 / 8 | 3 / 22 |

She is never blocked by money (0.0% of turns), loses a turn to a card in 0.7–1.6% (the others 0.8–1.7%).

**What players see** (100–400 games per line). At the end, before the businesses are counted, she is first in Travel Points, but usually doesn't win:

| Line | first in Travel Points | of these, not the winner | the others' businesses, average (best) |
|---|---|---|---|
| 30 turns, 2 players, Easy (400 games) | 98% | 74% | 24.7 (24.7) |
| 30 turns, 2 players, Normal (400 games) | 100% | 74% | 26.5 (26.5) |
| 30 turns, 2 players, Hard (400 games) | 100% | 47% | 31.7 (31.7) |
| 30 turns, 4 players, Normal (400 games) | 83% | 85% | 15.7 (21.9) |
| 50 turns, 2 players, Hard (200 games) | 100% | 56% | 41.4 (41.4) |
| 50 turns, 4 players, Hard (200 games) | 97% | 65% | 21.7 (29.1) |
| 30 turns, 4 players, Hard (200 games) | 96% | 66% | 16.9 (23.9) |
| 100 turns, 4 players, Hard (100 games) | 98% | 81% | 28.3 (38.1) |
| 100 turns, 2 players, Normal (150 games) | 100% | 51% | 59.9 (59.9) |
| 100 turns, 4 players, Normal (150 games) | 98% | 73% | 27.7 (35.6) |
| 50 turns, 4 players, Normal (150 games) | 93% | 79% | 19.8 (26.4) |

**The Hard robot's play** (120–400 games per line, 5 lines; 2 full games read). No repeated clear mistake: a country it can finish by a walk is left
open at most 0.06 times a game, a paid trip to a visited area at most 0.04, a worse walk in the last turn at most 0.02, the missed car or bus (A3) is offered
at most 0.10 times a game. It doesn't think about who gets the ticket money.

**Opponents.** Weaker and other levels: the table in Part 1. Stronger: one robot that plays the game out before it changes a move ("+m"),
against Hard Kris Ann, 2 players: her wins −13.0 ± 3.0 (30 turns, 800 games), −16.0 ± 5.3 (50 turns, 400 games).

**Not tested:** that stronger robot on 100 turns or with 4 players (hours per line); 3 players for each cause; real people.

## The last fairness test, Part 3 (2026-12-31): the open notes, one by one and together

The game's own robots, 2 and 4 players, 30, 50 and 100 turns, every player at the same level; each change alone in a copy (`kris-ann.mjs`),
compared with today's same games. ± is the 95% margin; "points outside the target" is the average distance of a result from the fair range.

| Change | games | fair | points outside the target | turns without points % | lead changes |
|---|---|---|---|---|---|
| A3 fixed (Normal, Hard) | 38,400 | 28 → 29 of 60 | 3.60 → 3.65 | 26.0 → 26.0 | 7.77 → 7.77 |
| A6 fixed (Easy) | 38,400 | 15 → 15 of 30 | 4.37 → 4.37 | 28.9 → 28.9 | 6.63 → 6.63 |
| No +1 for the most Business Points | 115,200 | 46 → 48 of 90 | 3.83 → 3.52 | 27.0 → 27.8 | 7.40 → 7.34 |
| No +1 for the most wonders | 115,200 | 46 → 49 of 90 | 3.83 → 3.62 | 27.0 → 27.0 | 7.40 → 7.24 |
| Neither +1 | 115,200 | 46 → 49 of 90 | 3.83 → 3.32 | 27.0 → 27.8 | 7.40 → 7.17 |
| A3 fixed and neither +1 | 115,200 | 46 → 49 of 90 | 3.83 → 3.39 | 27.0 → 27.8 | 7.40 → 7.18 |
| +1 for every player tied for the most businesses (old rule) | 57,600 | 42 → 44 of 90 | 3.89 → 3.86 | 27.0 → 26.9 | 7.39 → 7.42 |
| One hitchhiking try per turn (old rule) | 57,600 | 42 → 42 of 90 | 3.89 → 3.90 | 27.0 → 27.0 | 7.39 → 7.39 |
| Go-home count as before the audit | 57,600 | 42 → 42 of 90 | 3.89 → 3.89 | 27.0 → 27.0 | 7.39 → 7.39 |

**Change in wins** (points of win share):

| Change | players | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|---|
| A3 fixed (Normal, Hard) | 2 | -0.1±0.5 | +0.0±0.0 | +0.2±0.4 | +0.0±0.1 | -0.0±0.2 |
| A3 fixed (Normal, Hard) | 4 | +0.5±0.3 | +0.3±0.3 | -0.4±0.3 | -0.2±0.3 | -0.2±0.3 |
| A6 fixed (Easy) | 2 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 |
| A6 fixed (Easy) | 4 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 |
| No +1 for the most Business Points | 2 | -1.5±0.6 | -1.1±0.6 | -1.6±0.6 | -1.3±0.6 | +1.4±0.3 |
| No +1 for the most Business Points | 4 | +0.1±0.3 | +0.1±0.3 | -0.6±0.3 | -0.6±0.3 | +0.7±0.2 |
| No +1 for the most wonders | 2 | +0.1±0.6 | -0.9±0.6 | -1.2±0.6 | -0.5±0.6 | +0.6±0.3 |
| No +1 for the most wonders | 4 | +0.2±0.2 | +0.0±0.2 | -0.5±0.3 | +0.0±0.2 | +0.2±0.2 |
| Neither +1 | 2 | -0.5±0.6 | -1.9±0.6 | -2.4±0.7 | -1.5±0.6 | +1.6±0.3 |
| Neither +1 | 4 | +0.2±0.3 | +0.1±0.3 | -1.2±0.3 | -0.5±0.3 | +1.0±0.3 |
| A3 fixed and neither +1 | 2 | -0.9±0.6 | -1.9±0.6 | -1.9±0.7 | -1.5±0.6 | +1.5±0.3 |
| A3 fixed and neither +1 | 4 | +0.7±0.3 | +0.2±0.3 | -1.4±0.3 | -0.5±0.3 | +0.9±0.3 |
| +1 for every player tied for the most businesses (old rule) | 2 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 |
| +1 for every player tied for the most businesses (old rule) | 4 | -0.1±0.3 | +0.1±0.2 | -0.1±0.3 | -0.0±0.3 | +0.0±0.2 |
| One hitchhiking try per turn (old rule) | 2 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 |
| One hitchhiking try per turn (old rule) | 4 | +0.0±0.1 | -0.0±0.1 | +0.0±0.1 | +0.0±0.1 | -0.0±0.1 |
| Go-home count as before the audit | 2 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 |
| Go-home count as before the audit | 4 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 | +0.0±0.0 |

**Only the new games** (3,201 to 6,400), because the first 3,200 looked better (42 → 48, 50, 51 and 50 of 90) than the repeat:

| Change | games | fair | points outside the target | turns without points % | lead changes |
|---|---|---|---|---|---|
| No +1 for the most Business Points | 57,600 | 48 → 47 of 90 | 3.85 → 3.58 | 27.0 → 27.8 | 7.41 → 7.34 |
| No +1 for the most wonders | 57,600 | 48 → 47 of 90 | 3.85 → 3.70 | 27.0 → 27.0 | 7.41 → 7.25 |
| Neither +1 | 57,600 | 48 → 49 of 90 | 3.85 → 3.39 | 27.0 → 27.8 | 7.41 → 7.18 |
| A3 fixed and neither +1 | 57,600 | 48 → 50 of 90 | 3.85 → 3.43 | 27.0 → 27.8 | 7.41 → 7.19 |

- **A3:** a real gap, but it changes little: with the fix, Hard robots took the ride on 59 of 335 turns with the offer (30/4, 200 games), Normal on 4 of 376 (50/4, 300 games); before 0.
- **A6 can't happen on today's maps:** the bus and the car reach only one part of each country (Siberia, China West, USA East, Canada West). If the
  country is finished, that part was visited. In 2,100 Easy games with 4 players (30 and 100 turns): 0 offers.
- **The two +1s** make the game slightly less fair, always against Kris Ann with 2 players. The effect is real, but small.
- **Hitchhiking and the go-home count:** no effect on any profile. In 14 lines (44,800 games) 290 games changed with the old hitchhiking rule, 0 with the old count.
- **The other audit fixes** (A1, Skip Turn; A2, countries in the news; A5, a comment) can't change these games: robots never skip, and A2 and A5 change no points.
- **Skip Turn:** measured in Part 1b, blocking included: a robot that skips by a simple rule, also to block, won −2.9 to +0.7 points of win share more (30 and 50 turns, 3,200 games
  per line); a robot that plays the game out first gained +2.6 to +7.5; when all robots skip, fairness doesn't get worse.

**Together:** A3 with neither +1 is no better than neither +1 alone. None of these notes makes the game fair: the big misses (Business and Nomad
with 2 players on 30 turns, Backpacker and Luxury on 100 turns with 4 Hard players) stay.

**Not tested:** these changes with 3 players, two players who block a third together, real people.

## The last fairness test, Part 4 (2026-12-31): is the game fair now, and three measured options

The game's own robots at the same level, 2, 3 and 4 players (3 players: my target 26.7–40%), 3,200 games per line (1 to 3,200). None of these games was used for tuning.

- **Option 1:** a new event card mix, tuned with the real robots, and an own mix for 3 players (today they use the 4-player mix).
- **Option 2:** halfway between today's mix and option 1.
- **Option 3:** option 1 without the +1 for the most wonders and the +1 for the most Business Points.

| Version | Map | fair of 45 | turns without points % | lead changes | won by ≤ 3 % | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|---|---|---|---|---|
| Today | 30 turns | 20 | 30.5 | 4.8 | 41 | 5/3/1 | 0/6/3 | 2/4/3 | 0/3/6 | 3/4/2 |
| Today | 50 turns | 23 | 24.1 | 6.7 | 42 | 2/4/3 | 1/7/1 | 2/5/2 | 0/4/5 | 4/3/2 |
| Today | 100 turns | 24 | 25.8 | 10.9 | 47 | 0/5/4 | 5/4/0 | 0/3/6 | 1/6/2 | 3/6/0 |
| Option 1 | 30 turns | 31 | 30.6 | 4.8 | 41 | 1/5/3 | 0/9/0 | 2/7/0 | 3/5/1 | 1/5/3 |
| Option 1 | 50 turns | 32 | 24.1 | 6.6 | 41 | 2/6/1 | 1/8/0 | 2/7/0 | 2/5/2 | 1/6/2 |
| Option 1 | 100 turns | 35 | 25.8 | 10.7 | 47 | 1/8/0 | 1/6/2 | 1/7/1 | 1/7/1 | 1/7/1 |
| Option 2 | 30 turns | 22 | 30.5 | 4.8 | 42 | 4/3/2 | 0/7/2 | 2/5/2 | 1/4/4 | 3/3/3 |
| Option 2 | 50 turns | 26 | 24.1 | 6.6 | 41 | 2/4/3 | 1/7/1 | 2/6/1 | 2/4/3 | 2/5/2 |
| Option 2 | 100 turns | 29 | 25.8 | 10.8 | 47 | 0/6/3 | 2/5/2 | 1/5/3 | 1/6/2 | 2/7/0 |
| Option 3 | 30 turns | 31 | 32.2 | 4.5 | 41 | 1/5/3 | 0/9/0 | 3/6/0 | 4/5/0 | 0/6/3 |
| Option 3 | 50 turns | 32 | 25.0 | 6.4 | 41 | 2/6/1 | 1/8/0 | 2/7/0 | 2/6/1 | 1/5/3 |
| Option 3 | 100 turns | 36 | 26.4 | 10.3 | 47 | 1/8/0 | 1/6/2 | 0/8/1 | 1/7/1 | 1/7/1 |

Profiles: results too low / fair / too high, of 9 (3 numbers of players, 3 levels).

**Totals and change in wins against today** (points of win share, paired):

| Option | games | fair | points outside the target | players | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 144,000 | 71 → 99 of 135 | 3.49 → 2.12 | 2 | -2.3±0.8 | -10.3±0.9 | -13.0±0.9 | -11.0±0.9 | +9.1±0.4 |
| 1 | 144,000 | 71 → 99 of 135 | 3.49 → 2.12 | 3 | +0.7±0.9 | +2.4±0.8 | -3.3±0.8 | -6.6±0.9 | +3.5±0.6 |
| 1 | 144,000 | 71 → 99 of 135 | 3.49 → 2.12 | 4 | -1.8±0.5 | +2.5±0.4 | -1.4±0.5 | -6.9±0.5 | +5.7±0.4 |
| 2 | 86,400 | 67 → 77 of 135 | 3.53 → 2.15 | 2 | -1.2±1.1 | -4.7±1.1 | -7.0±1.1 | -6.6±1.1 | +4.9±0.5 |
| 2 | 86,400 | 67 → 77 of 135 | 3.53 → 2.15 | 3 | -0.2±0.7 | +1.6±0.7 | -1.8±0.7 | -3.2±0.7 | +1.8±0.5 |
| 2 | 86,400 | 67 → 77 of 135 | 3.53 → 2.15 | 4 | -0.6±0.6 | +1.4±0.6 | -0.9±0.6 | -3.3±0.6 | +2.6±0.5 |
| 3 | 86,400 | 67 → 99 of 135 | 3.53 → 2.35 | 2 | -3.0±1.3 | -12.1±1.3 | -15.5±1.2 | -13.2±1.3 | +10.9±0.6 |
| 3 | 86,400 | 67 → 99 of 135 | 3.53 → 2.35 | 3 | +0.7±0.9 | +1.2±0.8 | -4.9±0.9 | -7.0±0.9 | +5.1±0.6 |
| 3 | 86,400 | 67 → 99 of 135 | 3.53 → 2.35 | 4 | -1.9±0.7 | +2.3±0.6 | -2.4±0.7 | -7.1±0.6 | +6.9±0.6 |

Option 1 has 6,400 games per line with 2 and 4 players. On games 3,201 to 6,400 alone: 48 → 68 of 90.

**Every line** (wins %, today → option):

| Option | Line | fair of 5 | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|---|---|
| 1 | 30 turns, 2 players, Easy | 0 → 4 | 73.4 → 76.8 | 74.8 → 52.5 | 74.3 → 55.5 | 73.6 → 53.1 | 26.0 → 40.4 |
| 1 | 30 turns, 2 players, Normal | 1 → 5 | 45.2 → 53.3 | 76.0 → 50.8 | 75.1 → 44.5 | 84.1 → 57.7 | 30.0 → 48.4 |
| 1 | 30 turns, 2 players, Hard | 1 → 1 | 27.8 → 37.5 | 69.7 → 46.7 | 22.7 → 9.5 | 69.6 → 38.3 | 52.5 → 66.9 |
| 1 | 50 turns, 2 players, Easy | 0 → 2 | 75.4 → 69.2 | 66.1 → 55.4 | 65.8 → 58.3 | 71.7 → 68.9 | 30.2 → 36.9 |
| 1 | 50 turns, 2 players, Normal | 3 → 3 | 57.2 → 44.0 | 36.3 → 25.9 | 59.2 → 46.5 | 63.3 → 60.7 | 45.9 → 55.6 |
| 1 | 50 turns, 2 players, Hard | 3 → 4 | 70.6 → 58.9 | 58.5 → 45.1 | 26.6 → 15.3 | 49.7 → 44.6 | 48.5 → 58.8 |
| 1 | 100 turns, 2 players, Easy | 5 → 5 | 59.5 → 57.0 | 55.7 → 59.1 | 54.4 → 46.2 | 55.8 → 52.0 | 43.6 → 46.4 |
| 1 | 100 turns, 2 players, Normal | 3 → 5 | 55.5 → 51.2 | 36.7 → 41.5 | 60.1 → 53.8 | 55.2 → 52.3 | 48.1 → 50.3 |
| 1 | 100 turns, 2 players, Hard | 5 → 5 | 48.0 → 43.7 | 47.7 → 51.8 | 59.6 → 51.1 | 50.2 → 46.4 | 48.6 → 51.8 |
| 1 | 30 turns, 3 players, Easy | 4 → 4 | 33.7 → 46.6 | 29.2 → 29.3 | 39.7 → 34.5 | 40.4 → 31.1 | 28.3 → 29.2 |
| 1 | 30 turns, 3 players, Normal | 3 → 4 | 19.5 → 36.5 | 35.9 → 34.9 | 38.6 → 30.2 | 51.7 → 40.3 | 27.1 → 29.0 |
| 1 | 30 turns, 3 players, Hard | 2 → 2 | 16.1 → 28.0 | 33.2 → 32.9 | 18.8 → 13.8 | 37.0 → 25.4 | 47.4 → 50.1 |
| 1 | 50 turns, 3 players, Easy | 3 → 5 | 34.7 → 34.8 | 34.8 → 36.1 | 36.4 → 38.1 | 47.1 → 35.5 | 23.4 → 27.8 |
| 1 | 50 turns, 3 players, Normal | 4 → 5 | 36.5 → 34.1 | 28.1 → 28.5 | 31.9 → 34.6 | 45.2 → 31.1 | 28.9 → 35.8 |
| 1 | 50 turns, 3 players, Hard | 2 → 1 | 13.4 → 12.7 | 33.9 → 32.1 | 25.6 → 26.1 | 28.7 → 15.8 | 49.3 → 56.9 |
| 1 | 100 turns, 3 players, Easy | 2 → 3 | 44.6 → 33.3 | 31.4 → 39.8 | 34.1 → 29.8 | 45.9 → 50.0 | 21.8 → 23.4 |
| 1 | 100 turns, 3 players, Normal | 3 → 4 | 38.4 → 28.2 | 19.4 → 26.0 | 44.8 → 38.6 | 30.7 → 34.6 | 33.2 → 36.2 |
| 1 | 100 turns, 3 players, Hard | 2 → 5 | 47.9 → 37.1 | 23.7 → 31.9 | 43.8 → 38.0 | 27.1 → 30.6 | 28.6 → 31.2 |
| 1 | 30 turns, 4 players, Easy | 4 → 3 | 26.3 → 37.3 | 19.8 → 21.5 | 29.8 → 25.8 | 27.4 → 15.3 | 22.4 → 25.3 |
| 1 | 30 turns, 4 players, Normal | 2 → 5 | 18.1 → 26.8 | 25.4 → 27.1 | 28.9 → 26.1 | 38.5 → 25.1 | 16.6 → 21.3 |
| 1 | 30 turns, 4 players, Hard | 3 → 3 | 15.0 → 21.7 | 23.9 → 24.0 | 25.7 → 21.6 | 22.3 → 11.4 | 34.7 → 41.0 |
| 1 | 50 turns, 4 players, Easy | 3 → 5 | 31.0 → 27.9 | 24.9 → 24.6 | 22.3 → 24.4 | 29.2 → 24.2 | 19.5 → 24.2 |
| 1 | 50 turns, 4 players, Normal | 3 → 5 | 24.3 → 23.4 | 26.5 → 25.2 | 22.4 → 23.6 | 33.7 → 25.7 | 19.8 → 26.6 |
| 1 | 50 turns, 4 players, Hard | 3 → 2 | 13.5 → 11.4 | 28.6 → 27.1 | 28.3 → 28.7 | 21.6 → 15.3 | 30.9 → 38.2 |
| 1 | 100 turns, 4 players, Easy | 3 → 3 | 36.0 → 22.6 | 25.2 → 34.6 | 21.7 → 19.9 | 29.9 → 28.3 | 15.5 → 21.0 |
| 1 | 100 turns, 4 players, Normal | 4 → 3 | 25.7 → 15.8 | 19.5 → 26.3 | 29.1 → 28.3 | 24.1 → 21.2 | 26.2 → 31.3 |
| 1 | 100 turns, 4 players, Hard | 0 → 3 | 38.4 → 25.8 | 16.4 → 22.6 | 40.1 → 37.8 | 13.1 → 11.5 | 19.1 → 26.8 |
| 2 | 30 turns, 2 players, Easy | 0 → 0 | 75.6 → 74.8 | 74.5 → 62.4 | 73.8 → 64.0 | 73.2 → 60.6 | 25.7 → 34.5 |
| 2 | 30 turns, 2 players, Normal | 1 → 1 | 46.6 → 49.9 | 75.9 → 63.7 | 74.8 → 60.4 | 85.3 → 71.4 | 29.5 → 38.7 |
| 2 | 30 turns, 2 players, Hard | 1 → 2 | 27.5 → 34.4 | 68.6 → 58.2 | 23.6 → 15.0 | 71.1 → 52.4 | 52.5 → 60.1 |
| 2 | 50 turns, 2 players, Easy | 0 → 0 | 74.6 → 73.0 | 67.6 → 62.1 | 66.4 → 62.0 | 71.9 → 69.6 | 29.8 → 33.3 |
| 2 | 50 turns, 2 players, Normal | 2 → 3 | 57.4 → 50.2 | 37.4 → 30.6 | 60.3 → 53.1 | 63.3 → 63.8 | 45.3 → 50.4 |
| 2 | 50 turns, 2 players, Hard | 3 → 3 | 71.5 → 65.0 | 58.6 → 52.6 | 27.4 → 20.6 | 51.5 → 45.5 | 47.7 → 54.0 |
| 2 | 100 turns, 2 players, Easy | 5 → 4 | 59.9 → 58.2 | 59.1 → 62.4 | 55.3 → 51.4 | 57.4 → 55.8 | 42.1 → 43.1 |
| 2 | 100 turns, 2 players, Normal | 3 → 5 | 54.4 → 51.5 | 37.6 → 40.3 | 62.7 → 58.4 | 54.0 → 52.4 | 47.8 → 49.3 |
| 2 | 100 turns, 2 players, Hard | 4 → 5 | 45.5 → 44.9 | 45.4 → 49.6 | 60.9 → 57.1 | 52.0 → 49.2 | 49.0 → 49.8 |
| 2 | 30 turns, 3 players, Easy | 4 → 5 | 33.7 → 39.8 | 29.2 → 31.2 | 39.7 → 37.7 | 40.4 → 35.0 | 28.3 → 28.1 |
| 2 | 30 turns, 3 players, Normal | 3 → 3 | 19.5 → 26.2 | 35.9 → 36.1 | 38.6 → 35.4 | 51.7 → 45.9 | 27.1 → 28.2 |
| 2 | 30 turns, 3 players, Hard | 2 → 2 | 16.1 → 21.6 | 33.2 → 32.6 | 18.8 → 15.8 | 37.0 → 32.4 | 47.4 → 48.8 |
| 2 | 50 turns, 3 players, Easy | 3 → 3 | 34.7 → 33.7 | 34.8 → 36.2 | 36.4 → 36.4 | 47.1 → 41.0 | 23.4 → 26.3 |
| 2 | 50 turns, 3 players, Normal | 4 → 5 | 36.5 → 34.9 | 28.1 → 28.7 | 31.9 → 32.8 | 45.2 → 38.3 | 28.9 → 32.4 |
| 2 | 50 turns, 3 players, Hard | 2 → 1 | 13.4 → 12.7 | 33.9 → 34.0 | 25.6 → 24.9 | 28.7 → 21.7 | 49.3 → 53.5 |
| 2 | 100 turns, 3 players, Easy | 2 → 3 | 44.6 → 38.8 | 31.4 → 36.1 | 34.1 → 32.1 | 45.9 → 48.6 | 21.8 → 22.1 |
| 2 | 100 turns, 3 players, Normal | 3 → 3 | 38.4 → 32.8 | 19.4 → 21.7 | 44.8 → 42.6 | 30.7 → 31.9 | 33.2 → 35.3 |
| 2 | 100 turns, 3 players, Hard | 2 → 3 | 47.9 → 42.6 | 23.7 → 27.6 | 43.8 → 40.3 | 27.1 → 30.0 | 28.6 → 29.7 |
| 2 | 30 turns, 4 players, Easy | 4 → 4 | 26.3 → 32.9 | 20.3 → 20.9 | 30.2 → 28.2 | 27.1 → 20.8 | 22.0 → 23.0 |
| 2 | 30 turns, 4 players, Normal | 2 → 3 | 19.1 → 22.2 | 26.1 → 26.1 | 29.3 → 28.6 | 36.8 → 30.1 | 16.4 → 19.7 |
| 2 | 30 turns, 4 players, Hard | 3 → 2 | 15.4 → 17.2 | 23.3 → 24.8 | 26.2 → 24.6 | 21.7 → 17.4 | 35.1 → 37.0 |
| 2 | 50 turns, 4 players, Easy | 3 → 4 | 30.4 → 30.3 | 25.7 → 25.1 | 21.6 → 22.9 | 29.6 → 27.7 | 19.6 → 20.4 |
| 2 | 50 turns, 4 players, Normal | 3 → 5 | 23.2 → 24.0 | 26.3 → 26.1 | 23.1 → 23.1 | 34.0 → 29.0 | 19.9 → 23.3 |
| 2 | 50 turns, 4 players, Hard | 3 → 2 | 13.8 → 12.9 | 27.9 → 27.7 | 27.4 → 28.3 | 21.1 → 17.2 | 32.4 → 35.4 |
| 2 | 100 turns, 4 players, Easy | 2 → 0 | 35.8 → 30.1 | 25.9 → 30.0 | 21.2 → 19.7 | 30.4 → 30.3 | 15.0 → 17.4 |
| 2 | 100 turns, 4 players, Normal | 3 → 5 | 25.1 → 20.6 | 19.7 → 24.5 | 31.1 → 29.1 | 23.4 → 21.1 | 25.6 → 28.4 |
| 2 | 100 turns, 4 players, Hard | 0 → 1 | 38.5 → 32.2 | 17.0 → 19.6 | 39.6 → 37.1 | 12.3 → 12.9 | 19.6 → 23.7 |
| 3 | 30 turns, 2 players, Easy | 0 → 4 | 75.6 → 75.7 | 74.5 → 49.1 | 73.8 → 52.0 | 73.2 → 50.4 | 25.7 → 43.1 |
| 3 | 30 turns, 2 players, Normal | 1 → 5 | 46.6 → 50.9 | 75.9 → 49.9 | 74.8 → 42.9 | 85.3 → 55.1 | 29.5 → 50.3 |
| 3 | 30 turns, 2 players, Hard | 1 → 1 | 27.5 → 35.8 | 68.6 → 41.5 | 23.6 → 7.8 | 71.1 → 35.6 | 52.5 → 69.8 |
| 3 | 50 turns, 2 players, Easy | 0 → 2 | 74.6 → 66.9 | 67.6 → 54.0 | 66.4 → 54.8 | 71.9 → 67.9 | 29.8 → 39.0 |
| 3 | 50 turns, 2 players, Normal | 2 → 4 | 57.4 → 40.0 | 37.4 → 22.8 | 60.3 → 44.2 | 63.3 → 58.5 | 45.3 → 58.5 |
| 3 | 50 turns, 2 players, Hard | 3 → 3 | 71.5 → 59.8 | 58.6 → 44.6 | 27.4 → 11.8 | 51.5 → 43.2 | 47.7 → 60.1 |
| 3 | 100 turns, 2 players, Easy | 5 → 4 | 59.9 → 58.2 | 59.1 → 61.7 | 55.3 → 48.9 | 57.4 → 52.2 | 42.1 → 44.8 |
| 3 | 100 turns, 2 players, Normal | 3 → 5 | 54.4 → 54.4 | 37.6 → 44.0 | 62.7 → 53.8 | 54.0 → 52.4 | 47.8 → 48.8 |
| 3 | 100 turns, 2 players, Hard | 4 → 5 | 45.5 → 44.3 | 45.4 → 47.9 | 60.9 → 50.0 | 52.0 → 45.6 | 49.0 → 53.1 |
| 3 | 30 turns, 3 players, Easy | 4 → 4 | 33.7 → 47.9 | 29.2 → 28.4 | 39.7 → 31.0 | 40.4 → 30.0 | 28.3 → 31.3 |
| 3 | 30 turns, 3 players, Normal | 3 → 5 | 19.5 → 36.7 | 35.9 → 32.1 | 38.6 → 28.4 | 51.7 → 39.5 | 27.1 → 31.6 |
| 3 | 30 turns, 3 players, Hard | 2 → 2 | 16.1 → 27.4 | 33.2 → 32.5 | 18.8 → 12.1 | 37.0 → 23.3 | 47.4 → 52.5 |
| 3 | 50 turns, 3 players, Easy | 3 → 5 | 34.7 → 34.9 | 34.8 → 32.9 | 36.4 → 36.8 | 47.1 → 35.6 | 23.4 → 29.8 |
| 3 | 50 turns, 3 players, Normal | 4 → 5 | 36.5 → 32.8 | 28.1 → 27.8 | 31.9 → 31.3 | 45.2 → 30.2 | 28.9 → 38.9 |
| 3 | 50 turns, 3 players, Hard | 2 → 1 | 13.4 → 12.0 | 33.9 → 29.8 | 25.6 → 24.4 | 28.7 → 14.3 | 49.3 → 60.0 |
| 3 | 100 turns, 3 players, Easy | 2 → 3 | 44.6 → 33.1 | 31.4 → 38.9 | 34.1 → 31.4 | 45.9 → 49.5 | 21.8 → 23.4 |
| 3 | 100 turns, 3 players, Normal | 3 → 4 | 38.4 → 29.6 | 19.4 → 26.2 | 44.8 → 37.8 | 30.7 → 36.0 | 33.2 → 35.1 |
| 3 | 100 turns, 3 players, Hard | 2 → 5 | 47.9 → 36.9 | 23.7 → 32.0 | 43.8 → 36.6 | 27.1 → 32.2 | 28.6 → 31.2 |
| 3 | 30 turns, 4 players, Easy | 4 → 3 | 26.3 → 37.4 | 20.3 → 21.0 | 30.2 → 24.2 | 27.1 → 14.6 | 22.0 → 27.2 |
| 3 | 30 turns, 4 players, Normal | 2 → 5 | 19.1 → 28.1 | 26.1 → 26.1 | 29.3 → 25.2 | 36.8 → 23.8 | 16.4 → 22.7 |
| 3 | 30 turns, 4 players, Hard | 3 → 2 | 15.4 → 21.3 | 23.3 → 23.5 | 26.2 → 19.5 | 21.7 → 11.0 | 35.1 → 43.7 |
| 3 | 50 turns, 4 players, Easy | 3 → 5 | 30.4 → 27.7 | 25.7 → 24.5 | 21.6 → 23.1 | 29.6 → 24.7 | 19.6 → 25.1 |
| 3 | 50 turns, 4 players, Normal | 3 → 5 | 23.2 → 22.6 | 26.3 → 25.7 | 23.1 → 22.4 | 34.0 → 25.0 | 19.9 → 28.2 |
| 3 | 50 turns, 4 players, Hard | 3 → 2 | 13.8 → 11.7 | 27.9 → 26.3 | 27.4 → 26.5 | 21.1 → 13.9 | 32.4 → 41.2 |
| 3 | 100 turns, 4 players, Easy | 2 → 4 | 35.8 → 21.7 | 25.9 → 34.2 | 21.2 → 22.8 | 30.4 → 27.9 | 15.0 → 20.1 |
| 3 | 100 turns, 4 players, Normal | 3 → 3 | 25.1 → 14.3 | 19.7 → 28.6 | 31.1 → 28.9 | 23.4 → 20.1 | 25.6 → 31.2 |
| 3 | 100 turns, 4 players, Hard | 0 → 3 | 38.5 → 25.4 | 17.0 → 22.9 | 39.6 → 35.7 | 12.3 → 11.2 | 19.6 → 28.7 |

**Card points per game** (good minus bad; Backpacker, Business, Luxury, Nomad, Kris Ann), Normal robots, today → option 1:

- 30/2/Rn: 3.6 2.1 0.6 4.5 0.5  →  7.3 -0.8 -2.4 1.4 2.3
- 50/2/Rn: -0.1 0.6 -0.2 2.8 2.4  →  -0.9 -0.3 -0.8 4.0 3.7
- 100/2/Rn: 1.1 1.3 2.6 -2.0 8.4  →  0.7 3.7 1.2 -3.5 8.6
- 30/4/Rn: -1.6 0.6 2.3 2.9 2.2  →  0.2 1.0 1.5 0.0 2.9
- 50/4/Rn: -3.3 2.2 2.9 2.8 3.1  →  -3.8 2.0 3.3 1.2 4.2
- 100/4/Rn: -1.6 3.3 6.5 4.8 7.3  →  -4.6 5.1 6.0 4.1 8.3

**How the mix was tuned:** 8 rounds of 1,200 games per line on games from 10,001, then 5 candidates on 1,600 fresh games per line (from 30,001); the best one per map
and number of players; 6 rounds more for 3 players. Only the weights of the bad cards changed, between 0.3 and 4. The values: `docs/card-mix-options.json`.
A mix tuned to avoid big misses more strongly was no better (89 to 98 of 135 while tuning) and was dropped.

**Limits:** one mix can't make a profile fair at every level. Hard Luxury against Hard Kris Ann gets worse (30 turns, 2 players: 24% → 9%), and Hard Kris Ann is stronger there (52% → 66%).
**Not tested:** robots of different levels together with the new mixes, real people.

### The final game with option 1 (2026-12-31, owner approved)

New games 6,401 to 9,600 (3,200 per line, 86,400 in all), never used before. The game plays exactly the games measured as option 1 (checked: 24 of 24).

| Map | fair of 45 | turns without points % | lead changes | won by ≤ 3 % |
|---|---|---|---|---|
| 30 turns | 32 | 30.5 | 4.7 | 41.6 |
| 50 turns | 33 | 24.1 | 6.6 | 40.6 |
| 100 turns | 36 | 25.8 | 10.8 | 47.0 |

**101 of 135 fair**; with 2 and 4 players 68 of 90, with 3 players 33 of 45.

| Line | fair of 5 | Backpacker | Business | Luxury | Nomad | Kris Ann |
|---|---|---|---|---|---|---|
| 30 turns, 2 players, Easy | 4 | 81.2 | 50.8 | 53.2 | 51.5 | 40.8 |
| 30 turns, 2 players, Normal | 5 | 54.3 | 50.1 | 45.0 | 56.3 | 48.6 |
| 30 turns, 2 players, Hard | 2 | 40.2 | 48.1 | 9.3 | 34.7 | 67.0 |
| 30 turns, 3 players, Easy | 4 | 47.6 | 30.4 | 32.6 | 30.2 | 29.5 |
| 30 turns, 3 players, Normal | 4 | 36.1 | 33.5 | 28.1 | 41.5 | 30.3 |
| 30 turns, 3 players, Hard | 2 | 27.1 | 32.2 | 16.2 | 26.2 | 49.3 |
| 30 turns, 4 players, Easy | 3 | 37.3 | 21.1 | 24.5 | 16.1 | 25.8 |
| 30 turns, 4 players, Normal | 5 | 26.9 | 26.5 | 25.1 | 24.7 | 22.5 |
| 30 turns, 4 players, Hard | 3 | 22.2 | 26.4 | 20.9 | 11.9 | 39.1 |
| 50 turns, 2 players, Easy | 2 | 68.1 | 56.4 | 58.2 | 68.7 | 37.2 |
| 50 turns, 2 players, Normal | 3 | 42.9 | 24.8 | 47.2 | 60.3 | 56.3 |
| 50 turns, 2 players, Hard | 4 | 57.7 | 42.8 | 16.7 | 46.5 | 59.2 |
| 50 turns, 3 players, Easy | 5 | 33.1 | 35.1 | 38.0 | 36.4 | 28.7 |
| 50 turns, 3 players, Normal | 5 | 33.1 | 28.2 | 34.8 | 30.4 | 36.7 |
| 50 turns, 3 players, Hard | 2 | 12.8 | 33.6 | 27.6 | 16.9 | 54.8 |
| 50 turns, 4 players, Easy | 5 | 27.2 | 23.6 | 24.2 | 24.8 | 25.1 |
| 50 turns, 4 players, Normal | 5 | 22.3 | 25.7 | 23.7 | 26.4 | 26.4 |
| 50 turns, 4 players, Hard | 2 | 12.0 | 26.9 | 28.1 | 13.6 | 39.6 |
| 100 turns, 2 players, Easy | 5 | 57.3 | 59.2 | 47.3 | 53.7 | 45.7 |
| 100 turns, 2 players, Normal | 5 | 49.4 | 41.8 | 50.7 | 52.7 | 51.3 |
| 100 turns, 2 players, Hard | 5 | 46.3 | 53.1 | 52.1 | 45.3 | 50.8 |
| 100 turns, 3 players, Easy | 2 | 33.9 | 40.5 | 27.1 | 50.9 | 23.8 |
| 100 turns, 3 players, Normal | 4 | 27.3 | 25.0 | 37.9 | 36.0 | 36.7 |
| 100 turns, 3 players, Hard | 5 | 35.6 | 31.6 | 37.0 | 31.4 | 32.2 |
| 100 turns, 4 players, Easy | 4 | 22.5 | 33.9 | 21.4 | 27.5 | 21.1 |
| 100 turns, 4 players, Normal | 3 | 16.3 | 25.6 | 27.1 | 20.7 | 32.8 |
| 100 turns, 4 players, Hard | 3 | 25.7 | 21.9 | 37.4 | 11.6 | 27.6 |

**Robots of different levels:** Kris Ann's wins % before → now (the same 1,600 games per line). The level still decides most, and she gains almost everywhere.

| Line | The others | Kris Ann | Wins |
|---|---|---|---|
| 30 turns, 2 players | Easy | Normal | 57.0 → 72.2 |
| 30 turns, 2 players | Easy | Hard | 90.8 → 94.3 |
| 30 turns, 2 players | Normal | Easy | 10.7 → 18.3 |
| 30 turns, 2 players | Normal | Hard | 72.9 → 87.8 |
| 30 turns, 2 players | Hard | Easy | 6.6 → 10.8 |
| 30 turns, 2 players | Hard | Normal | 25.6 → 35.4 |
| 50 turns, 2 players | Easy | Normal | 57.5 → 64.6 |
| 50 turns, 2 players | Easy | Hard | 78.0 → 83.2 |
| 50 turns, 2 players | Normal | Easy | 21.3 → 27.9 |
| 50 turns, 2 players | Normal | Hard | 68.4 → 76.4 |
| 50 turns, 2 players | Hard | Easy | 10.9 → 15.7 |
| 50 turns, 2 players | Hard | Normal | 20.3 → 26.6 |
| 30 turns, 4 players | Easy | Normal | 56.7 → 59.9 |
| 30 turns, 4 players | Easy | Hard | 81.6 → 84.5 |
| 30 turns, 4 players | Normal | Easy | 5.6 → 6.9 |
| 30 turns, 4 players | Normal | Hard | 42.4 → 50.8 |
| 30 turns, 4 players | Hard | Easy | 3.2 → 4.8 |
| 30 turns, 4 players | Hard | Normal | 11.9 → 16.6 |

**Not tested:** real people; different levels on 100 turns and with 3 players in the new game.
