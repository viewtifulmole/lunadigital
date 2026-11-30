import { useEffect, useRef } from 'react';

export function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const symbols = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/=%';
    const fontSize = 15;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let columns = Math.floor(width / fontSize);

    interface Drop {
      x: number;
      y: number;
      speed: number;
    }

    const createDrops = (): Drop[] => {
      const cols = Math.floor(width / fontSize);
      return Array.from({ length: cols }, (_, i) => ({
        x: i * fontSize,
        y: Math.random() * -height,
        speed: Math.random() * 1.3 + 0.5,
      }));
    };

    let drops = createDrops();
    let frameId = 0;

    const render = () => {
      ctx.fillStyle = 'rgba(5, 9, 6, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(0, 230, 91, 0.35)';

      for (const drop of drops) {
        const char = symbols.charAt(Math.floor(Math.random() * symbols.length));
        ctx.fillText(char, drop.x, drop.y);
        drop.y += drop.speed;
        if (drop.y > height) {
          drop.y = -fontSize;
          drop.speed = Math.random() * 1.4 + 0.5;
        }
      }

      frameId = window.requestAnimationFrame(render);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      if (columns !== drops.length) {
        drops = createDrops();
      }
    };

    frameId = window.requestAnimationFrame(render);
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-20"
    />
  );
}
