import { SmoothScroll } from "@/components/SmoothScroll";
import { MusicProvider } from "@/components/MusicContext";
import { EasterEggProvider } from "@/components/EasterEggContext";
import { CursorTrail } from "@/components/CursorTrail";
import { MusicPlayer } from "@/components/MusicPlayer";

import { Landing } from "@/components/sections/Landing";
import { Quote } from "@/components/sections/Quote";
import { ChildhoodPolaroid } from "@/components/sections/ChildhoodPolaroid";
import { Timeline } from "@/components/sections/Timeline";
import { MemoryCards } from "@/components/sections/MemoryCards";
import { MemoryWall } from "@/components/sections/MemoryWall";
import { Letter } from "@/components/sections/Letter";
import { Reasons } from "@/components/sections/Reasons";
import { Constellation } from "@/components/sections/Constellation";
import { Cake } from "@/components/sections/Cake";
import { Garden } from "@/components/sections/Garden";
import { MusicMoment } from "@/components/sections/MusicMoment";
import { FilmReel } from "@/components/sections/FilmReel";
import { LoveCounter } from "@/components/sections/LoveCounter";
import { PolaroidRain } from "@/components/sections/PolaroidRain";
import { Collage } from "@/components/sections/Collage";
import { getCollagePhotos } from "@/lib/getCollagePhotos";
import { FinalSection } from "@/components/sections/FinalSection";

export default function Home() {
  const collagePhotos = getCollagePhotos();
  return (
    <EasterEggProvider>
      <MusicProvider>
        <SmoothScroll>
          <CursorTrail />
          <MusicPlayer />
          <main className="relative">
            <Landing />
            <Quote />
            <ChildhoodPolaroid />
            <Timeline />
            <MemoryCards />
            <MemoryWall />
            <Letter />
            <Reasons />
            <Constellation />
            <Cake />
            <Garden />
            <MusicMoment />
            <FilmReel />
            <LoveCounter />
            <PolaroidRain />
            <Collage photos={collagePhotos} />
            <FinalSection />
          </main>
        </SmoothScroll>
      </MusicProvider>
    </EasterEggProvider>
  );
}
