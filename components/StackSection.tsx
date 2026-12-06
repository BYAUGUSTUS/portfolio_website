// filepath: components/StackSection.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Terminal,
  Cpu,
  Bot,
  Eye,
  Zap,
  Radio,
  Box,
  CircuitBoard,
  Code2,
  Layers,
  Container,
  Compass,
  Disc,
  Microchip,
  Accessibility,
  Braces,
  Gauge,
  Activity,
  PenTool,
  Sliders,
} from "lucide-react";

interface StackBook {
  id: string;
  title: string;
  subLabel?: string;
  summary: string;
  heightClass: string;
  spineWidth: number;
  coverWidth: number;
  spineBg: string;
  coverBg: string;
  textColor: string;
  accentColor: string;
  splitTop?: { bg: string; text: string; label: string };
  icon: React.ReactNode;
}

const UPPER_RACK_BOOKS: StackBook[] = [
  {
    id: "cpp",
    title: "C++",
    subLabel: "FIRMWARE",
    summary: "Deterministic bare-metal firmware and high-frequency real-time control loops.",
    heightClass: "h-[242px] sm:h-[282px]",
    spineWidth: 52,
    coverWidth: 196,
    spineBg: "linear-gradient(90deg, #c9cc29 0%, #eef23d 25%, #dfe332 85%, #a8ab1e 100%)",
    coverBg: "#e4e835",
    textColor: "#111111",
    accentColor: "#111111",
    icon: <Cpu className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "stm32",
    title: "STM32H7",
    subLabel: "MCU & POWER",
    summary: "Industrial electrical schematics, DC/DC filtering, PWM timers & Ethernet telemetry.",
    heightClass: "h-[256px] sm:h-[298px]",
    spineWidth: 50,
    coverWidth: 194,
    spineBg: "linear-gradient(90deg, #a62626 0%, #d93838 24%, #b82929 82%, #7d1919 100%)",
    coverBg: "#c42b2b",
    textColor: "#f7f3eb",
    accentColor: "#f7f3eb",
    icon: <Zap className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "teensy",
    title: "Teensy 4.1",
    subLabel: "HIGH-SPEED",
    summary: "Competition-ready maze-solving L1N16R-V3 firmware and dynamic speed profiling.",
    heightClass: "h-[238px] sm:h-[276px]",
    spineWidth: 48,
    coverWidth: 190,
    spineBg: "linear-gradient(90deg, #275e73 0%, #3a829c 25%, #2d6c82 85%, #1b4454 100%)",
    coverBg: "#2e6d85",
    textColor: "#f4f1ea",
    accentColor: "#e6f4f8",
    icon: <Gauge className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "rpi",
    title: "Raspberry Pi 5",
    subLabel: "COMPUTE",
    summary: "Core onboard compute for PhoenixDeck cyberdeck and 6-DOF voice-controlled robotics.",
    heightClass: "h-[248px] sm:h-[290px]",
    spineWidth: 50,
    coverWidth: 194,
    spineBg: "linear-gradient(90deg, #d6cfc2 0%, #f2ede4 24%, #e5dfd3 85%, #bfb8aa 100%)",
    coverBg: "#ebe5d8",
    textColor: "#1f6e43",
    accentColor: "#1f6e43",
    icon: <Microchip className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "esp32",
    title: "ESP32",
    subLabel: "RF & IOT",
    summary: "Wireless field-testing modules, low-latency RF telemetry & portable IoT nodes.",
    heightClass: "h-[230px] sm:h-[268px]",
    spineWidth: 44,
    coverWidth: 184,
    spineBg: "linear-gradient(90deg, #9e3819 0%, #cf4c25 25%, #b53f1c 85%, #7a2910 100%)",
    coverBg: "#bd421e",
    textColor: "#f7f3eb",
    accentColor: "#f7f3eb",
    icon: <Radio className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "jetson",
    title: "NVIDIA Jetson",
    subLabel: "EDGE AI",
    summary: "GPU-accelerated spatial perception and autonomous mobile assistant inference.",
    heightClass: "h-[260px] sm:h-[304px]",
    spineWidth: 52,
    coverWidth: 196,
    spineBg: "linear-gradient(90deg, #1b2875 0%, #2b3ea8 25%, #22318c 85%, #131c54 100%)",
    coverBg: "#233391",
    textColor: "#f7f3eb",
    accentColor: "#DE9E48",
    icon: <Layers className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "sensors",
    title: "QTR & Encoders",
    subLabel: "ACTUATION",
    summary: "16-channel IR sensor arrays, N20 quadrature encoders & TB6612FNG motor drivers.",
    heightClass: "h-[236px] sm:h-[274px]",
    spineWidth: 48,
    coverWidth: 192,
    spineBg: "linear-gradient(90deg, #c27829 0%, #e8963c 25%, #d4842f 85%, #995c1c 100%)",
    coverBg: "#d98832",
    textColor: "#141414",
    accentColor: "#141414",
    splitTop: { bg: "#f4f1ea", text: "#141414", label: "I/O" },
    icon: <Activity className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "lidar",
    title: "LiDAR & Sensors",
    subLabel: "PERCEPTION",
    summary: "Spatial environment mapping, IMU odometry & multi-sensor fusion pipelines.",
    heightClass: "h-[244px] sm:h-[286px]",
    spineWidth: 48,
    coverWidth: 190,
    spineBg: "linear-gradient(90deg, #b59ac9 0%, #d7bde8 25%, #c3a6d9 85%, #967ba8 100%)",
    coverBg: "#cbb0e0",
    textColor: "#141414",
    accentColor: "#141414",
    icon: <Compass className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "adrc",
    title: "ADRC & PID",
    subLabel: "CONTROL",
    summary: "Active disturbance rejection control, 6-DOF kinematics & trajectory smoothing.",
    heightClass: "h-[252px] sm:h-[294px]",
    spineWidth: 52,
    coverWidth: 196,
    spineBg: "linear-gradient(90deg, #33312e 0%, #4d4a46 25%, #3d3b37 85%, #242220 100%)",
    coverBg: "#3d3b37",
    textColor: "#e8e3d8",
    accentColor: "#DE9E48",
    icon: <Bot className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "hmi",
    title: "HMI & Access Tech",
    subLabel: "SYSTEMS",
    summary: "SignifyAI & SonoAI real-time speech-to-ASL translation and assistive interfaces.",
    heightClass: "h-[234px] sm:h-[272px]",
    spineWidth: 48,
    coverWidth: 190,
    spineBg: "linear-gradient(90deg, #1d5c2b 0%, #2b823e 25%, #236e33 85%, #14421e 100%)",
    coverBg: "#247034",
    textColor: "#e8f53b",
    accentColor: "#e8f53b",
    icon: <Accessibility className="w-7 h-7 stroke-[2]" />,
  },
];

