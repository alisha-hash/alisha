"use client";

/**
 * ============================================================
 *  SETUP — do these before copy-pasting
 * ============================================================
 *
 *  1. npm install lucide-react
 *
 *  2. tailwind.config.ts → theme.extend.fontFamily:
 *       sans: ['DM Sans', 'sans-serif'],
 *       mono: ['DM Mono', 'monospace'],
 *
 *  3. app/layout.tsx → add Google Font imports:
 *       import { DM_Sans, DM_Mono } from 'next/font/google'
 *
 *  4. Replace every placeholder comment with your real image:
 *       <Image src="/images/your-file.jpg" alt="..." fill className="object-cover" />
 *
 *  5. Swap all href="#" with your real links.
 * ============================================================
 */

import { useEffect } from "react";
import { ArrowRight, ShoppingBag, CheckCircle } from "lucide-react";

// ─── DATA — edit everything here, never touch the JSX ─────────────────────

const SERVICES = [
  { title: "Frontend\nDevelopment", href: "#" },
  { title: "Next.js\nApplications", href: "#" },
  { title: "UI Component\nLibraries", href: "#" },
  { title: "Dashboard\nInterfaces", href: "#" },
  { title: "Landing Page\nDesign", href: "#" },
  { title: "Code Review\n& Consulting", href: "#" },
];

const TOOLS = [
  "React", "Next.js", "TypeScript", "Tailwind", "Figma", "Framer Motion",
];

const CONTACT_SOCIALS = [
  { label: "Gmail", href: "mailto:hello@alisha.dev", color: "#EA4335", letter: "M" },
  { label: "Instagram", href: "https://instagram.com", color: "#E1306C", letter: "IG" },
  { label: "WhatsApp", href: "https://wa.me/", color: "#25D366", letter: "W" },
  { label: "X", href: "https://x.com/@Alisha__O", color: "#ffffff", letter: "𝕏" },
  { label: "LinkedIn", href: "https://linkedin.com", color: "#0A66C2", letter: "in" },
  { label: "GitHub", href: "https://github.com", color: "#ffffff", letter: "</>" },
];

// ─── HOOK: scroll-triggered fade-in ───────────────────────────────────────
/**
 * HOW FADE-IN WORKS:
 * 1. Elements start with opacity-0 + translateY(24px) via CSS class "fi"
 * 2. IntersectionObserver watches each element
 * 3. When an element enters the viewport, the "vi" class is added
 * 4. CSS transitions handle the smooth animation to opacity-1 + translateY(0)
 * 5. unobserve() stops watching after it fires once — animation plays once only
 */
function useFadeIn() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vi");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    document.querySelectorAll(".fi").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ─── PAGE ──────────────────────────────────────────────────────────────────

