/* ============================================
   GLASS CARD — Reusable glassmorphic card
   with glow borders and inner reflections
   ============================================ */
import { motion } from 'framer-motion';

const accentColors = {
  pink: {
    border: 'rgba(248, 193, 216, 0.2)',
    glow: 'rgba(248, 193, 216, 0.15)',
    shadow: '0 0 30px rgba(248, 193, 216, 0.1)',
  },
  rose: {
    border: 'rgba(232, 180, 163, 0.2)',
    glow: 'rgba(232, 180, 163, 0.15)',
    shadow: '0 0 30px rgba(232, 180, 163, 0.1)',
  },
  purple: {
    border: 'rgba(155, 110, 240, 0.2)',
    glow: 'rgba(155, 110, 240, 0.15)',
    shadow: '0 0 30px rgba(155, 110, 240, 0.1)',
  },
  gold: {
    border: 'rgba(255, 215, 0, 0.15)',
    glow: 'rgba(255, 215, 0, 0.1)',
    shadow: '0 0 30px rgba(255, 215, 0, 0.08)',
  },
  blue: {
    border: 'rgba(100, 149, 237, 0.2)',
    glow: 'rgba(100, 149, 237, 0.15)',
    shadow: '0 0 30px rgba(100, 149, 237, 0.1)',
  },
};

const GlassCard = ({
  children,
  accent = 'pink',
  className = '',
  hover = true,
  onClick,
  style = {},
}) => {
  const colors = accentColors[accent] || accentColors.pink;

  return (
    <motion.div
      whileHover={hover ? { scale: 1.01, y: -2 } : {}}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl ${className}`}
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)`,
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        border: `1px solid ${colors.border}`,
        boxShadow: `${colors.shadow}, 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.08)`,
        ...style,
      }}
    >
      {/* Top reflection line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${colors.border}, transparent)`,
        }}
      />
      {/* Inner glow */}
      <div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${colors.glow}, transparent 50%)`,
        }}
      />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default GlassCard;
