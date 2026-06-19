"use client";

/**
 * NAV COMPONENT
 * ─────────────────────────────────────────────────────────────
 * Desktop: floating pill bar, centered, glass effect on white
 * Mobile:  fixed bottom bar with icon + label (your existing pattern, refined)
 *
 * HOW THE GLASS EFFECT WORKS ON WHITE:
 * Instead of rgba dark background, we use:
 *   background: rgba(255,255,255,0.85)   ← mostly white, slightly transparent
 *   backdrop-filter: blur(12px)           ← blurs content behind it
 *   border: 1px solid rgba(0,0,0,0.06)   ← hair-thin border catches depth
 * Result: frosted white glass — feels premium on a white page.
 */

import React, { useEffect, useState } from "react";
import { User, Folder, Briefcase, Mail } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about", icon: User },
  { label: "Services", href: "#services", icon: Folder },
  { label: "Work", href: "#project", icon: Briefcase },
  { label: "Contact", href: "#contact", icon: Mail },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    document.documentElement.classList.add("scroll-smooth");

    // Add shadow to nav pill when page scrolls
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/*
       * ── DESKTOP NAV ──────────────────────────────────────────────
       * Floating pill, horizontally centered.
       * Uses position:fixed + left-1/2 + -translate-x-1/2 trick
       * to centre it regardless of screen width.
       */}
      <nav
        className="hidden md:block fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300"
        style={{
          width: "calc(100% - 80px)",
          maxWidth: "800px",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-3 rounded-full font-inter transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.88)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: scrolled
              ? "0 8px 32px rgba(0,0,0,0.10), 0 1px 2px rgba(0,0,0,0.06)"
              : "0 2px 12px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
          }}
        >
          {/* Logo */}
          <a
            href="#about"
            className="text-[15px] font-semibold text-gray-900 tracking-tight hover:text-blue-600 transition-colors"
            style={{ fontFamily: "var(--font-inter, sans-serif)" }}
          >
            Alisha<span className="text-blue-600">.</span>
          </a>

          {/* Links */}
          <div className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 rounded-full text-[13px] font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://wa.me/2349034982572"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full text-[13px] font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
            style={{ background: "#2563EB" }}
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/*
       * ── MOBILE BOTTOM NAV ────────────────────────────────────────
       * Fixed to the bottom of the screen.
       * White glass background — blurs content scrolling behind it.
       * Each item: icon on top, label below (your existing pattern).
       */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center py-2 px-4"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderTop: "1px solid rgba(0,0,0,0.07)",
          boxShadow: "0 -4px 20px rgba(0,0,0,0.06)",
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setActive(link.href)}
            className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all duration-200"
            style={{
              color: active === link.href ? "#2563EB" : "#6B7280",
            }}
          >
            <link.icon
              size={20}
              strokeWidth={active === link.href ? 2.2 : 1.7}
            />
            <span className="text-[10px] font-medium tracking-wide">
              {link.label}
            </span>
          </a>
        ))}
      </div>
    </>
  );
};

export default Nav;