# Screens and app code audit (Part B, number 5)

**Done (owner, 2026-12-30):** S1 to S17, B1, B2 and C are fixed. Each fix that can be seen in a game was checked by making the old problem happen again.
**Open:** section D (seen in the code, not proved in a game).
Line numbers are of `src/web/main.ts` before the fixes, unless another file is named.

**Read line by line:** all hand-written code of `src/web/` (in `icons.ts`, `countries.ts` and `scenes.ts` the very long drawing lines only in part; of
`passport-codes.ts`, made by a script, only a sample), `web/` (style, page, privacy, copyright), the four GitHub workflows, the Android and Windows code
and settings, and `scripts/` except the parts below.
**Not read line by line:** the drawing code in `scripts/wonders-make.ts` and `scripts/postcards-make.mjs`, the data tables in `scripts/map50-review.ts` and
`scripts/map100-review.ts`, and `results.json` of the lab. Instead, 13 maker scripts were run again in a copy: every file came out the same, except
`docs/map50.md` (S16). `map-shapes.ts` was read but not run (it needs an outside data file).
**Not possible here:** the Android and Windows apps were only read, not run. Real fingers, real sound and pinch zoom on a phone were not tested.

**How it was checked**

- Real games in the browser with random taps, people and robots, 0 page errors in all of them:

| Screen | Map | Players | Played |
|---|---|---|---|
| 640x320 | 30 turns | 1 person, 1 robot | whole game |
| 800x360 | 50 turns | 1 person, 2 robots | whole game |
| 640x320 | 50 turns | 1 person, 2 robots | round 43 to the end |
| 1920x1080 | 100 turns | 1 person, 1 robot | start to round 92, and another from round 93 to the end |
| 800x360 | 100 turns | 2 people, 2 robots | start to round 54, and another from round 93 to the end |
| 800x360 | 30 turns | 2 people | to round 16 |
| 1920x1080 | 50 turns | 1 person, 3 robots | to round 21 |

- "How to play" (61 screens) at 640x320 and 800x360, the records with 10 wins and the full album: everything fits.
- Each problem in table A was made to happen in the real game, or is proved by the code where the table says so.

## A. Problems