const LOWER_RACK_BOOKS: StackBook[] = [
  {
    id: "fusion",
    title: "Fusion 360",
    subLabel: "CAD",
    summary: "Parametric robot chassis, custom cyberdeck enclosures & precision assemblies.",
    heightClass: "h-[254px] sm:h-[296px]",
    spineWidth: 54,
    coverWidth: 196,
    spineBg: "linear-gradient(90deg, #d8d4cc 0%, #f5f2eb 22%, #e8e4dc 86%, #c2beb6 100%)",
    coverBg: "#eeebe3",
    textColor: "#1c7c54",
    accentColor: "#1c7c54",
    icon: <Box className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "kicad",
    title: "KiCad",
    subLabel: "PCB",
    summary: "Multi-layer power distribution schematics, DC/DC filtering & motor driver boards.",
    heightClass: "h-[244px] sm:h-[284px]",
    spineWidth: 48,
    coverWidth: 190,
    spineBg: "linear-gradient(90deg, #c27829 0%, #e8963c 25%, #d4842f 85%, #995c1c 100%)",
    coverBg: "#d98832",
    textColor: "#141414",
    accentColor: "#141414",
    splitTop: { bg: "#f4f1ea", text: "#141414", label: "PCB" },
    icon: <CircuitBoard className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "easyeda",
    title: "EasyEDA",
    subLabel: "SCHEMATICS",
    summary: "Rapid hardware prototyping, custom sensor breakouts & component footprint design.",
    heightClass: "h-[232px] sm:h-[270px]",
    spineWidth: 46,
    coverWidth: 186,
    spineBg: "linear-gradient(90deg, #275e73 0%, #3a829c 25%, #2d6c82 85%, #1b4454 100%)",
    coverBg: "#2e6d85",
    textColor: "#f4f1ea",
    accentColor: "#e6f4f8",
    icon: <Sliders className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "blender",
    title: "Blender",
    subLabel: "3D DESIGN",
    summary: "Industrial product visualization, kinematic rigging & hardware prototype renders.",
    heightClass: "h-[238px] sm:h-[278px]",
    spineWidth: 46,
    coverWidth: 188,
    spineBg: "linear-gradient(90deg, #9e3819 0%, #cf4c25 25%, #b53f1c 85%, #7a2910 100%)",
    coverBg: "#bd421e",
    textColor: "#f7f3eb",
    accentColor: "#f7f3eb",
    icon: <PenTool className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "python",
    title: "Python",
    subLabel: "AI & ROBOTICS",
    summary: "Deep learning pipelines, voice-controlled robotics & ASTRA assistant orchestration.",
    heightClass: "h-[258px] sm:h-[302px]",
    spineWidth: 52,
    coverWidth: 196,
    spineBg: "linear-gradient(90deg, #dcd9d0 0%, #faf8f2 25%, #efece4 85%, #c7c4bc 100%)",
    coverBg: "#f5f2ea",
    textColor: "#22318c",
    accentColor: "#22318c",
    icon: <Code2 className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "yolov8",
    title: "YOLOv8 & CV",
    subLabel: "VISION",
    summary: "Real-time object detection, OpenCV camera previews & visual gesture tracking.",
    heightClass: "h-[246px] sm:h-[288px]",
    spineWidth: 50,
    coverWidth: 192,
    spineBg: "linear-gradient(90deg, #b59ac9 0%, #d7bde8 25%, #c3a6d9 85%, #967ba8 100%)",
    coverBg: "#cbb0e0",
    textColor: "#141414",
    accentColor: "#141414",
    icon: <Eye className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "typescript",
    title: "TypeScript",
    subLabel: "WEB & UI",
    summary: "Crisis Compass, Cosmic Explorer & real-time mission telemetry interfaces.",
    heightClass: "h-[250px] sm:h-[292px]",
    spineWidth: 50,
    coverWidth: 192,
    spineBg: "linear-gradient(90deg, #1b2875 0%, #2b3ea8 25%, #22318c 85%, #131c54 100%)",
    coverBg: "#233391",
    textColor: "#f7f3eb",
    accentColor: "#DE9E48",
    icon: <Braces className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "java",
    title: "Java & DSP",
    subLabel: "60 FPS ENGINE",
    summary: "Audiophile FLAC/WAV turntable & DJ mixer with 60 FPS vinyl scratching physics.",
    heightClass: "h-[234px] sm:h-[272px]",
    spineWidth: 46,
    coverWidth: 186,
    spineBg: "linear-gradient(90deg, #a62626 0%, #d93838 24%, #b82929 82%, #7d1919 100%)",
    coverBg: "#c42b2b",
    textColor: "#f7f3eb",
    accentColor: "#f7f3eb",
    icon: <Disc className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "linux",
    title: "Linux",
    subLabel: "INFRA",
    summary: "Embedded POSIX environments, systemd services & headless field deployments.",
    heightClass: "h-[252px] sm:h-[294px]",
    spineWidth: 50,
    coverWidth: 192,
    spineBg: "linear-gradient(90deg, #33312e 0%, #4d4a46 25%, #3d3b37 85%, #242220 100%)",
    coverBg: "#3d3b37",
    textColor: "#e8e3d8",
    accentColor: "#DE9E48",
    icon: <Terminal className="w-7 h-7 stroke-[2]" />,
  },
  {
    id: "docker",
    title: "Docker & Net",
    subLabel: "AUTOMATION",
    summary: "Containerized edge workloads, Ethernet/Socket telemetry & automated CI pipelines.",
    heightClass: "h-[240px] sm:h-[280px]",
    spineWidth: 48,
    coverWidth: 190,
    spineBg: "linear-gradient(90deg, #1d5c2b 0%, #2b823e 25%, #236e33 85%, #14421e 100%)",
    coverBg: "#247034",
    textColor: "#e8f53b",
    accentColor: "#e8f53b",
    icon: <Container className="w-7 h-7 stroke-[2]" />,
  },
];

