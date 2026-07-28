"use client";
import { useState } from "react";
import Image from "next/image";
import { Flower2 } from "lucide-react";
import { cn } from "@/lib/utils";

type PhotoFrameProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  rounded?: boolean;
};

export function PhotoFrame({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  sizes = "(max-width: 768px) 90vw, 40vw",
  rounded = true,
}: PhotoFrameProps) {
  const [errored, setErrored] = useState(false);
  const filename = src.split("/").pop();

  if (errored) {
    return (
      <div
        className={cn(
          "relative flex flex-col items-center justify-center overflow-hidden",
          "bg-gradient-to-br from-roseGold/25 via-warmGold/15 to-softPink/20",
          rounded && "rounded-2xl",
          "border border-roseGold/30",
          className
        )}
      >
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.25), transparent 40%)"
        }} />
        <Flower2 className="w-8 h-8 md:w-10 md:h-10 text-roseGold/70 mb-2" strokeWidth={1.25} />
        <p className="font-hand text-lg md:text-xl text-cream/70 px-4 text-center leading-tight">
          add a photo here
        </p>
        <p className="text-[10px] md:text-xs text-cream/35 mt-1 font-body tracking-wide">
          /public/photos/{filename}
        </p>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", rounded && "rounded-2xl", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", imgClassName)}
        onError={() => setErrored(true)}
      />
    </div>
  );
}
