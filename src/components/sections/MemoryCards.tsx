"use client";
import { useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { X } from "lucide-react";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { memoryCards, type MemoryCard } from "@/content/content";
import { useGyroTilt } from "@/hooks/useGyroTilt";
import { cn } from "@/lib/utils";
import { HiddenHeart } from "@/components/HiddenHeart";

function TiltCard({
  card,
  index,
  gyro,
  onOpen,
}: {
  card: MemoryCard;
  index: number;
  gyro: { x: number; y: number; enabled: boolean };
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  const gyroRotateX = gyro.enabled ? gyro.x * -10 : 0;
  const gyroRotateY = gyro.enabled ? gyro.y * 10 : 0;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onOpen}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
      style={{
        rotateX: gyro.enabled ? gyroRotateX : rotateX,
        rotateY: gyro.enabled ? gyroRotateY : rotateY,
        transformPerspective: 900,
      }}
      className="animate-float cursor-pointer"
      whileHover={{ scale: 1.04 }}
    >
      <div className="rounded-2xl overflow-hidden shadow-xl shadow-black/40 border border-roseGold/15">
        <PhotoFrame src={card.photo} alt={card.caption} className="aspect-[4/5]" rounded={false} />
      </div>
    </motion.div>
  );
}

export function MemoryCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const gyro = useGyroTilt();

  return (
    <section className="section-screen bg-ink !min-h-fit py-24">
      <HiddenHeart id="memory-cards" className="top-8 right-6" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="Little moments, kept forever." />
      </h2>
      <p className="text-cream/50 font-body text-sm mb-14 tracking-wide">Tap any memory to open it</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl w-full">
        {memoryCards.map((card, i) => (
          <TiltCard key={i} card={card} index={i} gyro={gyro} onOpen={() => setOpenIndex(i)} />
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenIndex(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6"
          >
            <motion.button
              onClick={() => setOpenIndex(null)}
              className="absolute top-6 right-6 text-cream/70 hover:text-cream"
              aria-label="Close"
            >
              <X className="w-7 h-7" />
            </motion.button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full"
            >
              <PhotoFrame
                src={memoryCards[openIndex].photo}
                alt={memoryCards[openIndex].caption}
                className="w-full aspect-[4/5] shadow-2xl"
              />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-hand text-2xl text-roseGold text-center mt-5"
              >
                {memoryCards[openIndex].caption}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
