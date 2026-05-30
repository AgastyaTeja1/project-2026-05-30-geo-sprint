import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameMode, Screen, Question, Answer, HighScore } from '../types';
import { COUNTRIES } from '../data/countries';
import { generateGame, calculateScore, computeStats } from '../utils/gameLogic';
import type { GameStats } from '../types';

interface GameState {
  screen: Screen;
  mode: GameMode | null;
  questions: Question[];
  currentIndex: number;
  score: number;
  streak: number;
  maxStreak: number;
  answers: Answer[];
  questionStartTime: number;
  showingResult: boolean;
  lastAnswerCorrect: boolean | null;
  highScores: HighScore[];
  continent: string;

  startGame: (mode: GameMode, continent?: string) => void;
  submitAnswer: (selected: string) => void;
  nextQuestion: () => void;
  resetGame: () => void;
  getStats: () => GameStats;
  getCurrentQuestion: () => Question | null;
}

const STORAGE_KEY = 'geo-sprint-highscores';

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      screen: 'menu',
      mode: null,
      questions: [],
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      answers: [],
      questionStartTime: 0,
      showingResult: false,
      lastAnswerCorrect: null,
      highScores: [],
      continent: 'All',

      startGame: (mode, continent = 'All') => {
        const pool =
          continent === 'All'
            ? COUNTRIES
            : COUNTRIES.filter(c => c.continent === continent);
        const questions = generateGame(pool.length >= 10 ? pool : COUNTRIES, mode);
        set({
          screen: 'playing',
          mode,
          questions,
          currentIndex: 0,
          score: 0,
          streak: 0,
          maxStreak: 0,
          answers: [],
          questionStartTime: Date.now(),
          showingResult: false,
          lastAnswerCorrect: null,
          continent,
        });
      },

      submitAnswer: (selected: string) => {
        const state = get();
        const question = state.questions[state.currentIndex];
        if (!question || state.showingResult) return;

        const elapsedMs = Date.now() - state.questionStartTime;
        const correct = selected === question.correctAnswer;
        const newStreak = correct ? state.streak + 1 : 0;
        const earned = calculateScore(correct, state.streak, elapsedMs);
        const newMaxStreak = Math.max(state.maxStreak, newStreak);

        const answer: Answer = {
          question,
          selected,
          correct,
          timeMs: elapsedMs,
        };

        set({
          score: state.score + earned,
          streak: newStreak,
          maxStreak: newMaxStreak,
          answers: [...state.answers, answer],
          showingResult: true,
          lastAnswerCorrect: correct,
        });
      },

      nextQuestion: () => {
        const state = get();
        const nextIndex = state.currentIndex + 1;

        if (nextIndex >= state.questions.length) {
          const stats = computeStats([...state.answers]);
          const newHighScore: HighScore = {
            mode: state.mode!,
            score: state.score,
            date: new Date().toISOString(),
          };

          const existingIndex = state.highScores.findIndex(h => h.mode === state.mode);
          const updatedHighScores =
            existingIndex >= 0 && state.highScores[existingIndex].score >= state.score
              ? state.highScores
              : existingIndex >= 0
                ? state.highScores.map((h, i) => (i === existingIndex ? newHighScore : h))
                : [...state.highScores, newHighScore];

          set({
            screen: 'results',
            highScores: updatedHighScores,
          });
          void stats;
          return;
        }

        set({
          currentIndex: nextIndex,
          showingResult: false,
          lastAnswerCorrect: null,
          questionStartTime: Date.now(),
        });
      },

      resetGame: () => {
        set({
          screen: 'menu',
          mode: null,
          questions: [],
          currentIndex: 0,
          score: 0,
          streak: 0,
          maxStreak: 0,
          answers: [],
          showingResult: false,
          lastAnswerCorrect: null,
        });
      },

      getStats: () => {
        return computeStats(get().answers);
      },

      getCurrentQuestion: () => {
        const state = get();
        return state.questions[state.currentIndex] ?? null;
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: state => ({ highScores: state.highScores }),
    }
  )
);
