"use client";

/**
 * SERVICES COMPONENT
 * ─────────────────────────────────────────────────────────────
 * "How I Work" — 6 principle cards in a 3-col grid.
 *
 * What changed from the old version:
 * - Each card now has a numbered label (01–06) above the title
 * - Cards have a top border that turns blue on hover
 *   (cleaner than a left border that shifts padding)
 * - Added a subtle background on hover for more visual feedback
 * - Header section uses the same eyebrow + line pattern as About
 * - All AOS attributes preserved
 */

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const PRINCIPLES = [
  {
    title: "Performance First",
    description:
      "Code that loads fast. Every line matters. I optimize for speed and efficiency because users won't wait.",
  },
  {
    title: "User Focused",
    description:
      "Every decision starts with the user. Not what's trendy, but what actually works and feels good to use.",
  },
  {
    title: "Clean Code",
    description:
      "Maintainable, readable, scalable. Code you can understand six months later. Code your team can build on.",
  },
  {
    title: "Problem Solver",
    description:
      "I don't just write code. I understand the problem, find the best solution, and build it right the first time.",
  },
  {
    title: "Accessibility",
    description:
      "Interfaces that work for everyone. Inclusive design isn't optional — it's essential, and I bake it in from the start.",
  },
  {
    title: "Responsive",
    description:
      "Works perfectly everywhere. Mobile, tablet, desktop. Every screen size, every device. No compromises.",
  },
];

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <section id="services" className="w-full bg-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* ── HEADER ── */}
        <div className="mb-16 sm:mb-20" data-aos="fade-up">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-blue-600 mb-4">
            My Approach
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-2 leading-[1.05]">
            How I Work
          </h2>
          <div className="h-[3px] w-16 bg-blue-600 mb-6" />
          <p className="text-[17px] text-gray-500 max-w-xl leading-relaxed">
            My approach is simple: solve real problems, deliver clean solutions,
            and make sure everything works beautifully across every screen.
          </p>
        </div>

        {/*
         * PRINCIPLES GRID
         * 3 columns on desktop, 2 on tablet, 1 on mobile.
         * Each card:
         *   - number label (01–06) in small blue mono
         *   - title in bold
         *   - description in muted gray
         *   - top border that turns blue on hover (via group/peer pattern)
         *   - subtle gray bg on hover
         */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRINCIPLES.map((p, i) => (
            <div
              key={p.title}
              className="group relative p-6 border-t-2 border-gray-100 hover:border-blue-600 hover:bg-blue-50/40 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={60 * i}
            >
              {/*
               * Number label — small monospace above the title.
               * Gives editorial structure without being loud.
               */}
              <span className="block text-[11px] font-semibold tracking-[0.12em] text-blue-500 mb-4 font-mono">
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="text-[19px] font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                {p.title}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/*
         * BOTTOM CTA STRIP
         * Thin separator + a soft prompt to see work or get in touch.
         * Keeps the section from ending abruptly.
         */}
        <div
          className="mt-20 pt-10 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          data-aos="fade-up"
        >
          <p className="text-gray-500 text-[15px] max-w-md">
            Ready to build something that solves a real problem?
          </p>
          <div className="flex gap-3">
            <a
              href="#project"
              className="px-6 py-3 border-2 border-blue-600 text-blue-600 text-[13px] font-semibold hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              See My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 bg-blue-600 text-white text-[13px] font-semibold hover:bg-blue-700 transition-all duration-200"
            >
              Let&apos;s Talk
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;