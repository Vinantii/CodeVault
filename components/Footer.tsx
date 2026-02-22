"use client";

import React, { useEffect, useState } from "react";
import { DottedMap } from "./ui/DottedMap";

export default function Footer() {
  // Use state to handle the year to prevent Next.js hydration mismatch (new Date() error)
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative bg-black text-gray-300 py-8 md:py-16 overflow-hidden">
      <DottedMap />

      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 md:gap-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-2">
          <h3 className="text-xl font-bold text-white mb-2">DCG</h3>
          <p className="text-sm text-gray-400 max-w-sm">
            DJS Consulting Group — student-led strategy & consulting initiative.
          </p>
        </div>

        {/* Links */}
        <div className="col-span-1">
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["About", "Events", "Team", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-purple-400 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div className="col-span-1">
          <h4 className="text-white font-semibold mb-3">Socials</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-purple-400 transition cursor-pointer">
              <a href="https://www.instagram.com/dcg.djsce?igsh=MWNudDRnNm1oZXh2ZA==" target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
            <li className="hover:text-purple-400 transition cursor-pointer">
              <a href="https://www.linkedin.com/company/djs-dcg/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar: Copyright & System Info (ThemeSwitcher Removed) */}
      <div className="relative max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs text-gray-500 text-center md:text-left">
          © {year ?? "2026"} DJS Consulting Group. Architected for Professional Excellence.
        </p>

        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.3em] font-bold">System Integrity</p>
            <p className="text-[11px] text-purple-400/80 font-mono font-medium tracking-tight">Authenticated Node: Alpha-7</p>
          </div>
        </div>
      </div>
    </footer>
  );
}