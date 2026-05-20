/* ============================================
   FIREFLIES — Small glowing dots with random
   organic movement and pulsing glow
   ============================================ */
import { useEffect, useRef } from 'react';

const Fireflies = ({ count = 25 }) => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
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

    const isMobile = width < 768;
    const flyCount = isMobile ? Math.floor(count * 0.5) : count;

    const fireflies = Array.from({ length: flyCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
      glowRadius: Math.random() * 8 + 4,
      pulseSpeed: Math.random() * 0.03 + 0.01,
      pulseOffset: Math.random() * Math.PI * 2,
      hue: 45 + Math.random() * 20, // warm golden
      changeTimer: 0,
      changeInterval: Math.random() * 120 + 60,
    }));

    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      fireflies.forEach((f) => {
        // Random direction changes
        f.changeTimer++;
        if (f.changeTimer >= f.changeInterval) {
          f.vx = (Math.random() - 0.5) * 0.6;
          f.vy = (Math.random() - 0.5) * 0.6;
          f.changeTimer = 0;
          f.changeInterval = Math.random() * 120 + 60;
        }

        f.x += f.vx;
        f.y += f.vy;

        // Wrap around
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;
        if (f.y < -10) f.y = height + 10;
        if (f.y > height + 10) f.y = -10;

        const pulse = Math.sin(time * f.pulseSpeed + f.pulseOffset);
        const opacity = 0.3 + pulse * 0.4;
        const glow = f.glowRadius * (0.8 + pulse * 0.4);

        // Outer glow
        const gradient = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glow);
        gradient.addColorStop(0, `hsla(${f.hue}, 90%, 70%, ${opacity * 0.5})`);
        gradient.addColorStop(0.5, `hsla(${f.hue}, 90%, 70%, ${opacity * 0.15})`);
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(f.x - glow, f.y - glow, glow * 2, glow * 2);

        // Core
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${f.hue}, 90%, 85%, ${opacity})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default Fireflies;
