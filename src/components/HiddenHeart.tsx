"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEasterEggs } from "./EasterEggContext";
import { cn } from "@/lib/utils";

export function HiddenHeart({ id, className }: { id: string; className?: string }) {
  const { registerHeart, isFound } = useEasterEggs();
  const found = isFound(id);

  return (
    <motion.button
      aria-label="hidden heart"
      onClick={() => registerHeart(id)}
      whileTap={{ scale: 1.4 }}
      className={cn(
        "absolute z-20 flex items-center justify-center",
        found ? "opacity-70" : "opacity-[0.08] hover:opacity-40",
        "transition-opacity duration-500",
        className
      )}
    >
      <Heart className="w-5 h-5 text-roseGold" fill={found ? "#E6B8A2" : "none"} strokeWidth={1.2} />
    </motion.button>
  );
}
