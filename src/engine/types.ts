// Shared types for the KAJ rules engine. The engine has no screens:
// a game is a plain state object, changed only by apply(state, action).

import type { Fact } from '../facts/types.ts';

export type Continent =
  | 'Europe'
  | 'Asia'
  | 'Africa'
  | 'North America'
  | 'South America'
  | 'Oceania'
  | 'Antarctica';

export type Profile = 'backpacker' | 'business' | 'luxury' | 'nomad' | 'krisann';

export type SeatKind = 'human' | 'robot';

// Robot levels (owner's change, task 13): one robot, three settings.
export type RobotLevel = 'easy' | 'normal' | 'hard';

export interface SeatConfig {
  kind: SeatKind;
  colour: string;
  // Robot seats only; default 'normal'.
  level?: RobotLevel;
  // Questions already seen (step 2.1): the device's memory for human seats, so a new game goes
  // on with the rotation. Default: none.
  seen?: string[];
}

export interface GameConfig {
  seats: SeatConfig[];
  seed: number;
  // Event cards on (default). Off only in rule tests that count exact points.
  eventCards?: boolean;
  // Whole-continent rewards on (default). Off only in rule tests on the tiny test map, whose
  // one-area continents would be complete at once.
  continentRewards?: boolean;
  // Catch-up cards on (default, step 2.12). Off only in the test that measures the card mix alone.
  catchUp?: boolean;
}

export interface Area {
  id: string;
  name: string;
  continent: Continent;
  // Walking neighbours: real land borders (plus fixed links such as the Channel Tunnel).
  neighbours: string[];
  // Real countries inside this area. A rule that names a country applies to this area.
  countries?: string[];
  wonder?: boolean;
  // Set on each part of a big country (USA, Canada, Russia, China, Brazil, Australia).
  bigCountry?: string;
  // A secret reward on the first arrival (owner, M5: Madagascar on the 50-turn map, +3). Never
  // shown before it is won.
  surprise?: number;
  // Place cards written for this area id come here (task M2: the 50-turn Peru gets the
  // 30-turn Peru & Bolivia card). Without it, an area gets the place cards of its own id.
  cardsFrom?: string;
}

export type RouteKind = 'airport' | 'port' | 'station' | 'bus' | 'car';

// A fixed two-way route between two airports (or two ports, or two train stations): a <-> b.
// One airport, port or station can be in up to 3 routes (a hub).
// A one-way route goes only from a to b (the bus, task 18: there is a bus stop only in a; the car,
// task 19: a car rental only in a).
export interface Route {
  kind: RouteKind;
  a: string;
  b: string;
  oneWay?: true;
}

export interface GameMap {
  id: string;
  // The number of rounds in a game on this map (task M2): 50 on the 50-turn map; 30 if not set.
  rounds?: number;
  areas: Area[];
  routes?: Route[];
  // Area id -> facts for the airline quiz and the citizenship exam.
  // Areas without facts get placeholder questions made from the map data.
  facts?: Record<string, Fact[]>;
  // Area id -> extra facts for the citizenship test only (step 2.3: geography, not in the airline quiz).
  examFacts?: Record<string, Fact[]>;
}

