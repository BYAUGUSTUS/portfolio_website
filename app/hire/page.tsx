// filepath: app/hire/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  Send,
  Sparkles,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import SoundToggle from "@/components/SoundToggle";
import { sound } from "@/lib/soundEngine";

const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "18b56a25-517a-416f-9dd5-ea96d7ea6a13";

const TARGET_EMAIL = "by.augustus.info@gmail.com";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Blueprint & Vibe",
    desc: "15-min scope sync. We lock your layout, aesthetic direction, and exact deliverables.",
    bg: "bg-[#DE9E48]",
    tilt: "rotate-0 sm:-rotate-1",
  },
  {
    step: "02",
    title: "Bare-Metal Build",
    desc: "Hand-coded Next.js + custom motion & art. Zero bloated templates or laggy scripts.",
    bg: "bg-[#b9dbc4]",
    tilt: "rotate-0 sm:rotate-1",
  },
  {
    step: "03",
    title: "Deploy & Handoff",
    desc: "Live on a free .vercel.app URL (or your domain) with full source code and zero lock-in.",
    bg: "bg-[#f2e2b6]",
    tilt: "rotate-0 sm:-rotate-1",
  },
];

interface BundleTier {
  id: string;
  tag: string;
  name: string;
  price: string;
  priceSub: string;
  note: string;
  featured?: boolean;
  isCustom?: boolean;
  tapeLeft: string;
  tapeRight: string;
  tilt: string;
  features: string[];
}

const BUNDLES: BundleTier[] = [
  {
    id: "launchpad",
    tag: "BUNDLE 01 · STARTER / SOLO",
    name: "Launchpad",
    price: "₹4,999",
    priceSub: "3–4 days · 1 revision",
    note: "clean 1-page flagship",
    tapeLeft: "bg-[#233391]/35",
    tapeRight: "bg-[#DE9E48]/75",
    tilt: "rotate-0 sm:-rotate-1",
    features: [
      "Custom single-page portfolio, bio, or product landing page",
      "Clean typography, responsive mobile layout & crisp styling",
      "On-page SEO, OpenGraph share card & free .vercel.app deploy",
      "Contact / social links + full source code handoff",
    ],
  },
  {
    id: "craft-engine",
    tag: "BUNDLE 02 · MOST POPULAR",
    name: "Craft Engine",
    price: "₹12,999",
    priceSub: "7–10 days · 3 revisions",
    note: "full multi-page brand world",
    featured: true,
    tapeLeft: "bg-[#B82929]/45",
    tapeRight: "bg-[#E4E835]/85",
    tilt: "rotate-0",
    features: [
      "3 to 5 custom-designed pages (Home, Work, Studio, etc.)",
      "Bespoke zine/editorial art direction & Framer Motion",
      "MDX blog / case-study engine or CMS integration",
      "95+ Lighthouse tuning & custom domain hookup (if owned)",
      "10 days post-launch bug & tweak support included",
    ],
  },
  {
    id: "full-stack-lab",
    tag: "BUNDLE 03 · PRODUCT / SAAS",
    name: "Full-Stack Lab",
    price: "₹24,999",
    priceSub: "2–3 weeks · 5 revisions",
    note: "web app + backend + logic",
    tapeLeft: "bg-[#247034]/40",
    tapeRight: "bg-[#DE9E48]/75",
    tilt: "rotate-0 sm:rotate-1",
    features: [
      "Full Next.js + Supabase / Postgres backend architecture",
      "Admin panel, user auth, REST APIs & Razorpay/Stripe setup",
      "Custom calculators, interactive tools, or real-time feeds",
      "Production security, analytics & automated backups",
      "21 days priority engineering & deployment support",
    ],
  },
  {
    id: "custom-build",
    tag: "CUSTOM · SCOPED TO SPEC",
    name: "Custom Build",
    price: "Scoped Quote",
    priceSub: "priced strictly by what you need",
    note: "you pick the exact parts",
    isCustom: true,
    tapeLeft: "bg-[#E4E835]/85",
    tapeRight: "bg-[#233391]/40",
    tilt: "rotate-0 sm:-rotate-[0.6deg]",
    features: [
      "Pay only for the exact pages, APIs, or modules required",
      "Ideal for hardware dashboards, AI tools, or site revamps",
      "Itemized cost & timeline breakdown before any rupee is paid",
      "Can combine UI redesign + backend + custom integrations",
    ],
  },
];

