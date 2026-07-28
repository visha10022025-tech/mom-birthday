"use client";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpawn = useRef(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const container = containerRef.current;
    if (!container) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    function spawnHeart(x: number, y: number) {
      const el = document.createElement("div");
      el.textContent = "❤";
      el.style.position = "absolute";
      el.style.left = x + "px";
      el.style.top = y + "px";
      el.style.fontSize = 10 + Math.random() * 10 + "px";
      el.style.color = "#E6B8A2";
      el.style.opacity = "0.85";
      el.style.transform = "translate(-50%,-50%) scale(0.8)";
      el.style.transition = "transform 1.1s ease-out, opacity 1.1s ease-out";
      el.style.willChange = "transform, opacity";
      container?.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translate(-50%, -${60 + Math.random() * 40}px) scale(1.1)`;
        el.style.opacity = "0";
      });
      setTimeout(() => el.remove(), 1200);
    }

    function spawnButterflies(x: number, y: number) {
      const count = 3;
      for (let i = 0; i < count; i++) {
        const el = document.createElement("div");
        el.textContent = "🦋";
        el.style.position = "absolute";
        el.style.left = x + "px";
        el.style.top = y + "px";
        el.style.fontSize = "18px";
        el.style.opacity = "0.95";
        el.style.transform = "translate(-50%,-50%)";
        el.style.transition = "transform 1.8s cubic-bezier(.2,.7,.3,1), opacity 1.8s ease-out";
        container?.appendChild(el);
        const dx = (Math.random() - 0.5) * 160;
        const dy = -120 - Math.random() * 120;
        requestAnimationFrame(() => {
          el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${(Math.random() - 0.5) * 60}deg)`;
          el.style.opacity = "0";
        });
        setTimeout(() => el.remove(), 1900);
      }
    }

    function handleMove(e: MouseEvent) {
      const now = performance.now();
      if (now - lastSpawn.current < 90) return;
      lastSpawn.current = now;
      spawnHeart(e.clientX, e.clientY);
    }

    function handleClick(e: MouseEvent) {
      spawnButterflies(e.clientX, e.clientY);
    }

    function handleTouch(e: TouchEvent) {
      const t = e.touches[0];
      if (!t) return;
      spawnHeart(t.clientX, t.clientY);
    }

    if (isTouch) {
      window.addEventListener("touchstart", handleTouch, { passive: true });
    } else {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("click", handleClick);
    }

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("touchstart", handleTouch);
    };
  }, [reduced]);

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true" />;
}
