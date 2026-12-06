// filepath: components/WorkSection.tsx
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  Lock,
  GitBranch,
  BookOpen,
  Layers,
} from "lucide-react";
import { sound } from "@/lib/soundEngine";

interface ProjectSpec {
  label: string;
  value: string;
}

interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  status: string;
  size: "featured" | "medium" | "compact";
  summary: string;
  image: string;
  accent: string;
  badgeBg: string;
  stripeBg: string;
  tapeBg: string;
  cardTilt: string;
  tags: string[];
  architectureNotes: string[];
  specs: ProjectSpec[];
  repoUrl: string;
  docsUrl: string;
}

const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    slug: "six-dof-arm",
    title: "6-DOF Voice Robotic Arm",
    category: "Mechatronics & Physical AI",
    status: "Hardware",
    size: "featured",
    summary:
      "AI-powered, voice-controlled 6-DOF articulated manipulator built on Raspberry Pi 5 with YOLOv8 object detection, smooth servo motion, and hands-free presets.",
    image: "/projects/project1.png",
    accent: "bg-[#DE9E48]/22",
    badgeBg: "bg-[#DE9E48] text-black",
    stripeBg: "bg-[#DE9E48]",
    tapeBg: "bg-[#b9dbc4]/85",
    cardTilt: "lg:-rotate-[0.4deg]",
    tags: ["Raspberry Pi 5", "YOLOv8", "Python", "6-DOF Kinematics"],
    architectureNotes: [
      "Real-time camera preview and YOLOv8 spatial object localization paired with smooth trajectory interpolation across all six articulated joints.",
      "Voice-commanded execution pipeline enabling hands-free pick-and-place presets and natural-language workspace interaction.",
    ],
    specs: [
      { label: "Degrees of Freedom", value: "6-Axis Articulated" },
      { label: "Compute Node", value: "Raspberry Pi 5" },
      { label: "Vision Engine", value: "YOLOv8 Real-Time" },
      { label: "Control Mode", value: "Voice + Motion Presets" },
    ],
    repoUrl: "https://github.com/BYAUGUSTUS/6-DOF-Voice-Controlled-Robotic-Arm",
    docsUrl: "https://github.com/BYAUGUSTUS",
  },
  {
    slug: "sonoai-signify",
    title: "SignifyAI & SonoAI",
    category: "Accessibility & Vision",
    status: "V1 Complete",
    size: "compact",
    summary:
      "Real-time AI communication bridge converting spoken audio and video into American Sign Language gestures for deaf accessibility.",
    image: "/projects/project4.png",
    accent: "bg-[#B82929]/18",
    badgeBg: "bg-[#B82929] text-[#f7f3eb]",
    stripeBg: "bg-[#B82929]",
    tapeBg: "bg-[#E4E835]/85",
    cardTilt: "lg:rotate-[0.6deg]",
    tags: ["Computer Vision", "TypeScript", "Deep Learning"],
    architectureNotes: [
      "Low-latency speech-to-sign translation pipeline pairing acoustic transcription with real-time gesture synthesis.",
      "Built as an inclusive human-machine interface focused on frictionless everyday communication.",
    ],
    specs: [
      { label: "Modality", value: "Speech + Video → ASL" },
      { label: "Pipeline", value: "Deep Learning + CV" },
      { label: "Domain", value: "Accessibility Tech" },
      { label: "Status", value: "V1 Completed" },
    ],
    repoUrl: "https://github.com/BYAUGUSTUS/SignifyAI",
    docsUrl: "https://github.com/BYAUGUSTUS",
  },
  {
    slug: "phoenix-deck",
    title: "PhoenixDeck Cyberdeck",
    category: "Embedded Systems",
    status: "Hardware",
    size: "medium",
    summary:
      "Open-source modular handheld computer built on Raspberry Pi 5 with a touchscreen tablet interface and detachable field hardware for RF, IoT, and robotics testing.",
    image: "/projects/project2.png",
    accent: "bg-[#2D6C82]/20",
    badgeBg: "bg-[#2D6C82] text-[#f7f3eb]",
    stripeBg: "bg-[#2D6C82]",
    tapeBg: "bg-[#DE9E48]/80",
    cardTilt: "lg:rotate-[0.35deg]",
    tags: ["Raspberry Pi 5", "RF / IoT", "Fusion 360", "Linux"],
    architectureNotes: [
      "Custom CAD-designed modular chassis housing a touchscreen display, detachable control deck, and expandable hardware I/O bays.",
      "Engineered as a portable field-programming and diagnostics terminal for autonomous robots and wireless sensor nodes.",
    ],
    specs: [
      { label: "Core Compute", value: "Raspberry Pi 5" },
      { label: "Form Factor", value: "Modular Handheld Deck" },
      { label: "Field Interfaces", value: "RF, IoT & Robotics I/O" },
      { label: "Enclosure", value: "Custom CAD Assembly" },
    ],
    repoUrl: "https://github.com/BYAUGUSTUS/PhoenixDeck",
    docsUrl: "https://github.com/BYAUGUSTUS",
  },
  {
    slug: "l1n16r-v3",
    title: "L1N16R-V3 Competition Bot",
    category: "High-Speed Firmware",
    status: "C++ Firmware",
    size: "medium",
    summary:
      "Competition-ready firmware for a high-speed maze-solving line follower using Teensy 4.1, 16-channel QTR IR array, N20 encoders, and ADRC + PID control.",
    image: "/projects/project3.png",
    accent: "bg-[#247034]/18",
    badgeBg: "bg-[#247034] text-[#f7f3eb]",
    stripeBg: "bg-[#247034]",
    tapeBg: "bg-[#c3a6d9]/85",
    cardTilt: "lg:-rotate-[0.45deg]",
    tags: ["Teensy 4.1", "C++", "ADRC + PID", "16x IR Array"],
    architectureNotes: [
      "Deterministic high-frequency sensor sampling across a 16-sensor QTR array paired with quadrature N20 encoder odometry.",
      "Combines Active Disturbance Rejection Control (ADRC) with PID and dynamic corner speed profiling.",
    ],
    specs: [
      { label: "Microcontroller", value: "Teensy 4.1" },
      { label: "Sensor Array", value: "16-Channel QTR IR" },
      { label: "Control Law", value: "ADRC + PID + Profiling" },
      { label: "Actuation", value: "N20 Encoders + TB6612" },
    ],
    repoUrl: "https://github.com/BYAUGUSTUS/L1N16R-V3",
    docsUrl: "https://github.com/BYAUGUSTUS",
  },
];

