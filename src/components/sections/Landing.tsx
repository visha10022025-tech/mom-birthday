"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Flower2, ChevronDown } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { PhotoFrame } from "@/components/PhotoFrame";
import { heroGreeting, easterEggs } from "@/content/content";

export function Landing() {
  const [phase, setPhase] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);
  const tapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 3400);
    const t3 = setTimeout(() => setPhase(3), 4600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  function handleTitleTap() {
    setTapCount((c) => {
      const next = c + 1;
      if (tapTimer.current) clearTimeout(tapTimer.current);
      tapTimer.current = setTimeout(() => setTapCount(0), 2500);
      if (next >= 5) {
        setSecretOpen(true);
        return 0;
      }
      return next;
    });
  }

  return (
    <section className="section-screen bg-ink text-center">
      <ParticleField density={1.2} />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {phase < 2 ? (
              <motion.div
                key="heart"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 90 }}
                transition={{ duration: 0.8 }}
                className="animate-heartbeat"
              >
                <Heart className="w-14 h-14 md:w-16 md:h-16 text-roseGold drop-shadow-[0_0_25px_rgba(230,184,162,0.6)]" fill="#E6B8A2" strokeWidth={0.5} />
              </motion.div>
            ) : (
              <motion.div
                key="flower"
                initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="animate-float"
              >
                <Flower2 className="w-14 h-14 md:w-16 md:h-16 text-roseGold drop-shadow-[0_0_25px_rgba(230,184,162,0.6)]" strokeWidth={1} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {phase >= 1 && (
            <motion.button
              onClick={handleTitleTap}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="cursor-default select-none"
              aria-label="Happy Birthday"
            >
              <h1 className="font-hand text-5xl sm:text-6xl md:text-8xl leading-tight text-cream text-glow">
                {heroGreeting.line1}
                <br />
                <span className="text-roseGold">{heroGreeting.line2}</span>{" "}
                <motion.span
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="inline-block"
                >
                  {heroGreeting.heart}
                </motion.span>
              </h1>
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase >= 1 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              transition={{ delay: 0.8, duration: 1.2 }}
              className="font-body text-xs md:text-sm tracking-[0.3em] uppercase text-cream/60"
            >
              A Lifetime in Bloom
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-cream/50"
          >
            <span className="text-[10px] tracking-[0.25em] uppercase">Scroll</span>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {secretOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSecretOpen(false)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-warm rounded-3xl p-6 max-w-sm text-center"
            >
              <p className="font-hand text-2xl text-roseGold mb-3">You found a secret 🤫</p>
              <PhotoFrame src={easterEggs.secretPhoto} alt="Secret childhood photo" className="w-full aspect-square mb-4" />
              <p className="font-body text-sm text-cream/70">{easterEggs.secretMessage}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
