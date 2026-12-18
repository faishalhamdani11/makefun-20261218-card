// Card feel: staggered dealing with weight, clash snap, floating damage,
// tide banner pulse, and a confetti flourish when a duel is won.

export function dealStagger(cardElements) {
  cardElements.forEach((el, index) => {
    el.classList.add("dealt");
    el.style.animationDelay = `${index * 90}ms`;
  });
}

export function snapIntoClash(cardElements) {
  cardElements.forEach((el, index) => {
    el.classList.remove("dealt");
    void el.offsetWidth; // restart the snap animation cleanly
    el.classList.add("snapped");
    el.style.animationDelay = `${index * 70}ms`;
  });
}

// Floating combat text anchored over a HUD or the clash core.
export function floatText(text, anchorElement, kind) {
  const layer = document.getElementById("fx-layer");
  const rect = anchorElement.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = `float-num ${kind || ""}`;
  el.textContent = text;
  el.style.left = `${rect.left + rect.width / 2 - 40}px`;
  el.style.top = `${rect.top - 6}px`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

export function pulseTideBanner() {
  const banner = document.getElementById("tide-banner");
  banner.classList.remove("pulse");
  void banner.offsetWidth;
  banner.classList.add("pulse");
}

export function shakeElement(el) {
  el.classList.remove("shaking");
  void el.offsetWidth;
  el.classList.add("shaking");
}

const CONFETTI_COLOURS = ["#e64533", "#0e7ea6", "#2f9e44", "#7b3fd4", "#ffd23f"];
export function winConfetti(count) {
  const layer = document.getElementById("fx-layer");
  for (let i = 0; i < (count || 90); i++) {
    const bit = document.createElement("div");
    bit.className = "confetti-bit";
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.background = CONFETTI_COLOURS[i % CONFETTI_COLOURS.length];
    bit.style.animationDuration = `${1.6 + Math.random() * 1.6}s`;
    bit.style.animationDelay = `${Math.random() * 0.5}s`;
    layer.appendChild(bit);
    setTimeout(() => bit.remove(), 3800);
  }
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
