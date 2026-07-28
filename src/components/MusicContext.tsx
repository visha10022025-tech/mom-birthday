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

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const howlRef = useRef<Howl | null>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const howl = new Howl({
      src: [music.src],
      loop: true,
      volume: 0.45,
      html5: true,
      onloaderror: () => setAvailable(false),
      onplayerror: () => setAvailable(false),
    });
    howlRef.current = howl;
    return () => {
      howl.unload();
    };
  }, []);

  function toggle() {
    const howl = howlRef.current;
    if (!howl || !available) return;
    if (playing) {
      howl.pause();
      setPlaying(false);
    } else {
      howl.play();
      setPlaying(true);
    }
  }

  return <MusicContext.Provider value={{ playing, available, toggle }}>{children}</MusicContext.Provider>;
}
