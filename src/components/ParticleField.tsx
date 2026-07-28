"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

type Petal = {
  x: number; y: number; size: number; speed: number; drift: number; rot: number; rotSpeed: number; opacity: number;
};
type Spark = {
  x: number; y: number; size: number; speed: number; opacity: number; twinkle: number;
};

export function ParticleField({ petals = true, sparks = true, density = 1 }: { petals?: boolean; sparks?: boolean; density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = width < 768;
    const petalCount = petals ? Math.floor((isMobile ? 8 : 16) * density) : 0;
    const sparkCount = sparks ? Math.floor((isMobile ? 25 : 55) * density) : 0;

    const petalArr: Petal[] = Array.from({ length: petalCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 10,
      speed: 0.3 + Math.random() * 0.6,
      drift: Math.random() * 1.2 - 0.6,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      opacity: 0.35 + Math.random() * 0.4,
    }));

    const sparkArr: Spark[] = Array.from({ length: sparkCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 0.6 + Math.random() * 1.6,
      speed: 0.05 + Math.random() * 0.15,
      opacity: Math.random(),
      twinkle: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    let running = true;

    function drawPetal(p: Petal) {
      if (!ctx) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.opacity;
      const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
      grad.addColorStop(0, "#F5D9D9");
      grad.addColorStop(1, "#E6B8A2");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.55, p.size, Math.PI / 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      if (!ctx || !running) return;
      ctx.clearRect(0, 0, width, height);

      for (const s of sparkArr) {
        s.twinkle += 0.02;
        const alpha = 0.15 + Math.abs(Math.sin(s.twinkle)) * 0.55;
        ctx.beginPath();
        ctx.fillStyle = `rgba(230,184,162,${alpha})`;
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        s.y -= s.speed;
        if (s.y < -5) {
          s.y = height + 5;
          s.x = Math.random() * width;
        }
      }

      for (const p of petalArr) {
        drawPetal(p);
        p.y += p.speed;
        p.x += p.drift + Math.sin(p.y * 0.01) * 0.3;
        p.rot += p.rotSpeed;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
      }

      raf = requestAnimationFrame(tick);
    }

    if (!reduced) {
      raf = requestAnimationFrame(tick);
    } else {
      // draw a single static-ish frame for reduced motion
      tick();
      running = false;
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [petals, sparks, density, reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
