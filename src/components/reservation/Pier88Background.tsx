'use client';

import React, { useEffect, useRef } from 'react';

export function Pier88Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Wave parameters
    let step = 0;
    const lines = [
      { color: 'rgba(56, 189, 248, 0.04)', speed: 0.008, amplitude: 35, wavelength: 0.002, yOffset: 0.65 },
      { color: 'rgba(212, 175, 55, 0.05)', speed: 0.012, amplitude: 25, wavelength: 0.003, yOffset: 0.72 },
      { color: 'rgba(14, 165, 233, 0.03)', speed: 0.006, amplitude: 45, wavelength: 0.0015, yOffset: 0.8 },
      { color: 'rgba(251, 191, 36, 0.03)', speed: 0.01, amplitude: 20, wavelength: 0.0025, yOffset: 0.88 },
    ];

    // Floating gold/sea salt ambient particles
    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedY: Math.random() * -0.4 - 0.1,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.4 + 0.1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw floating sparkles
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.fill();
      });

      // Draw luxury undulating coastal waves
      step += 1;
      lines.forEach((line) => {
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 15) {
          const y =
            height * line.yOffset +
            Math.sin(x * line.wavelength + step * line.speed) * line.amplitude +
            Math.cos(x * 0.001 + step * 0.005) * 15;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = line.color;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030a10]">
      {/* Dynamic ambient radial glows */}
      <div 
        className="absolute -top-40 left-1/4 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-amber-500/10 via-sky-500/5 to-transparent blur-[140px] animate-pulse-glow" 
      />
      <div 
        className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-cyan-600/10 via-indigo-900/10 to-transparent blur-[160px] animate-pulse-glow" 
        style={{ animationDelay: '2s' }}
      />
      <div 
        className="absolute -bottom-20 left-1/3 w-[800px] h-[500px] rounded-full bg-gradient-to-t from-sky-950/20 via-amber-900/10 to-transparent blur-[150px]" 
      />

      {/* Coastal wave canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />

      {/* Subtle fine film grain texture */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