export interface Player {
  seat: number;
  kind: SeatKind;
  colour: string;
  // The robot's level (null for a human seat).
  level: RobotLevel | null;
  profile: Profile | null;
  startContinent: Continent | null;
  area: string | null;
  points: number;
  visitedAreas: string[];
  visitedContinents: Continent[];
  // On a plane, ship or train (area is null while travelling).
  travel: Travel | null;
  // Wrong airline-quiz answers in the current area; back to 0 when the player leaves.
  quizWrong: number;
  // Ids of the questions this player has been asked (step 2.1: airline quiz, visa test and
  // challenges), oldest first. A question comes again only when its whole pool has been used up.
  seen: string[];
  // The areas this player's citizenship covers: one area, or every part of a big country. Step 2.6
  // (owner): the start country from turn 1, for everyone but the Digital Nomad (who has none).
  citizenship: string[] | null;
  // Step 2.6: the Business's one 2nd citizenship (free, taken where it stands); null for everyone else.
  bought: string[] | null;
  // The starting area: where "go home" sends a player who has run out of money.
  home: string | null;
  // Turns in a row blocked because the player can't pay (a visa, tour fee or ticket).
  // At GO_HOME_TURNS the player is sent home (docs/engine.md, task 9).
  broke: number;
  // An event card took this turn: the only move is "lostTurn" (task 11).
  loseTurn: boolean;
  // Turns begun in an area (trip turns don't count): every 3rd one draws an event card (task 12).
  landTurns: number;
  // Big countries whose points this player has had (owner, M5): by visiting every part, or at
  // once by bus. After the bus, each part not visited yet still gives +1.
  bigCountries: string[];
  // Continents this player has visited completely, every area (owner, M5): rewarded once.
  fullContinents: Continent[];
  // The round the player last arrived in an area (the starting area counts as round 1). The
  // Backpacker's hitchhike works only after arriving on an even round (task 19, a secret).
  arrivedRound: number;
  // The round of a hitchhike that failed: no second try on the same visit (hitchTried in engine.ts); null on arrival.
  hitchFailedRound: number | null;
  // The Nomad's ship trips to new areas so far (step 2.5): its boss alerts alternate.
  nomadShips: number;
  // The area the player walked from on their last move; null after a trip, going home or the start
  // (step 2.4). Only the robots use it: they don't walk straight back for nothing.
  cameFrom?: string | null;
  // The last turn was not used to move: skipped by choice, or lost to an event card (owner, 2026-12-30). The next turn can't
  // be skipped. Missing in older saves of the same version, and after any move.
  waited?: 'skip' | 'lost' | null;
  // Step 2.11: Kris Ann's own cards drawn in this game (none comes twice).
  ownCards: string[];
}

// A special reward given by the last move (owner, M5), so the screens can show it.
export interface Reward {
  seat: number;
  // Step 2.7: 'home', the +2 for going home.
  kind: 'surprise' | 'continent' | 'home';
  points: number;
  area?: string;
  continent?: Continent;
}

// Businesses (rulebook section 6): guided tours at a wonder, an airline at an airport,
// a ferry agency at a port, a train ticket booth at a station (task 17), a bus ticket booth at
// the bus stop (task 18), a car rental where the car leaves (task 19). Bought by the player standing
// in the area.
export type BusinessKind = 'tours' | 'airline' | 'ferry' | 'train' | 'bus' | 'car';

export interface Business {
  kind: BusinessKind;
  area: string;
  // Seat of the owner; null while nobody has bought it.
  owner: number | null;
}

// An offer to sell a business, waiting for the buyer's Yes or No (task 9b).
// The seller's turn goes on either way.
export interface SaleOffer {
  business: BusinessKind;
  area: string;
  from: number;
  to: number;
  // The price it was bought for.
  price: number;
}

// A payment made by the last move, so the screens can say who was paid.
// `to` is null when the points went to nobody (buying a business, a ticket with no owner).
// A sale: `from` is the buyer, `to` the seller.
export interface Payment {
  reason: 'visa' | 'tour' | 'ticket' | 'buy' | 'sale';
  from: number;
  to: number | null;
  amount: number;
  area: string;
  // The business involved: the one bought, or the airline, ferry agency or train booth a ticket went to.
  business?: BusinessKind;
}

// A visa test in progress (step 2.6, owner): entering another player's citizenship country from
// outside means reading 6 facts of the area and answering 3 a/b questions, in the same turn; 2 right:
// the visa is paid and the move goes ahead; fewer: nothing paid, no entry, the turn is used.
// `via` is the move that is waiting for the test: a walk, a paid boarding, a right airline-quiz answer,
// the paid trip forced after the 3rd wrong quiz answer, or a car that stopped for a hitchhiker.
export interface VisaTest {
  to: string;
  via: 'walk' | 'board' | 'quiz' | 'forced' | 'hitch';
  // The kind of trip (null for a walk) and the ticket to pay if the test is passed.
  kind: RouteKind | null;
  ticket: number;
  // The facts to read before the questions.
  study: string[];
  questions: QuizQuestion[];
  // The answers given so far, in question order.
  answers: (0 | 1)[];
}

