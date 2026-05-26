"use client"

import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 sm:px-6 lg:px-8 text-white">
      
      {/* Background Grid Accent (Opsional, bikin kesan premium) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />

      {/* Ambient Glow (Lebih dinamis & responsif) */}
      <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-[80px] sm:blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mx-auto max-w-5xl py-20 sm:py-32 text-center lg:text-left z-10"
      >
        {/* Tagline Kecil */}
        <motion.p
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-indigo-400 font-medium"
        >
          Creative Digital Agency
        </motion.p>

        {/* Heading Utama */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-4xl text-4xl font-bold tracking-tight leading-[1.15] sm:text-6xl lg:text-7xl bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent"
        >
          Building modern websites for local businesses that want to grow.
        </motion.h1>

        {/* Deskripsi */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 mx-auto lg:mx-0 max-w-2xl text-base sm:text-lg leading-relaxed text-gray-400"
        >
          Local Space Studio membantu UMKM tampil lebih profesional dengan website 
          <span className="text-white font-medium"> modern, clean,</span> dan siap meningkatkan trust bisnis Anda.
        </motion.p>

        {/* Tombol CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4"
        >
          <a
            href="#portfolio"
            className="w-full sm:w-auto text-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-gray-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-95"
          >
            View Portfolio
          </a>

          <a
            href="https://wa.me/628872235587"
            className="w-full sm:w-auto text-center rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/10 active:scale-95"
          >
            Free Consultation
          </a>
        </motion.div>

      </motion.div>
    </section>
  )
}