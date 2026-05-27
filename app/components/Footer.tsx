"use client"

import { MessageSquare } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer 
      className="px-4 sm:px-6 lg:px-8 py-12 lg:py-16 text-white font-sans"
      style={{ background: "#010d05", borderTop: "1px solid rgba(16, 185, 129, 0.1)" }} // Menyatu mulus dari section Contact
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Top Area */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between pb-12 border-b border-emerald-500/10">
          
          {/* Brand Info */}
          <div className="max-w-md text-center lg:text-left">
            <h3 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-50 to-emerald-200 bg-clip-text text-transparent">
              Local Space Studio
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/60">
              Creative digital agency membantu UMKM, brand lokal, dan bisnis kreatif tampil menonjol dengan website modern dan premium.
            </p>
          </div>

          {/* Navigation Links — Diubah ke tema hover Emerald yang ramah pengguna */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 text-sm font-semibold text-emerald-100/50">
            <a href="#services" className="transition-colors duration-300 hover:text-emerald-400">
              Services
            </a>
            <a href="#portfolio" className="transition-colors duration-300 hover:text-emerald-400">
              Portfolio
            </a>
            <a href="#pricing" className="transition-colors duration-300 hover:text-emerald-400">
              Pricing
            </a>
            <a href="#contact" className="transition-colors duration-300 hover:text-emerald-400">
              Contact
            </a>
          </div>

          {/* Social Icons — Efek hover pendaran mint-teal yang menyala */}
          <div className="flex justify-center lg:justify-start gap-4 text-emerald-400/60">
            {/* Instagram */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2.5 rounded-xl bg-emerald-500/[0.03] border border-emerald-500/10 transition-all duration-300 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-teal-500 hover:text-[#010e05] hover:scale-110 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              aria-label="Instagram"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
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
              className="p-2.5 rounded-xl bg-emerald-500/[0.03] border border-emerald-500/10 transition-all duration-300 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-teal-500 hover:text-[#010e05] hover:scale-110 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]"
              aria-label="WhatsApp"
            >
              <MessageSquare className="h-4 w-4 stroke-[2.5]" />
            </a>
          </div>

        </div>

        {/* Bottom Area (Copyright) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-emerald-100/30 text-center sm:text-left font-medium">
          <p>
            © {currentYear} Local Space Studio. All rights reserved.
          </p>
          <p className="text-emerald-100/20">
            Made with passion for local growth.
          </p>
        </div>

      </div>
    </footer>
  )
}