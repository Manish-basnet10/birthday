/* ============================================
   FLOATING MUSIC CONTROL — Glassmorphic 
   floating audio widget with play/pause,
   volume slider, and progress bar
   ============================================ */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from './AudioManager';

const FloatingMusicControl = () => {
  const { isPlaying, volume, progress, toggle, setVolume, hasInteracted } = useAudio();
  const [expanded, setExpanded] = useState(false);

  if (!hasInteracted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
      className="fixed bottom-6 right-6 z-[9990] flex flex-col items-end gap-2"
    >
      {/* Expanded Controls */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.3 }}
            className="glass-strong p-4 rounded-2xl mb-2 min-w-[180px]"
          >
            {/* Volume */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-white/60">🔈</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 
                  [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-soft-pink 
                  [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(248,193,216,0.5)]"
                aria-label="Volume control"
              />
              <span className="text-xs text-white/60">🔊</span>
            </div>

            {/* Progress */}
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${progress * 100}%`,
                  background: 'linear-gradient(90deg, #f8c1d8, #9b6ef0)',
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={() => {
          toggle();
          if (!expanded) setExpanded(true);
        }}
        onDoubleClick={() => setExpanded(!expanded)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full glass-strong flex items-center justify-center
          cursor-pointer shadow-[0_0_20px_rgba(248,193,216,0.2)] 
          hover:shadow-[0_0_30px_rgba(248,193,216,0.3)] transition-shadow duration-300"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title="Double-click to toggle controls"
      >
        <motion.span
          key={isPlaying ? 'pause' : 'play'}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="text-lg"
        >
          {isPlaying ? '⏸️' : '🎵'}
        </motion.span>
      </motion.button>
    </motion.div>
  );
};

export default FloatingMusicControl;
