"use client";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-emerald-500/10 bg-[#020c07]/60 backdrop-blur-md transition-all duration-300 font-sans">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo — Titik diganti warna Emerald Mint */}
        <a href="#" className="group flex items-center gap-2">
          <h1 className="text-xl font-extrabold tracking-wider text-emerald-50 transition duration-300 group-hover:text-emerald-200">
            Local Space<span className="text-emerald-400">.</span>Studio
          </h1>
        </a>

        {/* Menu - Desktop Only (Kombinasi Hover Line Emerald) */}
        <div className="hidden gap-8 text-sm font-semibold text-emerald-100/60 md:flex">
          <a href="#services" className="relative py-1 transition-colors duration-300 hover:text-emerald-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-full">
            Services
          </a>
          <a href="#portfolio" className="relative py-1 transition-colors duration-300 hover:text-emerald-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-full">
            Portfolio
          </a>
          <a href="#pricing" className="relative py-1 transition-colors duration-300 hover:text-emerald-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-full">
            Pricing
          </a>
          <a href="#contact" className="relative py-1 transition-colors duration-300 hover:text-emerald-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-emerald-400 after:transition-all after:duration-300 hover:after:w-full">
            Contact
          </a>
        </div>

        {/* Right Side: CTA & Hamburger Button */}
        <div className="flex items-center gap-4">
          {/* CTA Button Desktop — Glow Neon Emerald & Rounded-xl */}
          <a
            href="https://wa.me/628872235587"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-6 py-2.5 text-sm font-bold text-black shadow-[0_4px_15px_rgba(16,185,129,0.2)] transition-all duration-300 ease-in-out hover:brightness-110 hover:scale-[1.03] hover:shadow-[0_4px_20px_rgba(16,185,129,0.4)] active:scale-95 md:block"
          >
            Let’s Talk
          </a>

          {/* Hamburger Menu Button - Mobile Only */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 text-emerald-400 bg-emerald-500/[0.03] hover:bg-emerald-500/10 md:hidden"
            aria-label="Toggle Menu"
          >
            <svg
              className="h-5 w-5 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu - Mobile Dropdown Panel */}
      <div
        className={`absolute top-full left-0 w-full border-b border-emerald-500/10 bg-[#020c07]/95 px-6 py-6 backdrop-blur-lg transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-5 text-base font-bold text-emerald-100/70">
          <a href="#services" onClick={() => setIsOpen(false)} className="hover:text-emerald-400 transition-colors">
            Services
          </a>
          <a href="#portfolio" onClick={() => setIsOpen(false)} className="hover:text-emerald-400 transition-colors">
            Portfolio
          </a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="hover:text-emerald-400 transition-colors">
            Pricing
          </a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-emerald-400 transition-colors">
            Contact
          </a>
          
          <hr className="border-emerald-500/10 my-1" />
          
          {/* CTA Button di dalam Dropdown Mobile (Sinkron ke nomor WA Asli) */}
          <a
            href="https://wa.me/628872235587"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 py-3.5 text-center text-sm font-bold text-black shadow-lg"
          >
            Let’s Talk
          </a>
        </div>
      </div>
    </nav>
  );
}