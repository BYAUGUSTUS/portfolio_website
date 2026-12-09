// filepath: components/Navbar.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { sound } from "@/lib/soundEngine";

const NAV_ITEMS = [
  { label: "WORK", href: "#work" },
  { label: "STACK", href: "#stack" },
  { label: "GITHUB", href: "#github" },
  { label: "CONTACT", href: "#contact" },
  { label: "HIRE ME", href: "/hire"}
];

function NavStrip({
  isFloating = false,
  scrollProgress,
  mobileOpen,
  onToggleMobile,
}: {
  isFloating?: boolean;
  scrollProgress?: any;
  mobileOpen: boolean;
  onToggleMobile: () => void;
}) {
  return (
    <div
      className={`w-full bg-[#eae6de] border-b border-black flex items-center justify-between px-4 sm:px-12 relative ${
        isFloating ? "shadow-[0_6px_16px_-4px_rgba(0,0,0,0.16)]" : ""
      }`}
    >
      <Link
        href="/"
        onMouseEnter={() => sound.play("hover-tick")}
        onClick={() => sound.play("key-click")}
        className="px-3.5 sm:px-6 py-2.5 sm:py-3.5 border-x border-black font-serif font-black text-xs sm:text-sm uppercase tracking-widest text-black bg-[#eae6de] hover:bg-[#DE9E48] transition-colors duration-150"
      >
        HITEN BALARA
      </Link>

      <nav className="hidden md:flex items-stretch border-x border-black divide-x divide-black">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onMouseEnter={() => sound.play("hover-tick")}
            onClick={() => sound.play("key-click")}
            className="px-5 lg:px-6 py-3.5 font-serif font-black text-xs sm:text-sm uppercase tracking-widest text-black bg-[#eae6de] hover:bg-[#DE9E48] transition-colors duration-150"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => {
          sound.play("key-click");
          onToggleMobile();
        }}
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen}
        className="md:hidden px-3.5 py-2.5 border-x border-black bg-[#eae6de] hover:bg-[#DE9E48] text-black flex items-center justify-center transition-colors cursor-pointer"
      >
        {mobileOpen ? (
          <X className="w-4 h-4 stroke-[2.5]" />
        ) : (
          <Menu className="w-4 h-4 stroke-[2.5]" />
        )}
      </button>

      {isFloating && scrollProgress && (
        <motion.div
          style={{ scaleX: scrollProgress, transformOrigin: "0% 50%" }}
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#DE9E48] z-30 pointer-events-none"
        />
      )}
    </div>
  );
}

function MobileDropdown({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden w-full overflow-hidden bg-[#eae6de] border-b-2 border-black shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
        >
          <div className="divide-y divide-black">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  sound.play("key-click");
                  onClose();
                }}
                className="flex items-center justify-between px-5 py-3.5 font-serif font-black text-xs uppercase tracking-widest text-black hover:bg-[#DE9E48] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [showFloatingStrip, setShowFloatingStrip] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 120;
      setShowFloatingStrip((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="w-full bg-[#eae6de] select-none relative z-40 shrink-0">
        <NavStrip
          mobileOpen={mobileMenuOpen && !showFloatingStrip}
          onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
        />

        {!showFloatingStrip && (
          <MobileDropdown
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
          />
        )}
      </header>

      <AnimatePresence>
        {showFloatingStrip && (
          <motion.div
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-50 select-none"
          >
            <NavStrip
              isFloating
              scrollProgress={smoothProgress}
              mobileOpen={mobileMenuOpen}
              onToggleMobile={() => setMobileMenuOpen((prev) => !prev)}
            />
            <MobileDropdown
              isOpen={mobileMenuOpen}
              onClose={() => setMobileMenuOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}