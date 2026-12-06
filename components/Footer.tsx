// filepath: components/Footer.tsx
"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { sound } from "@/lib/soundEngine";

export default function Footer() {
  const scrollToTop = () => {
    sound.play("stamp-thud");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t-2 border-black manga-paper text-black select-none overflow-hidden">
      <div className="w-full px-2 sm:px-6 py-6 sm:py-10 flex items-center justify-center overflow-hidden">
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

      <div className="w-full border-t border-black px-4 sm:px-12 py-3.5 sm:py-4 bg-[#eae6de] flex items-center justify-between font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest">
        <div className="flex items-center gap-2.5 text-black">
          <span className="inline-block w-2.5 h-2.5 bg-black" />
          <span>© 2026 HITEN BALARA</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-[#111111] hover:bg-[#DE9E48] text-[#eae6de] hover:text-black border border-black font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </div>
    </footer>
  );
}