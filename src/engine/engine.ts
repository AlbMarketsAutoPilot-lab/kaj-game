import {
  BUSINESS_PRICE,
  CARD_EVERY,
  cardEvery,
  CHALLENGE_POINTS,
  CONTINENT_BONUS,
  continentRewardFor,
  GO_HOME_POINTS,
  GO_HOME_TURNS,
  MOST_BUSINESS_POINTS_BONUS,
  MOST_WONDERS_BONUS,
  MAX_ROBOTS,
  MAX_SEATS,
  MIN_SEATS,
  bigCountryReward,
  ownsNoBusiness,
  LOSE_TURN_WEIGHT,
  KRISANN_CARD_WEIGHT,
  POINTS_NEW_AREA,
  POINTS_NEW_CONTINENT,
  POINTS_NOMAD_BONUS,
  POINTS_NOMAD_TRIP,
  POINTS_WONDER,
  PROFILES,
  QUIZ_TRIES,
  ROUTE_KINDS,
  canRide,
  START_CONTINENTS,
  TICKET_BUSINESS,
  wholeCountryTrip,
  ticketPrice,
  TOTAL_ROUNDS,
  TOUR_FEE,
  travelTurns,
  VISA_PRICE,
  VISA_TEST_FACTS,
  VISA_TEST_PASS,
  VISA_TEST_QUESTIONS,
  SECOND_CITIZENSHIP_PRICE,
  cardMix,
  catchUpFor,
  type CardMix,
  WELCOME_BONUS,
} from './constants.ts';
import { CARDS } from '../cards/cards.ts';
import { CARD_COUNTRIES } from '../cards/countries.ts';
import { CHALLENGES } from '../challenges/challenges.ts';
import { areaById, validateMap } from './map.ts';
import { drawFresh, makeExam, makeQuestion } from './quiz.ts';
import { randomInt } from './rng.ts';
import type {
  Action,
  Area,
  Business,
  BusinessKind,
  Challenge,
  ChallengeType,
  Continent,
  Deck,
  DrawnCard,
  EventCard,
  VisaTest,
  GameConfig,
  GameMap,
  GameResult,
  GameState,
  Payment,
  Player,
  Profile,
  RouteKind,
  NomadAlert,
} from './types.ts';

export function createGame(config: GameConfig, map: GameMap): GameState {
  const { seats } = config;
  if (seats.length < MIN_SEATS || seats.length > MAX_SEATS) {
    throw new Error(`A game needs ${MIN_SEATS}–${MAX_SEATS} seats`);
  }
  if (seats.filter((s) => s.kind === 'robot').length > MAX_ROBOTS) {
    throw new Error(`At most ${MAX_ROBOTS} robots`);
  }
  if (!seats.some((s) => s.kind === 'human')) {
    throw new Error('At least one seat must be human');
  }
  const problems = validateMap(map);
  if (problems.length > 0) throw new Error(`Invalid map: ${problems.join('; ')}`);
  const startable = new Set(
    map.areas.map((a) => a.continent).filter((c) => START_CONTINENTS.includes(c)),
  );
  if (startable.size < seats.length) {
    throw new Error('The map has fewer starting continents than seats');
  }

  // Random first player, then always the same order.
  const [first, rng] = randomInt(config.seed | 0, seats.length);
  const turnOrder = seats.map((_, i) => (first + i) % seats.length);

  const players: Player[] = seats.map((s, seat) => ({
    seat,
    kind: s.kind,
    colour: s.colour,
    level: s.kind === 'robot' ? s.level ?? 'normal' : null,
    profile: null,
    startContinent: null,
    area: null,
    points: 0,
    visitedAreas: [],
    visitedContinents: [],
    travel: null,
    quizWrong: 0,
    seen: [...(s.seen ?? [])],
    citizenship: null,
    bought: null,
    home: null,
    broke: 0,
    loseTurn: false,
    landTurns: 0,
    bigCountries: [],
    fullContinents: [],
    arrivedRound: 1,
    hitchFailedRound: null,
    nomadShips: 0,
    cameFrom: null,
    ownCards: [],
  }));

  return {
    mapId: map.id,
    phase: 'chooseProfile',
    rng,
    players,
    turnOrder,
    current: 0,
    round: 0,
    totalRounds: map.rounds ?? TOTAL_ROUNDS,
    quiz: null,
    visa: null,
    visaTested: null,
    businesses: mapBusinesses(map),
    payments: [],
    offer: null,
    offeredThisTurn: false,
    eventCards: config.eventCards !== false,
    continentRewards: config.continentRewards !== false,
    catchUp: config.catchUp !== false,
    card: null,
    drawn: [],
    rewards: [],
    challenge: null,
    challenged: null,
    hitchhiked: null,
    result: null,
  };
}

export function currentPlayer(state: GameState): Player {
  return state.players[state.turnOrder[state.current]];
}

export function legalActions(state: GameState, map: GameMap): Action[] {
  checkMap(state, map);
  const me = currentPlayer(state);

  switch (state.phase) {
    case 'chooseProfile': {
      const taken = new Set(state.players.map((p) => p.profile));
      return PROFILES.filter((p) => !taken.has(p)).map((profile) => ({
        type: 'chooseProfile',
        profile,
      }));
    }
    case 'chooseStart': {
      const takenContinents = new Set(state.players.map((p) => p.startContinent));
      // Step 2.6 (owner): one start per country (only Russia has parts on two start continents).
      const takenCountries = new Set(state.players.flatMap((p) => (p.home ? citizenshipAreas(map, p.home) : [])));
      return map.areas
        .filter((a) => START_CONTINENTS.includes(a.continent))
        .filter((a) => !takenContinents.has(a.continent) && !takenCountries.has(a.id))
        .map((a) => ({ type: 'chooseStart', area: a.id }));
    }
    case 'play': {
      if (state.visa) return [{ type: 'visaAnswer', choice: 0 }, { type: 'visaAnswer', choice: 1 }];
      if (state.quiz) return [{ type: 'answer', choice: 0 }, { type: 'answer', choice: 1 }];
      if (state.challenge) return [{ type: 'challengeAnswer', choice: 0 }, { type: 'challengeAnswer', choice: 1 }];
      if (state.offer) {
        const buyer = state.players[state.offer.to];
        return [
          ...(buyer.points >= state.offer.price ? [{ type: 'sellAnswer' as const, accept: true }] : []),
          { type: 'sellAnswer', accept: false },
        ];
      }
      if (me.loseTurn) return [{ type: 'lostTurn' }];
      // A challenge is never obligatory, and not offered with 0 points (owner's rule, task 12).
      if (me.travel) {
        return me.points >= CHALLENGE_POINTS ? [{ type: 'travel' }, { type: 'travel', challenge: true }] : [{ type: 'travel' }];
      }
      // Booked areas (owner's rule, task 13): an area someone is travelling to by plane, ship or train
      // is closed, as if they were already there.
      const occupied = closedAreas(state, me.seat);
      const moves: Action[] = [];
      for (const to of areaById(map, me.area!).neighbours) {
        if (occupied.has(to)) continue;
        // Strict fees (owner's rule, task 9): no money, no entry. A visa or tour fee
        // the player can't pay closes the area.
        if (me.points < feeTotal(entryFees(state, me, me.area, to))) continue;
        moves.push({ type: 'walk', to });
      }
      moves.push(...tripActions(state, me, map));
      if (moves.length === 0) {
        // Blocked by lack of money for the 3rd turn in a row: go home.
        const home = me.broke >= GO_HOME_TURNS - 1 && blockedByMoney(state, map, me);
        moves.push(home ? { type: 'goHome' } : { type: 'blocked' });
      }
      // Buying (a business, or the Business's 2nd citizenship) and selling never end the turn, so they
      // come with the moves.
      const citizenship: Action[] = canBuyCitizenship(state, map, me) ? [{ type: 'buyCitizenship' }] : [];
      return [...moves, ...buyActions(state, me), ...citizenship, ...sellActions(state, me)];
    }
    case 'finished':
      return [];
  }
}

