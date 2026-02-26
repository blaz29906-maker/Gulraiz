import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrafficEngine from './components/TrafficEngine';
import ThumbnailsGrid from './components/ThumbnailsGrid';
import CinematicCommercials from './components/CinematicCommercials';
import DigitalArts from './components/DigitalArts';
import AdCreatives from './components/AdCreatives';
import BrandIdentity from './components/BrandIdentity';
import NarrativeContent from './components/NarrativeContent';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Global ScrollTrigger refresh or context can be initialized here
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="relative w-full bg-black min-h-screen font-sans selection:bg-gold selection:text-black">
      {/* Global CSS Noise Overlay */}
      <div className="bg-noise"></div>

      <Navbar />

      <main className="relative z-10 w-full flex flex-col items-center">
        <Hero />

        {/* We alternate bg shades for sections */}
        <div className="w-full bg-zinc-950">
          <TrafficEngine />
        </div>

        <div className="w-full bg-black">
          <ThumbnailsGrid />
        </div>

        <div className="w-full bg-zinc-950">
          <CinematicCommercials />
        </div>

        <div className="w-full bg-black overflow-hidden relative">
          <DigitalArts />
        </div>

        <div className="w-full bg-zinc-950">
          <AdCreatives />
        </div>

        <div className="w-full bg-black">
          <BrandIdentity />
        </div>

        <div className="w-full bg-black pb-32">
          {/* Narrative content keeps the black background to preserve the dark vignette */}
          <NarrativeContent />
        </div>
      </main>
    </div>
  );
}

export default App;