// The Nomad's boss alert (step 2.5): the challenge offer, or the +1 bonus.
export type NomadAlert = 'challenge' | 'bonus';

export interface Travel {
  kind: RouteKind;
  from: string;
  to: string;
  // Travel turns still to come. At 0 the player lands, or waits if the destination is taken.
  turnsLeft: number;
  // Step 2.7 (owner): a paid ticket (fast) or a free one, by quiz or hitchhiking (slow); see travelTurns.
  paid: boolean;
  // The Nomad's boss alert on a free ship trip to a new area (step 2.5, owner; step 2.7: free trips
  // only): on the last travel turn, by turns a challenge offer, then a +1 bonus (see nomadAlert).
  alert?: NomadAlert;
}

// One a/b airline-quiz question. Nothing is secret in v1, so it can sit in the state.
export interface QuizQuestion {
  text: string;
  options: [string, string];
  correct: 0 | 1;
  // The question's id in the rotation (step 2.1); none for the test maps' placeholder questions.
  id?: string;
  // A challenge flag question asked in the airline quiz: the flag to show.
  flag?: string;
}

export interface PendingQuiz {
  kind: RouteKind;
  to: string;
  question: QuizQuestion;
}

export type Phase = 'chooseProfile' | 'chooseStart' | 'play' | 'finished';

export interface GameState {
  mapId: string;
  phase: Phase;
  rng: number;
  players: Player[];
  // Seat numbers in playing order: random first player, then a fixed order.
  turnOrder: number[];
  // Index into turnOrder of the player who acts now.
  current: number;
  // Round number, 1-based. A round ends when every player has had one turn.
  round: number;
  totalRounds: number;
  // The airline-quiz question the current player must answer now.
  quiz: PendingQuiz | null;
  // The visa test the current player must answer now (step 2.6), and the result of the last one
  // (cleared by every move, like `payments`), so the screens can say what happened.
  visa: VisaTest | null;
  visaTested: { seat: number; to: string; passed: boolean; right: number; test: VisaTest } | null;
  // Every business on the map, with its owner.
  businesses: Business[];
  // The payments made by the last move (empty when nothing was paid).
  payments: Payment[];
  // A sale offer waiting for the buyer's answer.
  offer: SaleOffer | null;
  // The current player has already made a sale offer this turn (one per turn).
  offeredThisTurn: boolean;
  // Event cards on (see GameConfig).
  eventCards: boolean;
  continentRewards: boolean;
  // Catch-up cards on (see GameConfig, step 2.12).
  catchUp: boolean;
  // The card drawn at the start of the current player's turn, on show for the whole turn.
  card: DrawnCard | null;
  // The cards drawn by the last move (a travel card, and the next player's start-of-turn card),
  // so the screens can say what happened. Cleared by every move, like `payments`.
  drawn: DrawnCard[];
  // The surprises and whole-continent rewards of the last move (owner, M5). Cleared by every move.
  rewards: Reward[];
  // The challenge the current player must answer now (task 12).
  challenge: Challenge | null;
  // The challenge answered by the last move, so the screens can say what happened.
  // Cleared by every move, like `payments`.
  challenged: ChallengeResult | null;
  // The hitchhike tried by the last move (task 19): did a car stop? Cleared by every move.
  hitchhiked: { seat: number; to: string; stopped: boolean } | null;
  result: GameResult | null;
}

// Event cards (rulebook section 10, docs/engine.md task 11). The cards: src/cards/cards.ts.
export type Deck = 'country' | 'krisann';

// ---------- travel-turn challenges (task 12) ----------

export type ChallengeType = 'flag' | 'bigger' | 'capital' | 'continent' | 'neighbour' | 'currency';

