"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { constellationPhotos } from "@/content/content";
import { HiddenHeart } from "@/components/HiddenHeart";

function heartPoint(t: number) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
  return { x, y };
}

export function Constellation() {
  const [open, setOpen] = useState<number | null>(null);

  const points = useMemo(() => {
    const n = constellationPhotos.length;
    return Array.from({ length: n }).map((_, i) => {
      const t = (i / n) * Math.PI * 2;
      const { x, y } = heartPoint(t);
      // viewBox 100x90, center heart
      return {
        x: 50 + x * 2.2,
        y: 45 - y * 2.2,
      };
    });
  }, []);

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + " Z";

  return (
    <section className="section-screen bg-ink !min-h-[120vh]">
      <HiddenHeart id="constellation" className="bottom-12 right-10" />
      <ParticleField petals={false} sparks density={1.4} />
      <h2 className="relative z-10 font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="Every star, a memory." />
      </h2>
      <p className="relative z-10 text-cream/50 font-body text-sm mb-10 tracking-wide">Tap a star to open it</p>

      <div className="relative z-10 w-full max-w-2xl aspect-[10/9]">
        <svg viewBox="0 0 100 90" className="w-full h-full overflow-visible">
          <motion.path
            d={pathD}
            fill="none"
            stroke="url(#heartGradient)"
            strokeWidth={0.3}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="heartGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E6B8A2" />
              <stop offset="100%" stopColor="#CFA15C" />
            </linearGradient>
          </defs>
          {points.map((p, i) => (
            <g key={i}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={1.6}
                fill="#FFF8F3"
                className="cursor-pointer"
                style={{ filter: "drop-shadow(0 0 3px #E6B8A2)" }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.8 }}
                onClick={() => setOpen(i)}
              />
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={3.2}
                fill="none"
                stroke="#E6B8A2"
                strokeWidth={0.15}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.15, 0.5, 0.15], scale: [1, 1.4, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.15 }}
              />
            </g>
          ))}
        </svg>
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
              className="max-w-md w-full"
            >
              <PhotoFrame src={constellationPhotos[open].photo} alt={constellationPhotos[open].caption} className="w-full aspect-square shadow-2xl" />
              <p className="font-hand text-2xl text-roseGold text-center mt-5">{constellationPhotos[open].caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
