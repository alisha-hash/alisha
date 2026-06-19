"use client";

/**
 * FOOTER COMPONENT
 * ─────────────────────────────────────────────────────────────
 * Clean, flat-white editorial layout with zero gradients.
 * Hardened sharp edges on all interactive items to maintain
 * a cohesive architectural system across your portfolio.
 */

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Linkedin, Github, Twitter, Mail, Heart } from "lucide-react";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/alisha-ogwara-191b5934a/",
      label: "LinkedIn Profile",
      color: "hover:text-blue-600",
      delay: 200
    },
    {
      icon: Github,
      href: "https://github.com/Ogfejiro",
      label: "GitHub Profile",
      color: "hover:text-gray-900",
      delay: 300
    },
    {
      icon: Twitter,
      href: "https://x.com/Alisha__O",
      label: "Twitter Profile",
      color: "hover:text-blue-400",
      delay: 400
    },
    {
      icon: Mail,
      href: "mailto:ogwaraprecious8@gmail.com", // Fixed your real email anchor here
      label: "Send Email",
      color: "hover:text-red-500",
      delay: 500
    }
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="bg-white border-t border-gray-100 py-16 sm:py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 w-full">
        
        {/* Main Footer Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 items-start">
          
          {/* Brand Column */}
          <div className="text-left" data-aos="fade-up">
            <h3 className="text-xl font-bold tracking-tight text-gray-900 mb-4">
              Alisha Ogwara
            </h3>
            <p className="text-[14px] text-gray-500 leading-relaxed mb-6 max-w-sm">
              Frontend developer crafting beautiful, functional digital experiences 
              with modern engineering frameworks and crisp, editorial typography.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-white border border-gray-200 flex items-center justify-center text-gray-400 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-110 ${social.color}`}
                  aria-label={social.label}
                  data-aos="fade-up"
                  data-aos-delay={social.delay}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Center Column: Quick Navigation Links */}
          <div className="text-left md:text-center" data-aos="fade-up" data-aos-delay="150">
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[14px] text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Fast Contact Information */}
          <div className="text-left md:text-right" data-aos="fade-up" data-aos-delay="250">
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-gray-400 mb-5">
              Direct Channels
            </h4>
            <div className="space-y-2 text-[14px] text-gray-600">
              <p className="font-medium hover:text-blue-600 transition-colors duration-200">
                <a href="https://wa.me/2349034982572" target="_blank" rel="noreferrer">
                  +234 903 498 2572
                </a>
              </p>
              <p className="font-medium hover:text-blue-600 transition-colors duration-200">
                <a href="mailto:ogwaraprecious8@gmail.com">
                  ogwaraprecious8@gmail.com
                </a>
              </p>
              <p className="text-gray-400 text-xs tracking-wider uppercase pt-1">
                Lagos, Nigeria
              </p>
            </div>
          </div>

        </div>

        {/* Structural Border Divider */}
        <div className="border-t border-gray-100 pt-8 mt-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            
            {/* Dynamic System Copyright */}
            <p className="text-[13px] text-gray-400 text-center sm:text-left" data-aos="fade-right">
              &copy; {new Date().getFullYear()} Precious Ogwara. All rights reserved.
            </p>

            {/* Micro Signature Row */}
            <div className="flex items-center gap-1.5 text-gray-400 text-[13px]" data-aos="fade-left">
              <span>Designed & built with</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />
              <span>by <strong className="font-semibold text-gray-700">Alisha</strong></span>
            </div>
          </div>
        </div>

        {/* Back To Top Action Anchor */}
        <div className="text-center mt-10">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-400 hover:text-blue-600 transition-all duration-200"
          >
            Back to Top ↑
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;