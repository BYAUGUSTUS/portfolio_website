// filepath: components/ContactSection.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, Check, Mail, ArrowUpRight } from "lucide-react";
import { sound } from "@/lib/soundEngine";

const EMAIL = "hb.singh.choudhary@gmail.com";

const SOCIAL_CARDS = [
  {
    platform: "GITHUB",
    handle: "@byaugustus",
    href: "https://github.com/byaugustus",
    stripe: "bg-[#247034]",
    hoverBg: "hover:bg-[#247034]/15",
    tilt: "lg:-rotate-1",
    icon: (
      <svg
        className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    platform: "LINKEDIN",
    handle: "Hiten Balara",
    href: "https://linkedin.com/in/hitenbalara",
    stripe: "bg-[#233391]",
    hoverBg: "hover:bg-[#233391]/15",
    tilt: "lg:rotate-1",
    icon: (
      <svg
        className="w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  {
    platform: "INSTRAGRAM",
    handle: "@monolith.hbs",
    href: "https://instagram.com/monolith.hbs",
    stripe: "bg-[#B82929]",
    hoverBg: "hover:bg-[#B82929]/15",
    tilt: "lg:-rotate-1",
    icon: (
      <svg
        className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    platform: "DEVSORA",
    handle: "devsora.com",
    href: "https://devsora.com",
    stripe: "bg-[#DE9E48]",
    hoverBg: "hover:bg-[#DE9E48]/22",
    tilt: "lg:rotate-1",
    icon: <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5] shrink-0" />,
  },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    sound.play("stamp-thud");
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="w-full py-16 sm:py-28 px-4 sm:px-12 select-none scroll-mt-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Artified Scrapbook Header (No Division Line) */}
        <div className="pb-4 sm:pb-6">
          <span
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="text-2xl sm:text-3xl font-bold text-black inline-block -rotate-2 mb-1"
          >
            say hello! ↘
          </span>

          <div className="block">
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
                Get in{" "}
                <span className="inline-block px-2 bg-[#DE9E48] border border-black">
                  Touch
                </span>
              </h2>
            </div>
          </div>
        </div>

        {/* Taped Direct Inquiry Index Card */}
        <div className="relative mt-6 sm:mt-8 w-full border-2 border-black bg-[#f7f4ed] p-5 sm:p-8 shadow-[5px_5px_0px_#000000] sm:shadow-[8px_8px_0px_#000000] flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-3 left-8 w-16 h-5 bg-[#b9dbc4]/85 border border-black/30 -rotate-6 z-20 pointer-events-none"
          />

          <div className="min-w-0">
            <span
              style={{ fontFamily: "var(--font-caveat), cursive" }}
              className="text-xl sm:text-2xl font-bold text-black/75 block"
            >
              direct inquiries &amp; collaborations:
            </span>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => sound.play("key-click")}
              className="font-serif font-black text-lg sm:text-3xl md:text-4xl text-black hover:underline break-all mt-1 inline-block leading-snug"
            >
              {EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto shrink-0">
            <button
              type="button"
              onMouseEnter={() => sound.play("hover-tick")}
              onClick={handleCopyEmail}
              className={`px-3.5 sm:px-5 py-2.5 sm:py-3 border-2 border-dashed border-black font-mono text-[11px] sm:text-sm font-bold uppercase tracking-widest transition-colors shadow-[3px_3px_0px_#000000] inline-flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                copied
                  ? "bg-[#E4E835] text-black"
                  : "bg-[#eae6de] hover:bg-[#E4E835] text-black"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${EMAIL}`}
              onMouseEnter={() => sound.play("hover-tick")}
              onClick={() => sound.play("key-click")}
              className="px-3.5 sm:px-5 py-2.5 sm:py-3 border-2 border-black bg-[#111111] hover:bg-[#B82929] text-[#eae6de] hover:text-[#f7f3eb] font-mono text-[11px] sm:text-sm font-bold uppercase tracking-widest transition-colors shadow-[3px_3px_0px_#DE9E48] inline-flex items-center justify-center gap-1.5 sm:gap-2"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
              <span>SEND MAIL</span>
            </a>
          </div>
        </div>

        {/* Tilted Scrapbook Social Cards */}
        <div className="mt-5 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {SOCIAL_CARDS.map((item) => (
            <Link
              key={item.platform}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => sound.play("hover-tick")}
              onClick={() => sound.play("key-click")}
              className={`group border-2 border-black bg-[#f7f4ed] ${item.hoverBg} ${item.tilt} hover:rotate-0 overflow-hidden shadow-[4px_4px_0px_#000000] sm:shadow-[6px_6px_0px_#000000] hover:shadow-[8px_8px_0px_#000000] hover:-translate-y-1 transition-all duration-150 flex flex-col justify-between`}
            >
              <div className={`w-full h-2 border-b border-black ${item.stripe}`} />

              <div className="p-4 sm:p-6 min-h-[106px] sm:min-h-[146px] flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-black/65">
                  <span>{item.platform}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 font-serif font-black text-sm sm:text-xl text-black mt-5 sm:mt-8 truncate">
                  {item.icon}
                  <span className="truncate">{item.handle}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}