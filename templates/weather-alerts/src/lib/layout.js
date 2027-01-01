// Where everything goes for a window, as a list of blocks in screen px (the reference sizes are in the root AGENTS.md).

/** A column narrower than this cannot be read stacked: it is drawn as a horizontal strip turned on its side. */
export const ROTATE_BELOW_PX = 200;

export function kindOf(w, h) {
  const r = w / h;
  if (r >= 5) return 'strip';
  if (r >= 1.9) return 'wide';
  if (r >= 1.15) return 'land';
  if (r >= 0.35) return 'tall';
  return 'column';
}

export const LINE_HEIGHT = 1.25;

/** How many lines `text` takes at a font size; a word wider than the box gives `Infinity`. */
export function linesOf(text, width, size, charWidth = 0.57) {
  const words = String(text).split(/\s+/);
  const cw = size * charWidth;
  let lines = 1;
  let current = 0;
  for (let i = 0; i < words.length; i += 1) {
    const length = words[i].length * cw;
    if (length > width) return Infinity;
    if (current && current + cw + length > width) {
      lines += 1;
      current = length;
    } else {
      current += (current ? cw : 0) + length;
    }
  }
  return lines;
}

/** The largest font size (at most `max`) at which the text fits the box. */
export function fitFont(text, width, height, max, charWidth = 0.57) {
  let size = Math.min(max, height / LINE_HEIGHT);
  for (; size > 6; size -= 0.5) {
    if (linesOf(text, width, size, charWidth) * size * LINE_HEIGHT <= height) break;
  }
  return Math.floor(size * 2) / 2;
}

const box = (x, y, w, h) => ({
  x, y, w, h,
});

/** Dark text on the light level colours, white on the others. */
const inkOn = (color) => (color === '#f2b705' || color === '#f76707' ? '#1d1300' : '#ffffff');

const BOLD = 0.64;

/** Google's smallest allowed size for its credit, and the line it takes. */
const GOOGLE_SIZE = 12;
const GOOGLE_LINE = GOOGLE_SIZE * LINE_HEIGHT;
/** The width "Google Maps" takes after a city name, with the space before it. */
const GOOGLE_W = GOOGLE_SIZE * 11 * 0.56 + 10;
/** With the credit on screen the names are never smaller than these, so the credit does not compete with them. */
const GOOGLE_TITLE = 20;
const GOOGLE_PLACE = 17;
/** Below this the name next to the credit is too small: the credit takes a line of its own. */
const GOOGLE_INLINE_MIN = 15;

/**
 * `view`: { title, place, google, value, color, note, detail, tip, credit, chart: null | { type: 'columns' | 'bars', title, rows: [{ label, value, text, color }] } }.
 * `chipDark` draws the level chip in the text colour (for a background as loud as the level).
 */
