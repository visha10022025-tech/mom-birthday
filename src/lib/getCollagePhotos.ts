import fs from "fs";
import path from "path";
import type { MemoryCard } from "@/content/content";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];

const CAPTION_POOL = [
  "A moment I'll never forget.",
  "Your laugh, frozen in time.",
  "One of my favorite days.",
  "This one always makes me smile.",
  "You, being wonderfully you.",
  "A little memory, a lot of love.",
  "The kind of day I wish I could replay.",
  "Home is wherever you are.",
  "Still one of the best days ever.",
  "This photo says it all.",
  "A quiet moment worth keeping.",
  "You made an ordinary day golden.",
  "I love how happy you look here.",
  "Some memories just stay warm forever.",
  "This is one of my favorites of us.",
  "A snapshot of pure joy.",
];

/**
 * Reads every image file inside /public/collage at build time and returns
 * it as a MemoryCard. Drop in any number of photos, with any filenames —
 * they all render, sorted naturally by filename. Runs at build time (server
 * component / static generation), so add your photos before deploying.
 */
export function getCollagePhotos(): MemoryCard[] {
  const dir = path.join(process.cwd(), "public", "collage");

  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXTENSIONS.includes(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  return files.map((filename, i) => ({
    photo: `/collage/${filename}`,
    caption: CAPTION_POOL[i % CAPTION_POOL.length],
  }));
}
