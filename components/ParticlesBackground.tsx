"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number; // posição relativa (0–1), para sobreviver a resize
  y: number;
  r: number;
  vx: number; // px por segundo
  vy: number;
  o: number;
};

const FRAME_MS = 1000 / 30;

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const count = window.innerWidth < 768 ? 70 : 160;
    const stars: Star[] = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1 + 0.3,
      vx: (Math.random() - 0.5) * 10,
      vy: (Math.random() - 0.5) * 10,
      o: Math.random() * 0.4 + 0.1,
    }));

    let width = 0;
    let height = 0;
    let animId = 0;
    let last = 0;

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      for (const s of stars) {
        ctx.globalAlpha = s.o;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // O canvas tem o tamanho da tela, não da página: custo fixo por quadro.
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 2 || !width || !height) return;
      last = now;
      const dt = Math.min(elapsed, 100) / 1000;
      for (const s of stars) {
        s.x = (s.x + (s.vx * dt) / width + 1) % 1;
        s.y = (s.y + (s.vy * dt) / height + 1) % 1;
      }
      paint();
    };

    const sync = () => {
      cancelAnimationFrame(animId);
      if (!document.hidden && !reducedMotion.matches) {
        last = performance.now();
        animId = requestAnimationFrame(tick);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);
    resize();
    sync();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="stars" />;
}
