"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic } from "lucide-react";
import { useMicBlow } from "@/hooks/useMicBlow";
import { fireConfettiCelebration, fireFireworks } from "@/lib/celebration";
import { SplitReveal } from "@/components/SectionHeading";
import { momName } from "@/content/content";
import { HiddenHeart } from "@/components/HiddenHeart";

const CANDLE_COUNT = 5;

export function Cake() {
  const [blownOut, setBlownOut] = useState(false);

  function handleBlow() {
    if (blownOut) return;
    setBlownOut(true);
    fireConfettiCelebration();
    fireFireworks();
  }

  const { start, listening, permissionDenied } = useMicBlow(handleBlow);

  return (
    <section className="section-screen bg-ink !min-h-[110vh]">
      <HiddenHeart id="cake" className="top-6 right-8" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-4 text-cream text-glow">
        <SplitReveal text="Make a wish." />
      </h2>

      <div className="relative flex flex-col items-center mt-6 mb-10">
        {/* Candles */}
        <div className="flex gap-4 mb-[-6px] z-10">
          {Array.from({ length: CANDLE_COUNT }).map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <AnimatePresence>
                {!blownOut && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.4 }}
                    className="w-1.5 h-3 rounded-full mb-0.5"
                    style={{
                      background: "radial-gradient(circle, #fff5d6 0%, #ffb347 50%, transparent 80%)",
                      filter: "blur(0.3px)",
                    }}
                  >
                    <motion.div
                      animate={{ scaleY: [1, 1.15, 0.95, 1], scaleX: [1, 0.9, 1.05, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="w-full h-full rounded-full"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              {blownOut && (
                <motion.div
                  initial={{ opacity: 0.8, y: 0 }}
                  animate={{ opacity: 0, y: -20 }}
                  transition={{ duration: 2 }}
                  className="w-2 h-4 rounded-full bg-cream/30 blur-sm mb-1"
                />
              )}
              <div className="w-1 h-8 bg-gradient-to-b from-roseGold to-warmGold rounded-sm" />
            </div>
          ))}
        </div>

        {/* Cake */}
        <motion.div
          animate={
            blownOut
              ? { boxShadow: ["0 0 40px rgba(230,184,162,0.3)", "0 0 90px rgba(230,184,162,0.7)", "0 0 40px rgba(230,184,162,0.3)"] }
              : {}
          }
          transition={{ duration: 2, repeat: blownOut ? Infinity : 0 }}
          className="relative z-0"
        >
          <div className="w-64 sm:w-72 h-14 rounded-t-3xl bg-gradient-to-b from-cream to-softPink shadow-inner" />
          <div className="w-72 sm:w-80 h-16 -mt-2 rounded-2xl bg-gradient-to-b from-roseGold to-[#d99f86] shadow-lg" />
          <div className="w-80 sm:w-96 h-20 -mt-2 rounded-2xl bg-gradient-to-b from-warmGold to-[#a97e3f] shadow-2xl shadow-black/40" />
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {!blownOut ? (
          <motion.div key="controls" exit={{ opacity: 0, y: -10 }} className="flex flex-col items-center gap-3">
            <button
              onClick={() => start()}
              className="flex items-center gap-2 px-7 py-3 rounded-full glass-warm text-cream hover:scale-105 transition-transform font-body text-sm tracking-wide"
            >
              <Mic className="w-4 h-4" />
              {listening ? "Listening… blow now" : "Blow the Candles"}
            </button>
            <button onClick={handleBlow} className="text-xs text-cream/40 hover:text-cream/70 underline underline-offset-4">
              {permissionDenied ? "Mic unavailable — tap here to blow instead" : "or tap here"}
            </button>
          </motion.div>
        ) : (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-hand text-3xl text-roseGold text-center"
          >
            Happy Birthday, {momName}! 🎂
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
