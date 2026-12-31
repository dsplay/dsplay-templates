// Where everything goes, from the window's size. The layout is chosen by the proportions, never by shrinking one design (docs: the reference sizes in
// the root AGENTS.md). All numbers are screen px.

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

const box = (x, y, w, h) => ({
  x, y, w, h,
});

function boxes(w, h, kind) {
  if (kind === 'strip') {
    const p = h * 0.1;
    const s = h - p * 2;
    const title = Math.min(w * 0.22, h * 4.2);
    const card = Math.min(w * 0.2, h * 3.6);
    const length = w / h >= 11 ? Math.min(w * 0.22, h * 6) : 0;
    const left = p * 3 + s + title;
    const free = w - left - length - p;
    return {
      sky: box(p, p, s, s),
      title: box(p * 2 + s, p, title, s),
      rise: box(left + (free - card * 2) / 3, p, card, s),
      set: box(left + ((free - card * 2) / 3) * 2 + card, p, card, s),
      length: length ? box(w - length - p, p, length, s) : null,
      bar: box(0, h * 0.94, w, h * 0.06),
    };
  }
  if (kind === 'wide') {
    const p = h * 0.08;
    const s = w * 0.46;
    const x = s + p * 2;
    const rest = w - x - p;
    return {
      sky: box(p, h * 0.14, s, h * 0.72),
      title: box(x, h * 0.07, rest, h * 0.15),
      date: box(x, h * 0.22, rest, h * 0.16),
      rise: box(x, h * 0.42, rest / 2 - p * 0.3, h * 0.31),
      set: box(x + rest / 2 + p * 0.3, h * 0.42, rest / 2 - p * 0.3, h * 0.31),
      length: box(x, h * 0.77, rest, h * 0.09),
      bar: box(x, h * 0.92, rest, h * 0.018),
    };
  }
  if (kind === 'land') {
    const p = Math.min(w, h) * 0.07;
    const card = w * 0.34;
    return {
      sky: box(w * 0.2, h * 0.3, w * 0.6, h * 0.34),
      title: box(p, h * 0.06, w - p * 2, h * 0.11),
      date: box(p, h * 0.168, w - p * 2, h * 0.125),
      rise: box(p, h * 0.67, card, h * 0.21),
      set: box(w - p - card, h * 0.67, card, h * 0.21),
      length: box(p + card, h * 0.72, w - p * 2 - card * 2, h * 0.11),
      bar: box(p, h * 0.93, w - p * 2, h * 0.012),
    };
  }
  const p = w * 0.08;
  const full = w - p * 2;
  const sky = Math.min(full * 0.62, h * 0.24);
  const top = h * 0.19 + sky;
  const card = (h * 0.86 - top - h * 0.02) / 2;
  return {
    sky: box(p, h * 0.168, full, sky),
    title: box(p, h * 0.03, full, h * 0.065),
    date: box(p, h * 0.093, full, h * 0.07),
    rise: box(p, top, full, card),
    set: box(p, top + card + h * 0.02, full, card),
    length: box(p, h * 0.88, full, h * 0.05),
    bar: box(p, h * 0.96, full, h * 0.008),
  };
}

/** The stage to draw on (the window, or the window turned on its side for a very narrow column) and its boxes. */
export function stageOf(w, h) {
  const rotated = kindOf(w, h) === 'column' && w < ROTATE_BELOW_PX;
  const width = rotated ? h : w;
  const height = rotated ? w : h;
  const kind = kindOf(width, height);
  return {
    rotated, kind, width, height, ...boxes(width, height, kind),
  };
}

/** The part of the sky drawing that is shown, in its own units: the half circle of radius 90 around (100, 100) and room for the sun. */
export const VIEW = {
  x: -4, y: -12, w: 208, h: 124,
};

/** Where the sun is on its arc at `progress` (0 at sunrise, 1 at sunset). */
export function onArc(progress) {
  const angle = Math.PI * (1 - progress);
  return { x: 100 + 90 * Math.cos(angle), y: 100 - 90 * Math.sin(angle) };
}

/** The screen point of `point` of the drawing inside `sky`, and the screen px of one drawing unit (the drawing is fitted and centred). */
export function onScreen(sky, point) {
  const scale = Math.min(sky.w / VIEW.w, sky.h / VIEW.h);
  return {
    x: sky.x + (sky.w - VIEW.w * scale) / 2 + (point.x - VIEW.x) * scale,
    y: sky.y + (sky.h - VIEW.h * scale) / 2 + (point.y - VIEW.y) * scale,
    scale,
  };
}

/** Where the current time is written: inside the arc, towards its centre from the sun, and clear of the horizon. */
export function clockSpot(progress) {
  const angle = Math.PI * (1 - progress);
  return { x: 100 + 56 * Math.cos(angle), y: Math.min(80, 100 - 56 * Math.sin(angle)) };
}

/** The largest size up to `max` at which `text` stays on one line of `width`. */
export const oneLine = (text, width, max, charWidth = 0.6) => Math.min(max, width / (text.length * charWidth));