export function apply(state: GameState, map: GameMap, action: Action): GameState {
  if (!isLegal(state, map, action)) {
    throw new Error(`Illegal action: ${JSON.stringify(action)}`);
  }
  const next = structuredClone(state);
  next.payments = [];
  next.drawn = [];
  next.rewards = [];
  next.challenged = null;
  next.hitchhiked = null;
  next.visaTested = null;
  const me = currentPlayer(next);
  // A card drawn at the start of this turn stays on show for the whole turn; any other card
  // (the last player's) is cleared by the next move.
  if (next.card && (next.card.seat !== me.seat || next.card.round !== next.round)) next.card = null;
  // Any move except waiting (or buying and selling, which don't end the turn) ends a
  // "no money" streak.
  // A turn lost to an event card leaves the count as it is. A hitchhike that finds no car is no move either
  // (owner, 2026-12-30): the turn goes on, and it must not allow a second Skip Turn in a row.
  const noCar = action.type === 'hitchhike' && !hitchhikeStops(me);
  if (!noCar && !['blocked', 'buy', 'buyCitizenship', 'sell', 'sellAnswer', 'lostTurn'].includes(action.type)) me.broke = 0;
  // A real move ends the "skipped or lost the last turn" note (a blocked turn keeps it: the player still stands there).
  if (me.waited && !noCar && !['blocked', 'buy', 'buyCitizenship', 'sell', 'sellAnswer', 'lostTurn', 'skip'].includes(action.type)) me.waited = null;

  switch (action.type) {
    case 'chooseProfile': {
      me.profile = action.profile;
      // Step 2.11: with 5 profiles and at most 4 players, everyone chooses (no "last one left").
      advanceSetup(next, map);
      return next;
    }
    case 'chooseStart': {
      const area = areaById(map, action.area);
      me.startContinent = area.continent;
      me.area = area.id;
      // The starting area counts as visited but earns no area point;
      // the welcome bonus replaces it (see docs/engine.md).
      me.home = area.id;
      // Step 2.6 (owner): everyone but the Nomad is a citizen of the start country from turn 1.
      if (me.profile !== 'nomad') me.citizenship = citizenshipAreas(map, area.id);
      me.arrivedRound = 1; // the start counts as arriving in round 1 (owner, task 19)
      me.visitedAreas.push(area.id);
      me.visitedContinents.push(area.continent);
      me.points = addPoints(me.points, WELCOME_BONUS[area.continent]);
      wholeContinent(next, map, me, area.continent);
      advanceSetup(next, map);
      return next;
    }
    case 'walk': {
      // Step 2.6: entering a citizen's country from outside: the visa test first (not Luxury).
      if (needsVisaTest(next, me, action.to)) {
        startVisaTest(next, map, me, { to: action.to, via: 'walk', kind: null, ticket: 0 });
        return next;
      }
      walkIn(next, map, me, action.to);
      endTurn(next, map);
      return next;
    }
    case 'board':
      if (needsVisaTest(next, me, action.to)) {
        startVisaTest(next, map, me, { to: action.to, via: 'board', kind: action.kind, ticket: ticketPrice(me.profile!, action.kind)! });
        return next;
      }
      depart(next, map, me, action.kind, action.to, ticketPrice(me.profile!, action.kind)!);
      endTurn(next, map);
      return next;
    case 'hitchhike': {
      // The secret (owner, task 19, never told to players): a car stops only for a Backpacker who
      // arrived in Mexico on an even round. If none stops nothing happens and the turn goes on.
      const stopped = hitchhikeStops(me);
      next.hitchhiked = { seat: me.seat, to: action.to, stopped };
      if (!stopped) {
        me.hitchFailedRound = next.round;
        return next;
      }
      // A car stopped: the visa test comes now, if the destination needs one (step 2.6).
      if (needsVisaTest(next, me, action.to)) {
        startVisaTest(next, map, me, { to: action.to, via: 'hitch', kind: 'car', ticket: 0 });
        return next;
      }
      depart(next, map, me, 'car', action.to, 0);
      endTurn(next, map);
      return next;
    }
    case 'quiz': {
      // The question is about the destination. The turn goes on: the next move is the answer.
      const [question, rng] = makeQuestion(map, action.to, next.rng, me);
      next.rng = rng;
      next.quiz = { kind: action.kind, to: action.to, question };
      return next;
    }
    case 'answer': {
      const quiz = next.quiz!;
      next.quiz = null;
      if (action.choice === quiz.question.correct) {
        // Step 2.6: the ticket first, then the visa test.
        if (needsVisaTest(next, me, quiz.to)) {
          startVisaTest(next, map, me, { to: quiz.to, via: 'quiz', kind: quiz.kind, ticket: 0 });
          return next;
        }
        depart(next, map, me, quiz.kind, quiz.to, 0); // free ticket
      } else {
        me.quizWrong += 1;
        // After the 3rd wrong answer a player who can pay (ticket and any fees) must pay and
        // board now; a player who can't (always the Backpacker) goes home (owner's rule, task 13).
        if (me.quizWrong >= QUIZ_TRIES) {
          if (canPayAfterQuiz(next, me, quiz.kind, quiz.to)) {
            if (needsVisaTest(next, me, quiz.to)) {
              startVisaTest(next, map, me, { to: quiz.to, via: 'forced', kind: quiz.kind, ticket: ticketPrice(me.profile!, quiz.kind)! });
              return next;
            }
            depart(next, map, me, quiz.kind, quiz.to, ticketPrice(me.profile!, quiz.kind)!);
          } else {
            goHome(next, map, me);
          }
        }
      }
      endTurn(next, map);
      return next;
    }
    case 'visaAnswer': {
      const test = next.visa!;
      test.answers.push(action.choice);
      // The 3 answers come in one turn (after reading the facts); the turn ends after the last one.
      if (test.answers.length < test.questions.length) return next;
      next.visa = null;
      const right = test.questions.filter((q, i) => test.answers[i] === q.correct).length;
      const passed = right >= VISA_TEST_PASS;
      next.visaTested = { seat: me.seat, to: test.to, passed, right, test };
      if (passed) {
        // The move goes ahead, and everything is paid together (ticket, visa, tour fee).
        if (test.via === 'walk') walkIn(next, map, me, test.to);
        else depart(next, map, me, test.kind!, test.to, test.ticket);
      } else if (test.via === 'forced') {
        // Failed after the 3rd wrong quiz answer: no trip, nothing paid, the count starts again.
        me.quizWrong = 0;
      }
      endTurn(next, map);
      return next;
    }
    case 'buyCitizenship': {
      me.bought = citizenshipAreas(map, me.area!);
      me.points = addPoints(me.points, -SECOND_CITIZENSHIP_PRICE);
      return next; // the turn goes on
    }
    case 'travel': {
      // No event cards on trips (owner's rule, task 12). A challenge, if the player wants one,
      // is drawn now and answered with the next move; the trip goes on after the answer.
      // The Nomad works on its trips (owner, 2026-10-11): it may press "Play", but it gets no
      // challenge (the screens tell it to get back to work), and the trip goes on. Step 2.5 (owner,
      // replaces the secret ship surprise): on the boss's challenge turn it may play one.
      if (action.challenge && (me.profile !== 'nomad' || nomadAlert(me) === 'challenge')) {
        next.challenge = pickChallenge(next, me);
        return next;
      }
      travelOn(next, map, me);
      endTurn(next, map);
      return next;
    }
    case 'challengeAnswer': {
      const challenge = next.challenge!;
      next.challenge = null;
      travelOn(next, map, me);
      // After landing, so the arrival points are never lost to the "never below 0" floor.
      const right = action.choice === challenge.correct;
      const before = me.points;
      me.points = addPoints(me.points, right ? CHALLENGE_POINTS : -CHALLENGE_POINTS);
      next.challenged = { seat: me.seat, challenge, choice: action.choice, right, change: me.points - before };
      endTurn(next, map);
      return next;
    }
    case 'skip':
      me.waited = 'skip';
      endTurn(next, map);
      return next;
    case 'lostTurn':
      me.loseTurn = false;
      me.waited = 'lost';
      endTurn(next, map);
      return next;
    case 'buy': {
      const business = businessAt(next, me.area!, action.business)!;
      business.owner = me.seat;
      me.points = addPoints(me.points, -BUSINESS_PRICE[business.kind]);
      next.payments.push({ reason: 'buy', from: me.seat, to: null, amount: BUSINESS_PRICE[business.kind], area: business.area, business: business.kind });
      return next; // the turn goes on
    }
    case 'sell': {
      const business = businessAt(next, action.area, action.business)!;
      next.offer = { business: business.kind, area: business.area, from: me.seat, to: action.to, price: BUSINESS_PRICE[business.kind] };
      next.offeredThisTurn = true;
      return next; // the buyer answers next; the seller's turn goes on
    }
    case 'sellAnswer': {
      const offer = next.offer!;
      next.offer = null;
      if (action.accept) {
        const buyer = next.players[offer.to];
        buyer.points = addPoints(buyer.points, -offer.price);
        me.points = addPoints(me.points, offer.price);
        businessAt(next, offer.area, offer.business)!.owner = buyer.seat;
        next.payments.push({ reason: 'sale', from: buyer.seat, to: me.seat, amount: offer.price, area: offer.area, business: offer.business });
      }
      return next;
    }
    case 'blocked':
      // Count the turns in a row blocked by lack of money (not by players in the way).
      me.broke = blockedByMoney(next, map, me) ? me.broke + 1 : 0;
      endTurn(next, map);
      return next;
    case 'goHome':
      goHome(next, map, me);
      endTurn(next, map);
      return next;
  }
}

