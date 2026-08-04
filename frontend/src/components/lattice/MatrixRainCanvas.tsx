import React, { useEffect, useRef } from 'react';

interface MatrixRainCanvasProps {
  isExecuting: boolean;
}

export const MatrixRainCanvas: React.FC<MatrixRainCanvasProps> = ({ isExecuting }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isExecuting) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = (canvas.width = canvas.parentElement?.clientWidth || 240);
    const height = (canvas.height = canvas.parentElement?.clientHeight || 320);

    const chars = '01';
    // Smaller font size for significantly denser binary streams
    const fontSize = 8;
    const columns = Math.floor(width / fontSize);
    
    // Float array for smooth, slow falling motion
    const drops: number[] = Array.from({ length: columns }, () => Math.random() * -30);

    let animationFrameId: number;
    let lastTime = 0;
    const fps = 24; // Throttled FPS for graceful, slow cinematic matrix rain
    const frameInterval = 1000 / fps;

    const render = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(render);

      const delta = currentTime - lastTime;
      if (delta < frameInterval) return;
      lastTime = currentTime - (delta % frameInterval);

      // Light paper translucent wash matching website theme
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Alternate Indigo and Teal binary streams
        ctx.fillStyle = i % 2 === 0 ? '#2E3597' : '#0F7A80';
        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        // Slow falling speed increment
        drops[i] += 0.45;
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isExecuting]);

  if (!isExecuting) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full rounded-3xl pointer-events-none opacity-90 z-30 transition-opacity duration-300"
    />
  );
};
