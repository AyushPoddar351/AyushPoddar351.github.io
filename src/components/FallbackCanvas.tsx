import { useEffect, useRef } from 'react';
import { DESTINATIONS } from '../data/portfolio';
import type { DestinationId } from '../types/journey';

interface FallbackCanvasProps {
  activeDestination: DestinationId;
  reducedMotion: boolean;
}

/**
 * Lightweight 2D Canvas starfield + constellation fallback used when WebGL
 * is unavailable or a GPU context is lost.
 */
export function FallbackCanvas({ activeDestination, reducedMotion }: FallbackCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef<DestinationId>(activeDestination);
  activeRef.current = activeDestination;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const stars = Array.from({ length: 130 }, (_, i) => ({
      x: ((i * 73.13) % 100) / 100,
      y: ((i * 41.79) % 100) / 100,
      r: 0.6 + ((i * 19) % 10) * 0.14,
      a: 0.18 + ((i * 29) % 10) * 0.05,
      s: 0.2 + ((i * 13) % 7) * 0.08,
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.42,
        20,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72,
      );
      bg.addColorStop(0, activeRef.current === 'robotics' ? '#07202b' : '#091a34');
      bg.addColorStop(0.55, '#040a18');
      bg.addColorStop(1, '#02050c');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle horizon grid for robotics destination
      if (activeRef.current === 'robotics') {
        ctx.strokeStyle = 'rgba(20, 184, 166, 0.14)';
        ctx.lineWidth = 1;
        const horizonY = height * 0.52;
        for (let i = -8; i <= 8; i++) {
          ctx.beginPath();
          ctx.moveTo(width / 2 + i * 36, horizonY);
          ctx.lineTo(width / 2 + i * 160, height);
          ctx.stroke();
        }
        for (let j = 1; j <= 8; j++) {
          const y = horizonY + (j * j) * 5.2;
          if (y < height) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
          }
        }
      }

      // Constellation pathway
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.14)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      DESTINATIONS.forEach((d, idx) => {
        const px = (d.mapPos.x / 100) * width;
        const py = (d.mapPos.y / 100) * height;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      DESTINATIONS.forEach((d) => {
        const px = (d.mapPos.x / 100) * width;
        const py = (d.mapPos.y / 100) * height;
        const isActive = d.id === activeRef.current;
        if (isActive) {
          const g = ctx.createRadialGradient(px, py, 2, px, py, 56);
          g.addColorStop(0, 'rgba(34, 211, 238, 0.35)');
          g.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, 56, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isActive ? '#22d3ee' : 'rgba(148, 163, 184, 0.35)';
        ctx.beginPath();
        ctx.arc(px, py, isActive ? 4 : 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Stars
      const t = reducedMotion ? 0 : time * 0.001;
      for (const s of stars) {
        const x = s.x * width;
        const y = ((s.y * height + t * s.s * 8) % height + height) % height;
        const twinkle = reducedMotion ? s.a : s.a + Math.sin(t * s.s * 4 + s.x * 12) * 0.1;
        ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0.06, twinkle)})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw(0);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="spatial-layer"
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
