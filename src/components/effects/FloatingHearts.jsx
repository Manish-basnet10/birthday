/* ============================================
   FLOATING HEARTS — Gentle floating heart 
   particles across the screen
   ============================================ */
import { useEffect, useRef } from 'react';

const FloatingHearts = ({ count = 12, speed = 0.5 }) => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const heartsRef = useRef([]);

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
    const heartCount = isMobile ? Math.floor(count * 0.5) : count;

    // Initialize hearts
    const createHeart = () => ({
      x: Math.random() * width,
      y: height + Math.random() * 100,
      size: Math.random() * 12 + 6,
      speedY: (Math.random() * 0.8 + 0.3) * speed,
      speedX: (Math.random() - 0.5) * 0.3,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      opacity: Math.random() * 0.4 + 0.15,
      hue: Math.random() > 0.5 ? 340 : 330, // pink/rose variation
      scale: 1,
      wobbleOffset: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.02 + 0.01,
    });

    heartsRef.current = Array.from({ length: heartCount }, createHeart);

    const drawHeart = (ctx, x, y, size, rotation, opacity, hue) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(size / 15, size / 15);
      ctx.globalAlpha = opacity;

      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.bezierCurveTo(-7, -15, -15, -5, 0, 8);
      ctx.moveTo(0, -5);
      ctx.bezierCurveTo(7, -15, 15, -5, 0, 8);

      ctx.fillStyle = `hsla(${hue}, 80%, 75%, 1)`;
      ctx.fill();

      // Inner glow
      ctx.shadowColor = `hsla(${hue}, 80%, 75%, 0.5)`;
      ctx.shadowBlur = 8;
      ctx.fill();

      ctx.restore();
    };

    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      heartsRef.current.forEach((heart) => {
        heart.y -= heart.speedY;
        heart.x += heart.speedX + Math.sin(time * heart.wobbleSpeed * 60 + heart.wobbleOffset) * 0.3;
        heart.rotation += heart.rotationSpeed;

        // Reset when off screen
        if (heart.y < -30) {
          heart.y = height + 20;
          heart.x = Math.random() * width;
          heart.opacity = Math.random() * 0.4 + 0.15;
        }

        drawHeart(ctx, heart.x, heart.y, heart.size, heart.rotation, heart.opacity, heart.hue);
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [count, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[2] pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default FloatingHearts;
