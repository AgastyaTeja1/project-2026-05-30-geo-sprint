import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

interface QuizCardProps {
  onAnswer: (value: string) => void;
}

const CONTINENT_COLORS: Record<string, string> = {
  Africa: 'from-amber-500/20 to-orange-500/20',
  Asia: 'from-red-500/20 to-pink-500/20',
  Europe: 'from-blue-500/20 to-indigo-500/20',
  'North America': 'from-green-500/20 to-teal-500/20',
  'South America': 'from-emerald-500/20 to-lime-500/20',
  Oceania: 'from-cyan-500/20 to-sky-500/20',
};

export default function QuizCard({ onAnswer }: QuizCardProps) {
  const { getCurrentQuestion, showingResult, lastAnswerCorrect, answers } = useGameStore();
  const question = getCurrentQuestion();

  if (!question) return null;

  const continent = question.targetCountry.continent;
  const bgGrad = CONTINENT_COLORS[continent] ?? 'from-brand-500/20 to-purple-500/20';
  const lastAnswer = answers[answers.length - 1];

  return (
    <motion.div
      key={question.targetCountry.id + question.type}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      {/* Question prompt */}
      <div className={`glass-panel bg-gradient-to-br ${bgGrad} mb-4 p-5 rounded-2xl`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs uppercase tracking-widest text-white/40 font-semibold">
            {question.type === 'capital' ? '🏛️ Capital' :
             question.type === 'reverse-capital' ? '🗺️ Country' :
             question.type === 'flag' ? '🚩 Flag' : '📍 Map'}
          </span>
          <span className="text-xs text-white/30 ml-auto">{continent}</span>
        </div>

        {question.type === 'flag' && question.flag && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
            className="text-7xl text-center my-4"
            role="img"
            aria-label={`Flag of ${question.targetCountry.name}`}
          >
            {question.flag}
          </motion.div>
        )}

        <p className="text-lg md:text-xl font-semibold text-white leading-tight">
          {question.prompt}
        </p>
      </div>

      {/* Answer options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options.map((option, idx) => {
          const isCorrect = option.value === question.correctAnswer;
          const isSelected = lastAnswer?.selected === option.value;
          let buttonClass =
            'relative w-full text-left px-5 py-4 rounded-xl font-medium text-sm md:text-base transition-all duration-200 border ';

          if (!showingResult) {
            buttonClass +=
              'bg-white/5 border-white/10 hover:bg-white/10 hover:border-brand-400/50 hover:shadow-glow active:scale-95 text-white cursor-pointer';
          } else if (isCorrect) {
            buttonClass +=
              'bg-green-500/20 border-green-400/60 text-green-300 cursor-default';
          } else if (isSelected && !isCorrect) {
            buttonClass +=
              'bg-red-500/20 border-red-400/60 text-red-300 cursor-default';
          } else {
            buttonClass += 'bg-white/3 border-white/5 text-white/40 cursor-default';
          }

          return (
            <motion.button
              key={option.value}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * idx, duration: 0.25 }}
              className={buttonClass}
              onClick={() => !showingResult && onAnswer(option.value)}
              disabled={showingResult}
              aria-label={`Answer: ${option.label}`}
            >
              <span className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-white/60 shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{option.label}</span>
                {showingResult && isCorrect && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="ml-auto text-green-400"
                  >
                    ✓
                  </motion.span>
                )}
                {showingResult && isSelected && !isCorrect && (
                  <span className="ml-auto text-red-400">✗</span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Feedback message */}
      <AnimatePresence>
        {showingResult && (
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
            {lastAnswerCorrect ? (
              <span>✨ Correct! {question.targetCountry.flag} {question.targetCountry.name}</span>
            ) : (
              <span>
                ❌ It was {question.targetCountry.flag} {question.targetCountry.name} — {question.targetCountry.capital}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
