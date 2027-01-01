// Where everything goes, from the window's size (the reference sizes are in the root AGENTS.md). All numbers are screen px: Android 6's WebView has no
// CSS grid and no flex gap, so every box is placed.

/** The largest size up to `max` at which `text` stays on one line of `width`. */
export const oneLine = (text, width, max, charWidth = 0.62) => Math.min(max, width / (Math.max(1, text.length) * charWidth));

/** A screen this wide and low is one line: the year, its bar and what is left. */
export const isStrip = (w, h) => w / h >= 5;

/** Title and day on top, the year in the middle, one card for each other period asked for at the bottom (side by side on a wide screen). */
export function boardOf(w, h, count) {
  const m = Math.min(w, h);
  const pad = Math.max(8, Math.floor(m * 0.05));
  const inner = w - pad * 2;
  const narrow = w / h < 0.45;
  const row = w > h * 0.9;
  const title = { x: pad, y: pad, w: inner, h: m * (narrow ? 0.14 : 0.1) };
  const info = { x: pad, y: title.y + title.h, w: inner, h: narrow ? m * 0.2 : m * 0.065 };
  const gap = pad * 0.4;
  const cardHeight = row ? h * 0.14 : Math.min(h * 0.09, w * 0.2);
  const cardsHeight = count ? (row ? cardHeight : cardHeight * count + gap * (count - 1)) : 0;
  const cardsTop = h - pad - cardsHeight;
  const cardWidth = row && count ? (inner - gap * (count - 1)) / count : inner;
  const cards = [];
  for (let i = 0; i < count; i += 1) {
    cards.push({
      x: row ? pad + i * (cardWidth + gap) : pad, y: row ? cardsTop : cardsTop + i * (cardHeight + gap), w: cardWidth, h: cardHeight,
    });
  }
  const top = info.y + info.h + pad * 0.6;
  const main = {
    x: pad, y: top, w: inner, h: (count ? cardsTop - pad * 0.6 : h - pad) - top,
  };
  return {
    pad, narrow, title, info, main, cards,
  };
}

/** The biggest dots that fit `total` of them in a box, and the block they make, centred in it. */
export function dotsIn(box, total) {
  let best = { cell: 0, cols: 1, rows: total };
  for (let cols = 7; cols <= total; cols += 1) {
    const rows = Math.ceil(total / cols);
    const cell = Math.min(box.w / cols, box.h / rows);
    if (cell > best.cell) best = { cell, cols, rows };
  }
  const w = best.cell * best.cols;
  const h = best.cell * best.rows;
  return {
    ...best, x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h,
  };
}
