"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { SplitReveal } from "@/components/SectionHeading";
import { finalMessage } from "@/content/content";
import { cn } from "@/lib/utils";

function seededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fireflies = Array.from({ length: 14 }).map((_, i) => {
  const rand = seededRandom(i * 31 + 11);
  return { left: rand() * 100, top: rand() * 80, delay: rand() * 4, duration: 5 + rand() * 5 };
});

export function FinalSection() {
  const [lanternStarted, setLanternStarted] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [shootingStar, setShootingStar] = useState(0);
  const lastMoonTap = useRef(0);

  useEffect(() => {
    if (!lanternStarted) return;
    const t = setTimeout(() => setFadeOut(true), 6500);
    return () => clearTimeout(t);
  }, [lanternStarted]);

  function handleMoonTap() {
    const now = Date.now();
    if (now - lastMoonTap.current < 400) {
      setShootingStar((s) => s + 1);
    }
    lastMoonTap.current = now;
  }

  function replay() {
    setFadeOut(false);
    setLanternStarted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="section-screen bg-gradient-to-b from-[#05050a] to-ink !min-h-[110vh] overflow-hidden">
      {/* stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 60 }).map((_, i) => {
          const rand = seededRandom(i * 17 + 5);
          return (
            <div
              key={i}
              className="absolute rounded-full bg-cream animate-twinkle"
              style={{
                left: `${rand() * 100}%`,
                top: `${rand() * 70}%`,
                width: `${1 + rand() * 2}px`,
                height: `${1 + rand() * 2}px`,
                animationDelay: `${rand() * 3}s`,
              }}
            />
          );
        })}
      </div>

      {/* fireflies */}
      {fireflies.map((f, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-warmGold shadow-[0_0_8px_2px_rgba(207,161,92,0.8)]"
          style={{ left: `${f.left}%`, top: `${f.top}%` }}
          animate={{ x: [0, 20, -10, 0], y: [0, -15, 10, 0], opacity: [0.2, 1, 0.3, 0.2] }}
          transition={{ duration: f.duration, delay: f.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* shooting star */}
      <AnimatePresence>
        {shootingStar > 0 && (
          <motion.div
            key={shootingStar}
            initial={{ x: "-10%", y: "0%", opacity: 1 }}
            animate={{ x: "110%", y: "60%", opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeIn" }}
            className="absolute top-[8%] left-0 w-16 h-[2px] bg-gradient-to-r from-transparent via-cream to-transparent"
          />
        )}
      </AnimatePresence>

      {/* moon */}
      <motion.button
        onClick={handleMoonTap}
        onViewportEnter={() => setTimeout(() => setLanternStarted(true), 2500)}
        className="absolute top-[8%] right-[12%] w-16 h-16 md:w-20 md:h-20 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 35%, #FFF8F3, #E6B8A2 70%)",
          boxShadow: "0 0 60px 10px rgba(230,184,162,0.35)",
        }}
        aria-label="Moon"
      />

      <div className="relative z-10 text-center px-4">
        {finalMessage.lines.map((line, i) => (
          <h2 key={i} className="font-display italic font-light text-2xl sm:text-3xl md:text-5xl leading-relaxed text-cream text-glow">
            <SplitReveal text={line} staggerDelay={0.07} />
          </h2>
        ))}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2, duration: 1.5 }}
          className="font-hand text-3xl md:text-4xl text-roseGold mt-8"
        >
          {finalMessage.signature}
        </motion.p>
      </div>

      {/* lantern */}
      {lanternStarted && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 animate-lantern">
          <div className="w-8 h-10 rounded-md bg-gradient-to-b from-warmGold to-roseGold shadow-[0_0_30px_10px_rgba(207,161,92,0.6)]" />
        </div>
      )}

      <AnimatePresence>
        {fadeOut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 3 }}
            className="fixed inset-0 z-[95] bg-black flex flex-col items-center justify-center gap-6"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1.5 }}
              className="font-hand text-2xl text-roseGold/80"
            >
              Thank you for being my mother.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1 }}
              onClick={replay}
              className="flex items-center gap-2 px-6 py-3 rounded-full glass-warm text-cream/80 hover:text-cream text-sm"
            >
              <RotateCcw className="w-4 h-4" /> Replay the journey
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
