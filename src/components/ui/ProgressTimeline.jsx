/* ============================================
   PROGRESS TIMELINE — 10-dot progress bar
   with animated glow on active dot
   ============================================ */
import { motion } from 'framer-motion';

const ProgressTimeline = ({ current, total = 10 }) => {
  return (
    <div
      className="flex items-center justify-center gap-2 sm:gap-3 py-4"
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`Memory ${current + 1} of ${total}`}
    >
      {Array.from({ length: total }, (_, i) => {
        const isActive = i === current;
        const isPast = i < current;

        return (
          <div key={i} className="flex items-center">
            <motion.div
              animate={{
                scale: isActive ? 1.4 : 1,
                backgroundColor: isActive
                  ? '#f8c1d8'
                  : isPast
                    ? 'rgba(248, 193, 216, 0.5)'
                    : 'rgba(255, 255, 255, 0.15)',
                boxShadow: isActive
                  ? '0 0 12px rgba(248, 193, 216, 0.6), 0 0 24px rgba(248, 193, 216, 0.3)'
                  : 'none',
              }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
            />
            {/* Connecting line */}
            {i < total - 1 && (
              <motion.div
                animate={{
                  backgroundColor: isPast
                    ? 'rgba(248, 193, 216, 0.3)'
                    : 'rgba(255, 255, 255, 0.08)',
                }}
                transition={{ duration: 0.4 }}
                className="w-3 sm:w-5 h-px mx-0.5"
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProgressTimeline;