export default function Home() {
  useFadeIn();

  return (
    <>
      {/*
       * ── GLOBAL STYLES ──────────────────────────────────────────────────
       *
       * Why a <style> tag instead of pure Tailwind?
       * Some things are hard/impossible in Tailwind utility classes:
       *   - CSS custom properties (design tokens shared across elements)
       *   - @keyframes animations (ticker, glow pulse)
       *   - .fi / .vi fade-in pattern (toggled by JS)
       *   - clamp() for fluid font sizes that scale with viewport
       *   - text-stroke for the outlined "ALISHA" big name effect
       *   - ::-webkit-scrollbar for dark scrollbar
       *   - The hero name layering (photo cuts through giant text)
       *
       * Everything else uses Tailwind utilities directly in JSX.
       */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@300;400&display=swap');

        :root {
          --bg:       #0A0A08;        /* near-black page background         */
          --card:     #111210;        /* slightly lighter card surfaces      */
          --border:   rgba(255,255,255,0.08);  /* subtle white borders       */
          --green:    #3DBA6F;        /* accent green — buttons, highlights  */
          --green-dim:#2a7a4a;        /* darker green for borders            */
          --text:     #F0EFE9;        /* primary text                        */
          --muted:    rgba(240,239,233,0.45);  /* secondary text             */
          --sans:     'DM Sans', sans-serif;
          --mono:     'DM Mono', monospace;
        }

        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--sans);
          -webkit-font-smoothing: antialiased;
          margin: 0;
        }

        /* Dark scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: #2a2a28; border-radius: 3px; }

        /* ── FADE-IN ANIMATION ──────────────────────────────────────────
         * .fi  = "fade in" starting state (invisible, shifted down)
         * .vi  = "visible" end state (opaque, in place)
         * JS adds .vi when element enters viewport (see useFadeIn hook)
         */
        .fi {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fi.vi { opacity: 1; transform: none; }
        .d1 { transition-delay: 0.08s; }
        .d2 { transition-delay: 0.16s; }
        .d3 { transition-delay: 0.24s; }
        .d4 { transition-delay: 0.32s; }
        .d5 { transition-delay: 0.40s; }

        /* ── GREEN GLOW on accent elements ──────────────────────────── */
        @keyframes glow {
          0%,100% { box-shadow: 0 0 8px rgba(61,186,111,0.4); }
          50%      { box-shadow: 0 0 18px rgba(61,186,111,0.7); }
        }
        .glow-dot { animation: glow 2.4s ease-in-out infinite; }

        /* ── TICKER (tools strip) ────────────────────────────────────
         * Two identical copies of the list placed side by side.
         * Animation moves left by exactly 50% (= one copy width).
         * When it reaches -50% it resets to 0 — seamless loop.
         */
        @keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .ticker { animation: ticker 18s linear infinite; }

        /* ── HERO NAME ───────────────────────────────────────────────
         *
         * HOW THE PHOTO-THROUGH-NAME EFFECT WORKS:
         *
         * The giant "ALISHA" name is split into two layers:
         *
         *   Layer 1 (bottom): outlined text (text-stroke) — visible behind photo
         *   Layer 2 (middle): the photo — sits on top of the outlined text
         *   Layer 3 (top):    filled white text with mix-blend-mode:multiply
         *
         * mix-blend-mode: multiply on the white text makes it "cut through"
         * the photo — wherever the letter is, the photo shows through the shape.
         * This creates the illusion the photo is sitting inside the letters.
         *
         * The whole block uses position:relative with absolute children
         * stacked via z-index.
         */
        .hero-name-text {
          font-size: clamp(80px, 22vw, 180px);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.03em;
          text-transform: uppercase;
          font-family: var(--sans);
          user-select: none;
        }
        /* Outlined version — shows around/behind the photo */
        .hero-name-outline {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.25);
          color: transparent;
        }
        /* Filled version — sits on top, blend cuts into photo */
        .hero-name-fill {
          color: white;
          /* multiply blend: white areas show the layer beneath (the photo) */
          mix-blend-mode: multiply;
        }

        /* ── NAV PILL BUTTONS ────────────────────────────────────────
         * Dark background, green border, green icon, white text.
         * hover lifts slightly and brightens the green border.
         */
        .nav-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 22px;
          border-radius: 100px;
          background: rgba(255,255,255,0.04);
          border: 1.5px solid var(--green-dim);
          color: var(--text);
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: border-color 0.2s, background 0.2s, transform 0.2s;
          white-space: nowrap;
          font-family: var(--sans);
        }
        .nav-pill:hover {
          border-color: var(--green);
          background: rgba(61,186,111,0.08);
          transform: translateY(-1px);
        }
        .nav-pill-icon {
          width: 24px; height: 24px;
          border-radius: 50%;
          background: var(--green);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        /* ── SERVICE CARDS ───────────────────────────────────────────
         * Dark card, thin white border.
         * Left: thumbnail image (you'll replace placeholder).
         * Right: title text.
         * Far right: green circle arrow button.
         * Hover: border brightens, arrow moves.
         */
        .service-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 14px 16px;
          text-decoration: none;
          color: var(--text);
          transition: border-color 0.2s, background 0.2s;
          cursor: pointer;
        }
        .service-card:hover {
          border-color: var(--green-dim);
          background: rgba(61,186,111,0.04);
        }
        .service-thumb {
          width: 72px; height: 72px;
          border-radius: 8px;
          overflow: hidden;
          flex-shrink: 0;
          background: #1a1e1a;
          /* placeholder pattern */
          background-image: repeating-linear-gradient(
            45deg,
            rgba(255,255,255,0.03) 0px,
            rgba(255,255,255,0.03) 1px,
            transparent 1px,
            transparent 8px
          );
        }
        .service-arrow {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: var(--green);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          margin-left: auto;
          transition: transform 0.2s;
        }
        .service-card:hover .service-arrow { transform: rotate(45deg); }

        /* ── CONTACT SOCIAL CIRCLES ──────────────────────────────────
         * Each social = round button with colored background.
         * Label appears below on hover.
         */
        .social-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          transition: transform 0.2s;
        }
        .social-btn:hover { transform: translateY(-3px); }
        .social-circle {
          width: 52px; height: 52px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 15px;
          font-weight: 600;
          color: white;
          font-family: var(--mono);
        }
        .social-label {
          font-size: 10px;
          color: var(--muted);
          font-family: var(--mono);
          letter-spacing: 0.04em;
        }

        /* ── STATEMENT SECTION ───────────────────────────────────────
         * Large fluid headline + small body copy.
         */
        .statement-h {
          font-size: clamp(26px, 4.5vw, 48px);
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        /* Green divider line (matches reference) */
        .green-line {
          width: 60px; height: 2px;
          background: var(--green);
          border-radius: 2px;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .nav-row { flex-wrap: wrap; justify-content: center; gap: 10px; }
        }
      `}</style>

      <main className="min-h-screen" style={{ background: "var(--bg)" }}>

        {/* ═══════════════════════════════════════════════════════════
         *  NAV ROW
         *
         *  Three pill buttons spread across the top.
         *  Each pill has:
         *    - A filled green circle on the left with an icon inside
         *    - White label text
         *    - Green border (dim at rest, bright on hover)
         *
         *  Layout: flexbox with justify-between spreads them left/center/right.
         *  On mobile they wrap and center (via .nav-row responsive style above).
         * ═══════════════════════════════════════════════════════════ */}
        <header className="px-6 md:px-10 pt-8 pb-4">
          <div className="nav-row flex items-center justify-between max-w-[900px] mx-auto">

            <a href="#projects" className="nav-pill">
              <span className="nav-pill-icon">
                {/* ArrowRight from lucide-react */}
                <ArrowRight size={14} color="white" strokeWidth={2.5} />
              </span>
              See my work
            </a>

            <a href="#services" className="nav-pill">
              <span className="nav-pill-icon">
                <ShoppingBag size={14} color="white" strokeWidth={2.5} />
              </span>
              My services
            </a>

            <a href="#contact" className="nav-pill">
              <span className="nav-pill-icon glow-dot">
                {/* CheckCircle — the "available" signal */}
                <CheckCircle size={14} color="white" strokeWidth={2.5} />
              </span>
              Hire me
            </a>

          </div>
        </header>

        {/* ═══════════════════════════════════════════════════════════
         *  HERO
         *
         *  STRUCTURE (reading top to bottom in the DOM):
         *
         *  ┌─ hero wrapper (relative, overflow-hidden) ──────────────┐
         *  │  ┌─ left col ──┐   ┌─ center col ──┐   ┌─ right col ─┐│
         *  │  │ role title  │   │ [NAME BLOCK]  │   │ intro text  ││
         *  │  └─────────────┘   │   ↑            │   └─────────────┘│
         *  │                    │  photo + name  │                   │
         *  │                    └───────────────-┘                   │
         *  └─────────────────────────────────────────────────────────┘
         *
         *  THE NAME BLOCK (how the photo sits inside the name letters):
         *
         *  position: relative container
         *    ├─ z-index:0  → outlined name (text-stroke, color:transparent)
         *    ├─ z-index:1  → your photo (absolutely positioned, centered)
         *    └─ z-index:2  → filled white name with mix-blend-mode:multiply
         *
         *  mix-blend-mode: multiply makes the WHITE text transparent
         *  where the photo exists beneath it, so the photo "shows through"
         *  the letter shapes. It's a CSS compositing trick — no canvas needed.
         *
         *  Above the name: "ALISHA" small tracking label (like "RENCE" in reference)
         *  Below the name: tools strip ticker
         * ═══════════════════════════════════════════════════════════ */}
        <section className="px-6 md:px-10 pt-6 pb-0 relative">
          <div className="max-w-[900px] mx-auto">

            {/* Three-column hero layout */}
            <div className="grid items-end" style={{ gridTemplateColumns: "1fr auto 1fr", gap: "24px" }}>

              {/* LEFT: role + years */}
              <div className="pb-16 fi">
                <div className="green-line mb-4" />
                <p className="text-[var(--text)] text-[15px] font-medium leading-snug">
                  Frontend &amp;<br />
                  UI Developer
                </p>
                <p className="text-[var(--muted)] text-[13px] mt-2">
                  4 years experience
                </p>
              </div>

              {/* CENTER: photo + giant name */}
              <div className="relative flex flex-col items-center" style={{ width: "clamp(260px, 38vw, 380px)" }}>

                {/*
                  ── SMALL NAME ABOVE (like "RENCE" in the reference) ──
                  Spaced-out tracking label that sits above the big name.
                  This is just a <p> with wide letter-spacing.
                */}
                <p
                  className="text-[var(--green)] text-[11px] font-medium mb-1 tracking-[0.35em] uppercase"
                  style={{ fontFamily: "var(--mono)" }}
                >
                  Alisha
                </p>

                {/*
                  ── THE PHOTO + NAME BLOCK ──
                  position:relative so the absolute children stack correctly.
                  minHeight ensures the block is tall enough to show the photo.
                */}
                <div className="relative w-full" style={{ minHeight: "340px" }}>

                  {/*
                    Layer 1 (z-index:0) — OUTLINED name
                    This is the version you see around the edges of the photo.
                    color: transparent + -webkit-text-stroke makes only the outline visible.
                    It lives at the BOTTOM so the photo covers its middle.
                  */}
                  <div
                    className="hero-name-text hero-name-outline absolute bottom-0 left-0 right-0 text-center"
                    style={{ zIndex: 0 }}
                    aria-hidden="true"
                  >
                    Alisha
                  </div>

                  {/*
                    Layer 2 (z-index:1) — THE PHOTO
                    Absolutely centered, sits on top of the outlined name.
                    The photo should be portrait-cropped, subject centered.

                    ── REPLACE THIS DIV WITH YOUR IMAGE ──
                    <img
                      src="/images/alisha.jpg"
                      alt="Alisha"
                      className="w-full h-full object-cover object-top"
                    />
                    or with next/image:
                    <Image src="/images/alisha.jpg" alt="Alisha" fill className="object-cover object-top" />
                  */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 bottom-[20px] rounded-t-full overflow-hidden"
                    style={{
                      zIndex: 1,
                      width: "78%",
                      height: "300px",
                      background: "linear-gradient(160deg, #1a2e20 0%, #0d1a10 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {/* ↓ REPLACE THIS with your <img> or <Image> tag ↓ */}
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ opacity: 0.2 }}>
                      <circle cx="32" cy="22" r="11" stroke="white" strokeWidth="1.5" />
                      <path d="M8 54c0-13.255 10.745-24 24-24s24 10.745 24 24" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/*
                    Layer 3 (z-index:2) — FILLED name with blend mode
                    mix-blend-mode: multiply — on a dark background this
                    effectively makes white text "cut through" to show
                    whatever is beneath it (the photo in layer 2).
                    Text is white, background is dark = the white letters
                    reveal the photo beneath them.
                  */}
                  <div
                    className="hero-name-text hero-name-fill absolute bottom-0 left-0 right-0 text-center"
                    style={{ zIndex: 2 }}
                    aria-hidden="true"
                  >
                    Alisha
                  </div>

                  {/* Screen-reader accessible heading (visually hidden) */}
                  <h1 className="sr-only">Alisha — Frontend Developer</h1>

                </div>
              </div>

              {/* RIGHT: intro bio */}
              <div className="pb-16 fi d2">
                <p className="text-[var(--text)] text-[13px] leading-[1.8] text-right" style={{ fontFamily: "var(--sans)" }}>
                  Hi, I&apos;m Alisha, a frontend developer
                  who builds fast, precise, and beautiful
                  web interfaces. 4 years turning designs
                  into production-grade React and Next.js
                  applications.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
         *  TOOLS TICKER STRIP
         *
         *  How it works:
         *  - The inner div contains ALL items TWICE (original + clone)
         *  - CSS animation moves it left by 50% (= 1 copy width)
         *  - When it reaches -50% it resets — seamless infinite loop
         *  - overflow-hidden on the wrapper clips what you can't see
         *  - No JS needed — pure CSS animation
         * ═══════════════════════════════════════════════════════════ */}
        <div
          className="overflow-hidden py-5 mt-2"
          style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
        >
          <div className="ticker inline-flex gap-10 whitespace-nowrap">
            {/* Render TOOLS twice so the loop is seamless */}
            {[...TOOLS, ...TOOLS].map((tool, i) => (
              <span
                key={i}
                className="text-[13px] tracking-[0.08em] uppercase shrink-0"
                style={{
                  fontFamily: "var(--mono)",
                  color: i % 2 === 0 ? "rgba(240,239,233,0.3)" : "var(--green)",
                  fontSize: i % 2 === 0 ? "13px" : "9px",
                }}
              >
                {i % 2 === 0 ? tool : "✦"}
              </span>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════
         *  STATEMENT SECTION
         *
         *  Mirrors the "Crafting incredible, impactful..." section.
         *  Left: green accent line + big headline + small body copy
         *  Right: a grid of tool/client logos (placeholders here)
         *
         *  The grid of faded logo placeholders is a visual texture —
         *  in production you'd use <Image> tags with opacity-30.
         * ═══════════════════════════════════════════════════════════ */}
        <section className="px-6 md:px-10 py-20">
          <div className="max-w-[900px] mx-auto">

            <div className="green-line mb-8 fi" />

            <div className="grid gap-12" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="fi">
                <h2 className="statement-h mb-5">
                  Building fast, precise, and{" "}
                  <span style={{ color: "var(--green)" }}>impossible</span>{" "}
                  to ignore interfaces&hellip;
                </h2>
                <p className="text-[13px] leading-[1.8]" style={{ color: "var(--muted)" }}>
                  Frontend is not just about making things look good — it&apos;s about
                  making them work beautifully. Every component I ship is typed,
                  tested, performant, and built to last. Clean code and great UX
                  are not a trade-off. I do both.
                </p>
              </div>

              {/*
                LOGO / BRAND GRID (clients or tech logos)
                Replace each placeholder box with:
                  <Image src="/logos/client.svg" alt="Client" width={80} height={32} className="opacity-30 hover:opacity-70 transition-opacity" />
              */}
              <div className="fi d1">
                <div className="grid grid-cols-3 gap-4 opacity-40">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-8 rounded flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid var(--border)" }}
                    >
                      {/* ↓ Replace with <Image src="/logos/..." /> ↓ */}
                      <span className="text-[10px] tracking-widest" style={{ fontFamily: "var(--mono)", color: "var(--muted)" }}>
                        logo
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
         *  SERVICES / WHAT I DO
         *
         *  HOW THE CARDS WORK:
         *  Each card is a <div> (or <a>) with 3 parts:
         *    1. .service-thumb — square image on the left
         *       Replace the placeholder div with your thumbnail image.
         *    2. Title text in the middle (flex:1 so it fills space)
         *    3. Green circle arrow button on the right
         *
         *  Layout: CSS grid, 3 columns on desktop, 1 on mobile.
         *  The arrow rotates 45deg on hover (↗ direction) via CSS transition.
         * ═══════════════════════════════════════════════════════════ */}
        <section id="services" className="px-6 md:px-10 py-10 pb-20">
          <div className="max-w-[900px] mx-auto">

            <h2 className="text-[28px] font-semibold mb-8 fi" style={{ letterSpacing: "-0.02em" }}>
              what I do
            </h2>

            <div
              className="services-grid grid gap-3"
              style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
            >
              {SERVICES.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className={`service-card fi d${Math.min(i + 1, 5)}`}
                >
                  {/*
                    THUMBNAIL — replace this div with your image:
                    <img src="/services/frontend.jpg" alt={s.title} className="w-full h-full object-cover" />
                    or:
                    <Image src="/services/frontend.jpg" alt={s.title} fill className="object-cover" />
                    (wrap in position:relative if using next/image fill)
                  */}
                  <div className="service-thumb shrink-0 relative">
                    {/* ↓ Drop your image here ↓ */}
                    <div className="w-full h-full flex items-center justify-center opacity-30">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="1.2" />
                        <path d="M3 9h18M9 21V9" stroke="white" strokeWidth="1.2" />
                      </svg>
                    </div>
                  </div>

                  {/* Title — whitespace-pre-wrap so \n line breaks work */}
                  <p
                    className="text-[13px] font-semibold leading-snug flex-1"
                    style={{ whiteSpace: "pre-wrap", letterSpacing: "0.01em" }}
                  >
                    {s.title}
                  </p>

                  {/* Arrow button */}
                  <div className="service-arrow">
                    <ArrowRight size={16} color="white" strokeWidth={2.5} />
                  </div>
                </a>
              ))}
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
         *  CONTACT
         *
         *  Centred "Contact me" heading.
         *  Row of circular social buttons with colored backgrounds.
         *
         *  Each social-btn has:
         *    - .social-circle with its brand color as bg
         *    - Letter/icon abbreviation (replace with SVG icons if you want)
         *    - .social-label below showing the platform name
         *    - hover lifts with translateY
         *
         *  To use real icons: import { Github } from 'lucide-react'
         *  and put <Github size={20} /> inside .social-circle
         * ═══════════════════════════════════════════════════════════ */}
        <section
          id="contact"
          className="px-6 md:px-10 py-20 text-center"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <div className="max-w-[900px] mx-auto">

            <h2 className="text-[28px] font-semibold mb-10 fi" style={{ letterSpacing: "-0.02em" }}>
              Contact me
            </h2>

            <div className="flex items-start justify-center gap-5 flex-wrap fi d1">
              {CONTACT_SOCIALS.map((s) => (
                <a key={s.label} href={s.href} className="social-btn" target="_blank" rel="noopener noreferrer">
                  <div
                    className="social-circle"
                    style={{ background: s.color === "#ffffff" ? "#222220" : s.color }}
                  >
                    <span style={{ color: s.color === "#ffffff" ? "white" : "white", fontSize: "13px", fontFamily: "var(--mono)", fontWeight: 600 }}>
                      {s.letter}
                    </span>
                  </div>
                  <span className="social-label">{s.label}</span>
                </a>
              ))}
            </div>

            {/* Extra CTA */}
            <p className="mt-14 text-[13px] fi d2" style={{ color: "var(--muted)" }}>
              hello@alisha.dev &nbsp;·&nbsp; Available for freelance &amp; full-time roles
            </p>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
         *  FOOTER
         * ═══════════════════════════════════════════════════════════ */}
        <footer
          className="px-6 md:px-10 py-6 flex items-center justify-between text-[11px]"
          style={{ borderTop: "1px solid var(--border)", color: "var(--muted)", fontFamily: "var(--mono)" }}
        >
          <span>alisha<span style={{ color: "var(--green)" }}>.dev</span></span>
          <span>© 2025 — Built by Alisha</span>
        </footer>

      </main>
    </>
  );
}