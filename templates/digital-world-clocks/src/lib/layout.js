// Where everything goes, from the window's size (the reference sizes are in the root AGENTS.md). All numbers are screen px: Android 6's WebView has no
// CSS grid and no flex gap, so every cell is placed.

/** The largest size up to `max` at which `text` stays on one line of `width`. */
export const oneLine = (text, width, max, charWidth = 0.62) => Math.min(max, width / (Math.max(1, text.length) * charWidth));

/** A screen this wide and low shows one row of cities, and takes turns when they do not all fit. */
export const isStrip = (w, h) => w / h >= 5;

/** A strip's cells, after a narrow one for the logo when there is one. */
export function stripOf(w, h, count, withLogo = false) {
  const pad = Math.max(4, Math.floor(h * 0.04));
  const lead = withLogo ? Math.min(h * 2, w * 0.16) : 0;
  const free = w - (lead ? lead + pad : 0);
  const fit = Math.max(1, Math.min(count, Math.floor((free - pad * 2) / (h * 3.3))));
  const cell = (free - pad * (fit + 1)) / fit;
  const inner = { y: pad, h: h - pad * 2 };
  return {
    fit,
    logo: lead ? { x: pad, w: lead, ...inner } : null,
    cells: Array.from({ length: fit }, (_, i) => ({ x: w - free + pad + i * (cell + pad), w: cell, ...inner })),
  };
}

/** The grid that makes the digits biggest, an uneven one counting against it. `chars` is how wide a time is, in digit sizes. */
export function gridOf(w, h, count, chars) {
  const short = Math.min(w, h);
  const pad = Math.max(4, Math.floor(short * 0.04));
  const head = short < 300 ? 0 : Math.floor(short * 0.11);
  const gap = Math.max(4, Math.floor(short * 0.022));
  const width = w - pad * 2;
  const height = h - pad * 2 - head;
  let best = null;
  for (let columns = 1; columns <= count; columns += 1) {
    const rows = Math.ceil(count / columns);
    const cw = (width - gap * (columns - 1)) / columns;
    const ch = (height - gap * (rows - 1)) / rows;
    const size = Math.min((cw * 0.86) / chars, ch * 0.42);
    const score = size - (count % columns ? size * 0.16 : 0);
    if (!best || score > best.score) {
      best = {
        score, columns, cw, ch, size,
      };
    }
  }
  return {
    pad,
    head,
    size: best.size,
    cells: Array.from({ length: count }, (_, i) => ({
      x: pad + (i % best.columns) * (best.cw + gap),
      y: pad + head + Math.floor(i / best.columns) * (best.ch + gap),
      w: best.cw,
      h: best.ch,
    })),
  };
}
