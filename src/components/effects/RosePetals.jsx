/* ============================================
   ROSE PETALS — Gentle falling petals with
   rotation and natural sway motion
   ============================================ */
import { useEffect, useRef } from 'react';

const RosePetals = ({ count = 15 }) => {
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
    const petalCount = isMobile ? Math.floor(count * 0.5) : count;

    const createPetal = () => ({
      x: Math.random() * width,
      y: -20 - Math.random() * height,
      size: Math.random() * 8 + 4,
      speedY: Math.random() * 0.6 + 0.2,
      speedX: (Math.random() - 0.5) * 0.5,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      swayAmplitude: Math.random() * 30 + 10,
      swaySpeed: Math.random() * 0.015 + 0.005,
      swayOffset: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.3 + 0.1,
      hue: 340 + Math.random() * 20, // rose pink range
      lightness: 70 + Math.random() * 15,
    });

    const petals = Array.from({ length: petalCount }, createPetal);
    let time = 0;

    const drawPetal = (ctx, petal) => {
      ctx.save();
      ctx.translate(petal.x, petal.y);
      ctx.rotate(petal.rotation);
      ctx.globalAlpha = petal.opacity;

      // Petal shape
      ctx.beginPath();
      ctx.ellipse(0, 0, petal.size * 0.4, petal.size, 0, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${petal.hue}, 70%, ${petal.lightness}%, 1)`;
      ctx.fill();

      // Subtle center line
      ctx.beginPath();
      ctx.moveTo(0, -petal.size * 0.8);
      ctx.lineTo(0, petal.size * 0.8);
      ctx.strokeStyle = `hsla(${petal.hue}, 60%, ${petal.lightness - 10}%, 0.3)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      petals.forEach((petal) => {
        petal.y += petal.speedY;
        petal.x += petal.speedX + Math.sin(time * petal.swaySpeed * 60 + petal.swayOffset) * 0.4;
        petal.rotation += petal.rotationSpeed;

        if (petal.y > height + 30) {
          petal.y = -20;
          petal.x = Math.random() * width;
        }

        drawPetal(ctx, petal);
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

export default RosePetals;
