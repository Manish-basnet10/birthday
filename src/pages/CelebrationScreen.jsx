/* ============================================
   CELEBRATION SCREEN — Grand finale with
   confetti, fireworks, heart rain, golden
   glow, and final love message
   ============================================ */
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useAudio } from '../components/audio/AudioManager';
import { proposalText } from '../data/memories';

const CelebrationScreen = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [showEndCredits, setShowEndCredits] = useState(false);
  const { crossfadeTo } = useAudio();
  const fireworksCanvasRef = useRef(null);
  const fireworksAnimRef = useRef(null);

  /* — Confetti burst sequence — */
  const fireConfetti = useCallback(() => {
    const colors = ['#f8c1d8', '#ff9ec8', '#ff4d6d', '#9b6ef0', '#c026d3', '#ffd700', '#e8b4a3'];

    // Center burst
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors,
      shapes: ['circle', 'square'],
    });

    // Side bursts
    setTimeout(() => {
      confetti({ particleCount: 60, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors });
      confetti({ particleCount: 60, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors });
    }, 300);

    // Heart shapes
    setTimeout(() => {
      const heart = confetti.shapeFromText({ text: '❤️', scalar: 2 });
      confetti({
        shapes: [heart],
        particleCount: 30,
        spread: 100,
        origin: { y: 0.5 },
        scalar: 2,
      });
    }, 600);

    // Repeated bursts
    let count = 0;
    const interval = setInterval(() => {
      count++;
      if (count > 5) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        colors,
      });
    }, 800);
  }, []);

  /* — Fireworks canvas — */
  useEffect(() => {
    const canvas = fireworksCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const fireworks = [];
    const particles = [];

    class Firework {
      constructor() {
        this.x = Math.random() * width;
        this.y = height;
        this.targetY = Math.random() * height * 0.4 + 50;
        this.speed = 3 + Math.random() * 3;
        this.hue = Math.random() * 60 + 320; // pink/purple range
        this.done = false;
      }
      update() {
        this.y -= this.speed;
        if (this.y <= this.targetY) {
          this.explode();
          this.done = true;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, 0.8)`;
        ctx.fill();
        // Trail
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + 15);
        ctx.strokeStyle = `hsla(${this.hue}, 80%, 70%, 0.3)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      explode() {
        const count = 30 + Math.random() * 30;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 / count) * i;
          const speed = 1 + Math.random() * 3;
          particles.push({
            x: this.x,
            y: this.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            decay: 0.01 + Math.random() * 0.015,
            hue: this.hue + (Math.random() - 0.5) * 30,
            size: 1 + Math.random() * 2,
          });
        }
      }
    }

    let frameCount = 0;
    const animate = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      frameCount++;

      // Spawn fireworks
      if (frameCount % 40 === 0 && frameCount < 400) {
        fireworks.push(new Firework());
      }

      // Update fireworks
      for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].update();
        fireworks[i].draw();
        if (fireworks[i].done) fireworks.splice(i, 1);
      }

      // Update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // gravity
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.life})`;
        ctx.fill();
      }

      fireworksAnimRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (fireworksAnimRef.current) cancelAnimationFrame(fireworksAnimRef.current);
    };
  }, []);

  /* — Sequence timing — */
  useEffect(() => {
    // Switch to celebration music
    crossfadeTo('celebration');

    // Fire confetti immediately
    fireConfetti();

    // Show message
    setTimeout(() => setShowMessage(true), 1500);
    setTimeout(() => setShowFinal(true), 4000);
    setTimeout(() => setShowEndCredits(true), 7000);

    // More confetti waves
    setTimeout(() => fireConfetti(), 3000);
    setTimeout(() => fireConfetti(), 6000);
  }, [crossfadeTo, fireConfetti]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Golden flash */}
      <motion.div
        initial={{ opacity: 0.8 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="absolute inset-0 z-40 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,215,0,0.4) 0%, transparent 70%)',
        }}
      />

      {/* Screen flash */}
      <motion.div
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 z-50 bg-white pointer-events-none"
      />

      {/* Fireworks canvas */}
      <canvas
        ref={fireworksCanvasRef}
        className="absolute inset-0 z-10 pointer-events-none"
      />

      {/* Dramatic background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%, rgba(255, 215, 0, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 30% 30%, rgba(248, 193, 216, 0.12) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 70%, rgba(155, 110, 240, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Heart rain */}
      <div className="absolute inset-0 z-[5] pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }, (_, i) => (
          <motion.span
            key={i}
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400),
              y: -50,
              opacity: 0,
            }}
            animate={{
              y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 50,
              opacity: [0, 0.7, 0.7, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              delay: Math.random() * 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute text-xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            {i % 3 === 0 ? '❤️' : i % 3 === 1 ? '💕' : '✨'}
          </motion.span>
        ))}
      </div>

      {/* Messages */}
      <div className="relative z-20 text-center px-6">
        {showMessage && (
          <motion.h1
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-glow-pink"
            style={{ fontFamily: "'Dancing Script', cursive", color: '#f8c1d8' }}
          >
            {proposalText.yesResponse.line1}
          </motion.h1>
        )}

        {showFinal && (
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl sm:text-3xl md:text-4xl mb-4 text-glow-gold"
            style={{ fontFamily: "'Playfair Display', serif", color: '#ffd700' }}
          >
            {proposalText.yesResponse.line2}
          </motion.h2>
        )}

        {showEndCredits && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <p
              className="text-lg sm:text-xl text-white/50 mb-8"
              style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}
            >
              {proposalText.yesResponse.line3}
            </p>

            {/* Final decorative hearts */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-4xl"
            >
              💕 ❤️ 💕
            </motion.div>

            {/* Made with love note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.2 }}
              transition={{ delay: 3, duration: 2 }}
              className="mt-12 text-xs text-white/15 tracking-widest uppercase"
            >
              Made with endless love, just for you ✨
            </motion.p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default CelebrationScreen;
