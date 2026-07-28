"use client";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import { useMusic } from "@/components/MusicContext";
import { SplitReveal } from "@/components/SectionHeading";
import { music } from "@/content/content";

export function MusicMoment() {
  const { playing, available, toggle } = useMusic();

  return (
    <section className="section-screen bg-ink">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-10 text-cream text-glow">
        <SplitReveal text={music.title} />
      </h2>

      <button
        onClick={toggle}
        disabled={!available}
        className="relative w-28 h-28 md:w-32 md:h-32 rounded-full glass-warm flex items-center justify-center group disabled:opacity-50"
        aria-label="Play our song"
      >
        <motion.div
          animate={playing ? { scale: [1, 1.15, 1] } : { scale: 1 }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="absolute inset-0 rounded-full border border-roseGold/40"
        />
        {playing ? <Pause className="w-9 h-9 text-roseGold" /> : <Play className="w-9 h-9 text-roseGold ml-1" />}
      </button>

      <p className="font-body text-xs md:text-sm text-cream/40 mt-6 tracking-wide">
        {available ? "Tap to play" : "Add /public/audio/song.mp3 to enable"}
      </p>

      <div className="flex items-end gap-1.5 h-16 mt-10">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.span
            key={i}
            className="w-1.5 rounded-full bg-gradient-to-t from-roseGold to-warmGold"
            animate={
              playing
                ? { height: [`${10 + (i % 5) * 8}%`, `${40 + (i % 7) * 8}%`, `${10 + (i % 5) * 8}%`] }
                : { height: "10%" }
            }
            transition={{ duration: 1 + (i % 4) * 0.15, repeat: Infinity, delay: i * 0.05 }}
          />
        ))}
      </div>
    </section>
  );
}
