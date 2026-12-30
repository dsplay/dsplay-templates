// The geometry of the two charts, in screen px. Pure functions.

/** The points of a line inside a w x h box, `pad` away from its edges; a flat series runs along the bottom. */
export function points(values, w, h, pad) {
  const lo = Math.min(...values);
  const span = (Math.max(...values) - lo) || 1;
  const step = (w - pad * 2) / Math.max(1, values.length - 1);
  return values.map((v, i) => [pad + i * step, pad + (1 - (v - lo) / span) * (h - pad * 2)]);
}

export const linePath = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

export const areaPath = (pts, bottom) => `${linePath(pts)} L${pts[pts.length - 1][0].toFixed(1)} ${bottom.toFixed(1)} L${pts[0][0].toFixed(1)} ${bottom.toFixed(1)} Z`;

/** The bars of a series that may go below zero, inside `zone` px of height. */
export function bars(values, zone) {
  const hi = Math.max(...values, 0);
  const span = (hi - Math.min(...values, 0)) || 1;
  const zero = (zone * hi) / span;
  return values.map((v) => {
    const height = Math.max(2, (Math.abs(v) / span) * zone);
    return { top: v >= 0 ? zero - height : zero, height };
  });
}
