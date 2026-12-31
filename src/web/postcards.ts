// The postcards (owner, 2026-12-30): one card for every area of the three maps. Each has its area's shape on the map (or
// the wonder's picture), a flag as the stamp, one of the area's own facts and small pictures that go with it.

// area id: "number of the fact in the area's list | small pictures". An area of two maps needs a fact that is true on both
// (Kazakhstan and DR Congo are areas of their own on the 50-turn map).
const CARDS: Record<string, string> = {
  iberia: '3|🥘', france: '0|🗼🥐', 'uk-ireland': '1|🕰️☔', 'central-europe': '1|🌷💨', italy: '0|🏛️🍕', scandinavia: '0|⛵🛡️',
  iceland: '0|🌋❄️', 'poland-hungary': '1|🌍☀️', 'eastern-europe': '2|🥚🎨', balkans: '2|🐕🌊', greece: '1|🏛️🌿',
  'russia-west': '1|🧅⛪', 'russia-east': '0|🌊❄️', 'russia-far-east': '2|🌋❄️', 'turkey-caucasus': '0|🕌🌉', 'middle-east': '0|🐪🏜️',
  arabia: '2|🐪🌴', iran: '3|🌸🌱', 'central-asia': '0|🕌🐪', 'pakistan-afghanistan': '0|🏔️🧗', india: '0|🕌🌺',
  'china-west': '11|🏯🏜️', 'china-east': '2|🏮🐉', mongolia: '2|🥚🦖', korea: '1|🥬🌶️', japan: '0|🗻🌸', 'southeast-asia': '0|🛕🌴',
  'maritime-asia': '1|🦎🏝️', 'north-africa': '0|🏜️☀️', egypt: '0|🐪☀️', sahel: '0|📚🌍', 'west-africa': '1|🍫🌳',
  'horn-of-africa': '0|☕🌿', 'central-africa': '6|⛰️🏖️', 'east-africa': '3|🐒🌴', 'southern-africa': '1|⛰️🌊',
  'canada-west': '0|🏔️🌲', 'canada-central': '0|🌾🚜', 'canada-east': '2|🍁🥞', 'usa-west': '5|🌉🌊', alaska: '11|🏔️🧊', 'usa-east': '0|🍂🌉',
  mexico: '0|🌵🌞', 'central-america': '0|🚢🌊', 'northern-andes': '1|🐢🐦', 'peru-bolivia': '0|⛰️🌞', chile: '1|🗿🌊',
  'brazil-north': '5|🎭🌴', 'brazil-south': '1|🥁🎭', 'southern-cone': '1|💃🎶', 'australia-west': '4|🏜️✨', 'australia-east': '0|🪸🏝️',
  'new-zealand': '7|⛰️🚤', spain: '2|🥘🍋', portugal: '1|⛵🧭', germany: '0|🏰🌲', benelux: '2|🧇🍫', alps: '1|🎻🎼', finland: '3|🎅🎁',
  poland: '3|🎹🎶', 'czechia-slovakia-hungary': '3|🕰️🌙', baltics: '1|🏖️🌊', 'belarus-ukraine-moldova': '2|🥚🎨', 'western-balkans': '1|💧🌳',
  'romania-bulgaria': '1|🌹🌷', turkey: '4|🍬🌹', caucasus: '3|🔥⛰️', levant: '0|🏖️🧂', jordan: '0|🐪🏜️', iraq: '1|✍️📜',
  'saudi-yemen': '3|🌳🏝️', 'gulf-states': '0|🏙️✨', kazakhstan: '1|🚀🛰️', 'nepal-bhutan-bangladesh': '0|🏔️🧗', myanmar: '3|🚣🐟',
  thailand: '2|🥊🐘', 'cambodia-laos-vietnam': '0|🛕🌴', 'malaysia-singapore-brunei': '1|🏙️🌴', morocco: '2|💙🏠', algeria: '1|🏜️🐪',
  'tunisia-libya': '2|🎬🏜️', 'sahel-west': '1|🕌🌞', 'sahel-east': '3|🦒🎨', 'west-coast': '4|🍚🍅', 'gulf-of-guinea': '1|🍫🌳',
  nigeria: '1|🎬🍿', sudan: '0|🔺🏜️', 'dr-congo': '2|🦍🌿', 'kenya-uganda': '4|🏃🏅', tanzania: '0|🏔️🦁', madagascar: '0|🐒🌴',
  'angola-namibia': '0|🏜️🌅', zambezi: '2|🐟💧', 'south-africa': '0|⛰️🌊', colombia: '2|☕🌿', 'venezuela-guianas': '0|💦🌈',
  ecuador: '0|🐢🐦', peru: '0|⛰️🌞', bolivia: '1|🧂☁️', argentina: '3|🐎🤠', 'uruguay-paraguay': '1|⚽🏆', uk: '1|🕰️☔', ireland: '0|☘️🐑',
  netherlands: '2|🚲🌷', 'belgium-luxembourg': '0|🧇🍫', switzerland: '3|⌚🏔️', austria: '0|🎻🎼', norway: '1|☀️🌙', sweden: '3|❄️🏨',
  denmark: '3|🧜‍♀️📖', czechia: '3|🤖🎭', slovakia: '1|🏰⛰️', hungary: '3|🌶️🍲', belarus: '1|🏰🌲', ukraine: '2|🥚🎨', moldova: '3|🌽🥣',
  'slovenia-croatia': '2|🐕🌊', 'bosnia-montenegro': '0|🌉🌊', 'serbia-kosovo-macedonia': '2|🎾🏆', albania: '2|🦅🏔️', romania: '3|⛪🎨',
  bulgaria: '0|🌹🌷', 'saudi-arabia': '1|🐪🌴', yemen: '2|🌳🏝️', oman: '2|🌳⛵', uzbekistan: '2|🕌💙', turkmenistan: '1|🐎✨',
  'kyrgyzstan-tajikistan': '0|⛺🐑', pakistan: '0|🏔️🧗', afghanistan: '0|💎💙', 'sri-lanka': '0|🍵🌿', cambodia: '0|🛕🌴', laos: '1|🏺🌿',
  vietnam: '3|🍜🌿', indonesia: '1|🦎🏝️', 'papua-new-guinea': '0|💬🌴', philippines: '4|🌋🌴', tunisia: '2|🎬🏜️', libya: '2|🏛️☀️',
  mauritania: '2|🚂🏜️', 'mali-burkina': '1|🕌🌞', senegal: '1|💗💧', 'guinea-sierra-leone-liberia': '2|🦁⛰️', 'cote-divoire': '0|🍫🌳',
  'ghana-togo-benin': '1|🧵🌈', 'south-sudan': '3|🦌🌾', ethiopia: '0|☕🌿', 'eritrea-djibouti': '4|🌊⛵', somalia: '0|🏖️🌊',
  cameroon: '1|🌋🌿', 'central-african-republic': '4|🦍🌿', gabon: '1|🐘🌿', congo: '3|🌊🌍', kenya: '4|🏃🏅', 'uganda-rwanda-burundi': '2|🦍🌿',
  angola: '0|💦🌈', namibia: '0|🏜️🌅', 'zambia-malawi-zimbabwe': '2|🐟💧', mozambique: '2|🌊🌴', botswana: '1|🐘🌳',
  'guatemala-belize': '2|🐦💚', 'honduras-el-salvador': '2|🌋🌽', nicaragua: '3|🌋🏝️', 'costa-rica-panama': '0|🚢🌊', caribbean: '0|🎶🏝️',
  uruguay: '1|⚽🏆', paraguay: '5|🧵🌸',
};

