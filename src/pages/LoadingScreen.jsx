/* ============================================
   LOADING SCREEN — Romantic quote with 
   elegant progress bar, asset preloading
   ============================================ */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loadingQuotes } from '../data/memories';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 600);
          return 100;
        }
        return prev + Math.random() * 3 + 1;
      });
    }, 80);

    // Rotate quotes
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % loadingQuotes.length);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(quoteInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-deep-black"
    >
      {/* Background subtle gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(155, 110, 240, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Floating heart */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1, 1.15, 1],
          opacity: [0.6, 1, 0.6, 1, 0.6],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="text-5xl mb-8"
      >
        💕
      </motion.div>

      {/* Quote */}
      <div className="h-16 flex items-center justify-center px-6 max-w-lg">
        <AnimatePresence mode="wait">
          <motion.p
            key={quoteIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white/60 text-sm sm:text-base italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            "{loadingQuotes[quoteIndex]}"
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="mt-10 w-48 sm:w-64">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: 'linear-gradient(90deg, #9b6ef0, #f8c1d8, #ff9ec8)',
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <motion.p
          className="text-center mt-3 text-xs text-white/30 tracking-widest uppercase"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Preparing your journey...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
