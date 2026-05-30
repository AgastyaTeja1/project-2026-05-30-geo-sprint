import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import WorldMap from './WorldMap';

interface MapGameBoardProps {
  onAnswer: (value: string) => void;
}

export default function MapGameBoard({ onAnswer }: MapGameBoardProps) {
  const { getCurrentQuestion, showingResult, lastAnswerCorrect, answers } = useGameStore();
  const question = getCurrentQuestion();
  const [clickedCountry, setClickedCountry] = useState<string | null>(null);

  if (!question) return null;

  const lastAnswer = answers[answers.length - 1];

  const handleCountryClick = (countryId: string) => {
    if (showingResult) return;
    setClickedCountry(countryId);
    onAnswer(countryId);
  };

  return (
    <motion.div
      key={question.targetCountry.id}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      <div className="glass-panel p-4 mb-4 rounded-2xl">
        <p className="text-center text-lg font-semibold mb-1">
          <span className="text-brand-300">📍</span> {question.prompt}
        </p>
        <p className="text-center text-sm text-white/40">
          {question.targetCountry.flag} Hint: Located in {question.targetCountry.continent}
        </p>
      </div>

      <WorldMap
        targetCountry={showingResult ? question.targetCountry.id : undefined}
        selectedCountry={clickedCountry}
        onCountryClick={handleCountryClick}
        interactive={!showingResult}
      />

      <AnimatePresence>
        {showingResult && lastAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-4 p-4 rounded-xl text-center font-semibold ${
              lastAnswerCorrect
                ? 'bg-green-500/10 border border-green-400/30 text-green-300'
                : 'bg-red-500/10 border border-red-400/30 text-red-300'
            }`}
          >
            {lastAnswerCorrect
              ? `✨ Correct! ${question.targetCountry.flag} ${question.targetCountry.name}`
              : `❌ That was not ${question.targetCountry.name} — see the highlighted country`}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