export function layoutBlocks(view, width, height, chipDark = false) {
  const turned = width < ROTATE_BELOW_PX && kindOf(width, height) === 'column';
  const w = turned ? height : width;
  const h = turned ? width : height;
  const kind = kindOf(w, h);
  const m = Math.min(w, h);
  const blocks = [];
  const add = (cls, area, text, size, enter, extra) => blocks.push({
    cls, box: area, text, size, enter, ...extra,
  });
  const pad = m * 0.055;
  // narrow screens need relatively bigger text to be read at all
  const k = kind === 'column' || (kind === 'tall' && w < 330) ? 1.45 : 1;
  let icon;

  const chip = (r, text, max, center) => {
    if (!view.color) {
      add(`accent strong${center ? ' center' : ''}`, r, text, fitFont(text, r.w, r.h, max * 1.5, BOLD), 2);
      return;
    }
    const size = fitFont(text, r.w * 0.85, r.h * (text.split(' ').length > 1 ? 0.86 : 0.74), max, BOLD);
    const lines = linesOf(text, r.w * 0.85, size, BOLD);
    const cw = Math.min(r.w, (lines > 1 ? r.w : text.length * size * BOLD) + size * 0.9);
    const ch = Math.min(r.h, lines * size * LINE_HEIGHT + size * 0.25);
    const area = box(center ? r.x + (r.w - cw) / 2 : r.x, r.y + (r.h - ch) / 2, cw, ch);
    add(`chip strong center${chipDark ? ' chip--dark' : ''}`, area, text, size, 2, chipDark ? { radius: size * 0.28 } : { radius: size * 0.28, background: view.color, color: inkOn(view.color) });
  };

  const chart = (r) => {
    const { title, rows, type } = view.chart;
    const th = Math.min(r.h * 0.13, m * 0.05);
    add('muted', box(r.x, r.y, r.w, th), title, Math.max(9, fitFont(title, r.w, th, m * 0.03, 0.57)), 3);
    const a = box(r.x, r.y + th * 1.4, r.w, r.h - th * 1.4);
    const top = Math.max(0.1, ...rows.map((row) => row.value));
    if (type === 'columns') {
      const shown = a.w / rows.length < 30 ? rows.slice(-4) : rows;
      const step = a.w / shown.length;
      const lh = Math.max(14, Math.min(a.h * 0.12, m * 0.035));
      const size = Math.max(9, Math.min(lh * 0.7, step / 4.2));
      shown.forEach((row, i) => {
        const bh = Math.max(2, ((a.h - lh * 2.3) * row.value) / top);
        const x = a.x + i * step;
        const y = a.y + a.h - lh - bh;
        add('bar bar--up', box(x + step * 0.16, y, step * 0.68, bh), '', 0, undefined, { background: row.color, radius: step * 0.08 });
        if (step >= 56) add('center nowrap', box(x, y - lh * 1.1, step, lh), row.text, size, 3);
        add('muted center nowrap', box(x, a.y + a.h - lh, step, lh), row.label, size, 3);
      });
      return;
    }
    const count = Math.max(3, Math.min(rows.length, Math.floor(a.h / 18)));
    const shown = rows.slice(0, count);
    const step = a.h / count;
    const longest = Math.max(1, ...shown.map((row) => row.label.length));
    const widest = Math.max(1, ...shown.map((row) => row.text.length));
    const size = Math.max(9, Math.min(step * 0.5, m * 0.034, (a.w * 0.44) / (longest * 0.6)));
    const nameW = longest * size * 0.68;
    const valueW = (widest + 0.8) * size * 0.68;
    shown.forEach((row, i) => {
      const y = a.y + i * step;
      const room = Math.max(2, a.w - nameW - valueW - size * 1.2);
      add('muted nowrap', box(a.x, y, nameW + 2, step), row.label, size, 3);
      add('bar bar--right fill', box(a.x + nameW + size * 0.6, y + step * 0.24, Math.max(2, (room * row.value) / top), step * 0.52), '', 0, undefined, { radius: step * 0.12 });
      add('strong right nowrap', box(a.x + a.w - valueW, y, valueW, step), row.text, size, 3);
    });
  };

  if (kind === 'strip') {
    const p = h * 0.14;
    const side = h - p * 2;
    icon = box(p, p, side, side);
    const head = `${view.title} · ${view.place}`;
    const creditSize = Math.max(9, Math.min(h * 0.16, 20));
    const creditW = Math.min(w * 0.22, creditSize * view.credit.length * 0.57);
    const x = p * 2 + side;
    const headW = w * 0.22;
    if (view.google) {
      const rowH = h * 0.43;
      const inlineSize = fitFont(view.place, headW - GOOGLE_W, rowH, h * 0.3, 0.6);
      const inline = inlineSize >= Math.min(GOOGLE_INLINE_MIN, h * 0.2);
      const nameH = inline ? rowH : (h - GOOGLE_LINE) / 2;
      const titleSize = fitFont(view.title, headW, nameH, h * 0.32, BOLD);
      const placeSize = inline ? inlineSize : fitFont(view.place, headW, nameH, h * 0.3, 0.6);
      // either name may wrap in a narrow head: each box takes the lines it really needs
      const titleH = linesOf(view.title, headW, titleSize, BOLD) * titleSize * LINE_HEIGHT;
      const placeH = linesOf(view.place, inline ? headW - GOOGLE_W : headW, placeSize, 0.6) * placeSize * LINE_HEIGHT;
      const y = (h - titleH - placeH - (inline ? 0 : GOOGLE_LINE)) / 2;
      add('accent strong', box(x, y, headW, titleH), view.title, titleSize, 1);
      add('muted', box(x, y + titleH, headW, placeH), view.place, placeSize, 1, { credit: inline });
      if (!inline) add('attribution', box(x, y + titleH + placeH, headW, GOOGLE_LINE), 'Google Maps', GOOGLE_SIZE, 1);
    } else {
      add('accent strong', box(x, 0, headW, h), head, fitFont(head, headW, h * 0.86, h * 0.3, BOLD), 1);
    }
    const valueW = w * 0.2;
    chip(box(x + headW + p, h * 0.08, valueW, h * 0.84), view.value, h * 0.46, true);
    const noteX = x + headW + valueW + p * 3;
    const noteW = w - noteX - creditW - p * 3;
    const note = [view.note, view.detail].filter(Boolean).join(' · ');
    add('', box(noteX, 0, noteW, h), note, fitFont(note, noteW, h * 0.88, h * 0.28, 0.6), 3);
    add('muted right', box(w - creditW - p, 0, creditW, h), view.credit, fitFont(view.credit, creditW, h * 0.88, creditSize, 0.57), 4);
  } else {
    const two = kind === 'land' || kind === 'wide';
    const center = two ? '' : ' center';
    const baseH = Math.min(h * (two ? 0.17 : 0.1), m * 0.17);
    const headH = view.google ? Math.max(baseH, (GOOGLE_TITLE + GOOGLE_PLACE) * LINE_HEIGHT + 2) : baseH;
    const creditH = Math.min(h * 0.07, m * 0.075 * (k > 1 ? 2 : 1));
    const side = Math.min(headH * 0.72, m * 0.09);
    icon = box(pad, pad * 0.7 + (headH - side) / 2, side, side);
    const textW = w - pad * 2 - side * 1.4;
    const titleMax = view.google ? Math.max(GOOGLE_TITLE, m * 0.045) : m * 0.045;
    const placeMax = view.google ? Math.max(GOOGLE_PLACE, m * 0.036 * k) : m * 0.036 * k;
    const titleSize = fitFont(view.title, textW, headH * 0.55, titleMax, 0.66);
    let placeSize = fitFont(view.place, textW, headH * 0.45, placeMax, 0.6);
    let inline = false;
    if (view.google) {
      const beside = fitFont(view.place, textW - GOOGLE_W, headH * 0.45, placeMax, 0.6);
      inline = beside >= GOOGLE_INLINE_MIN;
      if (inline) placeSize = beside;
    }
    const creditLine = view.google && !inline ? GOOGLE_LINE : 0;
    const headY = pad * 0.7 + Math.max(0, headH - (titleSize + placeSize) * LINE_HEIGHT - creditLine) / 2;
    add('accent strong', box(pad + side * 1.4, headY, textW, titleSize * LINE_HEIGHT), view.title, titleSize, 1);
    add('muted', box(pad + side * 1.4, headY + titleSize * LINE_HEIGHT, textW, placeSize * LINE_HEIGHT), view.place, placeSize, 1, { credit: inline });
    if (creditLine) add('attribution', box(pad + side * 1.4, headY + (titleSize + placeSize) * LINE_HEIGHT, textW, GOOGLE_LINE), 'Google Maps', GOOGLE_SIZE, 1);
    const top = pad * 0.7 + headH + pad * 0.5;
    const full = h - creditH - pad * 0.6 - top;
    let hero;
    let aux;
    if (two) {
      hero = box(pad, top, (w - pad * 3) * (view.chart ? 0.46 : 0.55), full);
      aux = box(hero.x + hero.w + pad, top, w - hero.w - pad * 3, full);
    } else {
      const heroH = full * (view.chart ? 0.42 : 0.52);
      hero = box(pad, top, w - pad * 2, heroH);
      aux = box(pad, top + heroH + pad * 0.6, w - pad * 2, full - heroH - pad * 0.6);
    }
    const valueH = hero.h * (two ? 0.42 : 0.46);
    chip(box(hero.x, hero.y + hero.h * 0.04, hero.w, valueH), view.value, m * (two ? 0.17 : 0.15), !two);
    const rest = box(hero.x, hero.y + valueH + hero.h * 0.09, hero.w, hero.h - valueH - hero.h * 0.09);
    const noteSize = fitFont(view.note, rest.w, rest.h * 0.56, m * 0.052 * k, BOLD);
    const noteH = linesOf(view.note, rest.w, noteSize, BOLD) * noteSize * LINE_HEIGHT;
    add(`strong${center}`, box(rest.x, rest.y, rest.w, noteH), view.note, noteSize, 3);
    if (view.detail) {
      const size = fitFont(view.detail, rest.w, rest.h - noteH - noteSize * 0.4, Math.max(9, noteSize * 0.72), 0.61);
      add(`muted${center}`, box(rest.x, rest.y + noteH + noteSize * 0.4, rest.w, linesOf(view.detail, rest.w, size, 0.61) * size * LINE_HEIGHT), view.detail, size, 3);
    }
    if (view.chart || view.tip) {
      add('panel', aux, '', 0, 3, { radius: m * 0.025 });
      const inner = box(aux.x + pad * 0.6, aux.y + pad * 0.45, aux.w - pad * 1.2, aux.h - pad * 0.9);
      if (view.chart) {
        const tipH = view.tip ? inner.h * 0.2 : 0;
        chart(box(inner.x, inner.y, inner.w, inner.h - (view.tip ? tipH + pad * 0.3 : 0)));
        if (view.tip) add('strong', box(inner.x, inner.y + inner.h - tipH, inner.w, tipH), view.tip, fitFont(view.tip, inner.w, tipH, m * 0.034 * k, 0.6), 4);
      } else {
        add(`strong${center}`, inner, view.tip, fitFont(view.tip, inner.w, inner.h, m * 0.06 * k, 0.62), 4);
      }
    }
    add(`muted${center}`, box(pad, h - creditH - pad * 0.3, w - pad * 2, creditH), view.credit, Math.max(9, fitFont(view.credit, w - pad * 2, creditH, m * 0.022 * k, 0.58)), 4);
  }

  return {
    turned, kind, w, h, blocks, icon, bar: box(0, h - Math.max(3, h * 0.012), w, Math.max(3, h * 0.012)),
  };
}
