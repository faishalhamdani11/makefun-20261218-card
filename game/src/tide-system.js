// The causal heart of Tidebound: the lead suit you play floods the table,
// so that suit fights at +3 in the NEXT clash — for you and for your foe.
// Winning now can arm the enemy; playing weak can poison their flood.
import { SUITS } from "./cards.js";

export const TIDE_BONUS = 3;
export const ENERGY_PER_TURN = 4;
export const MAX_CARDS_PER_CLASH = 2;

// The lead card is the highest value played; its suit sets the next tide
// and fires its suit power if the clash is won.
export function leadCardOf(cards) {
  return cards.reduce((best, card) => (card.value > best.value ? card : best), cards[0]);
}

// Full clash arithmetic with a human-readable breakdown for the table.
export function scorePlay(cards, tideSuit) {
  const base = cards.reduce((sum, card) => sum + card.value, 0);
  const lead = leadCardOf(cards);
  const tideBonus = lead.suit === tideSuit ? TIDE_BONUS : 0;
  let comboBonus = 0;
  let comboName = "";
  if (cards.length === 2) {
    if (cards[0].suit === cards[1].suit) { comboBonus = 2; comboName = "SURGE +2"; }
    else if (cards[0].value === cards[1].value) { comboBonus = 2; comboName = "ECHO +2"; }
  }
  const parts = [String(base)];
  if (tideBonus) parts.push(`+${tideBonus} ${SUITS[tideSuit].name} FLOOD`);
  if (comboBonus) parts.push(`+${comboBonus} ${comboName.split(" ")[0]}`);
  return {
    total: base + tideBonus + comboBonus,
    base, tideBonus, comboBonus, comboName, lead,
    breakdown: parts.join(" "),
  };
}

export function playCost(cards) {
  return cards.reduce((sum, card) => sum + card.cost, 0);
}
export function isLegalPlay(cards) {
  return cards.length >= 1 && cards.length <= MAX_CARDS_PER_CLASH &&
    playCost(cards) <= ENERGY_PER_TURN;
}

// Every legal single and pair from a hand: the option space both sides weigh.
export function allLegalPlays(hand) {
  const plays = [];
  for (const card of hand) plays.push([card]);
  for (let i = 0; i < hand.length; i++) {
    for (let j = i + 1; j < hand.length; j++) {
      const pair = [hand[i], hand[j]];
      if (isLegalPlay(pair)) plays.push(pair);
    }
  }
  return plays;
}

// Resolve one clash: winner deals the margin, lead suit power fires,
// and the WINNER's lead suit becomes the next flood. A tie floods nothing
// new — the old tide stays, which is itself a decision to play for.
export function resolveClash(playerCards, foeCards, tideSuit) {
  const player = scorePlay(playerCards, tideSuit);
  const foe = scorePlay(foeCards, tideSuit);
  const margin = player.total - foe.total;
  const winner = margin > 0 ? "player" : margin < 0 ? "foe" : "tie";
  const winScore = winner === "player" ? player : foe;
  // Damage is half the margin (rounded up): a blowout still hurts, but one
  // bad flood never ends a duel — the comeback decision stays alive.
  let damage = winner === "tie" ? 0 : Math.max(1, Math.ceil(Math.abs(margin) / 2));
  const effects = [];
  if (winner !== "tie") {
    const powerSuit = winScore.lead.suit;
    if (powerSuit === "ember") { damage += 2; effects.push("burn"); }
    if (powerSuit === "tide") effects.push("mend");
    if (powerSuit === "thorn") effects.push("snag");
    if (powerSuit === "star") effects.push("draw");
  }
  return {
    player, foe, winner, damage, effects,
    nextTide: winner === "tie" ? tideSuit : winScore.lead.suit,
  };
}

// Plain-words forecast shown while the player hovers a selection, so the
// causal consequence ("this floods EMBER for both sides") is never hidden.
export function forecastText(cards, tideSuit) {
  if (!cards.length) return "";
  const score = scorePlay(cards, tideSuit);
  const suit = SUITS[score.lead.suit];
  return `You ${score.total} (${score.breakdown}) · win and ${suit.name} floods +${TIDE_BONUS} for BOTH`;
}
