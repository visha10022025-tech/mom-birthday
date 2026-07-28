"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { timeline } from "@/content/content";
import { cn } from "@/lib/utils";
import { HiddenHeart } from "@/components/HiddenHeart";

export function Timeline() {
  const [active, setActive] = useState<number>(0);

  return (
    <section className="section-screen bg-ink">
      <HiddenHeart id="timeline" className="top-8 left-6" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-4 text-cream text-glow">
        <SplitReveal text="Every year, another chapter." />
      </h2>
      <p className="text-cream/50 font-body text-sm mb-16 md:mb-20 tracking-wide">Tap a year to relive it</p>

      <div className="relative w-full max-w-5xl">
        {/* connecting line - desktop horizontal */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="hidden md:block absolute top-3 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-roseGold/20 via-roseGold to-warmGold/30"
        />
        {/* connecting line - mobile vertical */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="md:hidden absolute top-0 bottom-0 left-3 w-[2px] origin-top bg-gradient-to-b from-roseGold/20 via-roseGold to-warmGold/30"
        />

        <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-2 relative">
          {timeline.map((entry, i) => (
            <button
              key={entry.year}
              onClick={() => setActive(i)}
              className="relative flex md:flex-col items-center gap-4 md:gap-3 pl-10 md:pl-0 text-left md:text-center group"
            >
              <span
                className={cn(
                  "relative z-10 w-6 h-6 rounded-full border-2 flex-shrink-0 transition-all duration-300 -ml-10 md:ml-0",
                  active === i
                    ? "bg-roseGold border-roseGold shadow-[0_0_20px_rgba(230,184,162,0.8)] scale-125"
                    : "bg-ink border-roseGold/50 group-hover:border-roseGold"
                )}
              />
              <span
                className={cn(
                  "font-display text-lg md:text-xl transition-colors",
                  active === i ? "text-roseGold" : "text-cream/60 group-hover:text-cream"
                )}
              >
                {entry.year}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="mt-14 md:mt-20 glass rounded-3xl p-6 md:p-10 max-w-3xl w-full flex flex-col md:flex-row gap-6 md:gap-10 items-center"
        >
          <PhotoFrame
            src={timeline[active].photo}
            alt={timeline[active].title}
            className="w-full md:w-64 aspect-[4/3] flex-shrink-0"
          />
          <div className="text-center md:text-left">
            <p className="font-display text-2xl text-warmGold mb-1">{timeline[active].year}</p>
            <h3 className="font-display text-xl md:text-2xl text-cream mb-2">{timeline[active].title}</h3>
            <p className="font-body text-sm md:text-base text-cream/65 leading-relaxed">{timeline[active].description}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
