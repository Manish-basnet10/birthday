/* ============================================
   ANIMATED BUTTON — Glowing, pulsing buttons
   with hover effects and sound integration
   ============================================ */
import { motion } from 'framer-motion';
import { useAudio } from '../audio/AudioManager';

const variants = {
  primary: {
    bg: 'linear-gradient(135deg, #f8c1d8 0%, #ff9ec8 50%, #c026d3 100%)',
    shadow: '0 0 30px rgba(248, 193, 216, 0.4), 0 0 60px rgba(248, 193, 216, 0.15)',
    hoverShadow: '0 0 40px rgba(248, 193, 216, 0.6), 0 0 80px rgba(248, 193, 216, 0.25)',
    text: '#1a0f2e',
  },
  secondary: {
    bg: 'linear-gradient(135deg, rgba(155, 110, 240, 0.3), rgba(192, 38, 211, 0.3))',
    shadow: '0 0 20px rgba(155, 110, 240, 0.2)',
    hoverShadow: '0 0 30px rgba(155, 110, 240, 0.35)',
    text: '#ffffff',
  },
  ghost: {
    bg: 'rgba(255, 255, 255, 0.05)',
    shadow: 'none',
    hoverShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
    text: 'rgba(255, 255, 255, 0.8)',
  },
  heartbeat: {
    bg: 'linear-gradient(135deg, #ff4d6d 0%, #f8c1d8 50%, #ff9ec8 100%)',
    shadow: '0 0 30px rgba(255, 77, 109, 0.4), 0 0 60px rgba(255, 77, 109, 0.15)',
    hoverShadow: '0 0 50px rgba(255, 77, 109, 0.6), 0 0 100px rgba(255, 77, 109, 0.25)',
    text: '#ffffff',
  },
};

const AnimatedButton = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  heartbeat = false,
  disabled = false,
  ariaLabel,
  size = 'md',
}) => {
  const { playSFX } = useAudio();
  const style = variants[variant] || variants.primary;

  const sizeClasses = {
    sm: 'px-5 py-2.5 text-sm rounded-xl',
    md: 'px-8 py-3.5 text-base rounded-2xl',
    lg: 'px-12 py-5 text-lg rounded-2xl',
    xl: 'px-16 py-6 text-xl rounded-3xl',
  };

  const handleClick = (e) => {
    playSFX('sparkle');
    onClick?.(e);
  };

  const handleHover = () => {
    playSFX('sparkle');
  };

  return (
    <motion.button
      onClick={handleClick}
      onHoverStart={handleHover}
      disabled={disabled}
      whileHover={{ scale: 1.05, boxShadow: style.hoverShadow }}
      whileTap={{ scale: 0.97 }}
      animate={
        heartbeat
          ? {
              scale: [1, 1.05, 1, 1.05, 1],
              boxShadow: [style.shadow, style.hoverShadow, style.shadow, style.hoverShadow, style.shadow],
            }
          : {}
      }
      transition={
        heartbeat
          ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
          : { type: 'spring', stiffness: 300, damping: 15 }
      }
      className={`
        font-semibold tracking-wide cursor-pointer border-none outline-none
        transition-all duration-300 relative overflow-hidden
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${className}
      `}
      style={{
        background: style.bg,
        boxShadow: style.shadow,
        color: style.text,
        fontFamily: "'Inter', sans-serif",
      }}
      aria-label={ariaLabel}
    >
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite',
        }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default AnimatedButton;
