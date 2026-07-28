"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SplitReveal } from "@/components/SectionHeading";
import { loveStartDate, momName } from "@/content/content";
import { HiddenHeart } from "@/components/HiddenHeart";

function useElapsed(startDate: string) {
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const start = new Date(startDate).getTime();
    function update() {
      const diff = Math.max(0, Date.now() - start);
      setElapsed({
        days: Math.floor(diff / 86400000),
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor(diff / 60000),
        seconds: Math.floor(diff / 1000),
      });
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [startDate]);

  return elapsed;
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <motion.span
        key={value}
        initial={{ opacity: 0.4, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="font-display text-4xl sm:text-5xl md:text-6xl text-roseGold tabular-nums text-glow"
      >
        {value.toLocaleString()}
      </motion.span>
      <span className="font-body text-xs md:text-sm tracking-[0.25em] uppercase text-cream/50 mt-2">{label}</span>
    </div>
  );
}

export function LoveCounter() {
  const { days, hours, minutes, seconds } = useElapsed(loveStartDate);

  return (
    <section className="section-screen bg-ink">
      <HiddenHeart id="love-counter" className="top-10 right-10" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="You have loved me for" />
      </h2>
      <p className="font-hand text-xl text-roseGold/70 mb-14">…and I've loved you for every second of it, {momName}.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
        <Stat label="Days" value={days} />
        <Stat label="Hours" value={hours} />
        <Stat label="Minutes" value={minutes} />
        <Stat label="Seconds" value={seconds} />
      </div>
    </section>
  );
}
