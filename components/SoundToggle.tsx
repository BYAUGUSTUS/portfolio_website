// filepath: components/SoundToggle.tsx
"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { sound } from "@/lib/soundEngine";

export default function SoundToggle() {
  const [muted, setMuted] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    return sound.subscribe(setMuted);
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() => sound.toggleMute()}
      aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
      className={`fixed left-4 sm:left-6 z-40 px-3 py-2 border-2 border-black bg-[#eae6de] hover:bg-[#DE9E48] text-black font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0px_#000000] transition-all duration-200 inline-flex items-center gap-2 cursor-pointer select-none ${
        nearFooter ? "bottom-20 sm:bottom-24" : "bottom-4"
      }`}
    >
      {muted ? (
        <>
          <VolumeX className="w-3.5 h-3.5 stroke-[2.5]" />
          <span className="hidden sm:inline">SFX OFF</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 stroke-[2.5]" />
          <span className="hidden sm:inline">SFX ON</span>
        </>
      )}
    </button>
  );
}