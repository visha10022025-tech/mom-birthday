"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PhotoFrame } from "@/components/PhotoFrame";
import { SplitReveal } from "@/components/SectionHeading";
import { filmReelPhotos } from "@/content/content";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { HiddenHeart } from "@/components/HiddenHeart";

function Sprockets() {
  return (
    <div className="flex gap-3 px-2">
      {Array.from({ length: 40 }).map((_, i) => (
        <div key={i} className="w-2 h-2 rounded-[2px] bg-ink/60 flex-shrink-0" />
      ))}
    </div>
  );
}

export function FilmReel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    if (!track) return;
    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        duration: filmReelPhotos.length * 3.2,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, [reduced]);

  const doubled = [...filmReelPhotos, ...filmReelPhotos];

  return (
    <section className="section-screen bg-ink !min-h-fit py-24 overflow-hidden">
      <HiddenHeart id="film-reel" className="bottom-10 left-10" />
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-14 text-cream text-glow">
        <SplitReveal text="The film of our life." />
      </h2>

      <div className="w-full bg-black/40 py-4">
        <div className="mb-1 opacity-70"><Sprockets /></div>
        <div className="overflow-hidden">
          <div ref={trackRef} className="flex gap-4 w-max will-change-transform">
            {doubled.map((photo, i) => (
              <div key={i} className="w-40 sm:w-52 md:w-60 flex-shrink-0">
                <PhotoFrame
                  src={photo.photo}
                  alt={photo.caption}
                  className="aspect-[3/4] grayscale-[15%] contrast-110 saturate-[0.85]"
                  rounded={false}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-1 opacity-70"><Sprockets /></div>
      </div>
    </section>
  );
}