// One a/b question made from open data (src/challenges/challenges.ts).
export interface Challenge {
  id: string;
  type: ChallengeType;
  // The country the question is about, as named in the maps' area lists (step 2.1: the airline
  // quiz also asks the challenges about the destination's countries).
  country: string;
  question: string;
  options: [string, string];
  correct: 0 | 1;
  // Flag questions: the flag to show (assets/flags/<flag>.svg).
  flag?: string;
}

export interface ChallengeResult {
  seat: number;
  challenge: Challenge;
  choice: 0 | 1;
  right: boolean;
  // The real change in points (a wrong answer at 1 point: −1; points never go below 0).
  change: number;
}

export interface EventCard {
  id: string;
  deck: Deck;
  // The news headline on the phone and the card (task 14k).
  title: string;
  text: string;
  // The change in points (points never go below 0).
  points: number;
  // This turn is lost.
  loseTurn?: true;
  // A country card drawn only in this area.
  area?: string;
  // Step 2.8: the text in a part of a big country (no capital). Drawn cards keep only the filled-in text.
  big?: string;
  // Step 2.11: Kris Ann's cards may have other points in the 50-turn game.
  points50?: number;
}

export interface DrawnCard {
  seat: number;
  round: number;
  card: EventCard;
  // The points really won or lost (less than the card says when the player had too few).
  change: number;
}

export interface GameResult {
  // Seat numbers, best first.
  ranking: number[];
  // Seats sharing first place after all tie-breaks (one seat unless it's a draw).
  winners: number[];
}

export type Action =
  | { type: 'chooseProfile'; profile: Profile }
  | { type: 'chooseStart'; area: string }
  | { type: 'walk'; to: string }
  // Pay the ticket and board. Not for the Backpacker, who travels only with the quiz.
  // Luxury never takes the train (task 17).
  | { type: 'board'; kind: RouteKind; to: string }
  // The Backpacker tries to hitchhike (the car, task 19). If no car stops the turn goes on and
  // the player must move another way.
  | { type: 'hitchhike'; to: string }
  // Try the airline quiz for this trip (never for the car); the next move is the answer.
  | { type: 'quiz'; kind: RouteKind; to: string }
  | { type: 'answer'; choice: 0 | 1 }
  // One answer in the visa test (step 2.6); after the 3rd the move goes ahead or not, and the turn ends.
  | { type: 'visaAnswer'; choice: 0 | 1 }
  // The Business takes its one 2nd citizenship, of the area it stands in (step 2.6). The turn goes on.
  | { type: 'buyCitizenship' }
  // A turn in the air, at sea or on the train. With `challenge` the player plays a challenge: the turn goes
  // on, and the next move is the answer (task 12). Without it nothing happens.
  | { type: 'travel'; challenge?: true }
  // The answer to the challenge; the trip then goes on as on any travel turn.
  | { type: 'challengeAnswer'; choice: 0 | 1 }
  // Skip Turn (owner, 2026-12-30): the player stays and does nothing. Not in legalActions (robots never skip): see skipBlock.
  | { type: 'skip' }
  // Buy the business in the player's area. The turn goes on: the player still moves.
  | { type: 'buy'; business: BusinessKind }
  // Offer one of the player's businesses to another player at the price it was bought for.
  // One offer per turn; the turn goes on (task 9b).
  | { type: 'sell'; business: BusinessKind; area: string; to: number }
  // The buyer's answer to the offer (the buyer answers on the seller's turn).
  | { type: 'sellAnswer'; accept: boolean }
  // Blocked by lack of money for the 3rd turn in a row: the trip ends and the player is
  // sent home for free (docs/engine.md, task 9).
  | { type: 'goHome' }
  // Only legal when no neighbouring area can be entered and there is no trip. Not in the
  // rulebook; it stops the engine from freezing (see docs/engine.md).
  | { type: 'blocked' }
  // An event card took this turn.
  | { type: 'lostTurn' };
