"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flower, X } from "lucide-react";
import { SplitReveal } from "@/components/SectionHeading";
import { useEasterEggs } from "@/components/EasterEggContext";
import { gardenWishes } from "@/content/content";
import { easterEggs } from "@/content/content";
import { HiddenHeart } from "@/components/HiddenHeart";
import { DecorativeButterfly } from "@/components/DecorativeButterfly";

export function Garden() {
  const [open, setOpen] = useState<number | null>(null);
  const [butterflies, setButterflies] = useState<{ id: number; x: number }[]>([]);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressed = useRef(false);
  const { showToast } = useEasterEggs();

  function spawnButterflies(x: number) {
    const ids = Array.from({ length: 4 }).map(() => Math.random());
    setButterflies((prev) => [...prev, ...ids.map((id) => ({ id, x }))]);
    setTimeout(() => {
      setButterflies((prev) => prev.filter((b) => !ids.includes(b.id)));
    }, 2200);
  }

  function handlePressStart() {
    longPressed.current = false;
    pressTimer.current = setTimeout(() => {
      longPressed.current = true;
      try {
        const audio = new Audio(easterEggs.voiceNote);
        audio.play().catch(() => {});
      } catch {}
      showToast("🎤 Playing a hidden voice note…");
    }, 550);
  }
  function handlePressEnd(i: number, e: React.MouseEvent) {
    if (pressTimer.current) clearTimeout(pressTimer.current);
    if (!longPressed.current) {
      setOpen(i);
      spawnButterflies(e.clientX);
    }
  }

  return (
    <section className="section-screen bg-ink !min-h-[110vh] overflow-hidden">
      <HiddenHeart id="garden" className="top-10 left-10" />
      <DecorativeButterfly message="You make everything bloom." className="top-24 right-16" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="A garden of wishes." />
      </h2>
      <p className="text-cream/50 font-body text-sm mb-14 tracking-wide">Tap a flower to open it · hold one for a secret</p>

      <div className="flex flex-wrap justify-center gap-6 md:gap-10 max-w-4xl px-4">
        {gardenWishes.map((wish, i) => (
          <motion.button
            key={i}
            onMouseDown={handlePressStart}
            onMouseUp={(e) => handlePressEnd(i, e)}
            onTouchStart={handlePressStart}
            onTouchEnd={(e) => handlePressEnd(i, e as unknown as React.MouseEvent)}
            initial={{ scale: 0, rotate: -30, opacity: 0 }}
            whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: (i % 8) * 0.12, ease: "backOut" }}
            whileHover={{ scale: 1.15, rotate: 8 }}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full glass-warm flex items-center justify-center group-hover:shadow-[0_0_25px_rgba(230,184,162,0.5)] transition-shadow">
              <Flower className="w-8 h-8 md:w-9 md:h-9 text-roseGold animate-float" strokeWidth={1.2} />
            </div>
          </motion.button>
        ))}
      </div>

      {butterflies.map((b) => (
        <motion.div
          key={b.id}
          initial={{ opacity: 1, x: b.x, y: "70vh" }}
          animate={{ opacity: 0, y: "20vh", x: b.x + (Math.random() - 0.5) * 200 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="fixed top-0 left-0 text-xl pointer-events-none z-40"
        >
          🦋
        </motion.div>
      ))}

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <button onClick={() => setOpen(null)} className="absolute top-6 right-6 text-cream/70 hover:text-cream" aria-label="Close">
              <X className="w-7 h-7" />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-warm rounded-3xl p-8 md:p-10 max-w-sm text-center"
            >
              <Flower className="w-10 h-10 text-roseGold mx-auto mb-4" strokeWidth={1.2} />
              <p className="font-hand text-2xl md:text-3xl text-cream leading-snug">{gardenWishes[open].text}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