const ADDON_STAMPS = [
  {
    label: "3D / WebGL Model",
    price: "+₹2,499",
    bg: "bg-[#DE9E48]",
    text: "text-black",
    tilt: "rotate-0 sm:-rotate-1",
    badge: "◈",
    badgeBg: "bg-[#E4E835]",
  },
  {
    label: "Tactile Sound FX",
    price: "+₹1,499",
    bg: "bg-[#247034]",
    text: "text-[#f7f3eb]",
    tilt: "rotate-0 sm:rotate-1",
    badge: "♪",
    badgeBg: "bg-[#247034]",
  },
  {
    label: "Brand & Copy Kit",
    price: "+₹1,999",
    bg: "bg-[#B82929]",
    text: "text-[#f7f3eb]",
    tilt: "rotate-0 sm:rotate-1",
    badge: "✦",
    badgeBg: "bg-[#B82929]",
  },
  {
    label: "72h Rush Delivery",
    price: "+₹2,999",
    bg: "bg-[#233391]",
    text: "text-[#f7f3eb]",
    tilt: "rotate-0 sm:-rotate-1",
    badge: "⚡",
    badgeBg: "bg-[#233391]",
  },
];

const CUSTOM_MODULES = [
  "Custom UI / Zine Art Direction",
  "Multi-Page Website (4+ Pages)",
  "Admin Panel & Content Controls",
  "Backend Database & Auth",
  "Payment / Razorpay / Stripe Setup",
  "Interactive 3D / Canvas Showcase",
  "AI / Hardware / REST API Hookup",
  "Existing Website Redesign & Speed Fix",
];

