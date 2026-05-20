/* ============================================
   STARRY SKY — Canvas-based animated night sky
   Features: twinkling stars, shooting stars,
   parallax depth, slowly drifting nebula
   ============================================ */
import { useEffect, useRef, useCallback } from 'react';

const StarrySky = ({ intensity = 1 }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const starsRef = useRef([]);
  const shootingStarsRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const starCount = isMobile ? 100 : Math.floor(220 * intensity);

  const initStars = useCallback((width, height) => {
    const stars = [];
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.3,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        depth: Math.random() * 3 + 1, // parallax depth
        hue: Math.random() > 0.8 ? (Math.random() > 0.5 ? 340 : 240) : 0, // some colored stars
      });
    }
    starsRef.current = stars;
  }, [starCount]);

  const createShootingStar = useCallback((width, height) => {
    return {
      x: Math.random() * width,
      y: Math.random() * height * 0.4,
      length: Math.random() * 80 + 40,
      speed: Math.random() * 6 + 4,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      opacity: 1,
      life: 1,
    };
  }, []);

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
      if (starsRef.current.length === 0) initStars(width, height);
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    if (!isMobile) window.addEventListener('mousemove', handleMouse);

    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.016;

      // Draw nebula glow
      const gradient1 = ctx.createRadialGradient(
        width * 0.3, height * 0.4, 0,
        width * 0.3, height * 0.4, width * 0.4
      );
      gradient1.addColorStop(0, 'rgba(155, 110, 240, 0.03)');
      gradient1.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        width * 0.7, height * 0.6, 0,
        width * 0.7, height * 0.6, width * 0.35
      );
      gradient2.addColorStop(0, 'rgba(248, 193, 216, 0.025)');
      gradient2.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Mouse-based parallax offset
      const mx = (mouseRef.current.x - width / 2) / width;
      const my = (mouseRef.current.y - height / 2) / height;

      // Draw stars
      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed * 60 + star.twinkleOffset);
        const opacity = star.opacity * (0.5 + twinkle * 0.5);
        const px = star.x + mx * star.depth * 15;
        const py = star.y + my * star.depth * 15;

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        
        if (star.hue > 0) {
          ctx.fillStyle = `hsla(${star.hue}, 80%, 80%, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        }
        ctx.fill();

        // Star glow
        if (star.radius > 1.2) {
          ctx.beginPath();
          ctx.arc(px, py, star.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.08})`;
          ctx.fill();
        }
      });

      // Shooting stars
      if (Math.random() < 0.003) {
        shootingStarsRef.current.push(createShootingStar(width, height));
      }

      shootingStarsRef.current = shootingStarsRef.current.filter((s) => {
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.life -= 0.015;
        s.opacity = s.life;

        if (s.life <= 0) return false;

        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(
          s.x - Math.cos(s.angle) * s.length * s.opacity,
          s.y - Math.sin(s.angle) * s.length * s.opacity
        );
        const grad = ctx.createLinearGradient(
          s.x, s.y,
          s.x - Math.cos(s.angle) * s.length,
          s.y - Math.sin(s.angle) * s.length
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        return true;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    initStars(width, height);
    animate();

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
      if (!isMobile) window.removeEventListener('mousemove', handleMouse);
    };
  }, [initStars, createShootingStar, isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default StarrySky;
