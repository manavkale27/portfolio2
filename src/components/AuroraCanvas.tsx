import { useEffect, useRef } from 'react';

/**
 * Ambient Noir & Crimson ICA Tactical Op-Art Canvas behind the Hero section.
 * Renders subtle red luminescence + concentric target-reticle rings & crosshair ticks.
 */
export function AuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let running = false;
    let frame = 0;

    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    const orbs = [
      { x: 0.36, y: 0.42, r: 0.48, vx: 0.00024, vy: 0.00018, color: 'rgba(239, 68, 68, 0.16)' },
      { x: 0.68, y: 0.44, r: 0.42, vx: -0.00018, vy: 0.00024, color: 'rgba(185, 28, 28, 0.12)' },
      { x: 0.5, y: 0.78, r: 0.46, vx: 0.00018, vy: -0.00018, color: 'rgba(255, 255, 255, 0.035)' },
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.clientWidth : window.innerWidth;
      height = canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (width > 0 && height > 0) {
        mouse.targetX = e.clientX / width;
        mouse.targetY = e.clientY / height;
      }
    };

    const render = () => {
      if (!running) return;
      frame++;

      mouse.x += (mouse.targetX - mouse.x) * 0.035;
      mouse.y += (mouse.targetY - mouse.y) * 0.035;

      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);
      const maxDim = Math.max(width, height);

      for (let i = 0; i < orbs.length; i++) {
        const orb = orbs[i];
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < 0.1 || orb.x > 0.9) orb.vx *= -1;
        if (orb.y < 0.1 || orb.y > 0.9) orb.vy *= -1;

        const px = (orb.x + (mouse.x - 0.5) * 0.05) * width;
        const py = (orb.y + (mouse.y - 0.5) * 0.05) * height;
        const radius = orb.r * minDim;

        const grad = ctx.createRadialGradient(px, py, 0, px, py, radius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Hitman ICA Concentric Target-Reticle Rings
      const cx = width * 0.5 + (mouse.x - 0.5) * 18;
      const cy = height * 0.48 + (mouse.y - 0.5) * 18;
      const baseR = (frame * 0.28) % 130;

      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        const ringR = baseR + i * 135;
        const alpha = Math.max(0, 0.055 - (ringR / (maxDim * 0.7)) * 0.05);
        if (alpha > 0.005) {
          ctx.strokeStyle = i % 2 === 0
            ? `rgba(239, 68, 68, ${alpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${(alpha * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (!running && !document.hidden) {
        running = true;
        rafId = window.requestAnimationFrame(render);
      }
    };

    const stop = () => {
      running = false;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    start();

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) start();
            else stop();
          }
        },
        { threshold: 0.02 }
      );
      observer.observe(canvas);
    }

    return () => {
      stop();
      observer?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