export default function HirePage() {
  const [selectedBundle, setSelectedBundle] = useState<string>("craft-engine");
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "Custom UI / Zine Art Direction",
  ]);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const [sendStatus, setSendStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSelectBundle = (bundleId: string) => {
    sound.play("key-click");
    setSelectedBundle(bundleId);
    const briefEl = document.getElementById("project-brief");
    if (briefEl) {
      briefEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleModule = (mod: string) => {
    sound.play("hover-tick");
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const toggleAddon = (label: string) => {
    sound.play("key-click");
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((a) => a !== label) : [...prev, label]
    );
  };

  const activeTier =
    BUNDLES.find((b) => b.id === selectedBundle) || BUNDLES[1];

  const buildBriefText = () => {
    const lines = [
      `Hi Augustus — I want to commission a web build.`,
      ``,
      `• Selected Tier: ${activeTier.name} (${activeTier.price})`,
      selectedAddons.length > 0
        ? `• Add-Ons: ${selectedAddons.join(", ")}`
        : null,
      selectedBundle === "custom-build" && selectedModules.length > 0
        ? `• Needed Modules: ${selectedModules.join(", ")}`
        : null,
      `• Name: ${clientName || "Not provided"}`,
      `• Contact (Email/WhatsApp): ${clientContact || "Not provided"}`,
      `• Project Brief: ${projectNotes || "Let's discuss scope & timeline."}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleDirectSend = async (e: React.FormEvent) => {
    e.preventDefault();
    sound.play("key-click");

    if (!clientContact.trim()) {
      setSendStatus("error");
      setStatusMessage("Drop your email or WhatsApp number so I can reply.");
      return;
    }

    if (WEB3FORMS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setSendStatus("error");
      setStatusMessage(
        "Add NEXT_PUBLIC_WEB3FORMS_KEY first, or tap 'Open in Gmail Web' right below."
      );
      return;
    }

    setSendStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Web Build Inquiry — ${activeTier.name} (${
            clientName || "New Client"
          })`,
          from_name: clientName || "Augustus Studio Lead",
          tier: `${activeTier.name} (${activeTier.price})`,
          addons:
            selectedAddons.length > 0 ? selectedAddons.join(", ") : "None",
          custom_modules:
            selectedBundle === "custom-build"
              ? selectedModules.join(", ")
              : "N/A",
          contact: clientContact,
          message: buildBriefText(),
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSendStatus("sent");
        setStatusMessage(
          "Brief delivered straight to Augustus's inbox! Expect a reply within 24 hrs."
        );
        setClientName("");
        setClientContact("");
        setProjectNotes("");
      } else {
        setSendStatus("error");
        setStatusMessage(
          result.message ||
            "Could not send automatically—tap 'Open in Gmail Web' right below."
        );
      }
    } catch {
      setSendStatus("error");
      setStatusMessage(
        "Network issue—use 'Open in Gmail Web' or 'Copy Brief' to send directly."
      );
    }
  };

  const handleCopyBrief = async () => {
    sound.play("key-click");
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    TARGET_EMAIL
  )}&su=${encodeURIComponent(
    `Web Build Inquiry — ${activeTier.name} (${clientName || "New Client"})`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  return (
    <div className="w-full relative overflow-x-hidden">
      <SoundToggle />

      {/* =================================================================
          ZONE 1: EXTENDED GRAINY BEIGE HERO (Mobile-First Responsive)
      ================================================================= */}
      <div className="w-full relative overflow-hidden border-b-2 border-black hero-grainy-beige">
        {/* Corner Art Cutouts (Hidden on Mobile, Visible on Tablet/Desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-24 left-[4%] lg:left-[6%] w-32 lg:w-44 h-32 lg:h-44 pointer-events-none z-20 -rotate-6"
        >
          <Image
            src="/ghibli/char1.jpg"
            alt=""
            fill
            className="object-contain drop-shadow-[4px_4px_0px_rgba(0,0,0,0.22)]"
            unoptimized
          />
        </div>

        <div
          aria-hidden="true"
          className="hidden md:block absolute top-20 right-[4%] lg:right-[6%] w-32 lg:w-44 h-32 lg:h-44 pointer-events-none z-20 rotate-6"
        >
          <Image
            src="/ghibli/char2.jpg"
            alt=""
            fill
            className="object-contain drop-shadow-[4px_4px_0px_rgba(0,0,0,0.22)]"
            unoptimized
          />
        </div>

        <Navbar />

        <section className="w-full pt-7 sm:pt-10 pb-14 sm:pb-24 px-4 sm:px-12 relative z-20">
          <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
            {/* Top Pill Stickers */}
            <div className="w-full max-w-3xl flex flex-wrap items-center justify-center sm:justify-between gap-2.5 px-1 sm:px-4 mb-4">
              <span className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border-2 border-black bg-[#b9dbc4] font-mono text-[10px] sm:text-sm font-bold uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] -rotate-1 sm:-rotate-2">
                OPEN FOR COMMISSIONS
              </span>

              <span className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border-2 border-black bg-[#f2e2b6] font-mono text-[10px] sm:text-sm font-bold uppercase tracking-widest text-black shadow-[3px_3px_0px_#000000] rotate-1 sm:rotate-2">
                TRANSPARENT PRICING
              </span>
            </div>

            {/* Handwritten Lead-In */}
            <div className="mb-2.5 sm:mb-3 flex flex-col items-center">
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-black leading-none"
              >
                hire the studio
              </span>
              <svg
                width="96"
                height="12"
                viewBox="0 0 110 12"
                className="mt-1 text-black"
                fill="none"
              >
                <path
                  d="M2 6C32 2 76 2 108 7M16 10C46 7.5 72 7.5 96 10"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Hand-Framed Headline */}
            <div className="relative inline-block px-5 min-[390px]:px-7 sm:px-14 lg:px-20 py-3.5 sm:py-7 max-w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 border-[2.5px] border-[#c85a32] -rotate-[0.9deg] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-black/45 rotate-[0.7deg] pointer-events-none"
              />

              <h1
                className="font-serif font-black text-[2.6rem] min-[390px]:text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] tracking-tight uppercase leading-none text-black relative z-10"
                style={{ textShadow: "4px 4px 0px rgba(0, 0, 0, 0.1)" }}
              >
                WEB BUILDS
              </h1>
            </div>

            {/* Pitch Statement */}
            <p className="font-sans font-bold text-xl min-[390px]:text-2xl sm:text-4xl md:text-5xl tracking-tight text-black leading-[1.18] max-w-3xl mt-6 sm:mt-7 px-1">
              Bespoke websites engineered with{" "}
              <span className="inline-block px-2 sm:px-2.5 bg-[#E4E835] border-2 border-black">
                soul &amp; speed
              </span>{" "}
              — zero AI-template sludge.
            </p>

            {/* Action Buttons (Full-Width Thumb Targets on Mobile) */}
            <div className="w-full sm:w-auto mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 px-2 sm:px-0">
              <a
                href="#bundles"
                onMouseEnter={() => sound.play("hover-tick")}
                onClick={() => sound.play("key-click")}
                className="w-full sm:w-auto justify-center px-6 py-3.5 border-2 border-black bg-[#111111] hover:bg-[#B82929] text-[#eae6de] hover:text-[#f7f3eb] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#DE9E48] transition-colors inline-flex items-center"
              >
                VIEW INR BUNDLES ↓
              </a>

              <button
                type="button"
                onMouseEnter={() => sound.play("hover-tick")}
                onClick={() => handleSelectBundle("custom-build")}
                className="w-full sm:w-auto justify-center px-6 py-3.5 border-2 border-black bg-[#f7f4ed] hover:bg-[#DE9E48] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#000000] transition-colors cursor-pointer inline-flex items-center"
              >
                SCOPE A CUSTOM BUILD →
              </button>
            </div>

            {/* 3-Step Sticky Note Process Strip */}
            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-10 sm:mt-14 text-left">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className={`p-4 sm:p-5 border-2 border-black ${item.bg} shadow-[4px_4px_0px_#000000] ${item.tilt}`}
                >
                  <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                    <span className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-widest px-2 py-0.5 bg-black text-[#f7f4ed]">
                      STEP {item.step}
                    </span>
                    <span className="font-serif font-black text-base sm:text-lg text-black">
                      ✦
                    </span>
                  </div>
                  <h2 className="font-sans font-extrabold text-lg sm:text-xl text-black tracking-tight">
                    {item.title}
                  </h2>
                  <p className="font-sans text-xs sm:text-sm font-medium text-black/85 mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* =================================================================
          ZONE 2: SOFT SAKURA CORNER GLOW + MICRO-NOISE (body-light-mist)
      ================================================================= */}
      <div className="w-full relative body-light-mist">
        {/* BUNDLES + CUSTOM BUILD SECTION */}
        <section
          id="bundles"
          className="w-full max-w-7xl mx-auto px-4 sm:px-12 pt-14 sm:pt-20 pb-12 sm:pb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-9 sm:mb-12">
            <div>
              <span
                style={{ fontFamily: "var(--font-caveat), cursive" }}
                className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-1 sm:-rotate-2 mb-1"
              >
                pick a bundle or go fully custom!
              </span>
              <h2 className="font-serif font-black text-3xl min-[390px]:text-4xl sm:text-6xl uppercase tracking-tight text-black leading-none">
                STUDIO PACKAGES
              </h2>
            </div>

            <div className="self-start md:self-auto inline-flex items-center gap-2 px-3.5 py-2 border-2 border-black bg-[#f7f4ed] shadow-[3px_3px_0px_#000000] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-black">
              <span>50% TO START</span>
              <span>·</span>
              <span>50% ON LAUNCH</span>
            </div>
          </div>

          {/* 4 Polaroid Spec Cards: Clean Vertical Stack on Mobile -> 2-Col Tablet -> 4-Col Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-7 items-stretch">
            {BUNDLES.map((tier) => {
              const isSelected = selectedBundle === tier.id;
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between bg-[#f7f4ed] p-5 pt-7 pb-6 sm:p-6 sm:pt-8 sm:pb-7 border-2 border-black transition-transform duration-150 ${
                    tier.featured
                      ? "shadow-[6px_6px_0px_#DE9E48] sm:shadow-[7px_7px_0px_#DE9E48] xl:-translate-y-2"
                      : tier.isCustom
                      ? "shadow-[6px_6px_0px_#233391] sm:shadow-[7px_7px_0px_#233391]"
                      : "shadow-[5px_5px_0px_#000000] sm:shadow-[6px_6px_0px_#000000]"
                  } ${tier.tilt} ${
                    isSelected ? "ring-4 ring-[#E4E835]" : ""
                  }`}
                >
                  {/* Top Washi Tape Strips */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-2.5 sm:-top-3 left-4 sm:left-5 w-12 sm:w-14 h-4 sm:h-5 ${tier.tapeLeft} border border-black/25 -rotate-12 z-20`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute -top-2.5 sm:-top-3 right-4 sm:right-5 w-12 sm:w-14 h-4 sm:h-5 ${tier.tapeRight} border border-black/25 rotate-12 z-20`}
                  />

                  <div>
                    {/* Tag Pill */}
                    <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
                      <span
                        className={`px-2.5 py-1 border border-black font-mono text-[10px] font-bold uppercase tracking-widest ${
                          tier.featured
                            ? "bg-[#E4E835] text-black"
                            : tier.isCustom
                            ? "bg-[#233391] text-[#f7f4ed]"
                            : "bg-[#eae6de] text-black"
                        }`}
                      >
                        {tier.tag}
                      </span>
                    </div>

                    {/* Bundle Title */}
                    <h3 className="font-serif font-black text-2xl sm:text-3xl text-black tracking-tight">
                      {tier.name}
                    </h3>

                    {/* INR Price Block */}
                    <div className="mt-2.5 sm:mt-3 pb-3.5 sm:pb-4 border-b-2 border-dashed border-black/30">
                      <div className="font-sans font-black text-3xl sm:text-4xl text-black tracking-tight">
                        {tier.price}
                      </div>
                      <div className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-black/65 mt-1">
                        {tier.priceSub}
                      </div>
                    </div>

                    {/* Deliverables List */}
                    <ul className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-sans text-xs sm:text-sm font-semibold text-black/90 leading-snug"
                        >
                          <span className="mt-0.5 w-4 h-4 shrink-0 border border-black bg-[#b9dbc4] flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3] text-black" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Handwritten Note + Select Button */}
                  <div className="mt-6 sm:mt-7 pt-3.5 sm:pt-4 border-t border-black/15">
                    <span
                      style={{ fontFamily: "var(--font-caveat), cursive" }}
                      className="text-xl font-bold text-black/80 block text-center mb-2.5 sm:mb-3"
                    >
                      “{tier.note}”
                    </span>

                    <button
                      type="button"
                      onMouseEnter={() => sound.play("hover-tick")}
                      onClick={() => handleSelectBundle(tier.id)}
                      className={`w-full py-3 px-4 border-2 border-black font-mono text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                        tier.isCustom
                          ? "bg-[#DE9E48] hover:bg-[#111111] text-black hover:text-[#f7f4ed] shadow-[3px_3px_0px_#000000]"
                          : "bg-[#111111] hover:bg-[#B82929] text-[#f7f4ed] shadow-[3px_3px_0px_#DE9E48]"
                      }`}
                    >
                      {tier.isCustom ? (
                        <>
                          <Wrench className="w-3.5 h-3.5" />
                          <span>CONFIGURE CUSTOM</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>SELECT {tier.name.toUpperCase()}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pricing Scope Note */}
          <p className="mt-6 font-mono text-[11px] sm:text-xs font-bold text-black/70 text-center px-2 leading-relaxed">
            * Base rates cover standard builds; final quote adjusts if your project needs extra pages, custom 3D assets, or heavy backend logic.
          </p>

          {/* MODULAR ADD-ON STAMPS */}
          <div className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t-2 border-dashed border-black/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 mb-5 sm:mb-6">
              <div>
                <span
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                  className="text-2xl font-bold text-black inline-block sm:-rotate-1"
                >
                  optional power-ups (tap to attach to brief)
                </span>
              </div>
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black/65">
                TAP ANY STAMP TO TOGGLE
              </span>
            </div>

            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {ADDON_STAMPS.map((addon) => {
                const active = selectedAddons.includes(addon.label);
                return (
                  <button
                    key={addon.label}
                    type="button"
                    onMouseEnter={() => sound.play("hover-tick")}
                    onClick={() => toggleAddon(addon.label)}
                    className={`flex items-center gap-2 text-left cursor-pointer transition-transform duration-150 hover:scale-[1.02] ${
                      addon.tilt
                    } ${active ? "ring-4 ring-[#E4E835]" : ""}`}
                  >
                    <div
                      className={`flex-1 py-2.5 sm:py-3 px-3 sm:px-3.5 border-2 border-dashed border-black ${addon.bg} ${addon.text} shadow-[3px_3px_0px_#000000]`}
                    >
                      <div className="font-sans font-extrabold text-sm sm:text-base leading-tight">
                        {addon.label}
                      </div>
                      <div className="font-mono text-[11px] sm:text-xs font-bold opacity-90 mt-0.5">
                        {addon.price} {active ? "· ADDED ✓" : ""}
                      </div>
                    </div>
                    <div
                      className={`w-10 sm:w-11 h-13 sm:h-14 shrink-0 border-2 border-dashed border-black ${addon.badgeBg} ${addon.text} flex items-center justify-center font-bold text-base sm:text-lg shadow-[3px_3px_0px_#000000]`}
                    >
                      {active ? "✓" : addon.badge}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
            PROJECT REQUISITION SLIP (Mobile-First Form & Action Stack)
        ================================================================= */}
        <section
          id="project-brief"
          className="w-full max-w-5xl mx-auto px-4 sm:px-12 pt-4 sm:pt-6 pb-20 sm:pb-28"
        >
          <form
            onSubmit={handleDirectSend}
            className="relative bg-[#f7f4ed] border-2 border-black p-4 min-[390px]:p-5 sm:p-10 shadow-[5px_5px_0px_#000000] sm:shadow-[8px_8px_0px_#000000]"
          >
            {/* Corner Tape */}
            <div
              aria-hidden="true"
              className="absolute -top-3 left-5 sm:left-8 w-14 sm:w-20 h-5 sm:h-6 bg-[#233391]/35 border border-black/25 -rotate-6"
            />
            <div
              aria-hidden="true"
              className="absolute -top-3 right-5 sm:right-8 w-14 sm:w-20 h-5 sm:h-6 bg-[#DE9E48]/80 border border-black/25 rotate-6"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pb-5 sm:pb-6 border-b-2 border-black">
              <div>
                <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest px-2.5 py-1 bg-[#E4E835] border border-black text-black inline-block">
                  COMMISSION SLIP · NO. 2026
                </span>
                <h2 className="font-serif font-black text-2xl min-[390px]:text-3xl sm:text-4xl uppercase tracking-tight text-black mt-2.5 sm:mt-3">
                  LOCK YOUR BUILD SLOT
                </h2>
              </div>

              <div className="text-left sm:text-right">
                <span
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                  className="text-xl sm:text-2xl font-bold text-black block"
                >
                  reply within 24 hrs
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-bold uppercase text-black/65">
                  SELECTED: {activeTier.name.toUpperCase()} ({activeTier.price})
                </span>
              </div>
            </div>

            {/* Step 1: Tier Selector Pills (2x2 Grid on Mobile, Flex Row on Desktop) */}
            <div className="mt-5 sm:mt-6">
              <label className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black block mb-2.5 sm:mb-3">
                1. CHOOSE BUNDLE OR CUSTOM BUILD
              </label>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5">
                {BUNDLES.map((b) => {
                  const active = selectedBundle === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        sound.play("key-click");
                        setSelectedBundle(b.id);
                      }}
                      className={`px-3 py-2.5 sm:px-4 sm:py-2 border-2 border-black font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors text-center ${
                        active
                          ? "bg-[#111111] text-[#f7f4ed] shadow-[3px_3px_0px_#DE9E48]"
                          : "bg-[#eae6de] hover:bg-[#DE9E48] text-black"
                      }`}
                    >
                      {b.name} ({b.price})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conditional Custom Build Feature Checklist */}
            {selectedBundle === "custom-build" && (
              <div className="mt-5 sm:mt-6 p-3.5 sm:p-5 border-2 border-dashed border-black bg-[#f2efe8]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                  <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#233391]">
                    CUSTOM SCOPE — TAP WHAT NEEDS TO BE BUILT:
                  </span>
                  <span
                    style={{ fontFamily: "var(--font-caveat), cursive" }}
                    className="text-lg sm:text-xl font-bold text-black"
                  >
                    priced fairly per module
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CUSTOM_MODULES.map((mod) => {
                    const checked = selectedModules.includes(mod);
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => toggleModule(mod)}
                        className={`px-3 py-1.5 border border-black font-sans text-xs sm:text-sm font-bold cursor-pointer transition-colors text-left ${
                          checked
                            ? "bg-[#b9dbc4] text-black shadow-[2px_2px_0px_#000000]"
                            : "bg-[#f7f4ed] hover:bg-[#eae6de] text-black/80"
                        }`}
                      >
                        {checked ? "✓ " : "+ "}
                        {mod}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Client Details (16px Base Input Text Prevents iOS Auto-Zoom) */}
            <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black block mb-1.5">
                  2. YOUR NAME / BRAND
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Aarav / Stealth Robotics"
                  className="w-full px-3.5 py-2.5 border-2 border-black bg-white font-sans text-base sm:text-sm font-semibold text-black focus:outline-none focus:bg-[#fffdf7]"
                />
              </div>

              <div>
                <label className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black block mb-1.5">
                  3. YOUR EMAIL OR WHATSAPP *
                </label>
                <input
                  type="text"
                  required
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  placeholder="you@domain.com or +91 ..."
                  className="w-full px-3.5 py-2.5 border-2 border-black bg-white font-sans text-base sm:text-sm font-semibold text-black focus:outline-none focus:bg-[#fffdf7]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black block mb-1.5">
                4. WHAT ARE WE BUILDING? (PAGES, LINKS, DEADLINE)
              </label>
              <textarea
                rows={3}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                placeholder="Share a quick rundown of your site, reference links, or target launch date..."
                className="w-full px-3.5 py-2.5 border-2 border-black bg-white font-sans text-base sm:text-sm font-semibold text-black focus:outline-none focus:bg-[#fffdf7]"
              />
            </div>

            {/* Live Delivery Status Banner */}
            {statusMessage && (
              <div
                className={`mt-4 p-3.5 border-2 border-black font-mono text-xs font-bold ${
                  sendStatus === "sent"
                    ? "bg-[#b9dbc4] text-black shadow-[3px_3px_0px_#000000]"
                    : "bg-[#f4d6d3] text-black shadow-[3px_3px_0px_#000000]"
                }`}
              >
                {statusMessage}
              </div>
            )}

            {/* Submit / Gmail Web / Copy Actions (Full-Width Stack on Mobile) */}
            <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t border-black/20">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={sendStatus === "sending"}
                  onMouseEnter={() => sound.play("hover-tick")}
                  className="w-full sm:w-auto justify-center px-6 py-3.5 border-2 border-black bg-[#111111] hover:bg-[#B82929] disabled:opacity-60 text-[#f7f4ed] font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#DE9E48] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  {sendStatus === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SENDING TO INBOX...</span>
                    </>
                  ) : sendStatus === "sent" ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>SENT TO INBOX ✓</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND STRAIGHT TO MAIL</span>
                    </>
                  )}
                </button>

                <a
                  href={gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => sound.play("hover-tick")}
                  onClick={() => sound.play("key-click")}
                  className="w-full sm:w-auto justify-center px-5 py-3.5 border-2 border-black bg-[#f2e2b6] hover:bg-[#DE9E48] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#000000] transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>OPEN IN GMAIL WEB</span>
                </a>

                <button
                  type="button"
                  onMouseEnter={() => sound.play("hover-tick")}
                  onClick={handleCopyBrief}
                  className="w-full sm:w-auto justify-center px-5 py-3.5 border-2 border-black bg-[#eae6de] hover:bg-[#b9dbc4] text-black font-mono text-xs sm:text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_#000000] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copied ? "BRIEF COPIED ✓" : "COPY BRIEF"}</span>
                </button>
              </div>

              <Link
                href="/"
                onClick={() => sound.play("key-click")}
                className="self-center lg:self-auto font-mono text-xs font-bold uppercase tracking-widest underline decoration-2 underline-offset-4 hover:text-[#B82929] inline-flex items-center gap-1 py-1"
              >
                <span>← BACK TO MAIN LAB</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}