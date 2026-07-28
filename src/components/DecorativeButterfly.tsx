"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function DecorativeButterfly({ className, message }: { className?: string; message: string }) {
  const [landed, setLanded] = useState(false);

  return (
    <div className={cn("absolute z-20", className)}>
      <motion.button
        onClick={() => setLanded((l) => !l)}
        animate={
          landed
            ? { x: 0, y: 0, rotate: 0 }
            : { x: [0, 14, -10, 6, 0], y: [0, -10, 6, -6, 0], rotate: [0, 8, -6, 4, 0] }
        }
        transition={{ duration: 5, repeat: landed ? 0 : Infinity, ease: "easeInOut" }}
        className="text-2xl leading-none select-none"
        aria-label="butterfly"
      >
        🦋
      </motion.button>
      <AnimatePresence>
        {landed && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-hand text-sm text-roseGold glass-warm rounded-full px-3 py-1"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
