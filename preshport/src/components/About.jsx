"use client";

/**
 * ARCHITECTURAL EDITORIAL ABOUT COMPONENT
 * ─────────────────────────────────────────────────────────────
 * Employs stark typography scales, asymmetric image anchoring,
 * and a fully responsive Tactile 3D Keyboard matrix.
 */

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// ── DATA STRUCTURES ──────────────────────────────────────────
const LEDGER_STATS = [
  { value: "04+", metric: "Years in Code", desc: "Production-grade development" },
  { value: "20+", metric: "Shipped Builds", desc: "Interactive web applications" },
  { value: "100%", metric: "Engineered Precision", desc: "Pixel-perfect compliance" },
];

const TACTILE_KEYS = [
  { id: "js", label: "JS", color: "text-yellow-400", bg: "bg-slate-800", span: "col-span-1" },
  { id: "ts", label: "TS", color: "text-blue-500", bg: "bg-slate-800", span: "col-span-1" },
  { id: "html", label: "HTML", color: "text-orange-500", bg: "bg-slate-800", span: "col-span-1" },
  { id: "react", label: "React", color: "text-cyan-400", bg: "bg-slate-800", span: "col-span-1" },
  { id: "vue", label: "Vue", color: "text-emerald-500", bg: "bg-slate-800", span: "col-span-1" },
  { id: "wp", label: "WP", color: "text-blue-300", bg: "bg-slate-800", span: "col-span-1" },
  { id: "next", label: "Next", color: "text-white", bg: "bg-slate-800", span: "col-span-1" },
  { id: "node", label: "Node", color: "text-green-500", bg: "bg-slate-800", span: "col-span-1" },
  { id: "docker", label: "Docker", color: "text-blue-400", bg: "bg-slate-800", span: "col-span-1" },
  { id: "git", label: "Git", color: "text-red-500", bg: "bg-slate-800", span: "col-span-1" },
  { id: "figma", label: "Figma", color: "text-purple-400", bg: "bg-slate-800", span: "col-span-1" },
  { id: "linux", label: "Linux", color: "text-yellow-200", bg: "bg-slate-800", span: "col-span-1" },
  // Mathematically locked to fill the bottom row perfectly on all screen sizes
  { id: "space", label: "SPACE", color: "text-white", bg: "bg-slate-700", span: "col-span-2 min-[380px]:col-span-2 sm:col-span-3 lg:col-span-4" },
  { id: "ent", label: "ENT", color: "text-white", bg: "bg-rose-600", span: "col-span-2 min-[380px]:col-span-1 sm:col-span-1 lg:col-span-2" },
];

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-white text-gray-900 overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      {/* Editorial Grid Rule Background Matrix */}
      <div className="absolute inset-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pointer-events-none -z-10 opacity-40">
        <div className="w-full h-full border-x border-gray-100 flex justify-between">
          <div className="w-px h-full bg-gray-50 hidden md:block" />
          <div className="w-px h-full bg-gray-50 hidden md:block" />
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* ── SECTION HEADER ARCHITECTURE ── */}
        <div className="mb-12 sm:mb-16 lg:mb-24" data-aos="fade-up">
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-blue-600 mb-4">
            01 // Perspective
          </p>
          <div className="h-px w-16 sm:w-20 bg-blue-600 mb-8" />
        </div>

        {/* ── ASYMMETRIC LOOKBOOK GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20 sm:mb-24 lg:mb-32">
          
          {/* Headline & Body Narrative (7 Columns) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <h1 
              className="font-bold tracking-tight text-gray-900 leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5.5vw, 60px)" }}
            >
              <span className="block" data-aos="fade-up" data-aos-delay="50">
                Refining code into
              </span>
              <span className="block italic font-serif text-blue-600 font-normal pr-4" data-aos="fade-up" data-aos-delay="120">
                intentional digital
              </span>
              <span className="block" data-aos="fade-up" data-aos-delay="190">
                architecture.
              </span>
            </h1>

            <div className="space-y-4 sm:space-y-6 text-gray-500 text-sm sm:text-[16px] leading-relaxed max-w-xl pt-2 sm:pt-4">
              <p data-aos="fade-up" data-aos-delay="250">
                I operate at the precise overlap of visual systems and logic architecture. Over the last four years, I have anchored my engineering practices in a single belief: <strong className="text-gray-900 font-medium">interfaces should not just function; they must execute perfectly.</strong>
              </p>
              <p className="text-gray-400" data-aos="fade-up" data-aos-delay="300">
                By holding every pixel accountable and building robust, production-ready systems with Next.js and TypeScript, I eliminate the disconnect between elite design and scalable web infrastructure.
              </p>
            </div>

            {/* Razor Sharp Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6" data-aos="fade-up" data-aos-delay="350">
              <a
                href="https://wa.me/2349034982572"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 text-xs sm:text-[13px] tracking-wider uppercase transition-all duration-200 shadow-md hover:shadow-lg w-full sm:w-auto"
              >
                Initiate Project
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-900 text-gray-700 hover:text-gray-900 bg-white font-semibold py-3 sm:py-4 px-6 sm:px-8 text-xs sm:text-[13px] tracking-wider uppercase transition-all duration-200 w-full sm:w-auto"
              >
                Review Ledger
              </a>
            </div>
          </div>

          {/* Stark Framed Portrait Frame (5 Columns) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full mt-8 lg:mt-0" data-aos="fade-left" data-aos-delay="200">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
              
              <div className="absolute -inset-4 border border-gray-100 pointer-events-none translate-x-2 translate-y-2" />
              <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 border-t border-r border-blue-600/30 translate-x-4 -translate-y-4 pointer-events-none" />
              
              <div className="relative bg-white border border-gray-200 p-3 sm:p-4 shadow-xl">
                <img
                  src="./about.png"
                  alt="Ogwara Precious Alisha Portfolio Source"
                  className="object-cover w-full aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://placehold.co/400x500/FFFFFF/111111?text=ALISHA+OGWARA";
                  }}
                />

                <div className="absolute bottom-6 sm:bottom-8 -left-4 sm:-left-6 bg-gray-900 text-white px-4 sm:px-5 py-2.5 sm:py-3 border border-gray-800 shadow-xl flex items-center gap-2 sm:gap-3">
                  <span className="relative flex h-1.5 sm:h-2 w-1.5 sm:w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 sm:h-2 w-1.5 sm:w-2 bg-green-500" />
                  </span>
                  <span className="font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.15em] font-medium text-gray-200">
                    Active Matrix
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ── THE STRUCTURAL LEDGER (STATS) ── */}
        <div 
          className="grid grid-cols-1 md:grid-cols-3 border border-gray-100 divide-y md:divide-y-0 md:divide-x divide-gray-100 bg-white shadow-sm mb-20 sm:mb-24 lg:mb-32"
          data-aos="fade-up"
        >
          {LEDGER_STATS.map((stat, i) => (
            <div key={stat.metric} className="p-6 sm:p-8 group hover:bg-gray-50/50 transition-colors duration-200" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-blue-600 mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-[13px] font-semibold tracking-wide text-gray-900 uppercase mb-2">
                {stat.metric}
              </div>
              <div className="text-sm text-gray-400">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>

        {/* ── TACTILE HARDWARE MATRIX (THE 3D KEYBOARD) ── */}
        <div className="bg-[#0f111a] rounded-xl sm:rounded-2xl p-4 min-[380px]:p-6 sm:p-8 lg:p-12 shadow-2xl border border-slate-800 overflow-hidden" data-aos="fade-up">
          <div className="mb-6 sm:mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-5 sm:pb-6 gap-4 sm:gap-0">
            <div>
              <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-cyan-500 mb-2">
                Hardware Specifications
              </p>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight">
                Engineered Technology Stack
              </h3>
            </div>
            {/* Minimal glowing status bar */}
            <div className="flex items-center px-4 sm:px-6 py-2 bg-slate-900 rounded-lg border border-slate-800 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] w-full sm:w-auto justify-center">
               <span className="font-mono text-cyan-400 tracking-widest text-xs sm:text-sm">WELCOME</span>
            </div>
          </div>

          {/* Isometric-style Grid Container */}
          <div className="flex justify-center w-full">
            <div className="grid grid-cols-2 min-[380px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 min-[380px]:gap-3 sm:gap-4 md:gap-6 w-full max-w-4xl p-3 min-[380px]:p-4 sm:p-6 md:p-8 bg-slate-900/50 rounded-xl border border-slate-800 shadow-inner perspective-1000">
              
              {TACTILE_KEYS.map((key, index) => (
                <div 
                  key={key.id}
                  data-aos="zoom-in-up"
                  data-aos-delay={index * 50} 
                  className={`
                    group relative flex items-center justify-center 
                    h-12 min-[380px]:h-14 sm:h-16 md:h-20 rounded-lg sm:rounded-xl cursor-pointer
                    ${key.bg} ${key.span}
                    transition-all duration-150 ease-out
                    border-t border-white/10
                    shadow-[0_3px_0_0_var(--tw-shadow-color),0_4px_4px_0_rgba(0,0,0,0.3)]
                    sm:shadow-[0_6px_0_0_var(--tw-shadow-color),0_10px_10px_0_rgba(0,0,0,0.3)]
                    hover:translate-y-[2px] 
                    hover:shadow-[0_2px_0_0_var(--tw-shadow-color),0_3px_3px_0_rgba(0,0,0,0.3)]
                    sm:hover:shadow-[0_4px_0_0_var(--tw-shadow-color),0_6px_8px_0_rgba(0,0,0,0.3)]
                    active:translate-y-[3px] sm:active:translate-y-[6px] 
                    active:shadow-[0_0px_0_0_var(--tw-shadow-color),0_0px_0px_0_rgba(0,0,0,0)]
                  `}
                  style={{ '--tw-shadow-color': key.id === 'ent' ? '#881337' : key.id === 'space' ? '#0f172a' : '#020617' }}
                >
                  <span className={`
                    font-bold tracking-wider ${key.color} drop-shadow-md select-none
                    ${key.id === 'space' || key.id === 'ent' ? 'text-[9px] min-[380px]:text-[10px] sm:text-xs md:text-sm' : 'text-[11px] min-[380px]:text-xs sm:text-base md:text-xl'} 
                  `}>
                    {key.label}
                  </span>
                </div>
              ))}
              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}