// Where a plane (airport), ship (port), train (station) or bus can go from an area: its fixed
// routes (a one-way route only from a to b). Luxury: any other airport (by plane) or any other
// port (by ship), and never the train (task 17). The bus: only the Nomad, the Backpacker and Kris Ann.
export function destinations(map: GameMap, from: string, kind: RouteKind, profile: Profile): string[] {
  if (!canRide(profile, kind)) return [];
  const routes = (map.routes ?? []).filter((r) => r.kind === kind);
  if (!routes.some((r) => r.a === from || (r.b === from && !r.oneWay))) return [];
  if (profile === 'luxury' && (kind === 'airport' || kind === 'port')) {
    const all = new Set(routes.flatMap((r) => [r.a, r.b]));
    all.delete(from);
    return [...all];
  }
  return routes.flatMap((r) => (r.a === from ? [r.b] : r.b === from && !r.oneWay ? [r.a] : []));
}

// Boarding options in the player's area: pay the ticket (if they can) or try the quiz.
// Every profile may always try the quiz, so a trip is always possible from an airport, port or
// station (Luxury: never the train), except to an area whose fees (visa, tour fee) the player
// can't pay: the fees are due even with a free ticket. The car (task 19) has no quiz: the
// Backpacker hitchhikes instead, once per visit (hitchTried).
function tripActions(state: GameState, me: Player, map: GameMap): Action[] {
  const out: Action[] = [];
  // No trip to an area where someone stands or that someone has booked (owner's rule, task 13).
  const closed = closedAreas(state, me.seat);
  for (const kind of ROUTE_KINDS) {
    const price = ticketPrice(me.profile!, kind);
    for (const to of destinations(map, me.area!, kind, me.profile!)) {
      if (closed.has(to)) continue;
      const fees = feeTotal(entryFees(state, me, me.area, to));
      if (price !== null && me.points >= price + fees) {
        out.push({ type: 'board', kind, to });
      }
      if (me.points < fees) continue;
      if (kind !== 'car') out.push({ type: 'quiz', kind, to });
      else if (price === null && !hitchTried(me)) out.push({ type: 'hitchhike', to });
    }
  }
  return out;
}

