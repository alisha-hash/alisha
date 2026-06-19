"use client";

import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaTwitter,
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

// ── DATA ──────────────────────────────────────────────────────
const CONTACT_METHODS = [
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "+234 903 498 2572",
    action: () => window.open("https://wa.me/2349034982572", "_blank"),
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: "ogwaraprecious8@gmail.com",
    action: () => (window.location.href = "mailto:ogwaraprecious8@gmail.com"),
    color: "text-red-500",
    bgColor: "bg-red-50",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "Lagos, Nigeria",
    action: null,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
];

const SOCIAL_LINKS = [
  { icon: FaTwitter, url: "https://x.com/Alisha__O", label: "Twitter", color: "hover:text-blue-400" },
  { icon: FaLinkedin, url: "https://www.linkedin.com/in/alisha-ogwara-191b5934a/", label: "LinkedIn", color: "hover:text-blue-600" },
  { icon: FaGithub, url: "https://github.com/Ogfejiro", label: "GitHub", color: "hover:text-gray-900" },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out-cubic" });
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello, my name is ${formData.name}.${formData.email ? ` My email is ${formData.email}.` : ""} Here is my message: ${formData.message}`;
    window.open(`https://wa.me/2349034982572?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section id="contact" className="relative w-full bg-white py-16 sm:py-20 lg:py-32 overflow-x-hidden">
      {/* Container restricted to ensure perfect alignment on wide web screens */}
      <div className="container mx-auto px-4 sm:px-6 xl:px-20 max-w-7xl">
        
        {/* HEADER */}
        <div className="mb-12 sm:mb-16 lg:mb-20" data-aos="fade-up">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-blue-600 mb-4 sm:mb-6">
            Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6 sm:mb-8 leading-[1.05] break-words">
            Let's work together.
          </h2>
          <div className="h-[4px] w-24 bg-blue-600" />
        </div>

        {/* GRID LAYOUT: single column on mobile, two columns on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 xl:gap-24 items-start">
          
          {/* LEFT: contact methods */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6" data-aos="fade-right">
            {CONTACT_METHODS.map((m) => (
              <div
                key={m.label}
                className={`flex items-center p-4 sm:p-6 border border-gray-100 bg-white transition-all ${
                  m.action ? "cursor-pointer hover:border-blue-200" : ""
                }`}
                onClick={m.action ?? undefined}
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center mr-4 sm:mr-6 shrink-0 ${m.bgColor} ${m.color} rounded-xl`}>
                  <m.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{m.label}</div>
                  <div className="text-base sm:text-lg font-medium text-gray-900 break-all">{m.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: contact form */}
          <div className="lg:col-span-7 bg-gray-50 p-6 sm:p-8 lg:p-12 border border-gray-100" data-aos="fade-left">
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase mb-2 sm:mb-3">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    onChange={handleChange}
                    className="w-full p-3 sm:p-4 bg-white border border-gray-200 focus:border-blue-600 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase mb-2 sm:mb-3">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    onChange={handleChange}
                    className="w-full p-3 sm:p-4 bg-white border border-gray-200 focus:border-blue-600 outline-none transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-2 sm:mb-3">Your Message *</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  onChange={handleChange}
                  className="w-full p-3 sm:p-4 bg-white border border-gray-200 focus:border-blue-600 outline-none transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 sm:px-12 py-4 sm:py-5 bg-blue-600 text-white font-bold tracking-widest uppercase hover:bg-blue-700 transition-all text-sm"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;