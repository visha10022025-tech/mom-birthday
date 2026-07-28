"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { useTypewriter } from "@/hooks/useTypewriter";
import { letterContent } from "@/content/content";
import { HiddenHeart } from "@/components/HiddenHeart";

export function Letter() {
  const [opened, setOpened] = useState(false);
  const fullText = `${letterContent.intro}\n\n${letterContent.paragraphs.join("\n\n")}\n\n${letterContent.signature}`;
  const { output } = useTypewriter(fullText, opened, 16);

  return (
    <section className="section-screen bg-ink">
      <HiddenHeart id="letter" className="bottom-10 right-8" />
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            key="envelope"
            onClick={() => setOpened(true)}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative w-72 h-48 sm:w-80 sm:h-52 group"
            aria-label="Open the letter"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cream to-softPink rounded-md shadow-2xl shadow-black/50" />
            <div
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-br from-roseGold/80 to-warmGold/70 origin-top transition-transform duration-500 group-hover:-translate-y-1"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Heart className="w-9 h-9 text-warmGold drop-shadow-lg" fill="#CFA15C" strokeWidth={0.5} />
            </motion.div>
            <p className="absolute -bottom-10 inset-x-0 text-center font-hand text-xl text-cream/70">Tap to open</p>
          </motion.button>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-xl w-full bg-cream text-ink rounded-sm shadow-2xl shadow-black/60 p-8 md:p-12"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(0,0,0,0.03), transparent 40%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.03), transparent 40%)",
            }}
          >
            <p className="font-hand text-xl md:text-2xl leading-relaxed whitespace-pre-line min-h-[240px]">
              {output}
              <span className="inline-block w-[2px] h-5 bg-ink/50 align-middle animate-pulse ml-0.5" />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
