// What an answer ("did-you-know/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'did-you-know/1';

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

/** How many times this media was played, as a whole number from 0 up (the player's counter; anything else counts as 0). */
export function normalizeIteration(iteration) {
  const n = Math.floor(Number(iteration));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const text = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '');

/** The usable facts of an answer: the ones with a fact to show; the detail is optional. */
export function readFacts(result) {
  const list = result && Array.isArray(result.facts) ? result.facts : [];
  return list
    .filter((item) => item && text(item.fact))
    .map((item) => ({ id: typeof item.id === 'string' ? item.id : '', fact: text(item.fact), detail: text(item.detail) }));
}

/** The fact of this play: `facts[iteration % facts.length]`. */
export function pickFact(facts, iteration) {
  if (facts.length === 0) return null;
  return facts[normalizeIteration(iteration) % facts.length];
}

export const DEFAULT_DURATION_MS = 15000;

/** How long the time bar takes: the media's duration, 15 seconds when it is unknown. */
export function barMs(duration) {
  const ms = Math.round(Number(duration));
  return Number.isFinite(ms) && ms > 0 ? ms : DEFAULT_DURATION_MS;
}
