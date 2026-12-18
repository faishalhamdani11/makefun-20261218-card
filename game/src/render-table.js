// Rendering the harbour table: cards with big values and shape-coded suits,
// HP bars, the flood banner, clash slots, and the tide log.
import { SUITS, suitMarkSvg } from "./cards.js";
import { TIDE_BONUS } from "./tide-system.js";

const TILTS = [-4, -2, 0, 2, 4, 6];

// One card face. Flooded cards glow cyan and carry a +3 tag; the foe's
// telegraphed intent cards wear a red ring so the counterplay reads fast.
export function cardElement(card, options) {
  const opts = options || {};
  const suit = SUITS[card.suit];
  const el = document.createElement("div");
  el.className = "card" +
    (opts.flooded ? " flooded" : "") +
    (opts.selected ? " selected" : "") +
    (opts.intent ? " intent" : "") +
    (opts.dim ? " dim" : "") +
    (opts.unaffordable ? " unaffordable" : "");
  el.style.setProperty("--tilt", `${TILTS[opts.index % TILTS.length] || 0}deg`);
  el.dataset.uid = String(card.uid);
  el.innerHTML =
    `<div class="cost" title="Energy cost">${card.cost}</div>` +
    `<div class="band" style="background:linear-gradient(180deg,${suit.color},${suit.deep})">` +
      `${suitMarkSvg(card.suit, 24)}<span>${suit.name}</span></div>` +
    `<div class="value">${card.value}</div>` +
    `<div class="card-name">${card.name}</div>` +
    `<div class="power-line">${suit.powerShort}</div>` +
    (opts.keyHint ? `<div class="key-hint">${opts.keyHint}</div>` : "") +
    (opts.flooded ? `<div class="flood-tag">FLOOD +${TIDE_BONUS}</div>` : "");
  if (opts.onClick) el.addEventListener("click", () => opts.onClick(card));
  return el;
}

export function renderTideBanner(tideSuit) {
  const suit = SUITS[tideSuit];
  document.getElementById("tide-banner").innerHTML =
    `<span class="tide-chip" style="background:${suit.color}">${suitMarkSvg(tideSuit, 26)}</span>` +
    `<span><small>NEXT CLASH FLOOD · BOTH SIDES</small>${suit.name} +${TIDE_BONUS}</span>`;
}

export function renderDuelProgress(duelIndex, duelistNames) {
  document.getElementById("duel-progress").innerHTML = duelistNames.map((name, i) =>
    `<span class="duel-pip ${i < duelIndex ? "done" : i === duelIndex ? "now" : ""}">` +
    `${i < duelIndex ? "✓ " : ""}DUEL ${i + 1}/3</span>`).join("");
}

function hpBarHtml(hp, maxHp, side) {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<span class="hp-bar"><span class="hp-fill ${side}" style="display:block;width:${pct}%"></span></span>` +
    `<span class="hp-num">♥ ${Math.max(0, hp)}/${maxHp}</span>`;
}

export function renderFoeHud(duelist, hp) {
  document.getElementById("foe-hud").innerHTML =
    `<span class="who">${duelist.name}</span>` + hpBarHtml(hp, duelist.hp, "foe");
}
export function renderPlayerHud(hp, maxHp, energyLeft, energyMax) {
  const pips = Array.from({ length: energyMax }, (_, i) =>
    `<span class="energy-pip ${i < energyLeft ? "" : "spent"}"></span>`).join("");
  document.getElementById("player-hud").innerHTML =
    `<span class="who">YOU · Tidecaller</span>` + hpBarHtml(hp, maxHp, "you") +
    `<span class="energy-pips" title="Energy for this clash">${pips}</span>`;
}

// Simple harbour portraits drawn as inline SVG: ferryman, captain, king.
export function renderFoePortrait(duelist) {
  const faces = {
    ferryman: { skin: "#f2c094", hat: "#0e7ea6", hatPath: "M18 34 Q50 6 82 34 L82 42 L18 42 Z", extra: "M30 78 Q50 92 70 78 L70 88 Q50 98 30 88 Z", extraFill: "#8a5a33" },
    captain: { skin: "#d99a6c", hat: "#e64533", hatPath: "M14 40 Q50 4 86 40 L74 46 Q50 26 26 46 Z", extra: "M62 58 a6 6 0 1 0 .1 0 M62 52 l10 -8", extraFill: "none" },
    king: { skin: "#b8d4de", hat: "#ffd23f", hatPath: "M22 40 L28 14 L42 32 L50 10 L58 32 L72 14 L78 40 Z", extra: "M28 76 Q50 96 72 76 L72 90 Q50 102 28 90 Z", extraFill: "#2e7d8f" },
  };
  const f = faces[duelist.face];
  document.getElementById("foe-portrait").innerHTML =
    `<div class="face"><svg width="84" height="84" viewBox="0 0 100 100">` +
    `<circle cx="50" cy="56" r="34" fill="${f.skin}"/>` +
    `<path d="${f.hatPath}" fill="${f.hat}" stroke="#12303a" stroke-width="3"/>` +
    `<circle cx="38" cy="56" r="4" fill="#12303a"/><circle cx="62" cy="56" r="4" fill="#12303a"/>` +
    `<path d="M40 70 Q50 76 60 70" stroke="#12303a" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    (f.extraFill !== "none" ? `<path d="${f.extra}" fill="${f.extraFill}"/>` : "") +
    `</svg></div>${duelist.name.split(" ").slice(-1)[0].toUpperCase()}`;
}

export function renderDeckPile(elementId, count, label) {
  document.getElementById(elementId).innerHTML =
    `<div class="pile">≈</div>${label} · ${count}`;
}

export function renderLog(lines) {
  document.getElementById("log-lines").innerHTML =
    lines.slice(-5).map((line) => `<div>${line}</div>`).join("");
}

export function emptySlotHtml(text) {
  return `<div class="slot-empty">${text}</div>`;
}
