"use client";
import { Music, VolumeX } from "lucide-react";
import { useMusic } from "./MusicContext";
import { cn } from "@/lib/utils";

export function MusicPlayer() {
  const { playing, available, toggle } = useMusic();

  return (
    <button
      onClick={toggle}
      className={cn(
        "fixed bottom-5 right-5 z-[80] flex items-center gap-2 rounded-full glass px-4 py-3",
        "text-cream/90 hover:text-cream transition-colors shadow-lg shadow-black/30",
        !available && "opacity-60"
      )}
      aria-label={playing ? "Pause music" : "Play our song"}
    >
      {!available ? (
        <VolumeX className="w-4 h-4" strokeWidth={1.5} />
      ) : playing ? (
        <div className="flex items-end gap-[2px] h-4 w-4">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-[3px] bg-roseGold rounded-full animate-pulse"
              style={{ height: `${40 + i * 20}%`, animationDelay: `${i * 0.15}s`, animationDuration: "0.9s" }}
            />
          ))}
        </div>
      ) : (
        <Music className="w-4 h-4" strokeWidth={1.5} />
      )}
      <span className="text-xs font-body tracking-wide hidden sm:inline">
        {available ? (playing ? "Playing our song" : "Play Our Song") : "Add song.mp3"}
      </span>
    </button>
  );
}
