"use client";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { childhoodMemory } from "@/content/content";

export function ChildhoodPolaroid() {
  return (
    <section className="section-screen bg-ink">
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 0.5, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8 }}
          className="mb-[-1.5rem] text-cream/50"
        >
          <Camera className="w-10 h-10" strokeWidth={1} />
        </motion.div>

        <motion.div
          initial={{ y: -140, opacity: 0, rotate: 6 }}
          whileInView={{ y: 0, opacity: 1, rotate: -4 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="bg-cream p-3 pb-14 rounded-sm shadow-2xl shadow-black/50 w-[78vw] max-w-[340px] sm:w-[320px]"
        >
          <div className="relative w-full aspect-square overflow-hidden bg-black">
            <PhotoFrame
              src={childhoodMemory.photo}
              alt="Childhood memory"
              className="absolute inset-0"
              rounded={false}
              imgClassName="polaroid-develop"
              priority
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.6, duration: 1 }}
          className="font-hand text-2xl md:text-3xl text-roseGold mt-8 text-center px-4"
        >
          <SplitReveal text={childhoodMemory.caption} staggerDelay={0.05} />
        </motion.p>
      </div>
    </section>
  );
}
