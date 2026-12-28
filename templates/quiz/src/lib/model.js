// What an answer ("quiz/1") becomes on screen. Pure functions, tested in model.test.js.

export const SCHEMA = 'quiz/1';
export const OPTION_COUNT = 4;

/** The language of the screen from the player's locale ("pt_br" -> "pt"). */
export const lngOf = (locale) => String(locale || 'en').split(/[_-]/)[0].toLowerCase() || 'en';

/** How many times this media was played, as a whole number from 0 up (the player's counter; anything else counts as 0). */
export function normalizeIteration(iteration) {
  const n = Math.floor(Number(iteration));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

const text = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : '');

/** The usable questions of an answer: a question, four options and the right one among them; the others are dropped. */
export function readQuestions(result) {
  const list = result && Array.isArray(result.questions) ? result.questions : [];
  return list
    .filter((q) => q && text(q.question) && Array.isArray(q.options) && q.options.length === OPTION_COUNT && q.options.every(text)
      && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < OPTION_COUNT)
    .map((q) => ({
      id: typeof q.id === 'string' ? q.id : '', question: text(q.question), options: q.options.map(text), answer: q.answer, explanation: text(q.explanation),
    }));
}

/** The question of this play: `questions[iteration % questions.length]`. */
export function pickQuestion(questions, iteration) {
  if (questions.length === 0) return null;
  return questions[normalizeIteration(iteration) % questions.length];
}

export const MIN_THINK_MS = 5000;
export const MAX_THINK_MS = 15000;

/** How long the viewer has before the answer: 55% of the media's duration, between 5 and 15 seconds (5 when the duration is unknown). */
export function thinkMs(duration) {
  const ms = Math.round(Number(duration) * 0.55);
  if (!Number.isFinite(ms)) return MIN_THINK_MS;
  return Math.min(MAX_THINK_MS, Math.max(MIN_THINK_MS, ms));
}
