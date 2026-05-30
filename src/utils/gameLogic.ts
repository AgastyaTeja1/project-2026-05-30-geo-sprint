import type { Country, GameMode, Question, QuestionType, QuizOption, GameStats, Answer } from '../types';

export const QUESTIONS_PER_GAME = 10;
export const TIME_PER_QUESTION_MS = 15000;
export const BASE_SCORE = 100;
export const SPEED_BONUS_MS = 4000;
export const SPEED_BONUS_POINTS = 50;
export const MAX_STREAK_MULTIPLIER = 5;

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(allCountries: Country[], exclude: Country, count: number): Country[] {
  return shuffleArray(allCountries.filter(c => c.id !== exclude.id)).slice(0, count);
}

function buildCapitalQuestion(target: Country, distractors: Country[]): Question {
  const options: QuizOption[] = shuffleArray([
    { label: target.capital, value: target.id },
    ...distractors.map(c => ({ label: c.capital, value: c.id })),
  ]);
  return {
    type: 'capital',
    prompt: `What is the capital of ${target.name}?`,
    correctAnswer: target.id,
    options,
    targetCountry: target,
  };
}

function buildReverseCapitalQuestion(target: Country, distractors: Country[]): Question {
  const options: QuizOption[] = shuffleArray([
    { label: target.name, value: target.id },
    ...distractors.map(c => ({ label: c.name, value: c.id })),
  ]);
  return {
    type: 'reverse-capital',
    prompt: `${target.capital} is the capital of which country?`,
    correctAnswer: target.id,
    options,
    targetCountry: target,
  };
}

function buildFlagQuestion(target: Country, distractors: Country[]): Question {
  const options: QuizOption[] = shuffleArray([
    { label: target.name, value: target.id },
    ...distractors.map(c => ({ label: c.name, value: c.id })),
  ]);
  return {
    type: 'flag',
    prompt: 'Which country does this flag belong to?',
    flag: target.flag,
    correctAnswer: target.id,
    options,
    targetCountry: target,
  };
}

function buildMapQuestion(target: Country, distractors: Country[]): Question {
  const options: QuizOption[] = shuffleArray([
    { label: target.name, value: target.id },
    ...distractors.map(c => ({ label: c.name, value: c.id })),
  ]);
  return {
    type: 'map',
    prompt: `Click on ${target.name} on the map`,
    correctAnswer: target.id,
    options,
    targetCountry: target,
  };
}

export function generateQuestion(
  allCountries: Country[],
  questionType: QuestionType,
  target: Country
): Question {
  const distractors = pickDistractors(allCountries, target, 3);
  switch (questionType) {
    case 'capital':
      return buildCapitalQuestion(target, distractors);
    case 'reverse-capital':
      return buildReverseCapitalQuestion(target, distractors);
    case 'flag':
      return buildFlagQuestion(target, distractors);
    case 'map':
      return buildMapQuestion(target, distractors);
  }
}

function getQuestionTypesForMode(mode: GameMode, country: Country): QuestionType[] {
  switch (mode) {
    case 'capital':
      return ['capital', 'reverse-capital'];
    case 'flag':
      return ['flag'];
    case 'map':
      return country.mapEnabled ? ['map'] : ['flag'];
    case 'speed':
      return ['capital', 'reverse-capital', 'flag'];
  }
}

export function generateGame(allCountries: Country[], mode: GameMode): Question[] {
  const pool = shuffleArray(allCountries).slice(0, QUESTIONS_PER_GAME);
  return pool.map(country => {
    const types = getQuestionTypesForMode(mode, country);
    const type = types[Math.floor(Math.random() * types.length)];
    return generateQuestion(allCountries, type, country);
  });
}

export function calculateScore(
  isCorrect: boolean,
  streak: number,
  elapsedMs: number
): number {
  if (!isCorrect) return 0;
  const multiplier = 1 + Math.min(streak, MAX_STREAK_MULTIPLIER) * 0.2;
  const base = Math.round(BASE_SCORE * multiplier);
  const speedBonus = elapsedMs < SPEED_BONUS_MS ? SPEED_BONUS_POINTS : 0;
  return base + speedBonus;
}

export function computeStats(answers: Answer[]): GameStats {
  const correct = answers.filter(a => a.correct);
  const wrong = answers.filter(a => !a.correct);
  const totalScore = correct.reduce((sum, _) => sum + BASE_SCORE, 0);
  const avgTimeMs =
    answers.length > 0 ? answers.reduce((s, a) => s + a.timeMs, 0) / answers.length : 0;

  let maxStreak = 0;
  let currentStreak = 0;
  for (const answer of answers) {
    if (answer.correct) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }

  return {
    totalCorrect: correct.length,
    totalWrong: wrong.length,
    highestStreak: maxStreak,
    avgTimeMs,
    totalScore,
  };
}

export function getScoreRank(score: number, total: number): { label: string; emoji: string } {
  const pct = total > 0 ? score / total : 0;
  if (pct >= 0.9) return { label: 'Geography Master', emoji: '🏆' };
  if (pct >= 0.75) return { label: 'World Explorer', emoji: '🌍' };
  if (pct >= 0.5) return { label: 'Globetrotter', emoji: '✈️' };
  if (pct >= 0.25) return { label: 'Wanderer', emoji: '🗺️' };
  return { label: 'Lost Traveler', emoji: '🧭' };
}
