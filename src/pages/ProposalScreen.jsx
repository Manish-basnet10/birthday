/* ============================================
   PROPOSAL SCREEN — The emotional climax.
   Dramatic atmosphere, text reveal, YES/NO
   buttons with runaway NO behavior.
   ============================================ */
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../components/audio/AudioManager';
import { proposalText } from '../data/memories';

const ProposalScreen = ({ onYes }) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noRunCount, setNoRunCount] = useState(0);
  const [noMessage, setNoMessage] = useState('');
  const { crossfadeTo, playSFX } = useAudio();
  const containerRef = useRef(null);

  const noMessages = [
    "Haha, nice try! 😏",
    "You can't click me! 💨",
    "I'm too fast for you! 🏃",
    "Not happening! 😜",
    "Try the other button! 💕",
    "I'll keep running! 🏃‍♀️",
    "You know the answer! ❤️",
    "Still trying? 😂",
  ];

  // Crossfade to emotional track
  useEffect(() => {
    crossfadeTo('emotional');
  }, [crossfadeTo]);

  // Reveal lines one by one
  useEffect(() => {
    if (visibleLines < proposalText.preLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 2200);
      return () => clearTimeout(timer);
    } else {
      // Show question after all lines
      const timer = setTimeout(() => setShowQuestion(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  // Show buttons after question
  useEffect(() => {
    if (showQuestion) {
      const timer = setTimeout(() => setShowButtons(true), 1800);
      return () => clearTimeout(timer);
    }
  }, [showQuestion]);

  // NO button runaway logic
  const handleNoHover = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const maxX = rect.width - 120;
    const maxY = rect.height - 60;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setNoPosition({ x: newX, y: newY });
    setNoRunCount((prev) => prev + 1);
    setNoMessage(noMessages[noRunCount % noMessages.length]);
    playSFX('sparkle');
  }, [noRunCount, playSFX, noMessages]);

  const handleYes = () => {
    playSFX('confetti');
    onYes();
  };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="fixed inset-0 z-30 flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Dramatic background — deeper, more intense */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(76, 29, 149, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(168, 85, 247, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(248, 193, 216, 0.1) 0%, transparent 40%),
            linear-gradient(to bottom, rgba(10, 6, 24, 0.3), rgba(26, 15, 46, 0.5))
          `,
        }}
      />

      {/* Aurora shimmer */}
      <motion.div
        animate={{
          opacity: [0.1, 0.25, 0.1],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-0 right-0 h-1/2 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(124, 58, 237, 0.12) 0%, transparent 100%)',
        }}
      />

      {/* Pre-lines */}
      <div className="max-w-2xl text-center mb-8 min-h-[200px] flex flex-col items-center justify-center">
        <AnimatePresence>
          {proposalText.preLines.slice(0, visibleLines).map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="text-base sm:text-lg md:text-xl text-white/60 mb-3"
              style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
            >
              {line}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      {/* The big question */}
      <AnimatePresence>
        {showQuestion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-10"
          >
            <motion.h2
              animate={{
                textShadow: [
                  '0 0 20px rgba(248,193,216,0.3)',
                  '0 0 40px rgba(248,193,216,0.5)',
                  '0 0 20px rgba(248,193,216,0.3)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-soft-pink"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              {proposalText.question}
            </motion.h2>

            {/* Decorative hearts */}
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-4 text-2xl"
            >
              💕 💕 💕
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buttons */}
      <AnimatePresence>
        {showButtons && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-6 relative"
          >
            {/* YES Button — Prominent, glowing, heartbeat */}
            <motion.button
              onClick={handleYes}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                scale: [1, 1.05, 1, 1.05, 1],
                boxShadow: [
                  '0 0 30px rgba(255,77,109,0.3), 0 0 60px rgba(255,77,109,0.15)',
                  '0 0 50px rgba(255,77,109,0.5), 0 0 100px rgba(255,77,109,0.25)',
                  '0 0 30px rgba(255,77,109,0.3), 0 0 60px rgba(255,77,109,0.15)',
                  '0 0 50px rgba(255,77,109,0.5), 0 0 100px rgba(255,77,109,0.25)',
                  '0 0 30px rgba(255,77,109,0.3), 0 0 60px rgba(255,77,109,0.15)',
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="px-14 py-5 text-xl font-bold rounded-2xl cursor-pointer border-none outline-none text-white relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #ff4d6d 0%, #f8c1d8 50%, #ff9ec8 100%)',
              }}
              aria-label="Yes, I will be yours forever"
            >
              {/* Magnetic shimmer */}
              <motion.div
                className="absolute inset-0"
                animate={{
                  background: [
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="relative z-10">YES ❤️</span>
            </motion.button>

            {/* NO Button — Runaway! */}
            <motion.button
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              animate={{
                x: noPosition.x,
                y: noPosition.y,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="px-8 py-3 text-sm rounded-xl cursor-pointer border border-white/10 
                bg-white/5 text-white/40 hover:text-white/60 transition-colors"
              aria-label="No (just kidding, try to click it!)"
            >
              No 💔
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Runaway message */}
      <AnimatePresence>
        {noMessage && (
          <motion.p
            key={noRunCount}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 text-sm text-white/40 italic"
          >
            {noMessage}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProposalScreen;
