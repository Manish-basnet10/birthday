/* ============================================
   TYPEWRITER TEXT — Character-by-character
   typing effect with cursor blink
   ============================================ */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import theme from '../../config/theme';

const TypewriterText = ({
  text,
  speed = theme.timing.typewriterSpeed,
  delay = 0,
  className = '',
  onComplete,
  glowColor = 'pink',
  showCursor = true,
  tag: Tag = 'span',
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const delayTimeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.substring(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, started, onComplete]);

  if (!started) return null;

  const glowClasses = {
    pink: 'text-glow-pink',
    gold: 'text-glow-gold',
    purple: 'text-glow-purple',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="inline"
    >
      <Tag className={`${glowClasses[glowColor] || ''} ${className}`}>
        {displayText}
      </Tag>
      {showCursor && !isComplete && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
          className="inline-block ml-0.5 text-soft-pink"
        >
          |
        </motion.span>
      )}
    </motion.div>
  );
};

export default TypewriterText;
