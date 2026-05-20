/* ============================================
   INTRO SCREEN — Cinematic opening with 
   typing effect, glowing heart, and dramatic
   "Start Our Journey" button
   ============================================ */
import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import TypewriterText from '../components/ui/TypewriterText';
import AnimatedButton from '../components/ui/AnimatedButton';
import { useAudio } from '../components/audio/AudioManager';
import { birthdayPerson } from '../data/memories';

const IntroScreen = ({ onStart }) => {
  const [showSubtext, setShowSubtext] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const { handleFirstInteraction, playSFX } = useAudio();

  const handleTitleComplete = useCallback(() => {
    setTimeout(() => setShowSubtext(true), 400);
  }, []);

  const handleSubtextComplete = useCallback(() => {
    setTimeout(() => setShowButton(true), 600);
  }, []);

  const handleStart = () => {
    handleFirstInteraction();
    playSFX('whoosh');
    setIsExiting(true);
    setTimeout(() => onStart(), 1200);
  };

  return (
    <motion.div
      className="fixed inset-0 z-30 flex flex-col items-center justify-center px-6"
      animate={isExiting ? { opacity: 0, scale: 1.2 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      {/* Dramatic light burst on exit */}
      {isExiting && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.8, 0], scale: [0, 3, 5] }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-50 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(248,193,216,0.4) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 50% 40%, rgba(155, 110, 240, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 60%, rgba(248, 193, 216, 0.08) 0%, transparent 40%)
          `,
        }}
      />

      {/* Animated Heart */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 1.2, 1],
          opacity: 1,
        }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="mb-6 relative"
      >
        <motion.span
          animate={{
            scale: [1, 1.15, 1, 1.15, 1],
            filter: [
              'drop-shadow(0 0 10px rgba(255,77,109,0.3))',
              'drop-shadow(0 0 25px rgba(255,77,109,0.6))',
              'drop-shadow(0 0 10px rgba(255,77,109,0.3))',
              'drop-shadow(0 0 25px rgba(255,77,109,0.6))',
              'drop-shadow(0 0 10px rgba(255,77,109,0.3))',
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-6xl sm:text-7xl block"
        >
          ❤️
        </motion.span>

        {/* Orbiting sparkles */}
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            animate={{
              rotate: 360,
              scale: [0.8, 1.2, 0.8],
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              rotate: { duration: 4 + i, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 },
              opacity: { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 },
            }}
            className="absolute text-xs sm:text-sm"
            style={{
              top: '50%',
              left: '50%',
              transformOrigin: `${30 + i * 8}px center`,
            }}
          >
            ✨
          </motion.span>
        ))}
      </motion.div>

      {/* Main title — Typewriter */}
      <div className="text-center mb-4">
        <TypewriterText
          text={`Happy Birthday ${birthdayPerson.petName} ❤️`}
          speed={70}
          delay={800}
          onComplete={handleTitleComplete}
          glowColor="pink"
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
          tag="h1"
          showCursor={false}
        />
      </div>

      {/* Subtitle */}
      {showSubtext && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <TypewriterText
            text="A journey through our most beautiful memories..."
            speed={40}
            className="text-base sm:text-lg md:text-xl text-white/50"
            tag="p"
            glowColor="purple"
            onComplete={handleSubtextComplete}
            showCursor={false}
          />
        </motion.div>
      )}

      {/* Start Button */}
      {showButton && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <AnimatedButton
            variant="heartbeat"
            heartbeat
            size="lg"
            onClick={handleStart}
            ariaLabel="Start the birthday journey"
          >
            ✨ Start Our Journey ✨
          </AnimatedButton>
        </motion.div>
      )}

      {/* Bottom hint */}
      {showButton && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 2 }}
          className="absolute bottom-8 text-xs text-white/30 tracking-widest uppercase"
        >
          Click to begin our love story
        </motion.p>
      )}
    </motion.div>
  );
};

export default IntroScreen;
