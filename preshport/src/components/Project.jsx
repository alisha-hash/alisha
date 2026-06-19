"use client";

/**
 * PROJECTS — Editorial Overlap Layout
 * ─────────────────────────────────────────────────────────────
 * The Vibe: Minimal, bold, magazine-like. No boring grids.
 * * What makes it pop:
 * - OVERLAPPING: Text boxes overlap vertically on mobile, horizontally on desktop.
 * - ALTERNATING: Left/Right layout flips for rhythm on larger screens.
 * - WATERMARKS: Massive, faint numbers anchor each project seamlessly across viewports.
 * - TYPOGRAPHY: Fluid scaling for huge, tight-tracking titles.
 */

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ArrowUpRight, Github } from "lucide-react";

// ── DATA ──────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: "01",
    title: "Pica",
    category: "Business Audit Platform",
    description:
      "A platform that helps small and big businesses know the health of their business. It also features a comprehensive dashboard for both users and administrators.",
    stack: ["Next.js", "Tailwind", "TypeScript"],
    image: "/pica.jpeg",
    liveUrl: "https://pica-project1.vercel.app/",
    githubUrl: "#",
  },
  {
    id: "02",
    title: "PopGroup Website",
    category: "Web Application",
    description:
      "A dynamic blog platform that allows administrators to seamlessly post articles and content for users to discover and interact with.",
    stack: ["Next.js", "Tailwindcss", "TypeScript"],
    image: "/pop.jpeg",
    liveUrl: "https://www.tabeautypoptree.com/",
    githubUrl: "#",
  },
  {
    id: "03",
    title: "Lofte3 Event Website",
    category: "Event Ticketing Site",
    description:
      "An event planning platform that empowers creators to list their upcoming events, providing users with a streamlined ticketing and booking experience.",
    stack: ["Next.js", "GSAP", "Tailwind CSS", "Three.js"],
    image: "/lofte3.jpeg",
    liveUrl: "https://www.lofte.live/",
    githubUrl: "#",
  },
];

export default function Projects() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <section id="project" className="relative w-full bg-white py-16 sm:py-24 lg:py-32 overflow-hidden">
      
      {/* Custom Styles for Links & Hover Effects */}
      <style>{`
        .hover-arrow-group:hover .link-arrow {
          transform: translate(4px, -4px);
        }
        .project-image-wrap:hover .project-image {
          transform: scale(1.05);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        
        {/* ── HEADER ────────────────────────────────────────────── */}
        <div className="mb-16 sm:mb-24 lg:mb-32 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8" data-aos="fade-up">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 sm:w-8 h-[2px] bg-blue-600" />
              <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.2em] uppercase text-blue-600">
                Selected Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1] lg:leading-[1.05]">
              Things I&apos;ve built. <br className="hidden sm:block"/>
              <span className="text-gray-400">Not just designed.</span>
            </h2>
          </div>
          
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-gray-900 hover:text-blue-600 transition-colors pb-2 border-b-2 border-transparent hover:border-blue-600 w-fit">
            View full archive <ArrowUpRight size={18} />
          </a>
        </div>

        {/* ── PROJECT LIST ──────────────────────────────────────── */}
        <div className="flex flex-col gap-24 sm:gap-32 lg:gap-48">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div key={project.id} className="relative group">
                
                {/* Huge Watermark Number */}
                <div 
                  className={`absolute -top-10 sm:-top-16 lg:-top-24 ${isEven ? 'right-2 lg:right-0' : 'left-2 lg:left-0'} text-[100px] sm:text-[140px] lg:text-[200px] font-bold text-gray-100/60 lg:text-gray-50 leading-none select-none -z-10`}
                  data-aos={isEven ? "fade-left" : "fade-right"}
                  data-aos-duration="1500"
                >
                  {project.id}
                </div>

                <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-0`}>
                  
                  {/* Image Container (Takes up 60% width on desktop) */}
                  <div 
                    className="w-full lg:w-[60%] relative z-10 project-image-wrap rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                    data-aos="fade-up"
                    data-aos-delay="100"
                  >
                    <div className="aspect-[4/3] lg:aspect-[16/10] overflow-hidden bg-gray-100">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover project-image transition-transform duration-700 ease-out"
                      />
                    </div>
                  </div>

                  {/* Text Container (Floating overlap on mobile, horizontal overlap on desktop) */}
                  <div 
                    className={`
                      w-[92%] sm:w-[85%] lg:w-[50%] 
                      mx-auto lg:mx-0 
                      -mt-12 sm:-mt-16 lg:mt-0 
                      relative z-20 
                      ${isEven ? 'lg:-ml-[10%]' : 'lg:-mr-[10%]'} 
                      bg-white p-6 sm:p-8 lg:p-10 
                      shadow-2xl rounded-xl sm:rounded-2xl border border-gray-100/80
                    `}
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    <p className="text-[11px] sm:text-[12px] font-bold tracking-[0.15em] uppercase text-blue-600 mb-2 sm:mb-3">
                      {project.category}
                    </p>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-5 tracking-tight leading-none">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.7] sm:leading-[1.8] mb-6 sm:mb-8">
                      {project.description}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                      {project.stack.map(tech => (
                        <span key={tech} className="px-2.5 sm:px-3 py-1 bg-gray-50 text-gray-600 text-[11px] sm:text-[12px] font-semibold rounded-md border border-gray-200">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-gray-100">
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="hover-arrow-group inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-bold text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        View Live Project
                        <ArrowUpRight size={18} className="link-arrow transition-transform duration-300 ease-out" />
                      </a>
                      
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                      >
                        <Github size={18} />
                        Source Code
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}