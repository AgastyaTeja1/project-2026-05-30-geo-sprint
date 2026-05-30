import { useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import ScoreDisplay from './ScoreDisplay';
import QuizCard from './QuizCard';
import MapGameBoard from './MapGameBoard';
import TimerBar from './TimerBar';

export default function GameBoard() {
  const { mode, submitAnswer, nextQuestion, showingResult, resetGame, getCurrentQuestion } =
    useGameStore();

  const question = getCurrentQuestion();

  const handleAnswer = useCallback(
    (value: string) => {
      submitAnswer(value);
    },
    [submitAnswer]
  );

  const handleTimeout = useCallback(() => {
    // Submit empty answer on timeout
    if (!showingResult) {
      submitAnswer('__timeout__');
    }
  }, [submitAnswer, showingResult]);

  useEffect(() => {
    if (!showingResult) return;
    const timer = setTimeout(() => {
      nextQuestion();
    }, 2200);
    return () => clearTimeout(timer);
  }, [showingResult, nextQuestion]);

  // Keyboard shortcut: A/B/C/D for options, Enter/Space for next
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (showingResult) return;
      if (!question) return;
      const idx = ['a', 'b', 'c', 'd'].indexOf(e.key.toLowerCase());
      if (idx >= 0 && question.options[idx]) {
        handleAnswer(question.options[idx].value);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showingResult, question, handleAnswer]);

  if (!question) return null;

  const isMapMode = mode === 'map' && question.type === 'map';

  return (
    <div className="min-h-screen bg-surface-900 flex flex-col items-center justify-start p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl"
      >
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={resetGame}
            className="text-white/40 hover:text-white/80 transition-colors text-sm flex items-center gap-2"
            aria-label="Back to menu"
          >
            ← Menu
          </button>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-white/40 font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10">
              {mode === 'capital' ? '🏛️ Capitals' :
               mode === 'flag' ? '🚩 Flags' :
               mode === 'map' ? '📍 Map' : '⚡ Speed'}
            </span>
          </div>
        </div>

        <ScoreDisplay />
        <TimerBar onTimeout={handleTimeout} />

        <motion.div
          layout
          className="w-full"
        >
          {isMapMode ? (
            <MapGameBoard onAnswer={handleAnswer} />
          ) : (
            <QuizCard onAnswer={handleAnswer} />
          )}
        </motion.div>

        {/* Keyboard hint */}
        {!isMapMode && (
          <p className="text-center text-xs text-white/20 mt-6">
            Press A · B · C · D to answer quickly
          </p>
        )}
      </motion.div>
    </div>
  );
}
