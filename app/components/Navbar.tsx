"use client";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/5 bg-black/40 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2">
          <h1 className="text-xl font-bold tracking-wider text-white transition duration-300 group-hover:text-gray-300">
            Local Space<span className="text-indigo-400">.</span>Studio
          </h1>
        </a>

        {/* Menu - Desktop Only */}
        <div className="hidden gap-8 text-sm font-medium text-gray-400 md:flex">
          <a href="#services" className="relative py-1 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Services
          </a>
          <a href="#portfolio" className="relative py-1 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Portfolio
          </a>
          <a href="#pricing" className="relative py-1 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Pricing
          </a>
          <a href="#contact" className="relative py-1 transition-colors duration-300 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full">
            Contact
          </a>
        </div>

        {/* Right Side: CTA (Desktop) & Hamburger Button (Mobile) */}
        <div className="flex items-center gap-4">
          {/* CTA Button - Desktop Only */}
          <a
            href="https://wa.me/628872235587"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 ease-in-out hover:bg-gray-100 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95 md:block"
          >
            Let’s Talk
          </a>

          {/* Hamburger Menu Button - Mobile Only */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white hover:bg-white/5 md:hidden"
            aria-label="Toggle Menu"
          >
            <svg
              className="h-6 w-6 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                // Icon X (Close) ketika menu terbuka
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                // Icon Hamburger (Garis 3) ketika menu tertutup
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu - Mobile Dropdown Panel */}
      <div
        className={`absolute top-full left-0 w-full border-b border-white/5 bg-black/90 px-6 py-6 transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-5 text-base font-medium text-gray-300">
          <a href="#services" onClick={() => setIsOpen(false)} className="hover:text-white transition">
            Services
          </a>
          <a href="#portfolio" onClick={() => setIsOpen(false)} className="hover:text-white transition">
            Portfolio
          </a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="hover:text-white transition">
            Pricing
          </a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-white transition">
            Contact
          </a>
          
          <hr className="border-white/10 my-1" />
          
          {/* CTA Button di dalam Dropdown Mobile */}
          <a
            href="https://wa.me/628123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-full bg-white py-3 text-center text-sm font-semibold text-black transition hover:bg-gray-100"
          >
            Let’s Talk
          </a>
        </div>
      </div>
    </nav>
  );
}