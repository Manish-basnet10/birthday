/* ============================================
   MEMORY JOURNEY — 10 unique memory cards
   with cinematic transitions, swipe gestures,
   and keyboard navigation
   ============================================ */
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import ProgressTimeline from '../components/ui/ProgressTimeline';
import AnimatedButton from '../components/ui/AnimatedButton';
import { useAudio } from '../components/audio/AudioManager';
import { memories } from '../data/memories';

/* Different transition styles for variety */
const transitions = [
  { // Slide right
    initial: { x: 300, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -300, opacity: 0 },
  },
  { // Fade + scale
    initial: { scale: 0.85, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 1.15, opacity: 0 },
  },
  { // Slide up
    initial: { y: 200, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -200, opacity: 0 },
  },
  { // Blur fade
    initial: { opacity: 0, filter: 'blur(20px)' },
    animate: { opacity: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, filter: 'blur(20px)' },
  },
  { // Rotate in
    initial: { rotateY: 90, opacity: 0 },
    animate: { rotateY: 0, opacity: 1 },
    exit: { rotateY: -90, opacity: 0 },
  },
];

const getTransition = (index, direction) => {
  const t = transitions[index % transitions.length];
  if (direction === -1) {
    // Reverse for going backwards
    return {
      initial: t.exit,
      animate: t.animate,
      exit: t.initial,
    };
  }
  return t;
};

const MemoryCard = ({ memory, isActive }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 10,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    };
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="w-full max-w-lg mx-auto px-2 sm:px-4 flex flex-col justify-center"
    >
      <GlassCard accent={memory.accent} className="p-0 flex flex-col max-h-[65vh] sm:max-h-[75vh]">
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 flex flex-col">
          {/* Emoji badge */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="text-2xl sm:text-3xl mb-3 sm:mb-4 text-center shrink-0"
          >
            {memory.emoji}
          </motion.div>

          {/* Photo */}
          <div className="relative rounded-2xl overflow-hidden mb-4 sm:mb-6 aspect-video sm:aspect-[4/3] bg-white/5 shrink-0">
            {!imageError ? (
              <motion.img
                src={memory.image}
                alt={memory.title}
                loading="lazy"
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                initial={{ scale: 1.1 }}
                animate={{ scale: imageLoaded ? 1 : 1.1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover"
                style={{
                  opacity: imageLoaded ? 1 : 0,
                  transition: 'opacity 0.5s ease',
                }}
              />
            ) : (
              /* Fallback when image not found */
              <div className="w-full h-full flex flex-col items-center justify-center text-white/20">
                <span className="text-4xl sm:text-5xl mb-2 sm:mb-3">📸</span>
                <p className="text-xs sm:text-sm">Add your photo here</p>
                <p className="text-[10px] sm:text-xs mt-1 text-white/10 break-all px-4 text-center">{memory.image}</p>
              </div>
            )}

            {/* Photo overlay glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, rgba(10,6,24,0.4) 0%, transparent 50%)',
              }}
            />

            {/* Floating mini hearts around photo */}
            {isActive && (
              <>
                {[...Array(4)].map((_, i) => (
                  <motion.span
                    key={i}
                    animate={{
                      y: [0, -20, 0],
                      x: [0, (i % 2 === 0 ? 5 : -5), 0],
                      opacity: [0.3, 0.8, 0.3],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      delay: i * 0.7,
                      ease: 'easeInOut',
                    }}
                    className="absolute text-xs"
                    style={{
                      top: `${15 + i * 20}%`,
                      [i % 2 === 0 ? 'left' : 'right']: '-8px',
                    }}
                  >
                    {i % 2 === 0 ? '💕' : '✨'}
                  </motion.span>
                ))}
              </>
            )}
          </div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl sm:text-3xl text-center mb-2 sm:mb-4 text-glow-pink shrink-0"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            {memory.title}
          </motion.h2>

          {/* Message */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xs sm:text-base text-white/60 text-center leading-relaxed"
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
          >
            {memory.message}
          </motion.p>
        </div>
      </GlassCard>
    </div>
  );
};

const MemoryJourney = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const { playSFX } = useAudio();
  const touchStartRef = useRef(null);

  const goNext = useCallback(() => {
    if (currentIndex >= memories.length - 1) {
      playSFX('whoosh');
      onComplete();
      return;
    }
    setDirection(1);
    playSFX('whoosh');
    setCurrentIndex((prev) => prev + 1);
    localStorage.setItem('birthday-progress', (currentIndex + 1).toString());
  }, [currentIndex, onComplete, playSFX]);

  const goPrev = useCallback(() => {
    if (currentIndex <= 0) return;
    setDirection(-1);
    playSFX('whoosh');
    setCurrentIndex((prev) => prev - 1);
  }, [currentIndex, playSFX]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  // Touch/swipe gestures
  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const diff = touchStartRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartRef.current = null;
  };

  // Load saved progress
  useEffect(() => {
    const saved = localStorage.getItem('birthday-progress');
    if (saved) {
      const idx = parseInt(saved, 10);
      if (idx > 0 && idx < memories.length) {
        setCurrentIndex(idx);
      }
    }
  }, []);

  const trans = getTransition(currentIndex, direction);
  const isLast = currentIndex === memories.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-30 flex flex-col"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Progress Timeline */}
      <div className="flex-shrink-0 pt-4 sm:pt-6 px-4">
        <ProgressTimeline current={currentIndex} total={memories.length} />
      </div>

      {/* Card area */}
      <div className="flex-1 flex items-center justify-center overflow-hidden py-4">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            initial={trans.initial}
            animate={trans.animate}
            exit={trans.exit}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="w-full"
          >
            <MemoryCard memory={memories[currentIndex]} isActive={true} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex-shrink-0 flex items-center justify-center gap-4 pt-2 pb-6 sm:pb-10 px-4">
        {currentIndex > 0 && (
          <AnimatedButton
            variant="ghost"
            size="md"
            onClick={goPrev}
            ariaLabel="Previous memory"
          >
            ← Previous
          </AnimatedButton>
        )}

        <AnimatedButton
          variant={isLast ? 'heartbeat' : 'secondary'}
          heartbeat={isLast}
          size="md"
          onClick={goNext}
          ariaLabel={isLast ? 'Continue to the special moment' : 'Next memory'}
        >
          {isLast ? '💕 Continue to Something Special...' : 'Next →'}
        </AnimatedButton>
      </div>

      {/* Keyboard hint (desktop) */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ delay: 3 }}
        className="hidden sm:block absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-white/20 tracking-widest"
      >
        Use arrow keys or swipe to navigate
      </motion.p>
    </motion.div>
  );
};

export default MemoryJourney;
