"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Howl, Howler } from "howler";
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
  // once she deliberately pauses, stop trying to auto-start again
  const pausedByUser = useRef(false);

  useEffect(() => {
    // Browsers refuse to play sound until the page has been genuinely
    // interacted with. So: try immediately, and if that's blocked, start on
    // the very first real touch / click / key / scroll instead. The listeners
    // stay attached until playback is actually confirmed.
    const unlockEvents = ["pointerdown", "touchstart", "touchend", "keydown", "click", "scroll"];
    let cleanedUp = false;

    function removeUnlockListeners() {
      unlockEvents.forEach((e) => window.removeEventListener(e, tryStart));
    }

    function tryStart() {
      const howl = howlRef.current;
      if (!howl || cleanedUp || pausedByUser.current) return;
      if (howl.playing()) return;

      // Web Audio starts suspended under autoplay policy — resume it while we
      // still have the user-gesture context, then play.
      const ctx = Howler.ctx;
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      howl.play();
    }

    const howl = new Howl({
      src: [music.src],
      loop: true,
      volume: 0,
      preload: true,
      onloaderror: () => setAvailable(false),
      onplay: () => {
        setPlaying(true);
        removeUnlockListeners();
        // gentle fade-in so it never startles her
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
      const ctx = Howler.ctx;
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      if (howl.volume() === 0) howl.volume(TARGET_VOLUME);
      howl.play();
    }
  }

  return (
    <MusicContext.Provider value={{ playing, available, toggle }}>
      {children}
    </MusicContext.Provider>
  );
}