function getCardSpanClass(size: ProjectItem["size"]): string {
  switch (size) {
    case "featured":
      return "col-span-1 lg:col-span-8";
    case "medium":
      return "col-span-1 lg:col-span-6";
    case "compact":
    default:
      return "col-span-1 lg:col-span-4";
  }
}

export default function WorkSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const openProject = (project: ProjectItem) => {
    sound.play("paper-slide");
    setSelectedProject(project);
  };

  const closeProject = () => {
    sound.play("paper-slide");
    setSelectedProject(null);
  };

  const openEasterEgg = () => {
    sound.play("easter-egg");
    setShowEasterEgg(true);
  };

  const closeEasterEgg = () => {
    sound.play("key-click");
    setShowEasterEgg(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showEasterEgg) {
          closeEasterEgg();
        } else if (selectedProject) {
          closeProject();
        }
      }
    };

    if (selectedProject || showEasterEgg) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, showEasterEgg]);

  return (
    <>
      <section
        id="work"
        className="w-full py-16 sm:py-24 px-4 sm:px-12 select-none scroll-mt-12"
      >
        <div className="max-w-7xl mx-auto">
          {/* Artified Scrapbook Header (No Division Line) */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8">
            <div>
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-2 mb-1"
              >
                builds &amp; prototypes ↘
              </span>

              <div className="relative inline-block px-4 sm:px-6 py-2">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border-2 border-[#c85a32] -rotate-[0.7deg] pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border border-black/45 rotate-[0.5deg] pointer-events-none"
                />
                <h2 className="font-serif font-black text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-black leading-none relative z-10">
                  Selected{" "}
                  <span className="inline-block px-2 bg-[#E4E835] border border-black">
                    Work
                  </span>
                </h2>
              </div>
            </div>

            <Link
              href="https://github.com/BYAUGUSTUS"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.play("hover-tick")}
              onClick={() => sound.play("key-click")}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 sm:py-3 border-2 border-dashed border-black bg-[#b9dbc4] hover:bg-[#E4E835] text-black font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest transition-all duration-150 shadow-[4px_4px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 rotate-1 w-fit"
            >
              <span>All 45 Repositories</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>

          {/* Scrapbook Project Grid with Masking Tape & Stamp Cuts */}
          <div className="mt-4 sm:mt-8 grid grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-7">
            {FLAGSHIP_PROJECTS.map((project) => {
              const isFeatured = project.size === "featured";
              return (
                <div
                  key={project.slug}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => sound.play("hover-tick")}
                  onClick={() => openProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openProject(project);
                    }
                  }}
                  className={`${getCardSpanClass(project.size)} ${
                    project.cardTilt
                  } group relative border-2 border-black bg-[#f7f4ed] shadow-[4px_4px_0px_#000000] sm:shadow-[7px_7px_0px_#000000] hover:shadow-[9px_9px_0px_#000000] hover:rotate-0 hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between`}
                >
                  {/* Translucent Masking Tape Strip */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:block absolute -top-3 left-6 w-16 h-5 ${project.tapeBg} border border-black/30 -rotate-6 z-20 pointer-events-none`}
                  />

                  <div>
                    <div
                      className={`w-full h-2 border-b border-black ${project.stripeBg}`}
                    />

                    <div
                      className={`w-full relative border-b-2 border-black overflow-hidden ${
                        project.accent
                      } ${
                        isFeatured
                          ? "h-28 sm:h-52 lg:h-64"
                          : "h-28 sm:h-44 lg:h-48"
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        unoptimized
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>

                    <div className="p-3.5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <h3 className="font-serif font-black text-sm sm:text-xl lg:text-2xl uppercase tracking-tight text-black leading-snug">
                          {project.title}
                        </h3>

                        <span
                          className={`px-2.5 py-0.5 border border-dashed border-black font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_#000000] ${project.badgeBg}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <p
                        style={{ fontFamily: "var(--font-caveat), cursive" }}
                        className="text-base sm:text-xl font-bold text-black/75 mt-1"
                      >
                        {project.category}
                      </p>

                      <p className="font-sans text-[11px] sm:text-sm text-black/85 leading-relaxed mt-2 line-clamp-2 sm:line-clamp-3">
                        {project.summary}
                      </p>

                      <div className="hidden sm:flex flex-wrap gap-1.5 mt-4">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full border border-black/50 bg-[#eae6de] font-mono text-[11px] font-semibold text-black/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-3.5 sm:px-6 py-2.5 sm:py-3.5 border-t border-dashed border-black/35 flex items-center justify-between font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-black bg-[#eae6de]/60 group-hover:bg-[#E4E835]/45 transition-colors">
                    <span>Open Blueprint</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Print-Sheet Case Study Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProject}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="relative z-10 w-full max-w-2xl h-full bg-[#eae6de] manga-paper border-l-2 border-black shadow-[-10px_0px_30px_rgba(0,0,0,0.3)] flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="sticky top-0 z-20 bg-[#eae6de] border-b-2 border-black">
                  <div className={`w-full h-2 ${selectedProject.stripeBg}`} />
                  <div className="px-5 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between">
                    <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black/75">
                      {selectedProject.category}
                    </span>
                    <button
                      onClick={closeProject}
                      aria-label="Close project sheet"
                      className="p-1.5 sm:p-2 border-2 border-black bg-[#eae6de] hover:bg-[#B82929] text-black hover:text-[#f7f3eb] transition-colors shadow-[2px_2px_0px_#000000] cursor-pointer"
                    >
                      <X className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                <div className="p-5 sm:p-8 space-y-6 sm:space-y-8">
                  <div>
                    <h3 className="font-serif font-black text-2xl sm:text-4xl uppercase tracking-tight text-black leading-none">
                      {selectedProject.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-base text-black/85 leading-relaxed mt-3">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div
                    className={`w-full aspect-video border-2 border-black shadow-[4px_4px_0px_#000000] sm:shadow-[5px_5px_0px_#000000] relative overflow-hidden ${selectedProject.accent}`}
                  >
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      fill
                      className="object-cover object-center"
                      unoptimized
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-2 font-serif font-black text-xs sm:text-sm uppercase tracking-widest text-black pb-2.5 border-b border-black">
                      <Layers className="w-4 h-4" />
                      <span>Hardware &amp; Control Specifications</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {selectedProject.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="p-3 sm:p-3.5 border-2 border-black bg-[#f7f4ed] shadow-[3px_3px_0px_#000000]"
                        >
                          <div className="font-mono text-[10px] sm:text-xs uppercase text-black/65">
                            {spec.label}
                          </div>
                          <div className="font-serif font-black text-sm sm:text-base text-black mt-1">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-serif font-black text-xs sm:text-sm uppercase tracking-widest text-black pb-2 border-b border-black">
                      Architecture Notes
                    </h4>
                    {selectedProject.architectureNotes.map((note, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-xs sm:text-base text-black/85 leading-relaxed"
                      >
                        {note}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 z-20 bg-[#eae6de] border-t-2 border-black p-4 sm:px-8 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5">
                  <Link
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.play("key-click")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border-2 border-black bg-[#eae6de] hover:bg-[#247034] text-black hover:text-[#f7f3eb] font-serif font-black text-[11px] sm:text-xs uppercase tracking-widest shadow-[3px_3px_0px_#000000] transition-colors"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </Link>

                  <Link
                    href={selectedProject.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.play("key-click")}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border-2 border-black bg-[#eae6de] hover:bg-[#2D6C82] text-black hover:text-[#f7f3eb] font-serif font-black text-[11px] sm:text-xs uppercase tracking-widest shadow-[3px_3px_0px_#000000] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Docs</span>
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={openEasterEgg}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border-2 border-black bg-black text-[#eae6de] hover:bg-[#E4E835] hover:text-black font-serif font-black text-[11px] sm:text-xs uppercase tracking-widest shadow-[3px_3px_0px_#000000] transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Classified Spec</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Expanded Video Easter Egg Modal */}
      <AnimatePresence>
        {showEasterEgg && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeEasterEgg}
              className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative z-10 w-[92vw] max-w-5xl"
            >
              <button
                onClick={closeEasterEgg}
                aria-label="Close video"
                className="absolute -top-11 right-0 p-2 border-2 border-black bg-[#eae6de] hover:bg-[#B82929] text-black hover:text-[#f7f3eb] shadow-[3px_3px_0px_#000000] cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>

              <div className="w-full aspect-video bg-black border-2 border-black shadow-[10px_10px_0px_#E4E835] overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1"
                  title="Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}