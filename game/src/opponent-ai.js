// Readable opponents: each duelist telegraphs its clash cards face-up,
// favours one suit, and weighs the flood it would hand you if it wins.
// You can always see the intent and counter it — that is the game.
import { allLegalPlays, scorePlay, leadCardOf } from "./tide-system.js";

export const DUELISTS = [
  {
    name: "Pip the Ferryman", hp: 14, handSize: 5, favouredSuit: "tide",
    taunt: "Mind the current, friend. It minds you back.",
    face: "ferryman", skill: 0.55,
  },
  {
    name: "Captain Sable", hp: 16, handSize: 5, favouredSuit: "ember",
    taunt: "I burn bright — and I leave the tide burning for you.",
    face: "captain", skill: 0.7,
  },
  {
    name: "The Drowned King", hp: 20, handSize: 5, favouredSuit: "star",
    taunt: "Every flood you win is a crown I take back.",
    face: "king", skill: 0.8,
  },
];

// How strong the player's best answer to a telegraphed intent looks.
function bestPlayerAnswer(playerHand, tideSuit) {
  let best = 0;
  for (const play of allLegalPlays(playerHand)) {
    best = Math.max(best, scorePlay(play, tideSuit).total);
  }
  return best;
}

// Value of a foe play: margin now, minus the flood it gifts the player
// next clash, plus a personality nudge toward the favoured suit.
export function rateFoePlay(cards, tideSuit, playerHand, duelist) {
  const mine = scorePlay(cards, tideSuit).total;
  // The intent is committed before seeing your reply — telegraphing is the
  // player's edge. Duelists still avoid gifting a flood you can spend:
  // skill scales how much that gift risk weighs on their choice.
  const lead = leadCardOf(cards);
  const playerFloodedCards = playerHand.filter((c) => c.suit === lead.suit).length;
  const giftRisk = playerFloodedCards * 1.1 * duelist.skill;
  const favour = lead.suit === duelist.favouredSuit ? 1.2 : 0;
  const spend = cards.reduce((sum, c) => sum + c.value, 0) * 0.22;
  return mine - giftRisk + favour - spend;
}

// Pick the telegraphed intent. Weaker duelists sometimes blunder on purpose
// (skill < 1), so early duels teach the counterplay instead of crushing it.
export function chooseIntent(foeHand, playerHand, tideSuit, duelist, rng) {
  const plays = allLegalPlays(foeHand);
  const rated = plays
    .map((cards) => ({ cards, rating: rateFoePlay(cards, tideSuit, playerHand, duelist) }))
    .sort((a, b) => b.rating - a.rating);
  if (rng() > duelist.skill && rated.length > 3) {
    return rated[2 + Math.floor(rng() * Math.min(3, rated.length - 2))].cards;
  }
  return rated[0].cards;
}

// One-line read of the intent, shown on the table so the counter is obvious.
export function intentReadout(intentCards, tideSuit) {
  const score = scorePlay(intentCards, tideSuit);
  return `Intent ${score.total} (${score.breakdown}) — beat it or flood a suit they lack`;
}