function depart(
  state: GameState, map: GameMap, me: Player, kind: RouteKind, to: string, ticket: number,
): void {
  // The ticket goes to the owner of the departure airline, ferry agency or train ticket booth
  // (the owner pays their own ticket to themselves); with no owner it goes to nobody (there is
  // no bank). A free quiz ticket pays nobody.
  if (ticket > 0) {
    const business: BusinessKind = TICKET_BUSINESS[kind];
    const owner = businessAt(state, me.area!, business)?.owner ?? null;
    me.points = addPoints(me.points, -ticket);
    if (owner !== null) state.players[owner].points = addPoints(state.players[owner].points, ticket);
    state.payments.push({ reason: 'ticket', from: me.seat, to: owner, amount: ticket, area: me.area!, business });
  }
  // The visa and tour fee due now are paid at boarding, with the ticket (owner's rule, task 11),
  // so nothing is owed on landing; a citizenship or tours that appear during the trip are free.
  payFees(state, me, entryFees(state, me, me.area, to), to);
  // Step 2.7 (owner): a paid ticket is fast, a free one (quiz, hitchhiking) is slow (travelTurns).
  const paid = ticket > 0;
  me.travel = { kind, from: me.area!, to, turnsLeft: travelTurns(me.profile!, kind, paid), paid };
  // Step 2.5 (owner): a Nomad's ship trip to a new area brings a boss alert on its last travel turn,
  // by turns: first a challenge offer, then a +1 bonus. Step 2.7: only on a free (quiz) ship trip,
  // which takes 2 turns; the alert comes on the 2nd.
  if (me.profile === 'nomad' && kind === 'port' && !paid && !me.visitedAreas.includes(to)) {
    me.travel.alert = me.nomadShips % 2 === 0 ? 'challenge' : 'bonus';
    me.nomadShips += 1;
  }
  me.area = null;
  me.quizWrong = 0;
  if (me.travel.turnsLeft === 0) land(state, map, me);
}

// Two players are never in one area: if the destination is taken, the plane, ship or train
// waits and tries again at the end of the next travel turn. The fees were paid at boarding.
// Since task 13 a booked area can't be entered, so this is only a safety net.
function land(state: GameState, map: GameMap, me: Player): void {
  const trip = me.travel!;
  if (occupiedAreas(state, me.seat).has(trip.to)) return;
  me.travel = null;
  arrive(state, map, me, areaById(map, trip.to), wholeCountryTrip(trip.kind));
}

// The Backpacker's hitchhike (owner, task 19): a car stops only when the player arrived in the
// area on an even round. A secret: never shown or explained, and robots don't plan with it.
export function hitchhikeStops(me: Player): boolean {
  return me.arrivedRound % 2 === 0;
}

// No car stopped on this visit: none will before the player leaves and comes back, so there is no new try (owner, 2026-12-30).
export function hitchTried(me: Player): boolean {
  return me.hitchFailedRound !== null && me.hitchFailedRound >= me.arrivedRound;
}

// ---------- visas and citizenship (rulebook sections 7 and 8, docs/engine.md task 8) ----------

// The areas one citizenship covers: the area, or every part of its big country.
export function citizenshipAreas(map: GameMap, areaId: string): string[] {
  const area = areaById(map, areaId);
  return area.bigCountry ? bigCountryParts(map, area.bigCountry) : [area.id];
}

// The player who is owed a visa when `me` goes from `from` (null: from nowhere) into `to`.
// Moving inside the citizenship's own areas (a big country) is free.
// Step 2.6: a visa (and its test) on every entry from outside; moving inside the country is free.
export function visaOwner(state: GameState, me: Player, from: string | null, to: string): Player | null {
  const owner = state.players.find((p) => p.seat !== me.seat && citizenshipOf(p, to) !== null);
  if (!owner || (from !== null && citizenshipOf(owner, to)!.includes(from))) return null;
  return owner;
}

// The citizenship of `p` (start or bought) that covers `area`, or null.
export function citizenshipOf(p: Player, area: string): string[] | null {
  if (p.citizenship?.includes(area)) return p.citizenship;
  if (p.bought?.includes(area)) return p.bought;
  return null;
}

// Every area `p` is a citizen of (start and bought citizenship).
export function citizenAreas(p: Player): string[] {
  return [...(p.citizenship ?? []), ...(p.bought ?? [])];
}

// Step 2.6 (owner): entering another player's country from outside needs the visa test, except for
// Luxury (which pays without a test). The Business takes the test but never pays the visa.
export function needsVisaTest(state: GameState, me: Player, to: string): boolean {
  return me.profile !== 'luxury' && visaOwner(state, me, me.area, to) !== null;
}

// The visa test: the area's facts to read and 3 questions, from the player's question rotation.
function startVisaTest(state: GameState, map: GameMap, me: Player, move: Pick<VisaTest, 'to' | 'via' | 'kind' | 'ticket'>): void {
  const [{ questions, study }, rng] = makeExam(map, move.to, VISA_TEST_QUESTIONS, VISA_TEST_FACTS, state.rng, me);
  state.rng = rng;
  state.visa = { ...move, study, questions, answers: [] };
}

function walkIn(state: GameState, map: GameMap, me: Player, to: string): void {
  me.quizWrong = 0;
  const from = me.area;
  payFees(state, me, entryFees(state, me, me.area, to), to);
  arrive(state, map, me, areaById(map, to));
  me.cameFrom = from;
}

// ---------- businesses, fees and "go home" (rulebook section 6, docs/engine.md task 9) ----------

