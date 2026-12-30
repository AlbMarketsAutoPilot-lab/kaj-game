// The guide for new players (owner's script, 2026-10-09): about 5 minutes, one step at a time,
// and the player does each thing once (travel, cross Canada, buy, take a visa test (step 2.11), answer
// the game's own timed quiz). Owner's new texts and order in M5 (11 slides). It starts by itself on the very first ▶ Play, can be skipped, and
// comes back with "📖 How to play". It is a practice board of its own: the saved game is never
// touched.

import { bigCountryPoints, BUSINESS_PRICE, CHALLENGE_POINTS, FREE_TRAVEL_TURNS, MOST_BUSINESS_POINTS_BONUS, MOST_WONDERS_BONUS, PAID_TRAVEL_TURNS, QUIZ_TRIES, VISA_TEST_FACTS, VISA_TEST_PASS, POINTS_BIG_COUNTRY_3_PARTS, POINTS_NEW_CONTINENT, POINTS_WONDER, VISA_PRICE } from '../engine/constants.ts';
import { batch1 } from '../facts/batch1.ts';
import type { AreaGeo } from './maps.ts';
import { glowFor, innerBorders, pad, squeeze, svg, unionBox } from './maps.ts';
import { iconEl } from './icons.ts';
import { airport, forSale, pawn, place } from './props.ts';
import { tripScene } from './scenes.ts';
import { play, stopTimer } from './sound.ts';

const DONE_KEY = 'kaj-guide-done';
export const guideSeen = () => { try { return localStorage.getItem(DONE_KEY) === '1'; } catch { return true; } };

type El = <K extends keyof HTMLElementTagNameMap>(tag: K, props?: Partial<HTMLElementTagNameMap[K]>, ...children: (Node | string)[]) => HTMLElementTagNameMap[K];

export interface GuideKit {
  app: HTMLElement;
  geo: Map<string, AreaGeo>;
  areaColour: Map<string, string>;
  el: El;
  button: (label: string, onClick: () => void) => HTMLButtonElement;
  // The country's flag picture, if there is one.
  flag: (country: string) => Node | '';
  // The game's own timed a/b question box (the airline quiz) and a way to stop its clock.
  question: (title: string, text: string, options: string[], correct: number, onAnswer: (i: number) => void, key: string, note: string, flags?: boolean) => HTMLElement[];
  stopClock: () => void;
  // A player's chip as in the game's top bar: points and Business Points.
  businessChip: () => HTMLElement;
}

// One step: its lines, an optional picture, and either ▶ Next or a thing to do.
interface Step {
  title: string;
  lines: string[];
  picture?: (done: () => void) => Node;
  // The step waits for the picture's action; `after` is shown once it is done.
  task?: boolean;
  // `action`: a button in place of Next while there is something more to do on this view (then null).
  after?: { title: string; lines: string[]; picture?: () => Node; action?: (redraw: () => void) => Node | null };
  cls?: string;
}

const START_POINTS = 10;
const SHEEP_LOSS = 2;
const ME = '#2e86de';
// Audit 2.13: your flag on the airport in gold (blue on blue UK & Ireland could hardly be seen).
const FLAG = '#f3c623';
const BUYER_FLAG = '#c0392b'; // the player who buys the airline from you
const WALK_MS = 1500; // the pawn's walk, as in the game

