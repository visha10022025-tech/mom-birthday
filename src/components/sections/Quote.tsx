"use client";
import { motion } from "framer-motion";
import { SplitReveal } from "@/components/SectionHeading";
import { openingQuote } from "@/content/content";

export function Quote() {
  return (
    <section className="section-screen bg-ink overflow-hidden">
      <motion.div
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.15 }}
        viewport={{ once: false }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0 -z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(230,184,162,0.14), transparent 55%), radial-gradient(circle at 20% 80%, rgba(245,217,217,0.08), transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-4xl text-center px-2">
        {openingQuote.lines.map((line, i) =>
          line === "" ? (
            <div key={i} className="h-3 md:h-5" />
          ) : (
            <h2
              key={i}
              className="font-display italic font-light text-3xl sm:text-4xl md:text-6xl leading-[1.3] text-cream text-glow"
            >
              <SplitReveal text={line} staggerDelay={0.06} />
            </h2>
          )
        )}
      </div>
    </section>
  );
}
