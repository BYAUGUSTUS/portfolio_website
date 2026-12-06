// filepath: app/page.tsx
"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { FileDown, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import WorkSection from "@/components/WorkSection";
import StackSection from "@/components/StackSection";
import GitHubActivity from "@/components/GitHubActivity";
import ContactSection from "@/components/ContactSection";
import SoundToggle from "@/components/SoundToggle";
import { sound } from "@/lib/soundEngine";

const FALLING_PETALS = Array.from({ length: 22 }).map((_, i) => ({
  id: i,
  startX: `${(i * 4.7 + 2) % 96}%`,
  delay: (i * 0.45) % 7,
  duration: 14 + (i % 5) * 2.5,
  size: 18 + (i % 4) * 5,
  drift: 32 + (i % 3) * 22,
}));

const STAMP_STICKERS = [
  {
    label: "Tinkering",
    bg: "bg-[#DE9E48]",
    text: "text-black",
    tilt: "-rotate-1",
    badge: "✦",
    badgeBg: "bg-[#E4E835]",
  },
  {
    label: "Mechatronics",
    bg: "bg-[#247034]",
    text: "text-[#f7f3eb]",
    tilt: "rotate-1",
    badge: "⚙",
    badgeBg: "bg-[#247034]",
  },
  {
    label: "Physical AI",
    bg: "bg-[#B82929]",
    text: "text-[#f7f3eb]",
    tilt: "rotate-1",
    badge: "◈",
    badgeBg: "bg-[#B82929]",
  },
  {
    label: "Audiophile",
    bg: "bg-[#233391]",
    text: "text-[#f7f3eb]",
    tilt: "-rotate-1",
    badge: "◎",
    badgeBg: "bg-[#233391]",
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const isHeroInView = useInView(heroRef, { amount: 0.02 });
  const [heroHeight, setHeroHeight] = useState(1800);

  useEffect(() => {
    const updateHeight = () => {
      if (heroRef.current) {
        setHeroHeight(heroRef.current.offsetHeight);
      }
    };
    updateHeight();
    window.addEventListener("resize", updateHeight, { passive: true });
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <div className="w-full relative overflow-x-hidden">
      <SoundToggle />

      {/* UNDIVIDED EXTENDED HERO SECTION (Border at Bottom Cuts Tree Soil Cleanly) */}
      <div
        ref={heroRef}
        className="w-full relative overflow-hidden border-b-2 border-black"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(17, 17, 17, 0.07) 39px, rgba(17, 17, 17, 0.07) 40px)",
        }}
      >
        {/* Full-Hero Falling Leaves (Travels Full Pixel Height of Extended Hero & Unmounts Past Fold) */}
        {isHeroInView && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-[45] overflow-hidden"
          >
            {FALLING_PETALS.map((petal) => (
              <motion.div
                key={petal.id}
                initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
                animate={{
                  y: [-40, heroHeight + 40],
                  x: [0, petal.drift, -petal.drift * 0.5, petal.drift],
                  rotate: [0, 180, 360, 540],
                  opacity: [0, 0.92, 0.88, 0],
                }}
                transition={{
                  duration: petal.duration,
                  repeat: Infinity,
                  delay: petal.delay,
                  ease: "linear",
                }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: petal.startX,
                  width: petal.size,
                  height: petal.size,
                }}
              >
                <Image
                  src="/leaf.png"
                  alt=""
                  width={petal.size}
                  height={petal.size}
                  className="w-full h-full object-contain pointer-events-none drop-shadow-[1px_1px_0px_rgba(0,0,0,0.2)]"
                  unoptimized
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Character / Art Cutout Slots (Drop PNGs in public/ghibli/) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-28 left-[5%] lg:left-[8%] w-28 lg:w-36 h-28 lg:h-36 pointer-events-none z-20 -rotate-6"
        >
          <Image
            src="/ghibli/char1.png"
            alt=""
            fill
            className="object-contain drop-shadow-[3px_3px_0px_rgba(0,0,0,0.18)]"
            unoptimized
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className="hidden md:block absolute top-24 right-[5%] lg:right-[8%] w-28 lg:w-36 h-28 lg:h-36 pointer-events-none z-20 rotate-6"
        >
          <Image
            src="/ghibli/char2.png"
            alt=""
            fill
            className="object-contain drop-shadow-[3px_3px_0px_rgba(0,0,0,0.18)]"
            unoptimized
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[50%] left-[3%] w-32 h-32 pointer-events-none z-20 rotate-3"
        >
          <Image
            src="/ghibli/char3.png"
            alt=""
            fill
            className="object-contain drop-shadow-[3px_3px_0px_rgba(0,0,0,0.18)]"
            unoptimized
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[46%] right-[4%] w-32 h-32 pointer-events-none z-20 -rotate-6"
        >
          <Image
            src="/ghibli/char4.png"
            alt=""
            fill
            className="object-contain drop-shadow-[3px_3px_0px_rgba(0,0,0,0.18)]"
            unoptimized
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <Navbar />

        {/* Enlarged Blossom Tree: Soil Base Anchored at Bottom Edge, Upper ~30% Rising into Screen 1 */}
        <div className="pointer-events-none z-10 hidden lg:flex lg:absolute lg:-right-20 lg:-bottom-12 lg:w-[66vw] lg:max-w-[1160px] lg:h-[68%] items-end justify-end">
          <Image
            src="/tree.png"
            alt="Blossom Tree"
            width={1400}
            height={1400}
            priority
            className="w-full h-full object-contain object-right-bottom origin-bottom-right drop-shadow-[4px_4px_0px_rgba(0,0,0,0.22)]"
            unoptimized
          />
        </div>

        {/* =================================================================
            UPPER STAGE (Enlarged Cover Poster)
        ================================================================= */}
        <section className="w-full min-h-[92vh] flex flex-col items-center justify-center px-4 sm:px-12 pt-8 pb-14 relative z-20">
          <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center relative">
            {/* Top Pill Stickers */}
            <div className="w-full max-w-3xl flex items-center justify-between px-2 sm:px-4 mb-3">
              <span className="px-4 py-1.5 rounded-full border-2 border-black bg-[#b9dbc4] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] -rotate-2">
                TECHNOCRATE
              </span>

              <span className="px-4 py-1.5 rounded-full border-2 border-black bg-[#f2e2b6] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] rotate-2">
                CRAZYPRENEUR
              </span>
            </div>

            {/* Handwritten "my name is" */}
            <div className="mb-3 flex flex-col items-center">
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-black leading-none"
              >
                my name is
              </span>
              <svg
                width="96"
                height="12"
                viewBox="0 0 96 12"
                className="mt-1 text-black"
                fill="none"
              >
                <path
                  d="M2 6C28 2 68 2 94 7M14 10C40 7.5 64 7.5 84 10"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Large Hand-Framed AUGUSTUS Title */}
            <div className="relative inline-block px-8 sm:px-16 lg:px-24 py-5 sm:py-8">
              <div
                aria-hidden="true"
                className="absolute inset-0 border-[2.5px] border-[#c85a32] -rotate-[0.9deg] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-black/45 rotate-[0.7deg] pointer-events-none"
              />

              <h1
                className="font-serif font-black text-6xl sm:text-8xl md:text-9xl lg:text-[8.5rem] tracking-tight uppercase leading-none text-black relative z-10"
                style={{ textShadow: "5px 5px 0px rgba(0, 0, 0, 0.1)" }}
              >
                AUGUSTUS
              </h1>
            </div>

            {/* Enlarged Sticky Notes + Hand-Drawn Arrows */}
            <div className="w-full max-w-3xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 px-2">
              <div className="flex items-center gap-2 -rotate-2">
                <span
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                  className="px-4 py-1.5 bg-[#DE9E48] border-2 border-black text-xl sm:text-2xl md:text-3xl font-bold text-black shadow-[3px_3px_0px_#000000]"
                >
                  Mechatronics Architect
                </span>
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="hidden sm:block text-black -mt-5"
                >
                  <path
                    d="M4 18C9 14 14 10 19 5M19 5H13M19 5V11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* <div className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest text-black/85">
                <span className="w-3 h-3 rounded-full bg-[#233391] border border-black inline-block" />
                <span>ROBOTICS &amp; PHYSICAL AI</span>
              </div> */}

              <div className="flex items-center gap-2 rotate-2">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="hidden sm:block text-black -mt-5"
                >
                  <path
                    d="M20 18C15 14 10 10 5 5M5 5H11M5 5V11"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                  className="px-4 py-1.5 bg-[#b9dbc4] border-2 border-black text-xl sm:text-2xl md:text-3xl font-bold text-black shadow-[3px_3px_0px_#000000]"
                >
                  Artistic
                </span>
              </div>
            </div>

            {/* Medallions + Large Statement */}
            <div className="w-full flex items-center justify-between max-w-5xl mt-8 sm:mt-6 px-2 sm:px-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#c85a32] bg-[#eae6de] overflow-hidden shadow-[4px_4px_0px_#000000] relative shrink-0 -rotate-3">
                <Image
                  src="/hb.png"
                  alt="Hiten Balara"
                  fill
                  className="object-cover object-top"
                  unoptimized
                />
              </div>

              <p className="font-sans font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight text-black leading-[1.1] max-w-3xl px-4">
                I build machines that bridge{" "}
                <span className="inline-block px-2.5 bg-[#E4E835] border-2 border-black">
                  code
                </span>{" "}
                and physical reality.
              </p>

              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#233391] bg-[#eae6de] overflow-hidden shadow-[4px_4px_0px_#000000] relative shrink-0 rotate-3 flex items-center justify-center">
                <Image
                  src="/leaf.png"
                  alt="Blossom Emblem"
                  width={52}
                  height={52}
                  className="object-contain"
                  unoptimized
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/Augustus_CV.pdf"
                download="Augustus_CV.pdf"
                onMouseEnter={() => sound.play("hover-tick")}
                onClick={() => sound.play("key-click")}
                className="px-6 py-3.5 border-2 border-black bg-[#111111] hover:bg-[#B82929] text-[#eae6de] hover:text-[#f7f3eb] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#DE9E48] transition-colors inline-flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 stroke-[2.5]" />
                <span>DOWNLOAD CV</span>
              </a>

              <a
                href="#about-journey"
                onMouseEnter={() => sound.play("hover-tick")}
                onClick={() => sound.play("key-click")}
                className="px-6 py-3.5 border-2 border-black bg-[#eae6de] hover:bg-[#DE9E48] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#000000] transition-colors"
              >
                ABOUT ME ↓
              </a>
            </div>
          </div>
        </section>

        {/* =================================================================
            LOWER STAGE (Handwritten "what's up" Spread + Wide Workspace Polaroid)
        ================================================================= */}
        <section
          id="about-journey"
          className="w-full relative pt-6 pb-28 sm:pb-36 px-4 sm:px-12 z-20"
        >
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-8 sm:mb-10">
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-2 ml-4 sm:ml-12"
              >
                about me!
              </span>
            </div>

            {/* 3-Column Scrapbook Spread: Portrait (3) | Handwritten Story (5) | Wide Desk Polaroid (4) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
              {/* LEFT POLAROID (3 Cols) */}
              <div className="lg:col-span-3 flex justify-center lg:justify-start">
                <div className="relative w-full max-w-[260px] sm:max-w-[280px] bg-[#f7f4ed] p-3 pb-10 border-2 border-black shadow-[5px_5px_0px_#000000] -rotate-2">
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-4 w-14 h-5 bg-[#233391]/35 border border-black/25 -rotate-12 z-20"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 right-4 w-14 h-5 bg-[#DE9E48]/75 border border-black/25 rotate-12 z-20"
                  />

                  <div className="w-full aspect-[4/4.6] border border-black overflow-hidden relative bg-[#eae6de]">
                    <Image
                      src="/hb.png"
                      alt="Hiten Balara"
                      fill
                      className="object-cover object-top"
                      unoptimized
                    />
                  </div>

                  <span
                    style={{ fontFamily: "var(--font-caveat), cursive" }}
                    className="text-xl font-bold text-black mt-2.5 block text-center"
                  >
                    Hiten · 2026
                  </span>
                </div>
              </div>

              {/* CENTER HANDWRITTEN NOTEBOOK STORY + STAMPS (5 Cols) */}
              <div className="lg:col-span-5 flex flex-col items-center text-center px-2 sm:px-3">
                <div className="relative inline-block px-6 py-1.5 mb-6">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 border-2 border-black -rotate-[0.8deg] pointer-events-none"
                  />
                  <span className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-black">
                    what&apos;s up
                  </span>
                </div>

                <p
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                  className="text-2xl sm:text-3xl md:text-[2.25rem] font-semibold text-black leading-[1.28] max-w-xl"
                >
                  I&apos;m a{" "}
                  <span className="underline decoration-[#DE9E48] decoration-4 underline-offset-4">
                    mechatronics architect
                  </span>{" "}
                  who started by tearing apart motors &amp; circuits just to see
                  how machines think. ✨ I treat schematics like
                  sketchbooks—obsessing over tactile craft, bare-metal control,
                  and building robotics &amp; assistive tech that feel genuinely
                  alive.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-3.5 w-full max-w-md">
                  {STAMP_STICKERS.map((stamp) => (
                    <div
                      key={stamp.label}
                      onMouseEnter={() => sound.play("hover-tick")}
                      className={`flex items-center gap-2 ${stamp.tilt} transition-transform duration-150 hover:scale-105`}
                    >
                      <div
                        className={`flex-1 py-2.5 px-3 border-2 border-dashed border-black ${stamp.bg} ${stamp.text} font-sans font-bold text-sm sm:text-base tracking-tight shadow-[3px_3px_0px_#000000] text-center`}
                      >
                        {stamp.label}
                      </div>
                      <div
                        className={`w-10 h-10 shrink-0 border-2 border-dashed border-black ${stamp.badgeBg} ${stamp.text} flex items-center justify-center font-bold text-base shadow-[3px_3px_0px_#000000]`}
                      >
                        {stamp.badge}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-4 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
                  <Link
                    href="https://leetcode.com/u/by_augustus/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => sound.play("hover-tick")}
                    onClick={() => sound.play("key-click")}
                    className="inline-flex items-center gap-1 underline decoration-2 underline-offset-4 hover:text-[#B82929] transition-colors"
                  >
                    <span>LEETCODE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <span>·</span>
                  <Link
                    href="https://devsora.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => sound.play("hover-tick")}
                    onClick={() => sound.play("key-click")}
                    className="inline-flex items-center gap-1 underline decoration-2 underline-offset-4 hover:text-[#233391] transition-colors"
                  >
                    <span>DEVSORA</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* RIGHT WIDE LANDSCAPE WORKSPACE POLAROID (4 Cols) */}
              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[360px] sm:max-w-[420px] bg-[#f7f4ed] p-3.5 pb-10 border-2 border-black shadow-[6px_6px_0px_#000000] rotate-2">
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 left-6 w-16 h-5 bg-[#233391]/35 border border-black/25 -rotate-12 z-20"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 right-6 w-16 h-5 bg-[#E4E835]/80 border border-black/25 rotate-12 z-20"
                  />

                  <div className="w-full aspect-[16/10] border border-black overflow-hidden relative bg-[#1a1a1d] flex items-center justify-center">
                    <Image
                      src="/ghibli/desk.png"
                      alt="My Workspace"
                      fill
                      className="object-cover"
                      unoptimized
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <span
                    style={{ fontFamily: "var(--font-caveat), cursive" }}
                    className="text-xl font-bold text-black mt-2.5 block text-center"
                  >
                    my workspace
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SEAMLESS RULED-NOTEBOOK FLOW (No Division Lines Between Hero Ending & Footer Starting) */}
      <div
        className="w-full relative"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(17, 17, 17, 0.06) 39px, rgba(17, 17, 17, 0.06) 40px)",
        }}
      >
        <WorkSection />
        <StackSection />
        <GitHubActivity />
        <ContactSection />
      </div>
    </div>
  );
}