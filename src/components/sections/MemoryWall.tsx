"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { memoryWall } from "@/content/content";
import { cn } from "@/lib/utils";
import { HiddenHeart } from "@/components/HiddenHeart";

function seededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function MemoryWall() {
  const [open, setOpen] = useState<number | null>(null);

  const layout = useMemo(
    () =>
      memoryWall.map((_, i) => {
        const rand = seededRandom(i * 97 + 13);
        return {
          rotate: (rand() - 0.5) * 16,
          marginTop: i % 3 === 0 ? 28 : i % 4 === 0 ? -12 : 6,
          deco: rand() > 0.5 ? "tape" : "clip",
        };
      }),
    []
  );

  return (
    <section className="section-screen bg-ink !min-h-fit py-24">
      <HiddenHeart id="memory-wall" className="bottom-8 left-6" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="A wall of everything we've been." />
      </h2>
      <p className="text-cream/50 font-body text-sm mb-14 tracking-wide">Hover a memory. Tap to open it.</p>

      <div className="flex flex-wrap justify-center gap-x-3 gap-y-8 max-w-6xl px-2">
        {memoryWall.map((card, i) => (
          <motion.div
            key={i}
            style={{ marginTop: layout[i].marginTop, rotate: layout[i].rotate }}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
            whileHover={{ rotate: 0, scale: 1.08, zIndex: 20 }}
            onClick={() => setOpen(i)}
            className="relative bg-cream p-2 pb-6 shadow-xl shadow-black/40 cursor-pointer w-[38vw] sm:w-[180px] md:w-[200px]"
          >
            {layout[i].deco === "tape" ? (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-cream/70 border border-white/40 rotate-[-3deg] shadow-sm" />
            ) : (
              <div className="absolute -top-3 left-4 w-4 h-8 border-2 border-cream/80 rounded-t-full rotate-[8deg]" style={{ borderBottomColor: "transparent" }} />
            )}
            <PhotoFrame src={card.photo} alt={card.caption} className="aspect-[4/5]" rounded={false} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6"
          >
            <button onClick={() => setOpen(null)} className="absolute top-6 right-6 text-cream/70 hover:text-cream" aria-label="Close">
              <X className="w-7 h-7" />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full"
            >
              <PhotoFrame src={memoryWall[open].photo} alt={memoryWall[open].caption} className="w-full aspect-[4/5] shadow-2xl" />
              <p className="font-hand text-2xl text-roseGold text-center mt-5">{memoryWall[open].caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