// One business per wonder (guided tours), airport (airline), port (ferry agency), station
// (train ticket booth, task 17) and bus stop (bus ticket booth, task 18).
export function mapBusinesses(map: GameMap): Business[] {
  const routes = map.routes ?? [];
  // A one-way route (the bus) has its stop, and its booth, only where it starts.
  const has = (id: string, kind: RouteKind) => routes.some((r) => r.kind === kind && (r.a === id || (r.b === id && !r.oneWay)));
  return map.areas.flatMap((a): Business[] => [
    ...(a.wonder ? [{ kind: 'tours' as const, area: a.id, owner: null }] : []),
    ...ROUTE_KINDS.filter((kind) => has(a.id, kind)).map((kind) => ({ kind: TICKET_BUSINESS[kind], area: a.id, owner: null })),
  ]);
}

export function businessAt(state: GameState, area: string, kind: BusinessKind): Business | undefined {
  return state.businesses.find((b) => b.area === area && b.kind === kind);
}

// Final score: points plus the price of every business owned (owner's rule, task 9), never below 0.
// (The Nomad's −5 for fewer than 3 continents was replaced by +5 for 3 continents, owner 2026-10-11.)
export function finalScore(state: GameState, p: Player): number {
  return scoreWith(state.players, state.businesses, p);
}

function scoreWith(players: Player[], businesses: Business[], p: Player): number {
  return addPoints(p.points + businessPoints(businesses, p.seat) + mostBusinessPointsBonus(businesses, p.seat) + mostWondersBonus(players, businesses, p.seat), 0);
}

// A player's Business Points: the price of each business they own (counted in the final score).
export function businessPoints(businesses: Business[], seat: number): number {
  return businesses.reduce((sum, b) => sum + (b.owner === seat ? BUSINESS_PRICE[b.kind] : 0), 0);
}

// How many businesses a player owns.
export function businessCount(businesses: Business[], seat: number): number {
  return businesses.filter((b) => b.owner === seat).length;
}

// How many wonder areas a player has visited (every wonder area has guided tours, so the businesses name them).
export function wonderCount(businesses: Business[], p: Player): number {
  return businesses.filter((b) => b.kind === 'tours' && p.visitedAreas.includes(b.area)).length;
}

// The bonus of a "most …" at the end: only for a single clear winner (owner, 2026-12-22); a tie gives nothing.
function soleMost(counts: number[], mine: number, bonus: number): number {
  const most = Math.max(0, ...counts);
  return most > 0 && mine === most && counts.filter((n) => n === most).length === 1 ? bonus : 0;
}

// The player with the most Business Points gets +1 at the end (owner, 2026-12-30; before: the most businesses), not on a tie. It is
// counted in the final score shown during the game too ("if the game ended now").
export function mostBusinessPointsBonus(businesses: Business[], seat: number): number {
  const owners = [...new Set(businesses.flatMap((b) => (b.owner === null ? [] : [b.owner])))];
  return soleMost(owners.map((o) => businessPoints(businesses, o)), businessPoints(businesses, seat), MOST_BUSINESS_POINTS_BONUS);
}

// Owner (2026-12-22): the player who visited the most wonders gets +1 at the end (not on a tie).
export function mostWondersBonus(players: Player[], businesses: Business[], seat: number): number {
  const me = players.find((p) => p.seat === seat)!;
  return soleMost(players.map((p) => wonderCount(businesses, p)), wonderCount(businesses, me), MOST_WONDERS_BONUS);
}

// The player standing in an area may buy its business if nobody owns it and they can pay.
// Two players are never in one area, so the first to arrive has the first chance (⭐ right to
// buy at a wonder); if they leave without buying, whoever arrives next may buy.
function buyActions(state: GameState, me: Player): Action[] {
  if (ownsNoBusiness(me.profile)) return [];
  return state.businesses
    .filter((b) => b.area === me.area && b.owner === null && me.points >= BUSINESS_PRICE[b.kind])
    .map((b) => ({ type: 'buy', business: b.kind }));
}

// Sale offers: any business the player owns, to any other player who can pay its price,
// once per turn (rulebook section 6; owner-approved in tasks 9 and 9b). Never to a player in
// the air or at sea: owner's choice, task 9b (made when fees were still paid on landing).
function sellActions(state: GameState, me: Player): Action[] {
  if (state.offeredThisTurn) return [];
  return state.businesses
    .filter((b) => b.owner === me.seat)
    .flatMap((b) => state.players
      .filter((p) => p.seat !== me.seat && p.travel === null && !ownsNoBusiness(p.profile) && p.points >= BUSINESS_PRICE[b.kind])
      .map((p): Action => ({ type: 'sell', business: b.kind, area: b.area, to: p.seat })));
}

export interface Fee {
  reason: 'visa' | 'tour';
  to: Player;
  amount: number;
}

// What `me` must pay to enter `to` from `from` (null: from nowhere): the visa to the citizen,
// and the tour fee to the owner of the guided tours. Fees are strict: no money, no entry.
export function entryFees(state: GameState, me: Player, from: string | null, to: string): Fee[] {
  const fees: Fee[] = [];
  const citizen = visaOwner(state, me, from, to);
  // The Business never pays a visa (step 2.6, owner), but still takes the test.
  if (citizen && me.profile !== 'business') fees.push({ reason: 'visa', to: citizen, amount: VISA_PRICE });
  const tours = businessAt(state, to, 'tours');
  if (tours && tours.owner !== null && tours.owner !== me.seat) {
    fees.push({ reason: 'tour', to: state.players[tours.owner], amount: TOUR_FEE });
  }
  return fees;
}

export function feeTotal(fees: Fee[]): number {
  return fees.reduce((sum, f) => sum + f.amount, 0);
}

function payFees(state: GameState, me: Player, fees: Fee[], area: string): void {
  for (const f of fees) {
    me.points = addPoints(me.points, -f.amount);
    f.to.points = addPoints(f.to.points, f.amount);
    const payment: Payment = { reason: f.reason, from: me.seat, to: f.to.seat, amount: f.amount, area };
    state.payments.push(payment);
  }
}

// The player has no move, and at least one way out is closed only by money (a visa or tour fee
// they can't pay), not just by other players standing in the way. A car ticket they can't pay doesn't count.
export function blockedByMoney(state: GameState, map: GameMap, me: Player): boolean {
  if (me.area === null) return false;
  const occupied = closedAreas(state, me.seat);
  const tooDear = (to: string) => !occupied.has(to) && me.points < feeTotal(entryFees(state, me, me.area, to));
  if (areaById(map, me.area).neighbours.some(tooDear)) return true;
  return ROUTE_KINDS.some((kind) => destinations(map, me.area!, kind, me.profile!).some(tooDear));
}

