"use client";

/**
 * ALL PROJECTS PAGE
 * ─────────────────────────────────────────────────────────────
 * Full archive of every project, using the same editorial
 * overlap layout from the homepage for visual consistency.
 * Includes a back-to-home link and the full Nav + Footer.
 */

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github, ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <div className="overflow-hidden">
      <Nav />

      <section className="relative w-full bg-white pt-28 sm:pt-36 lg:pt-44 pb-16 sm:pb-24 lg:pb-32 overflow-hidden">
        
        {/* Custom Styles for Links & Hover Effects */}
        <style>{`
          .hover-arrow-group:hover .link-arrow {
            transform: translate(4px, -4px);
          }
          .project-image-wrap:hover .project-image {
            transform: scale(1.05);
          }
          .back-link:hover .back-arrow {
            transform: translateX(-4px);
          }
        `}</style>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          
          {/* ── BACK LINK ──────────────────────────────────────────── */}
          <div className="mb-8 sm:mb-12" data-aos="fade-right">
            <Link 
              href="/#project" 
              className="back-link inline-flex items-center gap-2 text-[13px] sm:text-[14px] font-semibold text-gray-500 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={18} className="back-arrow transition-transform duration-300 ease-out" />
              Back to Home
            </Link>
          </div>

          {/* ── HEADER ────────────────────────────────────────────── */}
          <div className="mb-16 sm:mb-24 lg:mb-32" data-aos="fade-up">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-6 sm:w-8 h-[2px] bg-blue-600" />
                <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.2em] uppercase text-blue-600">
                  All Projects
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1] lg:leading-[1.05] mb-5 sm:mb-6">
                The full archive.
              </h1>
              <p className="text-gray-500 text-[15px] sm:text-[17px] leading-[1.7] sm:leading-[1.8] max-w-xl">
                Every project I&apos;ve poured my craft into — from concept to code. 
                Browse the complete collection below.
              </p>
            </div>

            {/* Project count badge */}
            <div className="mt-8 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gray-50 border border-gray-200">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-[13px] font-semibold text-gray-600">
                {PROJECTS.length} Projects
              </span>
            </div>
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
                    
                    {/* Image Container */}
                    <div 
                      className="w-full lg:w-[60%] relative z-10 project-image-wrap rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
                      data-aos="fade-up"
                      data-aos-delay="100"
                    >
                      <div className="aspect-[4/3] lg:aspect-[16/10] overflow-hidden bg-gray-100 relative">
                        <Image 
                          src={project.image} 
                          alt={project.title}
                          fill
                          className="object-cover project-image transition-transform duration-700 ease-out"
                        />
                      </div>
                    </div>

                    {/* Text Container */}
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

          {/* ── BOTTOM CTA ─────────────────────────────────────── */}
          <div className="mt-24 sm:mt-32 lg:mt-40 text-center" data-aos="fade-up">
            <div className="max-w-lg mx-auto">
              <p className="text-gray-400 text-[14px] sm:text-[15px] mb-6">
                Interested in working together?
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-[14px] sm:text-[15px] font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 50%, #1E40AF 100%)",
                  boxShadow: "0 10px 30px rgba(37, 99, 235, 0.25), 0 4px 10px rgba(37, 99, 235, 0.15)",
                }}
              >
                Let&apos;s Talk
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
