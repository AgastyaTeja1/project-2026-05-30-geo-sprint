import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { TIME_PER_QUESTION_MS } from '../utils/gameLogic';
import { useGameStore } from '../stores/gameStore';

interface TimerBarProps {
  onTimeout: () => void;
}

export default function TimerBar({ onTimeout }: TimerBarProps) {
  const { questionStartTime, showingResult } = useGameStore();
  const [progress, setProgress] = useState(100);
  const frameRef = useRef<number>(0);
  const timedOut = useRef(false);

  useEffect(() => {
    timedOut.current = false;

    const tick = () => {
      const elapsed = Date.now() - questionStartTime;
      const remaining = Math.max(0, 1 - elapsed / TIME_PER_QUESTION_MS);
      setProgress(remaining * 100);

      if (remaining <= 0 && !timedOut.current && !showingResult) {
        timedOut.current = true;
        onTimeout();
        return;
      }

      if (remaining > 0) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [questionStartTime, onTimeout, showingResult]);

  const color =
    progress > 50
      ? 'from-green-400 to-emerald-500'
      : progress > 25
        ? 'from-yellow-400 to-orange-400'
        : 'from-red-500 to-rose-600';

  return (
    <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden mb-4" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        className={`h-full bg-gradient-to-r ${color} rounded-full`}
        style={{ width: `${progress}%` }}
        transition={{ duration: 0 }}
      />
    </div>
  );
}