| # | How serious | Where | What is wrong | How it happens in a game | Proposed fix |
|---|---|---|---|---|---|
| S1 | **Medium to high** | 1895–1930 (`startCountdown`) | A visa question is lost and the next one is answered unseen. | The player taps Start on a visa question, leaves the game for more than 15 seconds, closes it, and comes back with Continue. "Ready? You have 15 seconds" shows; on Start the question counts as wrong at once, but the **old** question stays on the screen with a stopped clock. The next tap answers the **next** question, never shown. If away for less, only the rest of the time is left (5 s in the test), though the text says 15. | Count the time as over only after the screen is drawn, so the right question shows. "Ready?" says how many seconds are left. |
| S2 | **Medium** | 627, 913–915, 975 | A win can be missing from the records. | The last move wins and also opens a popup ("All of Africa!"). The saved game is already deleted, but the win is written only when the final ranking shows. If the app is closed at that popup, there is no Continue and no record. | Write the win as soon as the game ends. |
| S3 | **Medium** | `style.css` 192, 290 | The full-screen world map covers "It's your turn". | The player opens the big map during a robot's turn and looks around. The popup comes **under** the map: the game seems stuck until ✕ is tapped. | Close the big map when a popup comes. |
| S4 | **Medium** | 3041, 3119, 3348 | Popups talk to the player with the robot's data. | During a robot's turn, "More about USA East" said "you have visited 1/3 parts" (the person had 0), and the flag popup said "You are a citizen here" about the robot. | Use the person who is reading, as the "how fast" text already does. |
| S5 | **Low to medium** | 2501 | The "Sell a business" list gets very long; Cancel is at its end. | 800x360, 50 turns, round 40: 34 buttons (one per business and buyer), and Cancel is 1,140 px below the screen. Also on a big screen: 1280x800, round 80, 14 buttons, Cancel 419 px below. | Keep Cancel always visible at the bottom, and add a ✕ at the top. |
| S6 | **Low to medium** | 3462 (`kajBack`) | The phone's back button (Esc on Windows) asks "Leave the game?" instead of closing what is open. | Shown with a country popup and with the big world map. By the code also with the plane, ship, train, bus and car popups and on the setup screen. | Back closes the open thing first. |
| S7 | **Low to medium** | 3141 and the same line of the other travel popups | The travel popup jumps back to the top. | Small phone: scroll down to a destination, tap its name: the list goes from 132 px back to 0. | Keep the place in the list. |
| S8 | **Low to medium** | `style.css` | Some things are small for a finger at 640x320 and 800x360. | Names of destinations 15–16 px high, ⌖ 20–21, continent buttons 21, "New game" and 🔇 24–26, "Pay" and "Quiz" 24–25. | A bigger touch area for the destination names, ⌖ and ✕, with the same look. |
| S9 | **Low** | 3119–3136 (`carPopup`) | **The owner's Mexico point: confirmed.** "No car stopped here this time" is too low, and the text above it still invites the player to try. | With "Buy for 1 Travel Point" in the popup, at 640x320 the note is at 296–343 px and the visible part ends at 308. Without the button it is just visible (247–294). | After the failed try, show the note at the top **in place of** the invitation. |
| S10 | **Low** | `style.css` 711 | New Zealand is hard to tap on the big world map. | The + and − buttons cover 79% of it at 640x320 and 43% at 800x360 (0% at 1280x800). Zooming or moving the map helps. | Move + and − to the lower left corner, after a check that they cover no country there. |
| S11 | **Low** | `style.css` 290 and the "You arrived" popup | "End turn" is below the screen for areas with many countries. | Central America at 640x320: the player must scroll 63 px. | Keep the button always visible at the bottom. |
| S12 | **Low** (computer) | 2732–2790 (`attachZoom`) | The map keeps moving without a pressed button. | Drag the map, let go outside it, come back with the mouse. | Stop when no button is pressed. |
| S13 | **Low** | 1078, 2460 | "Halfway there!" shows only to the first person. | With 2 or more people the others never see it; "The last five turns" shows to each. | Show it once to each person. |
| S14 | **Low** | `style.css` 121–123, 557 | "Please turn your phone" does not show over the records, the postcards, the passport or "Leave the game?". | Open Records, then turn the phone upright: the note is under it. Shown for the records, by the code for the others. | Put the note above everything. |
| S15 | **Very low** | 1079 | **The owner's first point: confirmed.** The text of "The last five turns!" is never shown; the box with the ranking and a tip takes its place (line 2462). | Never seen by a player. | Remove the unused text. The popup stays the same. |
| S16 | **Very low** | `scripts/map50-review.ts` | Running it again deletes the hand-written note at the top of `docs/map50.md`. | Only for us, not in the game. | Put the note in the script. |
| S17 | **Very low** | 3293 | "you are here." starts with a small letter with one person in the game. | Tap your own area on the world map. | "You are here." and "You are on the way here." |

## B. Questions for the owner

- **B1, a silent sound.** `sound.ts` 6 has a sound for the 2nd citizenship (25 KB), but it is never played. Recommendation: play it when a person takes it.
- **B2, robots' sounds in the background.** On the website, with the tab hidden, robots go on and their steps make sound (shown with a simulated hidden
  tab). In the Android app this could not be tested. Recommendation: no sound while the game is hidden.

## C. Unused code

- Styles used nowhere: `.faint`, `.occupied`, `.marks`, `.ask`, `.event-deck`, `.guide-prop`, `.guide-list`, `.guide-badge`, and the old `.players`,
  `.areas` and `.area` boxes (each one to be checked again before it is removed).
- Unused variables in `scripts/balance-lab/planner.ts` 54, `scripts/map50-review.ts` 79, and the tests `random-robot` and `rewards`.

## D. Seen in the code, not proved in a game

- After Continue, the event card or wonder poster of this turn shows again, and news or gold popups not yet read are lost.
- Sound turned on during a question doesn't start the clock's sound until the next question.

## E. Checked, no problem

- **Privacy:** the game made no request to the internet in any test. The device keeps only the game, records, postcards and settings, no personal data. The
  Android app asks for no permissions. "Hosted by GitHub Pages" in the privacy page is right: kaj.kritere.com answers from GitHub.
- **Saving:** Continue works during a quiz or challenge whose time is over: "Wrong answer" shows and the game goes on.
- **Big screen:** nothing cut off, nothing too small.
- **Android and Windows code:** no problem found by reading.
