// What an answer ("riddle/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'riddle/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

const text = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '');

/** The usable riddles of an answer: each needs a question and its answer. */
export function readRiddles(result) {
  const list = result && Array.isArray(result.riddles) ? result.riddles : [];
  return list
    .filter((item) => item && text(item.question) && text(item.answer))
    .map((item) => ({ id: item.id, question: text(item.question), answer: text(item.answer) }));
}

/** The riddle of this play: `riddles[iteration % riddles.length]`. */
export function pickRiddle(riddles, iteration) {
  if (riddles.length === 0) return null;
  const n = Math.floor(Number(iteration));
  return riddles[(Number.isFinite(n) && n > 0 ? n : 0) % riddles.length];
}

export const DEFAULT_DURATION_MS = 20000;

/** How long the time bar takes: the media's duration, 20 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}

/** The answer shows up a little after half of the time on screen. */
export const revealMs = (time) => Math.round(time * 0.55);
