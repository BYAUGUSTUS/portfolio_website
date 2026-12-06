// filepath: components/Footer.tsx
"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { sound } from "@/lib/soundEngine";

export default function Footer() {
  const scrollToTop = () => {
    sound.play("key-click");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t-2 border-black select-none overflow-hidden">
      {/* Upper Giant Wordmark Band — Matches Hero Grainy Beige */}
      <div className="w-full hero-grainy-beige py-6 sm:py-10 px-3 sm:px-8 flex items-center justify-center">
        <span
          className="font-serif font-black uppercase text-black leading-[0.82] tracking-[-0.03em] text-center block w-full whitespace-nowrap select-none"
          style={{
            fontSize: "15.6vw",
            textShadow: "5px 5px 0px rgba(0, 0, 0, 0.14)",
          }}
        >
          AUGUSTUS
        </span>
      </div>

      {/* Bottom Copyright & Back-to-Top Strip — Soft Sakura Blossom Pink */}
      <div
        className="w-full border-t border-black px-4 sm:px-8 py-3 sm:py-3.5 flex items-center justify-between"
        style={{
          backgroundColor: "#f4d6d3",
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'stripGrain\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23stripGrain)\' opacity=\'0.045\'/%3E%3C/svg%3E")',
        }}
      >
        <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-black pl-8 sm:pl-10">
          © {new Date().getFullYear()} HITEN BALARA
        </span>

        <button
          type="button"
          onMouseEnter={() => sound.play("hover-tick")}
          onClick={scrollToTop}
          className="px-3.5 py-1.5 border border-black bg-[#111111] hover:bg-[#B82929] text-[#f7f4ed] font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-[2px_2px_0px_#000000] transition-colors inline-flex items-center gap-1 cursor-pointer"
        >
          <span>TOP</span>
          <ArrowUp className="w-3 h-3 stroke-[2.5]" />
        </button>
      </div>
    </footer>
  );
}