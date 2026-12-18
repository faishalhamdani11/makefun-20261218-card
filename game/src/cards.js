// Card data for Tidebound: four suits told apart by colour AND shape,
// a 28-card deck (4 suits x 7 ranks), and six draftable tide-champions.

// Suit powers fire when that suit leads a won clash.
export const SUITS = {
  ember: {
    id: "ember", name: "EMBER", color: "#e64533", deep: "#a82a1c",
    power: "Burn: +2 damage", powerShort: "+2 burn",
    shape: "M20 2 L25 13 L33 7 L29 19 L36 17 C35 29 28 37 20 37 C12 37 5 29 4 17 L11 19 L7 7 L15 13 Z",
  },
  tide: {
    id: "tide", name: "TIDE", color: "#0e7ea6", deep: "#0a5a78",
    power: "Mend: heal 3", powerShort: "heal 3",
    shape: "M20 3 C26 14 33 20 33 27 A13 13 0 1 1 7 27 C7 20 14 14 20 3 Z",
  },
  thorn: {
    id: "thorn", name: "THORN", color: "#2f9e44", deep: "#1e6e2e",
    power: "Snag: foe discards", powerShort: "foe discards",
    shape: "M20 3 L36 20 L20 37 L4 20 Z",
  },
  star: {
    id: "star", name: "STAR", color: "#7b3fd4", deep: "#552a96",
    power: "Draw: +1 card", powerShort: "draw 1",
    shape: "M20 3 L24.5 15.5 L38 16 L27.5 24.5 L31 37 L20 29.5 L9 37 L12.5 24.5 L2 16 L15.5 15.5 Z",
  },
};
export const SUIT_IDS = Object.keys(SUITS);

// One flavour name per suit and rank: the harbour folk of the drowned port.
const RANK_NAMES = {
  ember: ["Cinder Pup", "Lantern Rat", "Coal Diver", "Furnace Cat", "Spark Captain", "Kiln Witch", "Magma Herald"],
  tide: ["Puddle Sprite", "Bucket Boy", "Reef Singer", "Current Rider", "Harbour Guard", "Wave Caller", "Deep Oracle"],
  thorn: ["Burr Imp", "Hedge Runner", "Bramble Fox", "Vine Warden", "Thicket Knight", "Root Mother", "Grove Titan"],
  star: ["Dust Moth", "Comet Mouse", "Moon Fisher", "Orbit Bard", "Nova Squire", "Eclipse Seer", "Void Admiral"],
};
export const RANKS = [2, 3, 4, 5, 6, 7, 9];

// Cost in energy pips: cheap cards pair up, the 9 is a lone heavyweight.
export function cardCost(value) {
  if (value <= 4) return 1;
  if (value <= 7) return 2;
  return 3;
}

let nextCardUid = 1;
export function makeCard(suitId, value, name) {
  return {
    uid: nextCardUid++, suit: suitId, value,
    name: name || RANK_NAMES[suitId][RANKS.indexOf(value)],
    cost: cardCost(value),
  };
}

// The standard 28-card deck both duelists start with.
export function buildStandardDeck() {
  const deck = [];
  for (const suitId of SUIT_IDS) {
    for (const value of RANKS) deck.push(makeCard(suitId, value));
  }
  return deck;
}

// Six tide-champions offered as a 1-of-3 draft between duels.
export const DRAFT_CHAMPIONS = [
  { suit: "ember", value: 10, name: "Volcano Queen" },
  { suit: "tide", value: 10, name: "Leviathan" },
  { suit: "thorn", value: 10, name: "Worldroot" },
  { suit: "star", value: 10, name: "Supernova" },
  { suit: "ember", value: 8, name: "Phoenix Twin" },
  { suit: "tide", value: 8, name: "Moon Tsunami" },
];
export function makeChampion(spec) {
  const card = makeCard(spec.suit, spec.value, spec.name);
  card.cost = 3;
  card.champion = true;
  return card;
}

// Deterministic shuffle so a seeded run deals the same hands every time.
export function shuffled(deck, rng) {
  const cards = deck.slice();
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Inline SVG suit mark: shape carries the suit even at thumbnail size.
export function suitMarkSvg(suitId, size, fill) {
  const suit = SUITS[suitId];
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">` +
    `<path d="${suit.shape}" fill="${fill || "#ffffff"}" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg>`;
}
