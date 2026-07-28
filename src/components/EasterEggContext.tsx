"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import { easterEggs } from "@/content/content";

const TOTAL_HEARTS = 10;

type EasterEggContextValue = {
  foundCount: number;
  totalHearts: number;
  registerHeart: (id: string) => void;
  isFound: (id: string) => boolean;
  showToast: (message: string) => void;
};

const EasterEggContext = createContext<EasterEggContextValue | null>(null);

export function useEasterEggs() {
  const ctx = useContext(EasterEggContext);
  if (!ctx) throw new Error("useEasterEggs must be used within EasterEggProvider");
  return ctx;
}

function fireConfettiBurst() {
  confetti({
    particleCount: 120,
    spread: 90,
    origin: { y: 0.6 },
    colors: ["#E6B8A2", "#CFA15C", "#F5D9D9", "#FFF8F3"],
  });
}

export function EasterEggProvider({ children }: { children: React.ReactNode }) {
  const [found, setFound] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const [surpriseOpen, setSurpriseOpen] = useState(false);
  const toastTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastShake = useRef(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bloom-hearts-found");
      if (saved) setFound(new Set(JSON.parse(saved)));
    } catch {}
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimeout.current) clearTimeout(toastTimeout.current);
    toastTimeout.current = setTimeout(() => setToast(null), 4000);
  }, []);

  const registerHeart = useCallback(
    (id: string) => {
      setFound((prev) => {
        if (prev.has(id)) return prev;
        const next = new Set(prev);
        next.add(id);
        try {
          localStorage.setItem("bloom-hearts-found", JSON.stringify(Array.from(next)));
        } catch {}
        if (next.size === TOTAL_HEARTS) {
          setSurpriseOpen(true);
          fireConfettiBurst();
        } else {
          showToast(`💗 Hidden heart found (${next.size}/${TOTAL_HEARTS})`);
        }
        return next;
      });
    },
    [showToast]
  );

  const isFound = useCallback((id: string) => found.has(id), [found]);

  // Shake detection
  useEffect(() => {
    function handleMotion(e: DeviceMotionEvent) {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;
      const magnitude = Math.sqrt((acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2);
      const now = Date.now();
      if (magnitude > 28 && now - lastShake.current > 2500) {
        lastShake.current = now;
        fireConfettiBurst();
        showToast("You shook it up! 🎉");
      }
    }
    window.addEventListener("devicemotion", handleMotion);
    return () => window.removeEventListener("devicemotion", handleMotion);
  }, [showToast]);

  // Swipe down at very top of page
  useEffect(() => {
    function onTouchStart(e: TouchEvent) {
      if (window.scrollY <= 2) {
        touchStartY.current = e.touches[0]?.clientY ?? null;
      } else {
        touchStartY.current = null;
      }
    }
    function onTouchMove(e: TouchEvent) {
      if (touchStartY.current == null) return;
      const dy = (e.touches[0]?.clientY ?? 0) - touchStartY.current;
      if (dy > 80 && window.scrollY <= 2) {
        showToast(easterEggs.swipeDownMessage);
        touchStartY.current = null;
      }
    }
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [showToast]);

  return (
    <EasterEggContext.Provider
      value={{ foundCount: found.size, totalHearts: TOTAL_HEARTS, registerHeart, isFound, showToast }}
    >
      {children}

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[90] glass-warm rounded-full px-5 py-2.5 text-sm font-body text-cream text-center max-w-[90vw]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {surpriseOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setSurpriseOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-warm rounded-3xl p-8 md:p-12 max-w-lg text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-hand text-3xl md:text-4xl text-roseGold mb-4">You found all 10 hearts 💗</p>
              <p className="font-body text-cream/80 leading-relaxed">{easterEggs.hiddenHeartsMessage}</p>
              <button
                onClick={() => setSurpriseOpen(false)}
                className="mt-6 px-6 py-2 rounded-full border border-roseGold/40 text-roseGold hover:bg-roseGold/10 transition-colors text-sm"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EasterEggContext.Provider>
  );
}
