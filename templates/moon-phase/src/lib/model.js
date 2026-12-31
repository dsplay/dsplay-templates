// What an answer ("dsplay.moon-phase/1") becomes on screen. Pure functions, tested in model.test.js.

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

export const PHASES = ['new', 'waxingCrescent', 'firstQuarter', 'waxingGibbous', 'full', 'waningGibbous', 'lastQuarter', 'waningCrescent'];

const dateOf = (value) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof value === 'string' ? value : '');
  const month = match ? Number(match[2]) : 0;
  return month >= 1 && month <= 12 ? { month, day: Number(match[3]) } : null;
};

/** Today's moon and the next principal phases; null when the answer has no readable moon. */
export function readMoon(result) {
  const today = result && dateOf(result.date);
  if (!today || PHASES.indexOf(result.phase) < 0 || !Number.isFinite(result.illumination)) return null;
  return {
    ...today,
    phase: result.phase,
    illumination: Math.round(Math.min(100, Math.max(0, result.illumination))),
    waxing: result.waxing === true,
    south: result.hemisphere !== 'north',
    next: (Array.isArray(result.next) ? result.next : [])
      .filter((item) => item && PHASES.indexOf(item.phase) >= 0 && dateOf(item.date))
      .slice(0, 4)
      .map((item) => ({ phase: item.phase, ...dateOf(item.date) })),
  };
}

export const MOON_RADIUS = 46;

/**
 * The lit part of a moon of radius 46 centred on 0,0: a half circle closed by half an ellipse (the terminator). It is drawn lit on the right, and
 * mirrored when the lit side is the left one: waning in the south is lit on the right, waxing in the south on the left.
 */
export function litPath(illumination, waxing, south) {
  const k = illumination / 100;
  const rx = (MOON_RADIUS * Math.abs(1 - 2 * k)).toFixed(2);
  return {
    d: `M0 -46 A46 46 0 0 1 0 46 A${rx} 46 0 0 ${k > 0.5 ? 1 : 0} 0 -46Z`,
    flip: waxing !== south ? 'scale(1 1)' : 'scale(-1 1)',
  };
}

/** How each principal phase of the list is drawn. */
export const NEXT_SHAPES = {
  new: { illumination: 0, waxing: true },
  firstQuarter: { illumination: 50, waxing: true },
  full: { illumination: 100, waxing: false },
  lastQuarter: { illumination: 50, waxing: false },
};

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
