"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SplitReveal } from "@/components/SectionHeading";
import { PhotoFrame } from "@/components/PhotoFrame";
import { polaroidRain } from "@/content/content";

function seededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function FallingPolaroid({ index }: { index: number }) {
  const [flipped, setFlipped] = useState(false);
  const card = polaroidRain[index];
  const rand = seededRandom(index * 71 + 3);
  const left = 6 + rand() * 82;
  const duration = 14 + rand() * 10;
  const delay = -rand() * duration;
  const swing = 6 + rand() * 8;

  return (
    <motion.div
      className="absolute top-0"
      style={{ left: `${left}%` }}
      initial={{ y: "-20vh" }}
      animate={{ y: "150vh" }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        animate={{ rotate: [-swing, swing, -swing] }}
        transition={{ duration: 4 + rand() * 2, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => setFlipped((f) => !f)}
        className="w-24 sm:w-32 cursor-pointer"
        style={{ perspective: 800 }}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full aspect-[4/5]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className="absolute inset-0 bg-cream p-1.5 pb-3 shadow-xl shadow-black/40"
            style={{ backfaceVisibility: "hidden" }}
          >
            <PhotoFrame src={card.photo} alt={card.caption} className="w-full h-full" rounded={false} />
          </div>
          <div
            className="absolute inset-0 bg-cream p-3 shadow-xl shadow-black/40 flex items-center justify-center"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <p className="font-hand text-[10px] sm:text-xs text-ink text-center leading-snug">{card.caption}</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function PolaroidRain() {
  return (
    <section className="section-screen bg-ink !min-h-[100vh] overflow-hidden">
      <h2 className="relative z-10 font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="Memories fall like rain." />
      </h2>
      <p className="relative z-10 text-cream/50 font-body text-sm mb-4 tracking-wide">Tap one to flip it over</p>

      <div className="absolute inset-0 overflow-hidden">
        {polaroidRain.map((_, i) => (
          <FallingPolaroid key={i} index={i} />
        ))}
      </div>
    </section>
  );
}