export interface Postcard { fact: string; pictures: string }
export function postcardOf(area: string, facts: readonly { text: string }[]): Postcard {
  const [n, pictures] = (CARDS[area] ?? '0|🌍').split('|');
  return { fact: facts[Number(n)]?.text ?? '', pictures };
}
export const POSTCARD_AREAS = Object.keys(CARDS);

// The album (owner): one for everybody on this device. 1: new, its NEW label still shows; 0: seen in the home page's album.
export type Album = Record<string, 0 | 1>;
const ALBUM_KEY = 'kaj-postcards';
// The cards added to the album in the present game, for "New postcards" at its end.
const GAME_KEY = 'kaj-postcards-game';
const read = <T>(key: string, none: T): T => { try { return (JSON.parse(localStorage.getItem(key) ?? 'null') as T | null) ?? none; } catch { return none; } };
const write = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* not kept */ } };

// Adds the areas whose card is not in the album yet; gives those added.
export function addCards(album: Album, areas: readonly string[]): string[] {
  const fresh = areas.filter((a) => a in CARDS && !(a in album));
  for (const a of fresh) album[a] = 1;
  return fresh;
}
// Gives the cards that were new.
export function collectCards(areas: readonly string[]): string[] {
  if (areas.length === 0) return [];
  const album = loadAlbum();
  const fresh = addCards(album, areas);
  if (fresh.length === 0) return [];
  write(ALBUM_KEY, album);
  write(GAME_KEY, [...gameCards(), ...fresh]);
  return fresh;
}
export const loadAlbum = (): Album => read<Album>(ALBUM_KEY, {});
export const gameCards = (): string[] => read<string[]>(GAME_KEY, []);
export const startCards = () => write(GAME_KEY, []);
export const albumSeen = () => write(ALBUM_KEY, Object.fromEntries(Object.keys(loadAlbum()).map((a) => [a, 0])));