// Where "go home" sends a player: the starting area, or if someone stands there, the nearest
// free area to it (walking, planes, ships and trains), never the area the player is leaving.
export function homeFor(state: GameState, map: GameMap, me: Player): string {
  const occupied = closedAreas(state, me.seat);
  const home = me.home!;
  if (!occupied.has(home)) return home;
  const links = (id: string) => [
    ...areaById(map, id).neighbours,
    ...(map.routes ?? []).flatMap((r) => (r.a === id ? [r.b] : r.b === id ? [r.a] : [])),
  ];
  const seen = new Set([home]);
  for (let queue = [home], i = 0; i < queue.length; i++) {
    for (const n of links(queue[i])) {
      if (seen.has(n)) continue;
      if (!occupied.has(n) && n !== me.area) return n;
      seen.add(n);
      queue.push(n);
    }
  }
  return me.area!;
}

// Whether a 3rd wrong quiz answer for a trip to `to` means paying the ticket (true) or going home (false).
export function canPayAfterQuiz(state: GameState, me: Player, kind: RouteKind, to: string): boolean {
  const price = ticketPrice(me.profile!, kind);
  return price !== null && me.points >= price + feeTotal(entryFees(state, me, me.area, to));
}

// Go home: free (no visa, no tour fee: the game moves the player), with the normal arrival
// points (usually 0, as home is already visited). Step 2.7 (owner): +2 every time, also when the
// player already stands at home, so they can pay a visa and start again.
function goHome(state: GameState, map: GameMap, me: Player): void {
  const to = homeFor(state, map, me);
  me.quizWrong = 0;
  if (to !== me.area) arrive(state, map, me, areaById(map, to));
  me.points = addPoints(me.points, GO_HOME_POINTS);
  state.rewards.push({ seat: me.seat, kind: 'home', points: GO_HOME_POINTS, area: me.area! });
}

// Step 2.6 (owner): the Business may take one 2nd citizenship, free, of the area (or big country) it
// stands in, if nobody holds it and it is not the Nomad's start country (the Nomad's way home stays
// free). It doesn't end the turn, is not counted at the end and can't be sold.
export function canBuyCitizenship(state: GameState, map: GameMap, me: Player): boolean {
  if (me.profile !== 'business' || me.bought || me.area === null || me.points < SECOND_CITIZENSHIP_PRICE) return false;
  const country = citizenshipAreas(map, me.area);
  return !state.players.some((p) => country.some((a) => citizenshipOf(p, a) !== null)
    || (p.profile === 'nomad' && p.home !== null && country.includes(p.home)));
}

// Start of a player's turn: a turn begun in an area counts towards the next event card.
function startTurn(state: GameState, map: GameMap): void {
  const me = currentPlayer(state);
  countLandTurn(state, map, me);
}

// Scoring for arriving in an area (rulebook section 3), by walking, plane, ship, train or bus.
//
// Big countries: all or nothing, a part gives 0 until every part is visited, then +1 +N once
// (3 parts: +5). Visited parts are kept, so a player can leave and continue later.
// The bus (owner's rule, M5, replacing task 18's "whole country counts as visited"): arriving by
// bus in a part of a big country (Siberia, China West) gives the country's points at once
// (Russia +5, China +3), once, also when some parts were visited before; only the destination
// is marked visited. After that every other part still gives +1 when first visited (owner: this
// rewards the Nomad, the Backpacker and Kris Ann, who alone can take the bus). A country whose points were
// already given gives nothing more by bus.
// The car (task 19) works like the bus: from Mexico, the USA's or (step 2.5) Canada's points at once.
function arrive(state: GameState, map: GameMap, me: Player, area: Area, byBus = false): void {
  me.area = area.id;
  me.arrivedRound = state.round;
  me.hitchFailedRound = null; // a new visit, a new try
  me.cameFrom = null;
  const country = area.bigCountry;
  const countryDone = country !== undefined && me.bigCountries.includes(country);
  const giveCountry = (c: string) => {
    me.points = addPoints(me.points, bigCountryReward(me.profile, bigCountryParts(map, c).length));
    me.bigCountries.push(c);
  };
  if (!me.visitedAreas.includes(area.id)) {
    me.visitedAreas.push(area.id);
    if (country) {
      if (byBus && !countryDone) giveCountry(country);
      else if (countryDone) me.points = addPoints(me.points, POINTS_NEW_AREA);
      else if (bigCountryParts(map, country).every((id) => me.visitedAreas.includes(id))) giveCountry(country);
    } else {
      me.points = addPoints(me.points, POINTS_NEW_AREA);
      if (area.wonder) me.points = addPoints(me.points, POINTS_WONDER);
    }
    // A surprise (owner, M5): secret points on the first arrival.
    if (area.surprise) {
      me.points = addPoints(me.points, area.surprise);
      state.rewards.push({ seat: me.seat, kind: 'surprise', points: area.surprise, area: area.id });
    }
  } else if (byBus && country && !countryDone) {
    giveCountry(country);
  }
  if (!me.visitedContinents.includes(area.continent)) {
    me.visitedContinents.push(area.continent);
    me.points = addPoints(me.points, POINTS_NEW_CONTINENT);
    const bonus = me.profile ? CONTINENT_BONUS[me.profile] : undefined;
    if (bonus && me.visitedContinents.length === bonus.continents) me.points = addPoints(me.points, bonus.points);
  }
  wholeContinent(state, map, me, area.continent);
}

// The whole-continent reward of a continent on this map (owner, M5): see continentRewardFor.
export function continentReward(map: GameMap, continent: Continent): number {
  return continentRewardFor(map.areas.filter((a) => a.continent === continent).length);
}

// Every area of the continent visited: its reward, once (owner, M5). Only areas really visited
// count (the bus no longer marks the other parts of a country).
function wholeContinent(state: GameState, map: GameMap, me: Player, continent: Continent): void {
  if (!state.continentRewards || me.fullContinents.includes(continent)) return;
  if (!map.areas.every((a) => a.continent !== continent || me.visitedAreas.includes(a.id))) return;
  const points = continentReward(map, continent);
  me.fullContinents.push(continent);
  me.points = addPoints(me.points, points);
  state.rewards.push({ seat: me.seat, kind: 'continent', points, continent });
}

// The Nomad's boss alert of this travel turn (step 2.5, owner; replaces the secret ship surprise of
// 2026-10-11): on a free (quiz) ship trip to a new area, the 2nd (last) travel turn brings a challenge offer or a
// +1 bonus, by turns (step 2.7). Null on any other turn, and while waiting for a taken destination.
export function nomadAlert(me: Player): NomadAlert | null {
  const trip = me.travel;
  return me.profile === 'nomad' && trip?.alert && trip.turnsLeft === 1 ? trip.alert : null;
}