function WoodenRack({
  books,
  activeId,
  onHoverBook,
  onClickBook,
}: {
  books: StackBook[];
  activeId: string | null;
  onHoverBook: (id: string) => void;
  onClickBook: (id: string) => void;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <div
        className="min-w-[640px] lg:min-w-0 flex items-end justify-center gap-1 sm:gap-1.5 lg:gap-2 px-4 sm:px-8 pt-7 sm:pt-9"
        style={{ perspective: "1500px" }}
      >
        {books.map((book) => {
          const isOpen = activeId === book.id;

          return (
            <div
              key={book.id}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              aria-label={book.title}
              onMouseEnter={() => onHoverBook(book.id)}
              onClick={() => onClickBook(book.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClickBook(book.id);
                }
              }}
              style={{
                width: isOpen ? book.coverWidth : book.spineWidth,
                zIndex: isOpen ? 30 : 1,
                transitionProperty: "width",
                transitionDuration: "460ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: isOpen ? "0ms" : "90ms",
              }}
              className={`relative ${book.heightClass} shrink-0 cursor-pointer focus:outline-none`}
            >
              {/* 3D Book Assembly (Sequenced Pivot Delay So Neighboring Books Part First) */}
              <div
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "left center",
                  transform: isOpen
                    ? "translateY(-6px) rotateY(-54deg)"
                    : "translateY(0px) rotateY(0deg)",
                  transitionProperty: "transform",
                  transitionDuration: "480ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: isOpen ? "80ms" : "0ms",
                }}
                className="w-full h-full relative"
              >
                {/* 1. Curved Book Spine */}
                <div
                  style={{
                    width: book.spineWidth,
                    background: book.spineBg,
                    color: book.textColor,
                    backfaceVisibility: "hidden",
                  }}
                  className="absolute inset-y-0 left-0 rounded-t-[3px] border-x border-t border-black/85 flex flex-col items-center justify-between overflow-hidden shadow-[inset_0_2px_3px_rgba(255,255,255,0.28),inset_0_-3px_5px_rgba(0,0,0,0.4),2px_0_5px_rgba(0,0,0,0.35)]"
                >
                  {book.splitTop ? (
                    <div
                      style={{
                        backgroundColor: book.splitTop.bg,
                        color: book.splitTop.text,
                      }}
                      className="w-full py-2.5 flex items-center justify-center border-b border-black/30 font-sans font-black text-[10px] tracking-wider"
                    >
                      {book.splitTop.label}
                    </div>
                  ) : (
                    <div className="pt-3 flex flex-col items-center gap-1 opacity-75">
                      <span className="w-3.5 h-[1.5px] bg-current" />
                      <span className="w-3.5 h-[1.5px] bg-current" />
                    </div>
                  )}

                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="font-serif font-black text-sm sm:text-[16px] tracking-wider whitespace-nowrap my-auto"
                  >
                    {book.title}
                  </span>

                  <div className="pb-3 flex flex-col items-center gap-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-current/40"
                      style={{ backgroundColor: book.accentColor }}
                    />
                  </div>
                </div>

                {/* 2. Front Cover (Smoothly Fades & Rotates Open After Spine Parts) */}
                <div
                  style={{
                    width: book.coverWidth,
                    left: book.spineWidth,
                    backgroundColor: book.coverBg,
                    color: book.textColor,
                    transformOrigin: "left center",
                    transform: "rotateY(54deg)",
                    opacity: isOpen ? 1 : 0,
                    pointerEvents: isOpen ? "auto" : "none",
                    transitionProperty: "opacity",
                    transitionDuration: "260ms",
                    transitionTimingFunction: "ease",
                    transitionDelay: isOpen ? "120ms" : "0ms",
                  }}
                  className="absolute inset-y-0 rounded-tr-[4px] border-y border-r border-black p-4 sm:p-5 flex flex-col justify-between shadow-[10px_8px_18px_rgba(0,0,0,0.45),inset_4px_0_8px_rgba(0,0,0,0.28)]"
                >
                  {/* Realistic Paper Page Edges */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-[3px] right-0 w-[5px] bg-[repeating-linear-gradient(to_right,#f5f1e6_0px,#f5f1e6_1px,#d6d0c4_1px,#d6d0c4_2px)] border-l border-black/25"
                  />

                  <div>
                    <div
                      className="w-11 h-11 rounded-[2px] border border-current/35 flex items-center justify-center"
                      style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
                    >
                      {book.icon}
                    </div>

                    <h3 className="font-serif font-black text-lg sm:text-xl uppercase tracking-tight mt-3.5 leading-tight">
                      {book.title}
                    </h3>

                    {book.subLabel && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-75 block mt-1">
                        {book.subLabel}
                      </span>
                    )}
                  </div>

                  <p className="font-sans text-[11px] sm:text-xs leading-snug opacity-95 border-t border-current/25 pt-2.5 pr-1">
                    {book.summary}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function StackSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const handleHoverBook = (id: string) => {
    clearTimer();
    hoverTimerRef.current = setTimeout(() => {
      setActiveId(id);
    }, 110);
  };

  const handleClickBook = (id: string) => {
    clearTimer();
    setActiveId((prev) => (prev === id ? null : id));
  };

  const handleLeaveCabinet = () => {
    clearTimer();
    hoverTimerRef.current = setTimeout(() => {
      setActiveId(null);
    }, 140);
  };

return (
    <section
      id="stack"
      className="w-full py-16 sm:py-24 px-4 sm:px-12 select-none scroll-mt-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Artified Scrapbook Header (No Division Line) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8">
          <div>
            <span
              style={{ fontFamily: "var(--font-caveat), cursive" }}
              className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-2 mb-1"
            >
              tools on my shelf ↘
            </span>

            <div className="relative inline-block px-4 sm:px-6 py-2">
              <div
                aria-hidden="true"
                className="absolute inset-0 border-2 border-[#233391] -rotate-[0.6deg] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-black/45 rotate-[0.6deg] pointer-events-none"
              />
              <h2 className="font-serif font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-black leading-none relative z-10">
                Stack &amp;{" "}
                <span className="inline-block px-2 bg-[#DE9E48] border border-black">
                  Capabilities
                </span>
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1 rounded-full border border-black bg-[#f2e2b6] font-mono text-[11px] font-bold uppercase tracking-widest text-black shadow-[2px_2px_0px_#000000] -rotate-2">
              HARDWARE
            </span>
            <span className="px-3.5 py-1 rounded-full border border-black bg-[#b9dbc4] font-mono text-[11px] font-bold uppercase tracking-widest text-black shadow-[2px_2px_0px_#000000] rotate-1">
              FIRMWARE &amp; AI
            </span>
          </div>
        </div>

        {/* Full-Width Rectangular Brown Wooden Bookcase (Unchanged Core) */}
        <div className="mt-6 sm:mt-10 w-full">
          <div
            onMouseLeave={handleLeaveCabinet}
            className="w-full border-2 border-black shadow-[6px_6px_0px_#000000] sm:shadow-[10px_10px_0px_#000000] overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, #7c4d27 0%, #683f1e 50%, #583417 100%)",
            }}
          >
            {/* Top Wooden Crown Molding */}
            <div className="w-full h-4 sm:h-5 border-b-2 border-black bg-gradient-to-b from-[#946036] via-[#7c4d27] to-[#5d3719]" />

            {/* Cabinet Body (Left Wall + 2 Recessed Racks + Right Wall) */}
            <div className="flex items-stretch">
              <div className="w-3.5 sm:w-5 shrink-0 border-r-2 border-black bg-gradient-to-r from-[#8c5930] via-[#734622] to-[#563216]" />

              <div
                className="flex-1 min-w-0 flex flex-col"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, #4a2c15 0%, #361f0e 75%, #291609 100%)",
                }}
              >
                <div className="relative shadow-[inset_0_12px_22px_rgba(0,0,0,0.55)]">
                  <WoodenRack
                    books={UPPER_RACK_BOOKS}
                    activeId={activeId}
                    onHoverBook={handleHoverBook}
                    onClickBook={handleClickBook}
                  />
                </div>

                <div className="w-full h-4 sm:h-5 border-y-2 border-black bg-gradient-to-b from-[#966137] via-[#784b26] to-[#522f14] shadow-[0_6px_14px_rgba(0,0,0,0.55)] z-20" />

                <div className="relative shadow-[inset_0_12px_22px_rgba(0,0,0,0.55)]">
                  <WoodenRack
                    books={LOWER_RACK_BOOKS}
                    activeId={activeId}
                    onHoverBook={handleHoverBook}
                    onClickBook={handleClickBook}
                  />
                </div>
              </div>

              <div className="w-3.5 sm:w-5 shrink-0 border-l-2 border-black bg-gradient-to-l from-[#8c5930] via-[#734622] to-[#563216]" />
            </div>

            {/* Bottom Wooden Plinth Base */}
            <div className="w-full h-5 sm:h-6 border-t-2 border-black bg-gradient-to-b from-[#8c5930] via-[#6e4320] to-[#472810]" />
          </div>
        </div>
      </div>
    </section>
  );
}