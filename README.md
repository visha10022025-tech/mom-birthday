# A Lifetime in Bloom 🌸

A cinematic, one-page birthday experience built for your mom — an interactive scroll journey through heartbeat intros, a photo timeline, a floating letter, a wish garden, a birthday cake you blow out with your mic, a starry memory constellation, and a final message under a rising lantern.

Built with Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis smooth scroll, Howler.js and canvas-confetti.

## 1. Make it yours (do this first)

Everything personal lives in **one file**: `src/content/content.ts`. Open it and replace:

- `momName` and `loveStartDate`
- the opening quote, childhood caption, timeline entries
- the 20 "reasons I love you"
- the full letter text
- garden wishes, final message, and the easter-egg secret message

Then add your photos and audio — see **`PHOTOS.md`** for the exact filenames to drop into `public/photos/` and `public/audio/`. Missing files automatically show an elegant placeholder instead of breaking, so the site works immediately and you can add real photos whenever you have them.

## 2. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — this is a full desktop + mobile experience, so also check it on your phone (use your computer's local network IP, e.g. http://192.168.x.x:3000, or just wait for the Vercel deploy below).

## 3. What's included vs. the original brief

Everything in the brief is implemented, with two pragmatic substitutions so the site stays fast and dependency-light:

- **Background 3D** — instead of a full Three.js scene, ambient depth comes from a lightweight custom canvas (floating particles, falling petals, twinkling stars) — visually equivalent, far lighter on mobile batteries.
- **Mini hidden-hearts game** — implemented as 10 hearts hidden throughout the page (find them all for a surprise), rather than a separate game screen.

All 7 easter eggs are live: tap the title 5×, long-press a flower, shake your phone, double-tap the moon, tap the butterfly in the garden, swipe down at the very top, and the 10 hidden hearts.

## 4. Deploy to GitHub + Vercel

### GitHub

```bash
git init            # skip if already a git repo
git add -A
git commit -m "A Lifetime in Bloom"
```

Create a new empty repository at https://github.com/new (do **not** initialize it with a README), then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

### Vercel (easiest path — no CLI needed)

1. Go to https://vercel.com/new
2. Import the GitHub repository you just pushed
3. Vercel auto-detects Next.js — just click **Deploy**
4. You'll get a live `.vercel.app` URL in about a minute

Or, using the CLI:

```bash
npm i -g vercel
vercel login
vercel --prod
```

## 5. Project structure

```
src/
  app/                 Next.js App Router entry (layout, globals.css, page.tsx)
  components/          Shared UI: PhotoFrame, ParticleField, CursorTrail, MusicPlayer,
                        SmoothScroll (Lenis), EasterEggContext, SectionHeading
  components/sections/ One component per chapter of the story (Landing, Quote, Timeline,
                        MemoryCards, MemoryWall, Letter, Reasons, Constellation, Cake,
                        Garden, MusicMoment, FilmReel, LoveCounter, PolaroidRain, FinalSection)
  content/content.ts    <- all editable text/photo references live here
  hooks/                useGyroTilt, useMicBlow, useTypewriter, useReducedMotion, useIsMobile
  lib/                  small utilities + celebration (confetti/fireworks) helpers
public/
  photos/               your photos go here (see PHOTOS.md)
  audio/                your song + voice note go here
```

Made with love, for the woman who deserves an entire website just for existing.
