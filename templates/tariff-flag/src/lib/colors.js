// The colours of each flag, and what they paint in a style. Set inline: Android 6's WebView has no CSS variables.

export const FLAG_COLORS = {
  green: {
    color: '#12a150', ink: '#0e7c3e', on: '#ffffff', light: '#2fc473', dark: '#08713a',
  },
  yellow: {
    color: '#f5b800', ink: '#8a6500', on: '#231a00', light: '#ffd24d', dark: '#c78f00',
  },
  red1: {
    color: '#e03131', ink: '#c02626', on: '#ffffff', light: '#f26464', dark: '#a81c1c',
  },
  red2: {
    color: '#b42318', ink: '#a11d13', on: '#ffffff', light: '#d9473b', dark: '#7a140d',
  },
  // the water shortage flag of 2021, above red 2
  scarcity: {
    color: '#3b1d1d', ink: '#3b1d1d', on: '#ffffff', light: '#6b3434', dark: '#1f0e0e',
  },
};

export const rgba = (hex, alpha) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

export const radial = (hex, alpha, stop) => `radial-gradient(circle at center, ${rgba(hex, alpha)} 0%, rgba(0, 0, 0, 0) ${stop}%)`;

/** What the flag paints in a style (its `LOOK`, src/styles/<id>/index.js). */
export function paint(flag, look) {
  const c = FLAG_COLORS[flag];
  if (look.full) {
    return {
      mark: c.on, name: undefined, current: c.on, ring: c.on, stripes: [c.on, c.color], board: { backgroundColor: c.color, color: c.on }, orbs: [c.light, c.dark],
    };
  }
  return {
    mark: c.color, name: look.inkName ? c.ink : undefined, current: look.current, ring: null, stripes: look.stripes, board: {}, orbs: null,
  };
}

export const stripesImage = (angle, [a, b]) => `linear-gradient(${angle}deg, ${a} 25%, ${b} 25%, ${b} 50%, ${a} 50%, ${a} 75%, ${b} 75%)`;
