import { useState } from 'react';
import { motion } from 'framer-motion';
import type { GameMode } from '../types';
import { useGameStore } from '../stores/gameStore';
import { CONTINENTS } from '../data/countries';

const MODES: { id: GameMode; icon: string; label: string; desc: string; gradient: string }[] = [
  {
    id: 'capital',
    icon: '🏛️',
    label: 'Capitals',
    desc: 'Match countries to their capitals and vice versa',
    gradient: 'from-blue-600/30 to-indigo-600/30',
  },
  {
    id: 'flag',
    icon: '🚩',
    label: 'Flags',
    desc: 'Identify countries from their emoji flags',
    gradient: 'from-rose-600/30 to-pink-600/30',
  },
  {
    id: 'map',
    icon: '📍',
    label: 'Map Click',
    desc: 'Click on the correct country on the world map',
    gradient: 'from-emerald-600/30 to-teal-600/30',
  },
  {
    id: 'speed',
    icon: '⚡',
    label: 'Speed Mix',
    desc: 'Random questions — fast answers, big multipliers',
    gradient: 'from-amber-600/30 to-orange-600/30',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function GameMenu() {
  const { startGame, highScores } = useGameStore();
  const [selectedContinent, setSelectedContinent] = useState<string>('All');

  const getHighScore = (mode: GameMode) =>
    highScores.find(h => h.mode === mode)?.score ?? 0;

  return (
    <div className="min-h-screen bg-surface-900 flex flex-col items-center justify-start px-4 py-10 md:py-16 overflow-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <div className="text-6xl mb-4 animate-float" role="img" aria-label="Globe">🌍</div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-brand-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
          GeoSprint
        </h1>
        <p className="mt-3 text-white/50 text-base md:text-lg max-w-md mx-auto">
          Race against the clock to identify countries, capitals, and flags across the world.
        </p>
      </motion.div>

      {/* Continent filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8 w-full max-w-2xl"
      >
        <p className="text-xs uppercase tracking-widest text-white/40 mb-3 text-center font-semibold">
          Focus Region
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {CONTINENTS.map(continent => (
            <button
              key={continent}
              onClick={() => setSelectedContinent(continent)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                selectedContinent === continent
                  ? 'bg-brand-500 border-brand-400 text-white shadow-glow'
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
              }`}
            >
              {continent}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Mode cards */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl mb-10"
      >
        {MODES.map(mode => {
          const best = getHighScore(mode.id);
          return (
            <motion.button
              key={mode.id}
              variants={itemAnim}
              onClick={() => startGame(mode.id, selectedContinent)}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${mode.gradient} backdrop-blur-sm p-6 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-lg hover:border-brand-400/40 active:scale-[0.98]`}
              style={{ perspective: '1000px' }}
              aria-label={`Start ${mode.label} mode`}
            >
              <div className="text-4xl mb-3 group-hover:animate-bounce">{mode.icon}</div>
              <h3 className="text-lg font-bold text-white mb-1">{mode.label}</h3>
              <p className="text-sm text-white/50 leading-snug">{mode.desc}</p>
              {best > 0 && (
                <div className="mt-3 flex items-center gap-1 text-xs text-brand-300 font-semibold">
                  <span>🏆</span>
                  <span>Best: {best.toLocaleString()}</span>
                </div>
              )}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-brand-300 font-bold">
                PLAY →
              </div>
              {/* Shimmer overlay */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
            </motion.button>
          );
        })}
      </motion.div>

      {/* Stats row */}
      {highScores.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-2xl glass-panel p-4 rounded-2xl"
        >
          <p className="text-xs uppercase tracking-widest text-white/40 mb-3 font-semibold">Your Best Scores</p>
          <div className="flex flex-wrap gap-4">
            {highScores.map(hs => {
              const mode = MODES.find(m => m.id === hs.mode);
              return (
                <div key={hs.mode} className="flex items-center gap-2">
                  <span>{mode?.icon}</span>
                  <span className="text-sm font-medium text-white">{mode?.label}</span>
                  <span className="text-sm font-bold text-brand-300">{hs.score.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <p className="mt-8 text-xs text-white/20 text-center">
        {CONTINENTS.length - 1} continents · 64 countries · 4 game modes
      </p>
    </div>
  );
}