// `doneLabel`: the last slide's button (audit 2.13: "How to play" goes back to the start, not into a game).
export function runGuide(kit: GuideKit, onDone: () => void, doneLabel = '▶ Start my first game'): void {
  const { app, geo, areaColour, el, button } = kit;
  let points = START_POINTS;
  // Audit 2.13: the guide's own timer (the first walk); cancelled when the guide closes, so it can't come back.
  let closed = false;
  let walkTimer = 0;
  let index = 0;
  let solved = false;
  let bump = false;

  const finish = () => {
    closed = true;
    clearTimeout(walkTimer);
    kit.stopClock();
    try { localStorage.setItem(DONE_KEY, '1'); } catch { /* not kept */ }
    onDone();
  };
  const gain = (n: number) => { points += n; bump = true; };

  // A close view of a few areas, as in the game's country view. `cls` styles each area
  // ('here', 'go', 'far'), `onTap` makes one tappable, `props` adds drawn icons (x, y in view units).
  const view = (ids: string[], cls: (id: string) => string, onTap?: (id: string) => (() => void) | null,
    props?: (at: (id: string) => [number, number], size: number) => SVGElement[]): SVGSVGElement => {
    const box = pad(unionBox(ids.map((id) => geo.get(id)!.core)), 0.1, 1);
    const k = squeeze(box);
    const root = svg('svg', { viewBox: `${box.x * k} ${box.y} ${box.w * k} ${box.h}`, class: 'map-svg guide-map' });
    const g = svg('g', { transform: `scale(${k} 1)` });
    for (const id of ids) {
      const path = svg('path', { d: geo.get(id)!.path, class: `land ${cls(id)}` });
      path.style.fill = areaColour.get(id)!;
      const tap = onTap?.(id);
      if (tap) { path.classList.add('tap', 'guide-glow'); path.addEventListener('click', tap); }
      g.append(path);
    }
    // Step 2.12b: the parts of a big country (Canada) with dashed borders between them, as on the game's maps.
    g.append(innerBorders(geo, ids, (id) => areaColour.get(id)!, cls));
    root.append(g, glowFor(g));
    const at = (id: string): [number, number] => { const [x, y] = geo.get(id)!.centre; return [x * k, y]; };
    if (props) root.append(...props(at, Math.min(box.w * k, box.h) * 0.3));
    return root;
  };

  // A word on the map, readable on any colour.
  const tag = (x: number, y: number, size: number, text: string): SVGElement =>
    svg('text', { x, y, class: 'guide-tag', 'font-size': size, 'stroke-width': size * 0.22, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, text);
  // Two neighbours: France (you are here) and Iberia (tap it to travel). The very first slide, so
  // it says it all on the map (owner, M5): "You are here", and a hand on Iberia. Owner (J6): the pawn walks to Iberia,
  // as in the game, before the next text.
  const firstTrip = (done: () => void): Node => {
    let walking = false;
    let walker: SVGGElement | null = null;
    const hints: SVGElement[] = [];
    let from: [number, number] = [0, 0];
    let to: [number, number] = [0, 0];
    const map = view(['france', 'iberia'], (id) => (id === 'france' ? 'here' : 'go'),
      (id) => (id === 'iberia' ? () => {
        if (walking || !walker) return;
        walking = true;
        play('walk');
        for (const h of hints) h.remove();
        const move = svg('animateTransform', { attributeName: 'transform', type: 'translate', from: `${from[0]} ${from[1]}`, to: `${to[0]} ${to[1]}`,
          dur: `${WALK_MS}ms`, begin: 'indefinite', fill: 'freeze', calcMode: 'spline', keySplines: '0.4 0 0.2 1', keyTimes: '0;1' });
        walker.append(move);
        (move as unknown as { beginElement(): void }).beginElement();
        walkTimer = window.setTimeout(() => { if (!closed) { gain(1); done(); } }, WALK_MS + 300);
      } : null),
      (pos, size) => {
        from = pos('france');
        to = pos('iberia');
        const [ix, iy] = to;
        // The pawn sits at (0, 0) inside a group placed on France; the walk moves the group.
        walker = svg('g', { transform: `translate(${from[0]} ${from[1]})` }, place(pawn(ME, true), 0, 0, size * 0.55, 'You are here'));
        hints.push(tag(from[0], from[1] + size * 0.48, size * 0.26, 'You are here'),
          tag(ix, iy - size * 0.08, size * 0.5, '👆'), tag(ix, iy + size * 0.36, size * 0.24, 'Tap here to continue'));
        return [walker, ...hints];
      });
    return el('div', {}, map, el('p', { className: 'small', textContent: '🇫🇷 You are in France · tap 🇪🇸 Iberia' }));
  };

  // Canada in three parts: start in the West, walk to Central, then East.
  const CANADA = ['canada-west', 'canada-central', 'canada-east'];
  const crossCanada = (done: () => void): Node => {
    let at = 0;
    const box = el('div', {});
    const draw = () => {
      const next = CANADA[at + 1];
      box.replaceChildren(
        view(CANADA, (id) => (id === CANADA[at] ? 'here' : CANADA.indexOf(id) < at ? 'picked' : id === next ? 'go' : 'far'),
          (id) => (id === next ? () => { play('walk'); at++; if (at === CANADA.length - 1) { gain(POINTS_BIG_COUNTRY_3_PARTS); done(); } else draw(); } : null),
          (pos, size) => [place(pawn(ME, true), ...pos(CANADA[at]), size * 0.5, 'You')]),
        el('p', { className: 'small', textContent: `🇨🇦 Canada: ${at + 1} of 3 parts · tap the glowing part` }));
    };
    draw();
    return box;
  };

  // UK & Ireland with its drawn airport; after buying, the airport carries your pennant.
  // Before that it is for sale, with the game's own sign.
  const plane = (flag?: string) => { const a = airport(flag); if (!flag) a.append(forSale()); return a; };
  const airportView = (flag?: string, onTap?: () => void): SVGSVGElement =>
    view(['uk-ireland'], () => 'here', undefined, (pos, size) => {
      const [x, y] = pos('uk-ireland');
      const sign = place(plane(flag), x, y, size, flag ? 'Airport' : 'For Sale', onTap);
      if (!onTap) return [sign];
      sign.classList.add('guide-glow');
      const hand = tag(x + size * 0.76, y + size * 0.3, size * 0.4, '👆');
      return [sign, hand];
    });
  // Owner (2026-12-30): tap the For Sale sign (or the plane) to buy, as in the game; then sell the same airline.
  let sold = false;
  const buyAirline = (done: () => void): Node => el('div', {},
    airportView(undefined, () => { play('coins'); gain(-BUSINESS_PRICE.airline); done(); }),
    el('p', { className: 'small', textContent: `🇬🇧 UK & Ireland · airline: ${BUSINESS_PRICE.airline} Travel Points` }));
  // The game's own "Sell Business" button; here the other player always says yes.
  const sellAirline = (redraw: () => void): Node | null => {
    if (sold) return null;
    const b = el('button', { className: 'guide-glow' }, el('span', { textContent: '💰' }), el('span', { textContent: 'Sell Business' }));
    b.addEventListener('click', () => { sold = true; play('coins'); gain(BUSINESS_PRICE.airline); redraw(); });
    return el('div', { className: 'action-row' }, b);
  };

  // Step 2.11 (owner): a real visa test for France, as in the game: read the facts, "I'm ready", then 3 questions,
  // each started with "Start" and timed. The next view says whether the player entered France.
  const FRANCE = batch1.france.slice(0, VISA_TEST_FACTS);
  const VISA_QUESTIONS = [0, 2, 4].map((i, k) => {
    const fact = FRANCE[i];
    const correct = k % 2 === 0 ? 1 : 0;
    return { text: fact.question, options: correct === 1 ? [fact.wrong, fact.right] : [fact.right, fact.wrong], correct };
  });
  let visaRight = 0;
  let visaTries = 0;
  const visaTest = (done: () => void): Node => {
    const box = el('div', {});
    visaTries++;
    let right = 0;
    const ask = (q: number) => {
      if (q === VISA_QUESTIONS.length) {
        visaRight = right;
        box.closest('.guide')?.classList.remove('quiz-on');
        if (right >= VISA_TEST_PASS) { play('coins'); gain(-VISA_PRICE); }
        done();
        return;
      }
      const go = button(`▶ Start question ${q + 1} of ${VISA_QUESTIONS.length}`, () => {
        const v = VISA_QUESTIONS[q];
        box.closest('.guide')?.classList.add('quiz-on'); // only the question now, as in the airline quiz
        box.replaceChildren(el('section', { className: 'card turn guide-quiz' },
          ...kit.question(`🛂 Visa test · France · question ${q + 1} of ${VISA_QUESTIONS.length}`, v.text, v.options, v.correct,
            (i) => { kit.stopClock(); if (i === v.correct) { right++; play('right'); } else play('wrong'); ask(q + 1); },
            `guide-visa-${visaTries}-${q}`, `${VISA_TEST_PASS} right answers let you in.`)));
      });
      go.className = 'primary guide-glow';
      box.replaceChildren(el('p', { className: 'small', textContent: `🛂 Right answers so far: ${right}` }), el('div', { className: 'row' }, go));
    };
    const ready = button("✔ I'm ready", () => ask(0));
    ready.className = 'primary guide-glow';
    // First the slide's text and one button; then the facts take the text's place (as the airline quiz does).
    const take = button('🛂 Take the visa test', () => {
      box.closest('.guide')?.classList.add('quiz-on');
      box.replaceChildren(
        el('p', { className: 'small' }, kit.flag('France'), ` 🛂 Read these ${VISA_TEST_FACTS} facts. The questions come next.`),
        el('ul', { className: 'guide-facts' }, ...FRANCE.map((x) => el('li', { textContent: x.text }))),
        el('div', { className: 'row stick ready' }, ready)); // audit 2.13: always on screen, as in the game
    });
    take.className = 'primary guide-glow';
    box.append(el('div', { className: 'row' }, take));
    return box;
  };
  // After the test: inside France (passed) or still in Iberia (failed).
  const visaResult = (): Node => {
    const inside = visaRight >= VISA_TEST_PASS;
    return el('div', {},
      view(['france', 'iberia'], (id) => (id === (inside ? 'france' : 'iberia') ? 'here' : 'far'), undefined,
        (pos, size) => [place(pawn(ME, true), ...pos(inside ? 'france' : 'iberia'), size * 0.45, 'You')]),
      el('p', { className: 'small', textContent: inside ? `🇫🇷 In France · ${VISA_PRICE}-point visa to its citizen` : '🇪🇸 Still in Iberia · no Travel Points spent' }));
  };

  // The three ways of a trip, side by side (step 2.11: the travel slides in three parts).
  const ways = (): Node => el('div', { className: 'guide-ways' },
    ...[['✈️', 'Plane', 'between airports'], ['⚓', 'Ship', 'between ports'], ['🚆', 'Train', 'France ↔ Russia or Turkey'],
      ['🚌', 'Bus', 'Mongolia → Russia or China'], ['🚗', 'Car', 'Mexico → USA or Canada']]
      .map(([icon, name, where]) => el('div', { className: 'guide-way' }, el('div', { className: 'guide-way-icon', textContent: icon }), el('strong', { textContent: name }), el('span', { className: 'small', textContent: where }))));
  const turns = (n: number) => (n === 0 ? 'arrives right away' : n === 1 ? '1 travel turn' : `${n} travel turns`);
  const payOrQuiz = (): Node => el('table', { className: 'guide-table' },
    el('tr', {}, el('th', { textContent: '' }), el('th', { textContent: '💰 Ticket with Travel Points' }), el('th', { textContent: '🧠 Free quiz' })),
    el('tr', {}, el('td', { textContent: '✈️ 🚆 🚌 Plane, train, bus' }), el('td', { textContent: turns(PAID_TRAVEL_TURNS.airport) }), el('td', { textContent: turns(FREE_TRAVEL_TURNS.airport) })),
    el('tr', {}, el('td', { textContent: '⚓ Ship' }), el('td', { textContent: turns(PAID_TRAVEL_TURNS.port) }), el('td', { textContent: turns(FREE_TRAVEL_TURNS.port) })),
    el('tr', {}, el('td', { textContent: '🚗 Car (Mexico)' }), el('td', { textContent: turns(PAID_TRAVEL_TURNS.car) }), el('td', { textContent: 'no quiz' })));

  // Owner (J6): a challenge on a long trip, as in the game: the offer, then the 15-second question, then right or wrong.
  let challengeTries = 0;
  let challengeRight: boolean | null = null;
  const challenge = (done: () => void): Node => {
    const box = el('div', {});
    const playIt = button('🌍 Play the challenge', () => {
      challengeTries++;
      box.closest('.guide')?.classList.add('quiz-on'); // only the question now, as in the airline quiz
      box.replaceChildren(el('section', { className: 'card turn guide-quiz' },
        ...kit.question('🌍 Challenge! 🚩 Which flag?', 'Which is Japan\'s flag?', ['France', 'Japan'], 1,
          (i) => {
            kit.stopClock();
            box.closest('.guide')?.classList.remove('quiz-on');
            challengeRight = i === 1;
            if (challengeRight) { play('right'); gain(CHALLENGE_POINTS); } else { play('wrong'); gain(-CHALLENGE_POINTS); }
            done();
          },
          `guide-challenge-${challengeTries}`, `Right +${CHALLENGE_POINTS}, wrong −${CHALLENGE_POINTS}.`, true)));
    });
    playIt.className = 'primary guide-glow';
    const no = button('😴 No thanks', () => { challengeRight = null; done(); });
    box.append(tripScene('airport'),
      el('p', { className: 'small', textContent: 'A passenger asks: "Long flight… fancy a geography challenge?"' }),
      el('div', { className: 'row' }, playIt, no));
    return box;
  };

  // Owner (J6): the five travellers, each with strengths and weaknesses.
  const TRAVELLERS: [Parameters<typeof iconEl>[0], string][] = [['krisann', 'Kris Ann'], ['backpacker', 'Backpacker'], ['business', 'Business Traveler'], ['luxury', 'Luxury Traveler'], ['nomad', 'Digital Nomad']];
  const travellers = (): Node => el('div', { className: 'guide-ways' },
    ...TRAVELLERS.map(([p, name]) => el('div', { className: 'guide-way' }, el('div', { className: 'guide-way-icon' }, iconEl(p)), el('strong', { textContent: name }))));

  // A country already visited: your pawn is there, and going back gives nothing.
  const revisitView = (): Node => el('div', {},
    view(['france', 'iberia'], (id) => (id === 'iberia' ? 'here' : 'picked'), undefined,
      (pos, size) => [place(pawn(ME, true), ...pos('iberia'), size * 0.45, 'You'),
        svg('text', { x: pos('france')[0], y: pos('france')[1], class: 'guide-zero', 'font-size': size * 0.35, 'text-anchor': 'middle' }, '✔ +0')]),
    el('p', { className: 'small', textContent: '🇫🇷 France: already visited ✔' }));

  const sheep = (done: () => void): Node => {
    const go = button('Continue guide', () => { gain(-SHEEP_LOSS); done(); });
    go.className = 'primary';
    play('card-bad');
    // Audit 2.13: the game's own news card (who, "News from …", a title, the news and what it means).
    return el('div', {},
      el('div', { className: 'event-card' },
        el('div', { className: 'event-rays' }),
        el('div', { className: 'event-kind', textContent: '🙂 You · 📰 News from France' }),
        el('h2', { className: 'event-title', textContent: '🐑 Sheep on the road' }),
        el('p', { className: 'event-text', textContent: '“A big flock of sheep is crossing the road in France. Everyone waits!”' }),
        el('div', { className: 'event-meaning' }, 'What this means for you: ', el('span', { className: 'event-badge bad', textContent: `−${SHEEP_LOSS} points` }))),
      el('div', { className: 'row guide-actions' }, go));
  };

  // "Try one": the game's own airline quiz, with its 15-second clock.
  let tries = 0;
  const quiz = (done: () => void): Node => {
    const box = el('div', {});
    const start = () => {
      tries++;
      box.closest('.guide')?.classList.add('quiz-on'); // only the question now (owner, M5)
      box.replaceChildren(el('section', { className: 'card turn guide-quiz' },
        ...kit.question('✈️ Airline promotion — answer correctly and fly free to France!',
          'What is the capital of France?', ['Rome', 'Paris'], 1,
          (i) => {
            kit.stopClock();
            if (i === 1) { play('right'); gain(1); done(); return; }
            play('wrong');
            const again = button('Try again', start);
            again.className = 'primary';
            box.replaceChildren(el('div', { className: 'modal card wrong guide-inline' },
              el('h2', { textContent: '❌ Wrong answer' }), el('p', { textContent: 'The answer is Paris. Try again!' }),
              el('div', { className: 'row' }, again)));
          },
          `guide-quiz-${tries}`, 'In the game, a wrong answer or no answer uses the turn.')));
    };
    const tryOne = button('✈️ Try one', start);
    tryOne.className = 'primary guide-glow';
    box.append(el('div', { className: 'row' }, tryOne));
    return box;
  };

  // The owner's texts (M5), shorter for young readers (owner, 2026-12-22: the same slides and tries). **…** is bold.
  const steps: Step[] = [
    { title: '🌍 Welcome, traveler!', task: true, picture: firstTrip,
      lines: ['Let\'s practice! Nothing counts yet.', '**Travel more, get more points.** Your turns are limited. When they end, **most points wins**.', '**Tap Iberia on the map** 👉'],
      after: { title: '🎉 Your first trip!', lines: ['Every **new area: +1 point**.', 'These are **Travel Points**. They also help you travel faster. You will see how!'] } },
    { title: '💡 More points, the easy way', lines: [`New continent: **+${POINTS_NEW_CONTINENT}**`, `Wonder 🏛️: **+${POINTS_WONDER} extra**`, `**Most wonders** of all players: **+${MOST_WONDERS_BONUS} at the end** (a tie gives nothing)`, `Every part of a big country: **+${bigCountryPoints(2)} or +${POINTS_BIG_COUNTRY_3_PARTS}**`, 'Every area of a continent: **a big reward!**'] },
    { title: '💡 Big countries, big bonus', task: true, picture: crossCanada,
      lines: ['Canada has 3 parts. Visit them all for a big bonus.', '**Cross Canada!**'],
      after: { title: `🎉 All of Canada! +${POINTS_BIG_COUNTRY_3_PARTS}`, lines: ['You visited all 3 parts. Well done!'] } },
    // Step 2.11 (owner): the travel slide in three parts, with pictures; the profiles slide is gone (players see each
    // profile when they choose it).
    { title: '🚀 Travel faster (1/4): the ways to travel', picture: ways,
      lines: ['🚶 **Walking is free:** one area per turn.', 'These are faster. Use **Travel Points**, or **what you know!**'] },
    { title: '🚀 Travel faster (2/4): the free quiz', task: true, picture: quiz,
      lines: ['Answer correctly and your **ticket is free**: plane, ship, train or bus.', '**Try one now!**'],
      after: { title: '✅ Right!', lines: ['Free ticket!', `In the game, a **wrong answer ends your turn**. After **${QUIZ_TRIES} wrong answers** in one place, you use your Travel Points for the ticket, or **go home** if you have too few.`] } },
    { title: '🚀 Travel faster (3/4): pay or quiz?', picture: payOrQuiz,
      lines: ['**Paying with Travel Points is fast. The quiz is free, but slower.**'] },
    { title: '🚀 Travel faster (4/4): challenges', task: true, picture: challenge,
      lines: ['On trips that take a turn, you can play a challenge. **Right: +1. Wrong: −1.**', '**Try one now!**'],
      after: {
        get title() { return challengeRight === null ? '😴 No thanks' : challengeRight ? `✅ Right! +${CHALLENGE_POINTS}` : `❌ Wrong: −${CHALLENGE_POINTS}`; },
        get lines() {
          return [challengeRight === null ? 'You can always say no. The trip goes on.'
            : challengeRight ? 'Japan\'s flag is white with a red circle, like the sun. Well done!' : 'Japan\'s flag is white with a red circle, like the sun. Better luck next time!'];
        } } },
    // Owner (2026-12-30): what a business costs becomes Business Points. First the two kinds of points, then using them.
    { title: '🏢 Two kinds of points', picture: () => el('div', { className: 'chips guide-chip' }, kit.businessChip()),
      lines: ['Own a business, and **other players pay you** ==Travel Points== when they buy a ticket or a tour there.',
        '🚶 ==Travel Points:== earn them by visiting new areas and from your businesses. Use them to travel faster and to buy businesses.',
        `🏢 **Business Points:** the businesses you own. **The most gives +${MOST_BUSINESS_POINTS_BONUS}** at the end (not on a tie).`,
        'Kris Ann never owns a business.'] },
    { title: '💼 Own a business', task: true, picture: buyAirline,
      lines: ['✈️\u00a0airline · ⚓\u00a0ferry · 🚆\u00a0train · 🚌\u00a0bus · 🚗\u00a0car · 🏛️\u00a0guided\u00a0tours', '**Tap the For Sale sign to buy this airline!**'],
      after: {
        get title() { return sold ? '🤝 You sold the airline!' : '🎉 You own the airline!'; },
        get lines() {
          return sold
            ? [`The Luxury Traveler said yes. Your ${BUSINESS_PRICE.airline} **Business Points** turned back into ${BUSINESS_PRICE.airline} ==Travel Points==.`, 'Now the flag on the airport is theirs, and so are the Travel Points from the tickets.']
            : ['Your flag is on the airport. When others buy a plane ticket here, the Travel Points go to you.', `Your ${BUSINESS_PRICE.airline} ==Travel Points== turned into ${BUSINESS_PRICE.airline} **Business\u00a0Points**\u00a0🏢.`, '**Now try selling the same airline!**'];
        },
        picture: () => airportView(sold ? BUYER_FLAG : FLAG),
        action: sellAirline } },
    // Step 2.11 (owner): clearer texts, and a real visa test instead of raising a flag.
    { title: '🛂 Citizenship and visas', task: true, picture: visaTest,
      lines: ['You are a **citizen of your home country**. (Only the Digital Nomad has none.)', `To enter **another player\'s country** you need a **visa**: pass a small test and give ${VISA_PRICE} Travel Points.`, '**France belongs to another player. Try it!**'],
      after: {
        get title() { return visaRight >= VISA_TEST_PASS ? '🎉 Welcome to France!' : '⛔ No entry into France'; },
        get lines() {
          return [visaRight >= VISA_TEST_PASS
            ? `${visaRight} of 3 right: you are in!`
            : `${visaRight} of 3 right. You need ${VISA_TEST_PASS}. You keep your Travel Points, but the turn is used.`,
          '**When others enter your country, their visa points come to you.** So choose a home where many players pass through!'];
        },
        picture: visaResult } },
    // Owner (J6): the travellers are different; read each one's bonuses and penalties before choosing.
    { title: '🧳 Choose your traveler', picture: travellers,
      lines: ['Each traveler is good at some things and bad at others. **Read about them before you choose!**'] },
    { title: '🤔 Sounds too easy?', lines: ['**Everything you can own, the other players can own too.** Be smart!'] },
    { title: '⏳ Don\'t waste turns', picture: revisitView, lines: ['Going back to an old area gives **0 points** and uses your turn.', 'Sometimes waiting is smart: **😴 Skip Turn** keeps you where you are, for example to block another player. Never two turns in a row!'] },
    { title: '📱 Breaking news!', task: true, picture: sheep, cls: 'event',
      lines: ['Sometimes your phone buzzes with news. It can bring points or take them away.'],
      after: { title: '🤷 That\'s travel!', lines: ['Bad luck happens to everyone. Keep going!'] } },
    { title: '🏁 You are ready!', lines: ['You will learn the rest by playing.', 'Have a great journey! 🌍'] },
  ];

  // A line of text: **bold** and *italic* parts (owner, M5: important things in bold); ==bold in the gold of the points== (owner, 2026-12-30).
  const line = (t: string): HTMLElement => el('p', { className: 'guide-line' }, ...t.split(/(\*\*[^*]+\*\*|\*[^*]+\*|==[^=]+==)/).filter(Boolean)
    .map((part) => (part.startsWith('**') ? el('strong', { textContent: part.slice(2, -2) }) : part.startsWith('==') ? el('strong', { className: 'travel-points', textContent: part.slice(2, -2) }) : part.startsWith('*') ? el('em', { textContent: part.slice(1, -1) }) : part)));

  const draw = () => {
    stopTimer();
    const step = steps[index];
    const last = index === steps.length - 1;
    const next = () => { index++; solved = false; draw(); };
    const pts = el('div', { className: `guide-points${bump ? ' bump' : ''}`, textContent: `💰 ${points} Travel Points` });
    bump = false;
    const after = step.task && solved ? step.after : undefined;
    const text = after
      ? [el('h2', { className: 'big-title', textContent: after.title }), ...after.lines.map(line)]
      : [el('h2', { textContent: step.title }), ...step.lines.map(line)];
    const picture = after ? after.picture?.() : step.picture?.(() => { solved = true; draw(); });
    const go = button(last ? doneLabel : 'Next ▶', last ? finish : next);
    go.className = 'primary';
    const skip = button('Skip guide', finish);
    const waiting = step.task && !solved;
    // Audit 2.13: the buttons stay on screen at the bottom of the card; a picture's own button row (the news card)
    // takes "Skip guide" beside it, instead of a second row under it.
    const own = waiting && picture instanceof Element ? picture.querySelector('.guide-actions') : null;
    if (own && !last) own.append(skip);
    const action = after?.action?.(draw);
    const buttons = el('div', { className: 'row stick' }, waiting ? '' : action ?? go, last || own ? '' : skip);
    // A map goes on the right half of the sideways screen, as big as the screen allows; the
    // text and buttons on the left (owner, 2026-10-10: the maps were too small on a phone).
    const map = picture instanceof Element && (picture.matches('.guide-map, .trip-scene') || picture.querySelector('.guide-map, .trip-scene'));
    const body = map
      ? [el('div', { className: 'guide-split' }, el('div', { className: 'guide-text' }, ...text, buttons), el('div', { className: 'guide-pic' }, picture))]
      : [...text, picture ?? '', buttons];
    app.replaceChildren(el('div', { className: 'modal-back' },
      el('div', { className: `modal card guide ${map ? 'split' : ''} ${after ? 'gold' : step.cls ?? ''}` },
        el('div', { className: 'guide-top' }, pts, el('span', { className: 'small', textContent: `${index + 1} / ${steps.length}` })),
        ...body)));
  };
  draw();
}
