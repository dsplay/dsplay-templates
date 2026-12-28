import { describe, it, expect } from 'vitest';
import { pickQuestion, readQuestions, thinkMs } from './model';
import { exampleResult } from '../test-support/fixture';

describe('model', () => {
  const questions = readQuestions(exampleResult());

  it('reads every question of the example', () => {
    expect(questions).toHaveLength(exampleResult().questions.length);
  });

  it('drops a question without four options or with no right one', () => {
    const [first] = exampleResult().questions;
    const result = { questions: [{ ...first, options: ['a', 'b'] }, { ...first, answer: 4 }, null, { ...first, question: ' ' }] };
    expect(readQuestions(result)).toEqual([]);
    expect(readQuestions(undefined)).toEqual([]);
  });

  it('picks by iteration, wrapping around', () => {
    expect(pickQuestion(questions, 0)).toBe(questions[0]);
    expect(pickQuestion(questions, questions.length + 1)).toBe(questions[1]);
    expect(pickQuestion(questions, 'x')).toBe(questions[0]);
    expect(pickQuestion([], 3)).toBeNull();
  });

  it('gives 55% of the duration to think, between 5 and 15 seconds', () => {
    expect(thinkMs(20000)).toBe(11000);
    expect(thinkMs(6000)).toBe(5000);
    expect(thinkMs(90000)).toBe(15000);
    expect(thinkMs(undefined)).toBe(5000);
  });
});
