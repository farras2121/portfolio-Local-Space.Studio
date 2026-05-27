"use client"

import { motion } from "framer-motion"
import { MessageSquare, ArrowRight } from "lucide-react"

export default function Contact() {
  const whatsappNumber = "628872235587"
  const defaultMessage = encodeURIComponent("Halo Local Space Studio, saya ingin berkonsultasi mengenai pembuatan website untuk bisnis saya.")

  // Mengunci tipe transisi agar TypeScript di Vercel tidak rewel
  const baseTransition = { duration: 0.8, ease: "easeOut" } as const;

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={baseTransition}
      className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-white font-sans"
      style={{ background: "#010d05" }} // Menyatu mulus dari section Pricing di atasnya
    >
      {/* Ambient Radial Glow Background — Diubah ke tema Emerald/Mint yang adem */}
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-emerald-500/10 to-teal-500/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-4xl text-center z-10">

        {/* Small Tagline — Emerald Accent */}
        <motion.p 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-emerald-400 font-semibold"
        >
          Get In Touch
        </motion.p>

        {/* Heading Utama — Gradasi Emerald yang mewah */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" as const }}
          className="text-4xl font-extrabold tracking-tight leading-[1.15] sm:text-6xl md:text-7xl bg-gradient-to-b from-emerald-50 via-emerald-100 to-emerald-300 bg-clip-text text-transparent"
        >
          Let’s build something <br /> great together.
        </motion.h2>

        {/* Deskripsi — Kontras warna dinaikkan agar lebih user-friendly */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" as const }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-emerald-100/60"
        >
          Kami membantu UMKM dan bisnis lokal tampil lebih modern, profesional, 
          dan dipercaya customer melalui website yang <span className="text-emerald-300 font-semibold">clean, cepat, & premium</span>. Konsultasikan kebutuhanmu sekarang gratis!
        </motion.p>

        {/* Grup Tombol Aksi — Menggunakan kelengkungan rounded-xl yang ramah */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" as const }}
          className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto sm:max-w-none"
        >
          {/* Tombol Utama WA (Glow Emerald Neon) */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${defaultMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-8 py-4 text-sm font-bold text-black shadow-[0_4px_15px_rgba(16,185,129,0.2)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_4px_25px_rgba(16,185,129,0.4)] hover:scale-[1.02] active:scale-95"
          >
            <MessageSquare className="h-4 w-4 text-black transition-transform duration-300 group-hover:scale-110" />
            Chat WhatsApp
          </a>

          {/* Tombol Sekunder Portfolio */}
          <a
            href="#portfolio"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] px-8 py-4 text-sm font-bold text-emerald-300 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/[0.08] active:scale-95"
          >
            View Portfolio
            <ArrowRight className="h-4 w-4 text-emerald-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-emerald-200" />
          </a>

        </motion.div>

      </div>
    </motion.section>
  )
}