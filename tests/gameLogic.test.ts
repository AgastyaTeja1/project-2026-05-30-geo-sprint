import { describe, it, expect } from 'vitest';
import {
  shuffleArray,
  generateQuestion,
  generateGame,
  calculateScore,
  computeStats,
  getScoreRank,
  BASE_SCORE,
  QUESTIONS_PER_GAME,
  SPEED_BONUS_POINTS,
  SPEED_BONUS_MS,
} from '../src/utils/gameLogic';
import { COUNTRIES } from '../src/data/countries';
import type { Answer, Question } from '../src/types';

describe('shuffleArray', () => {
  it('returns the same number of elements', () => {
    const arr = [1, 2, 3, 4, 5];
    expect(shuffleArray(arr)).toHaveLength(arr.length);
  });

  it('contains all original elements', () => {
    const arr = ['a', 'b', 'c', 'd'];
    const shuffled = shuffleArray(arr);
    expect(shuffled.sort()).toEqual(arr.sort());
  });

  it('does not mutate the original array', () => {
    const arr = [1, 2, 3];
    const copy = [...arr];
    shuffleArray(arr);
    expect(arr).toEqual(copy);
  });
});

describe('generateQuestion', () => {
  const france = COUNTRIES.find(c => c.id === 'FR')!;

  it('generates a capital question with 4 options', () => {
    const q = generateQuestion(COUNTRIES, 'capital', france);
    expect(q.type).toBe('capital');
    expect(q.options).toHaveLength(4);
  });

  it('always includes the correct answer in options', () => {
    for (let i = 0; i < 10; i++) {
      const q = generateQuestion(COUNTRIES, 'capital', france);
      const values = q.options.map(o => o.value);
      expect(values).toContain(q.correctAnswer);
    }
  });

  it('generates flag question with flag set', () => {
    const q = generateQuestion(COUNTRIES, 'flag', france);
    expect(q.type).toBe('flag');
    expect(q.flag).toBe(france.flag);
    expect(q.prompt).toMatch(/flag/i);
  });

  it('generates reverse-capital question with city in prompt', () => {
    const q = generateQuestion(COUNTRIES, 'reverse-capital', france);
    expect(q.type).toBe('reverse-capital');
    expect(q.prompt).toContain(france.capital);
  });

  it('generates map question for map-enabled countries', () => {
    const q = generateQuestion(COUNTRIES, 'map', france);
    expect(q.type).toBe('map');
    expect(q.prompt).toContain(france.name);
  });

  it('all options have unique values', () => {
    const q = generateQuestion(COUNTRIES, 'capital', france);
    const values = q.options.map(o => o.value);
    const unique = new Set(values);
    expect(unique.size).toBe(4);
  });

  it('correct answer label matches target country capital for capital mode', () => {
    const q = generateQuestion(COUNTRIES, 'capital', france);
    const correctOption = q.options.find(o => o.value === q.correctAnswer);
    expect(correctOption?.label).toBe(france.capital);
  });
});

describe('generateGame', () => {
  it(`returns exactly ${QUESTIONS_PER_GAME} questions`, () => {
    const questions = generateGame(COUNTRIES, 'capital');
    expect(questions).toHaveLength(QUESTIONS_PER_GAME);
  });

  it('does not repeat the same target country', () => {
    const questions = generateGame(COUNTRIES, 'capital');
    const countryIds = questions.map(q => q.targetCountry.id);
    const unique = new Set(countryIds);
    expect(unique.size).toBe(QUESTIONS_PER_GAME);
  });

  it('generates flag questions for flag mode', () => {
    const questions = generateGame(COUNTRIES, 'flag');
    questions.forEach(q => expect(q.type).toBe('flag'));
  });

  it('generates speed mix questions of different types', () => {
    const questions = generateGame(COUNTRIES, 'speed');
    const types = new Set(questions.map(q => q.type));
    expect(types.size).toBeGreaterThan(1);
  });
});

describe('calculateScore', () => {
  it('returns 0 for wrong answer', () => {
    expect(calculateScore(false, 5, 1000)).toBe(0);
  });

  it('returns base score for correct answer with no streak', () => {
    const score = calculateScore(true, 0, 10000);
    expect(score).toBe(BASE_SCORE);
  });

  it('applies streak multiplier', () => {
    const noStreak = calculateScore(true, 0, 10000);
    const withStreak = calculateScore(true, 3, 10000);
    expect(withStreak).toBeGreaterThan(noStreak);
  });

  it('adds speed bonus for fast answers', () => {
    const slow = calculateScore(true, 0, 10000);
    const fast = calculateScore(true, 0, SPEED_BONUS_MS - 500);
    expect(fast).toBe(slow + SPEED_BONUS_POINTS);
  });

  it('caps streak multiplier at MAX', () => {
    const highStreak = calculateScore(true, 100, 10000);
    const cappedStreak = calculateScore(true, 5, 10000);
    expect(highStreak).toBe(cappedStreak);
  });
});

describe('computeStats', () => {
  const makeAnswer = (correct: boolean, timeMs = 5000): Answer => ({
    question: generateQuestion(COUNTRIES, 'capital', COUNTRIES[0]),
    selected: correct ? COUNTRIES[0].id : COUNTRIES[1].id,
    correct,
    timeMs,
  });

  it('counts correct and wrong answers', () => {
    const answers = [makeAnswer(true), makeAnswer(false), makeAnswer(true)];
    const stats = computeStats(answers);
    expect(stats.totalCorrect).toBe(2);
    expect(stats.totalWrong).toBe(1);
  });

  it('calculates highest streak correctly', () => {
    const answers = [
      makeAnswer(true),
      makeAnswer(true),
      makeAnswer(true),
      makeAnswer(false),
      makeAnswer(true),
    ];
    const stats = computeStats(answers);
    expect(stats.highestStreak).toBe(3);
  });

  it('returns zero stats for empty answers', () => {
    const stats = computeStats([]);
    expect(stats.totalCorrect).toBe(0);
    expect(stats.totalWrong).toBe(0);
    expect(stats.highestStreak).toBe(0);
    expect(stats.avgTimeMs).toBe(0);
  });

  it('calculates correct average time', () => {
    const answers = [makeAnswer(true, 2000), makeAnswer(false, 4000)];
    const stats = computeStats(answers);
    expect(stats.avgTimeMs).toBe(3000);
  });
});

describe('getScoreRank', () => {
  it('returns master rank for 90%+ score', () => {
    const rank = getScoreRank(9, 10);
    expect(rank.label).toBe('Geography Master');
  });

  it('returns lowest rank for 0 score', () => {
    const rank = getScoreRank(0, 10);
    expect(rank.label).toBe('Lost Traveler');
  });

  it('returns explorer rank for 75%+ score', () => {
    const rank = getScoreRank(8, 10);
    expect(rank.label).toBe('World Explorer');
  });

  it('handles zero total without dividing by zero', () => {
    expect(() => getScoreRank(0, 0)).not.toThrow();
  });
});

