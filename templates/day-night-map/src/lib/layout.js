// Where everything goes, from the window's size (the reference sizes are in the root AGENTS.md). All numbers are screen px: Android 6's WebView has no
// CSS grid and no flex gap, so every box is placed.

/** The latitudes drawn: no city lies beyond them. */
export const TOP = 80;
export const BOTTOM = -58;
const RATIO = 360 / (TOP - BOTTOM);

/** The largest size up to `max` at which `text` stays on one line of `width`. */
export const oneLine = (text, width, max, charWidth = 0.62) => Math.min(max, width / (Math.max(1, text.length) * charWidth));

/** A screen this wide and low shows a small map and one row of cities, which take turns when they do not all fit. */
export const isStrip = (w, h) => w / h >= 5;

/** The biggest map of the right shape inside a box, centred in it. */
export function mapIn(x, y, w, h) {
  const width = Math.min(w, h * RATIO);
  const height = width / RATIO;
  return {
    x: x + (w - width) / 2, y: y + (h - height) / 2, w: width, h: height,
  };
}

export function stripOf(w, h, count) {
  const pad = Math.max(4, Math.floor(h * 0.04));
  const inner = h - pad * 2;
  const mapWidth = Math.min(inner * RATIO, count ? w * 0.4 : w - pad * 2);
  const map = count ? mapIn(pad, pad, mapWidth, inner) : mapIn(pad, pad, w - pad * 2, inner);
  const free = w - mapWidth - pad * 2;
  const fit = count ? Math.max(1, Math.min(count, Math.floor(free / (h * 2.3)))) : 0;
  const cell = fit ? (free - pad * fit) / fit : 0;
  return {
    pad,
    map,
    fit,
    cells: Array.from({ length: fit }, (_, i) => ({
      x: pad * 2 + mapWidth + i * (cell + pad), y: pad, w: cell, h: inner,
    })),
  };
}

/** Title on top; then the map with the cities under it: one row on a wide screen, a grid on a tall one. */
export function boardOf(w, h, count) {
  const short = Math.min(w, h);
  const pad = Math.max(4, Math.floor(short * 0.03));
  const gap = Math.max(4, Math.floor(short * 0.016));
  const head = short < 300 ? 0 : Math.floor(short * 0.085);
  const width = w - pad * 2;
  const height = h - pad * 2 - head;
  const wide = w / h >= 1.3;
  const columns = wide ? Math.max(1, count) : (width > 500 ? 2 : 1);
  const rows = Math.ceil(count / columns);
  const cellW = (width - gap * (columns - 1)) / columns;
  let map;
  let cellH = 0;
  let top = pad + head;
  if (wide) {
    cellH = count ? Math.max(height * 0.17, short * 0.13) : 0;
    map = mapIn(pad, top, width, height - (count ? cellH + gap : 0));
  } else {
    const mapHeight = width / RATIO;
    const left = height - mapHeight - gap;
    cellH = count ? Math.min((left - gap * (rows - 1)) / rows, cellW * 0.62) : 0;
    const used = mapHeight + (count ? gap + rows * cellH + (rows - 1) * gap : 0);
    top += Math.max(0, (height - used) / 2);
    map = mapIn(pad, top, width, mapHeight);
  }
  const cellsTop = wide ? pad + head + height - cellH : map.y + map.h + gap;
  return {
    pad,
    head,
    headTop: wide ? pad : top - head,
    map,
    cells: Array.from({ length: count }, (_, i) => ({
      x: pad + (i % columns) * (cellW + gap),
      y: cellsTop + Math.floor(i / columns) * (cellH + gap),
      w: cellW,
      h: cellH,
    })),
  };
}

/**
 * Where each city's tag goes on a map of `w` x `h`: right of its dot, else left, above or below, never over another tag; undefined when none of
 * the four is free. `dots` are `{x, y, tagW, tagH}`.
 */
export function placeTags(dots, w, h, space) {
  const taken = [];
  const free = (x, y, width, height) => x >= 0 && y >= 0 && x + width <= w && y + height <= h
    && taken.every((b) => x + width < b.x || x > b.x + b.w || y + height < b.y || y > b.y + b.h);
  return dots.map(({
    x, y, tagW, tagH,
  }) => {
    const spot = [
      [x + space, y - tagH / 2], [x - space - tagW, y - tagH / 2], [x - tagW / 2, y - tagH - space], [x - tagW / 2, y + space],
    ].find(([sx, sy]) => free(sx, sy, tagW, tagH));
    if (!spot) return undefined;
    taken.push({
      x: spot[0], y: spot[1], w: tagW, h: tagH,
    });
    return { x: spot[0], y: spot[1] };
  });
}
