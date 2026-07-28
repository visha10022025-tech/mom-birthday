"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SplitReveal({
  text,
  className,
  wordClassName,
  once = true,
  amount = 0.6,
  staggerDelay = 0.08,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  once?: boolean;
  amount?: number;
  staggerDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={cn("inline-block", className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.28em]">
          <motion.span
            className={cn("inline-block", wordClassName)}
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once, amount }}
            transition={{ duration: 0.8, delay: i * staggerDelay, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
