"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import { SplitReveal } from "@/components/SectionHeading";
import { reasons } from "@/content/content";
import { HiddenHeart } from "@/components/HiddenHeart";

const SLOT_COUNT = 7;

function seededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const slotPositions = Array.from({ length: SLOT_COUNT }).map((_, i) => {
  const rand = seededRandom(i * 51 + 7);
  return {
    left: 8 + rand() * 78,
    top: 8 + rand() * 72,
    delay: rand() * 3,
    size: 120 + rand() * 50,
  };
});

export function Reasons() {
  const [slots, setSlots] = useState<(number | null)[]>(() =>
    Array.from({ length: SLOT_COUNT }).map((_, i) => i)
  );
  const [nextIndex, setNextIndex] = useState(SLOT_COUNT);
  const [revealed, setRevealed] = useState<number>(SLOT_COUNT);
  const [popping, setPopping] = useState<number | null>(null);

  function popSlot(slotIdx: number) {
    if (popping !== null) return;
    setPopping(slotIdx);
    confetti({
      particleCount: 18,
      spread: 50,
      startVelocity: 18,
      scalar: 0.6,
      ticks: 60,
      shapes: ["circle"],
      colors: ["#E6B8A2", "#F5D9D9"],
      origin: { x: (slotPositions[slotIdx].left + 6) / 100, y: (slotPositions[slotIdx].top + 6) / 100 },
    });
    setTimeout(() => {
      setSlots((prev) => {
        const next = [...prev];
        if (nextIndex < reasons.length) {
          next[slotIdx] = nextIndex;
          setNextIndex((n) => n + 1);
          setRevealed((r) => r + 1);
        } else {
          next[slotIdx] = null;
        }
        return next;
      });
      setPopping(null);
    }, 420);
  }

  const allDone = revealed >= reasons.length && slots.every((s) => s === null || s !== undefined);

  return (
    <section className="section-screen bg-ink !min-h-[130vh]">
      <HiddenHeart id="reasons" className="top-10 left-8" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2 text-cream text-glow">
        <SplitReveal text="20 reasons I love you" />
      </h2>
      <p className="text-cream/50 font-body text-sm mb-4 tracking-wide">
        {Math.min(revealed, reasons.length)}/{reasons.length} revealed — tap a bubble
      </p>

      <div className="relative w-full max-w-4xl h-[65vh] md:h-[70vh]">
        {slots.map((reasonIdx, slotIdx) => {
          const pos = slotPositions[slotIdx];
          if (reasonIdx === null) return null;
          return (
            <motion.button
              key={`${slotIdx}-${reasonIdx}`}
              onClick={() => popSlot(slotIdx)}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{
                opacity: popping === slotIdx ? 0 : 1,
                scale: popping === slotIdx ? 1.4 : 1,
              }}
              exit={{ opacity: 0, scale: 0 }}
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                width: pos.size,
                height: pos.size,
                animationDelay: `${pos.delay}s`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full glass-warm flex items-center justify-center p-4 text-center animate-floatSlow shadow-lg shadow-black/30 hover:scale-105 transition-transform"
            >
              <span className="font-hand text-base md:text-lg text-cream leading-snug">
                {reasons[reasonIdx]}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-2 mt-6"
          >
            <Heart className="w-8 h-8 text-roseGold" fill="#E6B8A2" />
            <p className="font-hand text-2xl text-roseGold">And a thousand more I haven't said.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