// One travel turn: the player lands at the end of the last one. The Nomad gets +1 once per trip,
// on its first travel turn (owner, 2026-10-11: per trip, not per travel turn; a wait for a taken
// destination gives nothing), only on a trip to an area it has not visited (step 2.5, owner), and
// the boss's +1 bonus on the bonus turn.
function travelOn(state: GameState, map: GameMap, me: Player): void {
  const trip = me.travel!;
  const total = travelTurns('nomad', trip.kind, trip.paid);
  if (me.profile === 'nomad' && total > 0 && trip.turnsLeft === total && !me.visitedAreas.includes(trip.to)) {
    // Step 2.7 (owner): +1 for a trip to a new area with at least 1 travel turn (no more +2 by ship).
    me.points = addPoints(me.points, POINTS_NOMAD_TRIP);
  }
  if (nomadAlert(me) === 'bonus') me.points = addPoints(me.points, POINTS_NOMAD_BONUS);
  if (trip.turnsLeft > 0) trip.turnsLeft -= 1;
  if (trip.turnsLeft === 0) land(state, map, me);
}

// ---------- travel-turn challenges (docs/engine.md task 12) ----------

export const CHALLENGE_TYPES: ChallengeType[] = ['flag', 'bigger', 'capital', 'continent', 'neighbour', 'currency'];

// Step 2.3 (owner): 1 travel challenge in TRAVEL_GEOGRAPHY_ONE_IN is a geography type (capital,
// continent, neighbours, bigger), the others a flag or a currency, so geography is fairly
// represented (about 35% of all questions asked, measured with scripts/geo-count.ts).
export const TRAVEL_GEOGRAPHY_ONE_IN = 3;
const GEOGRAPHY_TYPES: ChallengeType[] = ['bigger', 'capital', 'continent', 'neighbour'];
const OTHER_TYPES: ChallengeType[] = ['flag', 'currency'];

// A random type (see above), then a question of that type the player hasn't seen yet (step 2.1:
// the rotation, see drawFresh). The random draw is hidden: no dice are shown.
function pickChallenge(state: GameState, me: Player): Challenge {
  const [roll, rng0] = randomInt(state.rng, TRAVEL_GEOGRAPHY_ONE_IN);
  const types = roll === 0 ? GEOGRAPHY_TYPES : OTHER_TYPES;
  const [t, rng1] = randomInt(rng0, types.length);
  const list = CHALLENGES.filter((c) => c.type === types[t]);
  const [[id], seen, rng2] = drawFresh(list.map((c) => c.id), me.seen, 1, rng1);
  state.rng = rng2;
  me.seen = seen;
  return list.find((c) => c.id === id)!;
}

// ---------- event cards (rulebook section 10, docs/engine.md tasks 11 and 12) ----------

// Turns begun in an area are counted per player; every 3rd one has a card (every 5th in the
// 50-turn game, see cardEvery; none in the last round). The number of land turns to go before
// the next card (0: this turn is a card turn).
export function landTurnsToCard(me: Player, every: number = CARD_EVERY): number {
  return (every - (me.landTurns % every)) % every;
}

// Start of a turn: a turn begun in an area counts (also a lost or blocked turn); a trip turn
// doesn't. Every 3rd one draws a card, except in the last round.
function countLandTurn(state: GameState, map: GameMap, me: Player): void {
  if (state.phase !== 'play' || me.travel || me.area === null) return;
  me.landTurns += 1;
  if (landTurnsToCard(me, cardEvery(state.totalRounds)) !== 0 || state.round >= state.totalRounds) return;
  scheduledCard(state, map, me);
}

function scheduledCard(state: GameState, map: GameMap, me: Player): void {
  if (!state.eventCards) return;
  // Step 2.6: everyone draws the country cards, with the profile's card mix (EVENT_MIX). An area may take the
  // place cards of another id (Area.cardsFrom, task M2). Step 2.11 (owner): Kris Ann also draws her own 8 cards,
  // none twice in a game, with their own points in the 50-turn game.
  const own = me.profile === 'krisann';
  let card = pickCard(state, own ? ['country', 'krisann'] : ['country'], areaById(map, me.area!).cardsFrom ?? me.area,
    withCatchUp(state, me, cardMix(me.profile!, state.players.length, state.totalRounds)), me.ownCards ?? []);
  if (card.deck === 'krisann') {
    (me.ownCards ??= []).push(card.id);
    if (state.totalRounds >= 50 && card.points50 !== undefined) card = { ...card, points: card.points50 };
  }
  state.card = applyCard(state, me, newsCard(card, areaById(map, me.area!), cardsSoFar(state)));
  if (card.loseTurn) me.loseTurn = true;
}

// Step 2.12 (owner, secret rule): catch-up. The single leader (finalScore, as at the end) draws bad cards
// (1 + catch-up) times as often, the single last player good cards (1 + catch-up) times as often; a shared top or
// bottom score changes nothing. Applied to the profile's mix before the card is picked.
export function withCatchUp(state: GameState, me: Player, mix: CardMix): CardMix {
  if (!state.catchUp) return mix;
  const up = catchUpFor(state.totalRounds);
  const scores = state.players.map((p) => finalScore(state, p));
  const mine = finalScore(state, me);
  const best = Math.max(...scores);
  const worst = Math.min(...scores);
  const only = (x: number) => scores.filter((v) => v === x).length === 1;
  return {
    good: mine === worst && only(worst) ? mix.good * (1 + up) : mix.good,
    bad: mine === best && only(best) ? mix.bad * (1 + up) : mix.bad,
  };
}

// The card turns of all players so far in this game: areas with several countries take turns by it (newsCard).
function cardsSoFar(state: GameState): number {
  return state.players.reduce((sum, p) => sum + Math.floor(p.landTurns / cardEvery(state.totalRounds)), 0);
}

// The cards that can be drawn: the decks' cards, with area cards only in their own area.
export function eligibleCards(decks: Deck[], area: string | null): EventCard[] {
  return CARDS.filter((c) => decks.includes(c.deck) && (c.area === undefined || c.area === area));
}

