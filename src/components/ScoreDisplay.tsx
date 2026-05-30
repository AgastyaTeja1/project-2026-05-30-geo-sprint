import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';

export default function ScoreDisplay() {
  const { score, streak, maxStreak, currentIndex, questions } = useGameStore();
  const total = questions.length;
  const progress = total > 0 ? ((currentIndex) / total) * 100 : 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      {/* Score */}
      <div className="glass-panel px-4 py-2 flex items-center gap-2">
        <span className="text-xs text-white/50 font-medium uppercase tracking-wider">Score</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={score}
            initial={{ scale: 1.3, color: '#a5b4fc' }}
            animate={{ scale: 1, color: '#ffffff' }}
            transition={{ duration: 0.3 }}
            className="text-xl font-bold font-mono"
          >
            {score.toLocaleString()}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Progress */}
      <div className="glass-panel px-4 py-2 flex flex-col gap-1 min-w-[120px]">
        <div className="flex justify-between text-xs text-white/50 font-medium">
          <span>Progress</span>
          <span>{currentIndex}/{total}</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-500 to-brand-300 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Streak */}
      <div className="glass-panel px-4 py-2 flex items-center gap-2">
        <span className="text-xs text-white/50 font-medium uppercase tracking-wider">Streak</span>
        <AnimatePresence mode="wait">
          <motion.div
            key={streak}
            initial={{ scale: streak > 0 ? 1.4 : 1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1"
          >
            <span className={`text-xl font-bold font-mono ${streak >= 5 ? 'text-yellow-400' : streak >= 3 ? 'text-orange-400' : 'text-white'}`}>
              {streak}
            </span>
            {streak >= 3 && <span className="text-lg">{streak >= 5 ? '🔥' : '⚡'}</span>}
          </motion.div>
        </AnimatePresence>
        {maxStreak > 0 && (
          <span className="text-xs text-white/30">best: {maxStreak}</span>
        )}
      </div>
    </div>
  );
}
