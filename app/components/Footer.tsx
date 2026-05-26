"use client"

import { MessageSquare } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-black px-4 sm:px-6 lg:px-8 py-12 lg:py-16 text-white">
      <div className="mx-auto max-w-7xl">
        
        {/* Top Area */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="max-w-md text-center lg:text-left">
            <h3 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Local Space Studio
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Creative digital agency membantu UMKM, brand lokal, dan bisnis kreatif tampil menonjol dengan website modern dan premium.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-sm font-medium text-gray-400">
            <a href="#services" className="transition-colors duration-300 hover:text-indigo-400">
              Services
            </a>
            <a href="#portfolio" className="transition-colors duration-300 hover:text-indigo-400">
              Portfolio
            </a>
            <a href="#pricing" className="transition-colors duration-300 hover:text-indigo-400">
              Pricing
            </a>
            <a href="#contact" className="transition-colors duration-300 hover:text-indigo-400">
              Contact
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-5 text-gray-400">
            {/* Instagram - Native SVG Icon (Bebas Error Build) */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-white/5 border border-white/5 transition-all duration-300 hover:bg-white hover:text-black hover:scale-110"
              aria-label="Instagram"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/628872235587" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-white/5 border border-white/5 transition-all duration-300 hover:bg-white hover:text-black hover:scale-110"
              aria-label="WhatsApp"
            >
              <MessageSquare className="h-4 w-4" />
            </a>
          </div>

        </div>

        {/* Bottom Area (Copyright) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-500 text-center sm:text-left">
          <p>
            © {currentYear} Local Space Studio. All rights reserved.
          </p>
          <p className="text-gray-600">
            Made with passion for local growth.
          </p>
        </div>

      </div>
    </footer>
  )
}