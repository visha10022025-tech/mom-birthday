"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { collagePhotos as placeholderPhotos, type MemoryCard } from "@/content/content";

export function Collage({ photos }: { photos?: MemoryCard[] }) {
  const collagePhotos = photos && photos.length > 0 ? photos : placeholderPhotos;
  const [open, setOpen] = useState<number | null>(null);

  function show(delta: number) {
    setOpen((cur) => {
      if (cur === null) return cur;
      return (cur + delta + collagePhotos.length) % collagePhotos.length;
    });
  }

  return (
    <section className="section-screen bg-ink !min-h-fit py-24">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-3 text-cream text-glow">
        <SplitReveal text="Every moment, all at once." />
      </h2>
      <p className="text-cream/50 font-body text-sm mb-14 tracking-wide">
        {collagePhotos.length} photos, {collagePhotos.length} reasons to smile — tap any to open it
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 max-w-6xl w-full">
        {collagePhotos.map((card, i) => (
          <motion.button
            key={i}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 10) * 0.05 }}
            whileHover={{ scale: 1.04 }}
            className="group"
          >
            <div className="rounded-xl overflow-hidden border border-roseGold/15 shadow-lg shadow-black/30">
              <PhotoFrame
                src={card.photo}
                alt={card.caption}
                className="aspect-square"
                imgClassName="transition-transform duration-500 group-hover:scale-110"
                rounded={false}
                sizes="(max-width: 768px) 45vw, 20vw"
              />
            </div>
          </motion.button>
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
            <button
              onClick={() => setOpen(null)}
              className="absolute top-6 right-6 text-cream/70 hover:text-cream"
              aria-label="Close"
            >
              <X className="w-7 h-7" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                show(-1);
              }}
              className="absolute left-3 md:left-8 text-cream/60 hover:text-cream p-2"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-7 h-7 md:w-9 md:h-9" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                show(1);
              }}
              className="absolute right-3 md:right-8 text-cream/60 hover:text-cream p-2"
              aria-label="Next photo"
            >
              <ChevronRight className="w-7 h-7 md:w-9 md:h-9" />
            </button>

            <motion.div
              key={open}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full"
            >
              <PhotoFrame
                src={collagePhotos[open].photo}
                alt={collagePhotos[open].caption}
                className="w-full aspect-square shadow-2xl"
              />
              <p className="font-hand text-2xl text-roseGold text-center mt-5">
                {collagePhotos[open].caption}
              </p>
              <p className="text-center text-cream/30 text-xs mt-2 font-body tracking-wide">
                {open + 1} / {collagePhotos.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
