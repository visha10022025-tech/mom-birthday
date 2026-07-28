"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { music } from "@/content/content";

type MusicContextValue = {
  playing: boolean;
  available: boolean;
  toggle: () => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}

const TARGET_VOLUME = 0.45;

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const howlRef = useRef<Howl | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  // once the person deliberately pauses, stop trying to auto-start again
  const pausedByUser = useRef(false);

  useEffect(() => {
    // Browsers block sound until the page has been interacted with, so we
    // try to start immediately and — if that's refused — start on the very
    // first touch, click, key press or scroll instead.
    const unlockEvents = ["pointerdown", "touchstart", "keydown", "scroll", "click"];
    let cleanedUp = false;

    const removeUnlockListeners = () => {
      unlockEvents.forEach((e) => window.removeEventListener(e, tryStart));
    };

    function tryStart() {
      const howl = howlRef.current;
      if (!howl || cleanedUp || pausedByUser.current) return;
      if (howl.playing()) return;
      howl.play();
    }

    const howl = new Howl({
      src: [music.src],
      loop: true,
      volume: 0,
      html5: true,
      onloaderror: () => setAvailable(false),
      onplay: () => {
        setPlaying(true);
        removeUnlockListeners();
        // gentle fade-in so it never startles
        howl.fade(howl.volume(), TARGET_VOLUME, 2500);
      },
      onpause: () => setPlaying(false),
      onstop: () => setPlaying(false),
    });
    howlRef.current = howl;

    tryStart();
    unlockEvents.forEach((e) =>
      window.addEventListener(e, tryStart, { passive: true })
    );

    return () => {
      cleanedUp = true;
      removeUnlockListeners();
      howl.unload();
    };
  }, []);

  function toggle() {
    const howl = howlRef.current;
    if (!howl || !available) return;
    if (howl.playing()) {
      pausedByUser.current = true;
      howl.pause();
    } else {
      pausedByUser.current = false;
      howl.play();
    }
  }

  return (
    <MusicContext.Provider value={{ playing, available, toggle }}>
      {children}
    </MusicContext.Provider>
  );
}
