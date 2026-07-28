// ============================================================================
// A LIFETIME IN BLOOM — content.ts
// ----------------------------------------------------------------------------
// This is the ONLY file you need to edit to make this website yours.
// Replace the placeholder text below with your own memories.
// Add your photos to /public/photos/ using the exact filenames referenced
// here (see PHOTOS.md in the project root for the full shopping list).
// If a photo file is missing, the site automatically shows an elegant
// placeholder frame instead of breaking — so you can launch first and
// swap in real photos whenever you have them.
// ============================================================================

export const momName = "Mom";

// Used for the "You have loved me for" live counter.
// Set this to a meaningful date — the day you were born, or any date that
// marks the beginning of her loving you.
export const loveStartDate = "1995-01-01T00:00:00";

export const heroGreeting = {
  line1: "Happy Birthday,",
  line2: `${momName}`,
  heart: "❤️",
};

export const openingQuote = {
  lines: [
    "Every superhero",
    "doesn't wear a cape.",
    "",
    "Some wear",
    "a beautiful smile.",
  ],
};

export const childhoodMemory = {
  photo: "/photos/childhood.jpg",
  caption: "The day my whole world began.",
};

export type TimelineEntry = {
  year: string;
  title: string;
  description: string;
  photo: string;
};

export const timeline: TimelineEntry[] = [
  { year: "2005", title: "Where it all began", description: "A memory worth a thousand words — replace with your own.", photo: "/photos/timeline-2005.jpg" },
  { year: "2008", title: "Little steps, big smiles", description: "Add a sentence about this chapter of her life.", photo: "/photos/timeline-2008.jpg" },
  { year: "2012", title: "Growing together", description: "What made this year unforgettable?", photo: "/photos/timeline-2012.jpg" },
  { year: "2016", title: "New adventures", description: "A milestone, a trip, a celebration — your call.", photo: "/photos/timeline-2016.jpg" },
  { year: "2020", title: "Through it all", description: "The years that tested us and brought us closer.", photo: "/photos/timeline-2020.jpg" },
  { year: "Today", title: "Still her biggest fan", description: "And still writing our story, one year at a time.", photo: "/photos/timeline-today.jpg" },
];

export type MemoryCard = {
  photo: string;
  caption: string;
};

export const memoryCards: MemoryCard[] = Array.from({ length: 16 }).map((_, i) => ({
  photo: `/photos/memory-${String(i + 1).padStart(2, "0")}.jpg`,
  caption: [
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
  ][i % 16],
}));

export const memoryWall: MemoryCard[] = memoryCards.slice(0, 12).map((m, i) => ({
  ...m,
  caption: m.caption,
}));

// The big finale collage — every photo shown properly, in a clean grid
// (no rotation, no overlap, no clipping). Add/remove entries here if you
// have a different number of photos; the grid adapts automatically.
// Filenames are collage-01.jpg ... collage-24.jpg — see PHOTOS.md.
export const collagePhotos: MemoryCard[] = Array.from({ length: 24 }).map((_, i) => ({
  photo: `/photos/collage-${String(i + 1).padStart(2, "0")}.jpg`,
  caption: [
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
    "You lighting up every room, as always.",
    "One of a thousand reasons I smile.",
    "A little piece of our story.",
    "This one feels like home.",
    "I could look at this all day.",
    "Proof that you make everything better.",
    "A memory I'll keep forever.",
    "This is exactly how I picture you.",
  ][i % 24],
}));

export const letterContent = {
  intro: `My dearest ${momName},`,
  paragraphs: [
    "If I could give you one gift this year, it would be the ability to see yourself through my eyes — because then you'd realize how truly loved, how deeply appreciated, and how endlessly admired you are.",
    "Thank you for every sacrifice you never mentioned, every sleepless night, every meal made with love, and every time you put me before yourself without a second thought.",
    "You are the quiet strength behind everything good in my life. No matter how far I go, your love is the home I always return to.",
    "Happy Birthday. I hope today reminds you of everything you mean to me — today, and every day.",
  ],
  signature: "With all my love, always.",
};

export const reasons: string[] = [
  "Because you never gave up.",
  "Because your hugs fix everything.",
  "Because your smile feels like home.",
  "Because your sacrifices built my future.",
  "Because you believed in me before I did.",
  "Because you make every house feel like home.",
  "Because your love has no conditions.",
  "Because you taught me kindness by example.",
  "Because you still worry about me every single day.",
  "Because you celebrate my wins louder than anyone.",
  "Because you never let me feel alone.",
  "Because your cooking tastes like childhood.",
  "Because you forgive so easily.",
  "Because your strength inspires me daily.",
  "Because you always know what to say.",
  "Because you sacrificed your dreams for mine.",
  "Because you still call just to hear my voice.",
  "Because your patience seems infinite.",
  "Because you taught me how to love.",
  "Because you are, and always will be, my first home.",
];

export const constellationPhotos: MemoryCard[] = memoryCards.slice(0, 10);

export type Wish = {
  text: string;
};

export const gardenWishes: Wish[] = [
  { text: "I wish you endless good health." },
  { text: "I wish you the peace you give everyone else." },
  { text: "I wish for a year full of small, beautiful moments." },
  { text: "I wish I could give you back every sacrifice, tenfold." },
  { text: "I wish for more lazy Sunday mornings together." },
  { text: "I wish you knew how proud I am to be your child." },
  { text: "I wish for laughter loud enough to fill every room." },
  { text: "I wish you rest — you've more than earned it." },
];

export const filmReelPhotos: MemoryCard[] = memoryCards;

export const polaroidRain: MemoryCard[] = memoryCards.slice(0, 8).map((m, i) => ({
  ...m,
  caption: [
    "That summer we couldn't stop laughing.",
    "You always knew how to make it better.",
    "One of my favorite ordinary days.",
    "I still remember exactly how this felt.",
    "This is the smile I carry with me.",
    "A tiny moment that meant everything.",
    "You, in your most you moment.",
    "I'd relive this day forever.",
  ][i % 8],
}));

export const music = {
  title: "Our Song",
  src: "/audio/song.mp3",
  heartbeatSrc: "/audio/heartbeat.mp3",
  pianoIntroSrc: "/audio/piano-intro.mp3",
};

export const finalMessage = {
  lines: [
    "No matter how old I become,",
    "I will always be",
    "your little child.",
  ],
  signature: `Happy Birthday ${momName} ❤️`,
};

export const easterEggs = {
  secretPhoto: "/photos/secret-childhood.jpg",
  secretMessage: "This was the very first photo ever taken of us together.",
  voiceNote: "/audio/voice-note.mp3",
  hiddenHeartsMessage: "You found them all. Behind every one of these hearts is a moment I cherish with you.",
  swipeDownMessage: "Behind every success of mine is you ❤️",
  surpriseVideo: "/photos/surprise-video.mp4",
};
