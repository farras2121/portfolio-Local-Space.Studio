"use client"

import { motion } from "framer-motion"
import { MessageSquare, ArrowRight } from "lucide-react"

export default function Contact() {
  const whatsappNumber = "628872235587"
  const defaultMessage = encodeURIComponent("Halo Local Space Studio, saya ingin berkonsultasi mengenai pembuatan website untuk bisnis saya.")

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative overflow-hidden bg-black px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-white"
    >
      {/* Ambient Radial Glow Background */}
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-indigo-500/10 to-purple-500/5 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-4xl text-center z-10">

        {/* Small Tagline */}
        <motion.p 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-indigo-400 font-medium"
        >
          Get In Touch
        </motion.p>

        {/* Heading Utama dengan Gradien */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-4xl font-bold tracking-tight leading-[1.15] sm:text-6xl md:text-7xl bg-gradient-to-b from-white via-white to-gray-500 bg-clip-text text-transparent"
        >
          Let’s build something <br /> great together.
        </motion.h2>

        {/* Deskripsi */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-400"
        >
          Kami membantu UMKM dan bisnis lokal tampil lebih modern, profesional, 
          dan dipercaya customer melalui website yang <span className="text-white font-medium">clean, cepat, & premium</span>. Konsultasikan kebutuhanmu sekarang gratis!
        </motion.p>

        {/* Grup Tombol Aksi */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto sm:max-w-none"
        >
          {/* Tombol Utama WA */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${defaultMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-gray-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] active:scale-95"
          >
            <MessageSquare className="h-4 w-4 text-black transition-transform duration-300 group-hover:scale-110" />
            Chat WhatsApp
          </a>

          {/* Tombol Sekunder Portfolio */}
          <a
            href="#portfolio"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10 active:scale-95"
          >
            View Portfolio
            <ArrowRight className="h-4 w-4 text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
          </a>

        </motion.div>

      </div>
    </motion.section>
  )
}