# Photo & Audio Checklist

Drop your files into `public/photos/` and `public/audio/` using these exact filenames.
If a file is missing, the site shows an elegant placeholder instead of breaking, so you can launch now and add real photos later.

## Photos (public/photos/)

Recommended size: at least 1200px on the longest side, JPG or PNG (site auto-converts to WebP/AVIF).

- [ ] `childhood.jpg`
- [ ] `secret-childhood.jpg`
- [ ] `timeline-2005.jpg`
- [ ] `timeline-2008.jpg`
- [ ] `timeline-2012.jpg`
- [ ] `timeline-2016.jpg`
- [ ] `timeline-2020.jpg`
- [ ] `timeline-today.jpg`
- [ ] `memory-01.jpg`
- [ ] `memory-02.jpg`
- [ ] `memory-03.jpg`
- [ ] `memory-04.jpg`
- [ ] `memory-05.jpg`
- [ ] `memory-06.jpg`
- [ ] `memory-07.jpg`
- [ ] `memory-08.jpg`
- [ ] `memory-09.jpg`
- [ ] `memory-10.jpg`
- [ ] `memory-11.jpg`
- [ ] `memory-12.jpg`
- [ ] `memory-13.jpg`
- [ ] `memory-14.jpg`
- [ ] `memory-15.jpg`
- [ ] `memory-16.jpg`

> `memory-01.jpg` … `memory-16.jpg` are reused across the Memory Cards, Memory Wall, Constellation, Film Reel, and Polaroid Rain sections — add these first for maximum impact.

## Finale Collage (public/collage/) — easiest option

For the big "Every moment, all at once" section near the end, just drop **any number of photos, with any filenames**, into `public/collage/`. Every image in that folder renders automatically, in filename order — no editing `content.ts`, no fixed count, no renaming needed. Add 12, add 40, mix `.jpg`/`.png`/`.webp`, doesn't matter.

This folder is read once at build time, so add your photos *before* you build/deploy. If you add more later, just commit and push again to trigger a new build.

If `public/collage/` is empty, this section falls back to showing 24 placeholder slots (see the old checklist below) so the site still looks complete.

<details>
<summary>Old fixed-slot option (optional, only if you prefer exact control)</summary>

- [ ] `collage-01.jpg`
- [ ] `collage-02.jpg`
- [ ] `collage-03.jpg`
- [ ] `collage-04.jpg`
- [ ] `collage-05.jpg`
- [ ] `collage-06.jpg`
- [ ] `collage-07.jpg`
- [ ] `collage-08.jpg`
- [ ] `collage-09.jpg`
- [ ] `collage-10.jpg`
- [ ] `collage-11.jpg`
- [ ] `collage-12.jpg`
- [ ] `collage-13.jpg`
- [ ] `collage-14.jpg`
- [ ] `collage-15.jpg`
- [ ] `collage-16.jpg`
- [ ] `collage-17.jpg`
- [ ] `collage-18.jpg`
- [ ] `collage-19.jpg`
- [ ] `collage-20.jpg`
- [ ] `collage-21.jpg`
- [ ] `collage-22.jpg`
- [ ] `collage-23.jpg`
- [ ] `collage-24.jpg`

</details>

## Audio (public/audio/)

- [ ] `song.mp3` — your mother's favorite song / "our song" (used by the floating player + Section 12)
- [ ] `heartbeat.mp3` — optional soft heartbeat sound for the opening (not required)
- [ ] `piano-intro.mp3` — optional soft piano intro (not required, currently unused by default but wired for you to add)
- [ ] `voice-note.mp3` — a short hidden voice note, revealed by long-pressing any flower in the Garden section

## Optional

- [ ] `photos/surprise-video.mp4` — referenced as the reward for finding all 10 hidden hearts (currently the hidden-hearts reward is a text message; wire this in `src/components/EasterEggContext.tsx` if you want a video reward instead)
