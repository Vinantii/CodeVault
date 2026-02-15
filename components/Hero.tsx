"use client";

import React from "react";
import Hyperspeed from "./ui/Hyperspeed";
import { hyperspeedPresets } from "./ui/HyperSpeedPresets";
import { Meteors } from "./ui/meteors";
import { LayoutTextFlip } from "./ui/layout-text-flip";

const Hero = () => {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Layer 1: Hyperspeed */}
      <div className="absolute inset-0 z-0 opacity-100">
        <Hyperspeed effectOptions={hyperspeedPresets.dcg} />
      </div>

      {/* Background Layer 2: Meteors */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <Meteors
          number={12}
          minDelay={2}
          maxDelay={10}
          minDuration={10}
          maxDuration={20}
          className="bg-[#EDCBA8] shadow-[0_0_0_1px_#EDCBA820]"
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center pointer-events-none px-8 md:px-20 lg:px-32 text-left max-w-7xl">
        <h1 className="text-[#EDCBA8] text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] uppercase drop-shadow-2xl mb-8">
          DJS <br />
          Consulting <br />
          Group
        </h1>

        <div className="flex flex-wrap items-baseline text-2xl md:text-4xl font-light tracking-[0.2em] text-white uppercase">
          <span className="opacity-100 mr-3">We deliver</span>
          <LayoutTextFlip
            text=""
            words={["Strategy", "Problem-Solving", "Leadership", "Impact"]}
            duration={2500}
            className="bg-transparent border-none shadow-none ring-0 drop-shadow-none text-[#537A56] font-bold dark:bg-transparent dark:text-[#EDCBA8] dark:shadow-none dark:ring-0 px-0 py-0 text-2xl md:text-4xl"
          />
        </div>
      </div>

      {/* Overlay Gradient for better text readability if needed */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black via-transparent to-black/50 pointer-events-none" />
    </section>
  );
};

export default Hero;