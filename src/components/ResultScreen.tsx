import { motion } from 'framer-motion';
import { useGameStore } from '../stores/gameStore';
import { getScoreRank } from '../utils/gameLogic';
import { QUESTIONS_PER_GAME } from '../utils/gameLogic';

export default function ResultScreen() {
  const { score, answers, mode, maxStreak, resetGame, startGame } = useGameStore();
  const stats = useGameStore(s => s.getStats());
  const rank = getScoreRank(stats.totalCorrect, QUESTIONS_PER_GAME);
  const pct = Math.round((stats.totalCorrect / QUESTIONS_PER_GAME) * 100);

  const statCards = [
    { label: 'Correct', value: stats.totalCorrect, color: 'text-green-400', icon: '✓' },
    { label: 'Wrong', value: stats.totalWrong, color: 'text-red-400', icon: '✗' },
    { label: 'Best Streak', value: maxStreak, color: 'text-orange-400', icon: '🔥' },
    {
      label: 'Avg Time',
      value: `${(stats.avgTimeMs / 1000).toFixed(1)}s`,
      color: 'text-blue-400',
      icon: '⏱',
    },
  ];

  return (
    <div className="min-h-screen bg-surface-900 flex flex-col items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
        className="w-full max-w-lg"
      >
        {/* Rank badge */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 180 }}
            className="text-7xl mb-3"
          >
            {rank.emoji}
          </motion.div>
          <h2 className="text-3xl font-black text-white mb-1">{rank.label}</h2>
          <p className="text-white/50">{pct}% accuracy</p>
        </div>

        {/* Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel rounded-2xl p-6 mb-6 text-center"
        >
          <p className="text-xs uppercase tracking-widest text-white/40 mb-2 font-semibold">Final Score</p>
          <motion.p
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 150 }}
            className="text-5xl font-black bg-gradient-to-r from-brand-300 to-purple-300 bg-clip-text text-transparent font-mono"
          >
            {score.toLocaleString()}
          </motion.p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.07 }}
              className="glass-panel rounded-xl p-3 text-center"
            >
              <div className={`text-xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-xs text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Answer breakdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="glass-panel rounded-2xl p-4 mb-6"
        >
          <p className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Answer History</p>
          <div className="flex gap-1.5 flex-wrap">
            {answers.map((a, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.65 + i * 0.04 }}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  a.correct ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}
                title={`${a.question.targetCountry.name}: ${a.correct ? 'Correct' : 'Wrong'}`}
              >
                {a.question.targetCountry.flag}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            onClick={() => startGame(mode!)}
            className="flex-1 btn-primary py-3 rounded-xl font-bold text-sm"
            aria-label="Play again"
          >
            🔄 Play Again
          </motion.button>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            onClick={resetGame}
            className="flex-1 btn-secondary py-3 rounded-xl font-bold text-sm"
            aria-label="Back to menu"
          >
            🏠 Main Menu
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
