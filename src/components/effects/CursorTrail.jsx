/* ============================================
   CURSOR TRAIL — Romantic sparkle/heart trail
   that follows the mouse cursor
   ============================================ */
import { useEffect, useRef } from 'react';

const CursorTrail = () => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: -100, y: -100 });
  const prevMouseRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Don't run on mobile/touch devices
    if ('ontouchstart' in window) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e) => {
      prevMouseRef.current = { ...mouseRef.current };
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouse);

    const createParticle = (x, y) => {
      const isHeart = Math.random() > 0.7;
      return {
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5 - 0.5,
        size: Math.random() * 3 + 1,
        life: 1,
        decay: Math.random() * 0.02 + 0.015,
        isHeart,
        hue: isHeart ? 340 : 45 + Math.random() * 30,
        rotation: Math.random() * Math.PI * 2,
      };
    };

    let frameCount = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      frameCount++;

      // Spawn particles on mouse move
      const dx = mouseRef.current.x - prevMouseRef.current.x;
      const dy = mouseRef.current.y - prevMouseRef.current.y;
      const moved = Math.sqrt(dx * dx + dy * dy);

      if (moved > 2 && frameCount % 2 === 0) {
        particlesRef.current.push(createParticle(mouseRef.current.x, mouseRef.current.y));
      }

      // Update & draw
      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        p.vy -= 0.01; // slight upward drift

        if (p.life <= 0) return false;

        ctx.save();
        ctx.globalAlpha = p.life * 0.7;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.isHeart) {
          // Draw tiny heart
          const s = p.size * p.life;
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.3);
          ctx.bezierCurveTo(-s * 0.5, -s, -s, -s * 0.3, 0, s * 0.5);
          ctx.moveTo(0, -s * 0.3);
          ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.3, 0, s * 0.5);
          ctx.fillStyle = `hsla(${p.hue}, 80%, 75%, 1)`;
          ctx.fill();
        } else {
          // Draw sparkle
          ctx.beginPath();
          ctx.arc(0, 0, p.size * p.life, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 80%, 85%, 1)`;
          ctx.fill();

          // Sparkle glow
          ctx.beginPath();
          ctx.arc(0, 0, p.size * p.life * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 80%, 85%, 0.15)`;
          ctx.fill();
        }

        ctx.restore();
        return true;
      });

      // Cap particles
      if (particlesRef.current.length > 80) {
        particlesRef.current = particlesRef.current.slice(-60);
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default CursorTrail;
