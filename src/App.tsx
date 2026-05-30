import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from './stores/gameStore';
import GameMenu from './components/GameMenu';
import GameBoard from './components/GameBoard';
import ResultScreen from './components/ResultScreen';

const pageTransition = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
  transition: { duration: 0.3 },
};

export default function App() {
  const screen = useGameStore(s => s.screen);

  return (
    <div className="min-h-screen bg-surface-900 font-sans">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-700/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-700/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-900/10 rounded-full blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {screen === 'menu' && (
          <motion.div key="menu" {...pageTransition}>
            <GameMenu />
          </motion.div>
        )}
        {screen === 'playing' && (
          <motion.div key="playing" {...pageTransition}>
            <GameBoard />
          </motion.div>
        )}
        {screen === 'results' && (
          <motion.div key="results" {...pageTransition}>
            <ResultScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