// A random card (the same card can come again), with the game's dice.
// Step 2.6: a good card (points above 0) counts `mix.good` times, a bad one (points below 0, or a lost
// turn) `mix.bad` times, any other card once.
function pickCard(state: GameState, decks: Deck[], area: string | null, mix: CardMix, exclude: string[] = []): EventCard {
  const cards = eligibleCards(decks, area).filter((c) => !exclude.includes(c.id));
  // Step 2.11: a "lose a turn" card counts half a bad card; each of Kris Ann's cards as one news card.
  const weight = (c: EventCard) => (c.deck === 'krisann' ? KRISANN_CARD_WEIGHT : c.loseTurn ? mix.bad * LOSE_TURN_WEIGHT : c.points < 0 ? mix.bad : c.points > 0 ? mix.good : 1);
  const total = cards.reduce((sum, c) => sum + weight(c), 0);
  const [i, rng] = randomInt(state.rng, CARD_DRAW_STEPS);
  state.rng = rng;
  let x = (i / CARD_DRAW_STEPS) * total;
  for (const c of cards) {
    x -= weight(c);
    if (x < 0) return c;
  }
  return cards[cards.length - 1];
}
const CARD_DRAW_STEPS = 1000000;

// Step 2.8 (owner): the news names the country the player stands in. In an area with several countries, the
// countries take turns (by the number of cards drawn so far, not with the dice), leaving out very small ones (under
// a tenth of the area's biggest country). In a part of a big country the `big` text is used (no capital).
export function newsCard(card: EventCard, area: Area, drawnBefore: number): EventCard {
  const { big, ...rest } = card;
  const template = area.bigCountry && big ? big : card.text;
  if (!template.includes('{')) return rest;
  const all = (area.countries ?? []).map((n) => CARD_COUNTRIES[n]).filter((c) => c !== undefined);
  const biggest = Math.max(...all.map((c) => c.size));
  const names = all.filter((c) => c.size >= biggest / 10);
  // Every area of the real maps has country data; the small test maps have none.
  const c = names[drawnBefore % names.length] ?? { name: area.name, capital: 'the capital', currency: 'local money', size: 0 };
  const text = template
    .replaceAll('{country}', c.name)
    .replaceAll('{capital}', c.capital)
    .replaceAll('{currency}', c.currency)
    .replace(/(^|[.!?] )([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase());
  return { ...rest, text };
}

function applyCard(state: GameState, me: Player, card: EventCard): DrawnCard {
  const before = me.points;
  me.points = addPoints(me.points, card.points);
  const drawn = { seat: me.seat, round: state.round, card, change: me.points - before };
  state.drawn.push(drawn);
  return drawn;
}

export function bigCountryParts(map: GameMap, country: string): string[] {
  return map.areas.filter((a) => a.bigCountry === country).map((a) => a.id);
}

// Points can never go below 0 (rulebook section 3).
export function addPoints(points: number, change: number): number {
  return Math.max(0, points + change);
}

function isLegal(state: GameState, map: GameMap, action: Action): boolean {
  if (action.type === 'skip') return skipBlock(state, map) === null;
  const wanted = actionKey(action);
  return legalActions(state, map).some((a) => actionKey(a) === wanted);
}

// Skip Turn (owner, 2026-12-30): why the player can't skip now, or null if they can. Never two turns in a row, never right
// after a turn lost to a card, and only when the player could move (not on a trip, in a quiz or test, or blocked).
// It is not in legalActions, so robots, the balance lab and the stuck-state checker work as before.
export function skipBlock(state: GameState, map: GameMap): 'twice' | 'lost' | 'now' | null {
  if (state.phase !== 'play') return 'now';
  const me = currentPlayer(state);
  if (me.travel || me.loseTurn || state.visa || state.quiz || state.challenge || state.offer) return 'now';
  if (legalActions(state, map).some((a) => a.type === 'blocked' || a.type === 'goHome')) return 'now';
  if (me.waited === 'skip') return 'twice';
  if (me.waited === 'lost') return 'lost';
  return null;
}

// Compares actions whatever the order of their fields.
function actionKey(action: Action): string {
  return JSON.stringify(Object.entries(action).sort(([a], [b]) => a.localeCompare(b)));
}

function checkMap(state: GameState, map: GameMap): void {
  if (state.mapId !== map.id) throw new Error(`Game uses map ${state.mapId}, got ${map.id}`);
}

function occupiedAreas(state: GameState, exceptSeat: number): Set<string> {
  return new Set(
    state.players.filter((p) => p.seat !== exceptSeat && p.area !== null).map((p) => p.area!),
  );
}

// Areas another player stands in or has booked (is travelling to by plane, ship or train).
export function closedAreas(state: GameState, exceptSeat: number): Set<string> {
  const closed = occupiedAreas(state, exceptSeat);
  for (const p of state.players) if (p.seat !== exceptSeat && p.travel) closed.add(p.travel.to);
  return closed;
}

// The player travelling to `area`, if someone has booked it.
export function bookedBy(state: GameState, area: string): Player | undefined {
  return state.players.find((p) => p.travel?.to === area);
}

function advanceSetup(state: GameState, map: GameMap): void {
  state.current += 1;
  if (state.current < state.players.length) return;
  state.current = 0;
  if (state.phase === 'chooseProfile') {
    state.phase = 'chooseStart';
  } else {
    state.phase = 'play';
    state.round = 1;
    countLandTurn(state, map, currentPlayer(state)); // the first player's first turn
  }
}

function endTurn(state: GameState, map: GameMap): void {
  state.offeredThisTurn = false;
  state.current += 1;
  if (state.current >= state.players.length) {
    state.current = 0;
    state.round += 1;
    if (state.round > state.totalRounds) {
      state.round = state.totalRounds;
      state.phase = 'finished';
      state.result = rank(state.players, state.businesses);
      return;
    }
  }
  startTurn(state, map);
}

// The best final score (see finalScore) wins; ties go to more businesses (step 2.7, owner), then more
// continents, then more areas.
export function rank(players: Player[], businesses: Business[] = []): GameResult {
  const key = (p: Player) => [scoreWith(players, businesses, p), businessCount(businesses, p.seat), p.visitedContinents.length, p.visitedAreas.length];
  const compare = (a: Player, b: Player) => {
    const ka = key(a);
    const kb = key(b);
    for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return kb[i] - ka[i];
    return 0;
  };
  const sorted = [...players].sort(compare);
  return {
    ranking: sorted.map((p) => p.seat),
    winners: sorted.filter((p) => compare(p, sorted[0]) === 0).map((p) => p.seat),
  };
}
