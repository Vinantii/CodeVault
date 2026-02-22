"use client";

import React from "react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { Highlight } from "@/components/ui/hero-highlight";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-inter",
});

const Globe = dynamic(
  () => import("@/components/ui/globe").then((m) => m.World),
  { ssr: false }
);

export function GlobeDemo() {
  const globeConfig = {
    pointSize: 4,
    globeColor: "#3A4237",
    showAtmosphere: true,
    atmosphereColor: "#ffffff",
    atmosphereAltitude: 0.1,
    emissive: "#3A4237",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(255,255,255,0.7)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 22.3193, lng: 114.1694 },
    autoRotate: true,
    autoRotateSpeed: 4,
  };

  const colors = ["#EACDA5", "#EACDA5", "#EACDA5"];

  const sampleArcs = React.useMemo(
    () => [
      {
        order: 1,
        startLat: -19.885592,
        startLng: -43.951191,
        endLat: -22.9068,
        endLng: -43.1729,
        arcAlt: 0.1,
        color: colors[Math.floor(Math.random() * (colors.length - 1))],
      },
      {
        order: 1,
        startLat: 28.6139,
        startLng: 77.209,
        endLat: 3.139,
        endLng: 101.6869,
        arcAlt: 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      },
      {
        order: 2,
        startLat: 1.3521,
        startLng: 103.8198,
        endLat: 35.6762,
        endLng: 139.6503,
        arcAlt: 0.2,
        color: colors[Math.floor(Math.random() * (colors.length - 1))],
      },
      {
      order: 2,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -33.8688,
      startLng: 151.2093,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: 21.3099,
      startLng: -157.8581,
      endLat: 40.7128,
      endLng: -74.006,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 11.986597,
      startLng: 8.571831,
      endLat: -15.595412,
      endLng: -56.05918,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: -34.6037,
      startLng: -58.3816,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 14.5995,
      startLng: 120.9842,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: -33.8688,
      endLng: 151.2093,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: -15.432563,
      startLng: 28.315853,
      endLat: 1.094136,
      endLng: -63.34546,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 6,
      startLat: 37.5665,
      startLng: 126.978,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },

    ],
    []
  );

  return (
    <section
      className={`${inter.className} relative w-full bg-black py-10 sm:py-16`}
    >
      <div className="max-w-7xl mx-auto px-0 sm:px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center text-xl md:text-4xl font-bold text-white"
          data-nav-marker="About Us"
        >
          About Us
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative w-full h-[280px] sm:h-[360px] md:h-[500px] overflow-hidden">
            <Globe data={sampleArcs} globeConfig={globeConfig} />
          </div>

          <div className="text-white space-y-6">
            <h3 className="text-xl md:text-3xl font-bold">
              THE OFFICIAL CONSULTING GROUP OF DJSCE
            </h3>

            <p className="text-neutral-300 leading-relaxed text-[12px] sm:text-[16px]">
              DCG (DJSCE <Highlight className="inline sm:inline-block px-1 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg">Consulting</Highlight> Group) is where<Highlight className="inline sm:inline-block px-1 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg">ideas meet impact</Highlight>. 
              As the official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering, we turn academic knowledge into<Highlight className="inline sm:inline-block px-1 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg">actionable solutions</Highlight>
              through structured thinking, data-backed strategies, and real-world execution.
              <br />
              We’re a community of<Highlight className="inline sm:inline-block px-1 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg">curious problem-solvers and future leaders</Highlight>
              who thrive on challenges. From live consulting projects and case studies to industry collaborations, our members explore <Highlight className="inline sm:inline-block px-1 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg">diverse domains</Highlight>including strategy, operations, finance, marketing, and technology. At DCG, 
              <Highlight className="inline sm:inline-block px-1 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg">learning goes beyond classrooms</Highlight> and we build skills, spark innovation, and shape professionals ready to lead in a fast-changing world.
              <br />
              {/* DCG promises{" "}
              <Highlight>real change in the real world</Highlight>. */}
            </p>

            {/* <div>
              <h4 className="text-xl font-bold mt-6">OUR MISSION</h4>
              <p className="text-neutral-300 mt-2 leading-relaxed">
                To nurture{" "}
                <Highlight>strategic thinking</Highlight> and{" "}
                <Highlight>structured problem solving</Highlight> through
                hands on exposure to real life consulting.
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold mt-6">VISION</h4>
              <p className="text-neutral-300 mt-2 leading-relaxed">
                To build capable, thoughtful problem solvers through{" "}
                <Highlight>mentorship</Highlight>,{" "}
                <Highlight>collaboration</Highlight>, and{" "}
                <Highlight>real consulting experience</Highlight>, not just case
                practice.
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}

export default GlobeDemo;

