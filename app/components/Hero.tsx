"use client"

import { motion } from "framer-motion"

export default function Hero() {
  // Transisi aman anti-error build di Vercel
  const baseTransition = { duration: 1, ease: [0.16, 1, 0.3, 1] } as const;

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 font-sans"
      style={{ background: "linear-gradient(160deg, #020c07 0%, #04200f 35%, #063117 60%, #010d05 100%)" }}
    >
      {/* Large soft glow — center left */}
      <div className="absolute pointer-events-none" style={{
        left: "10%", top: "50%",
        width: "700px", height: "700px",
        background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 60%)",
        transform: "translateY(-50%)",
      }} />

      {/* Smaller accent glow — top right */}
      <div className="absolute pointer-events-none" style={{
        right: "5%", top: "10%",
        width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 65%)",
      }} />

      {/* Bottom glow */}
      <div className="absolute pointer-events-none" style={{
        left: "50%", bottom: "-5%",
        width: "500px", height: "300px",
        background: "radial-gradient(ellipse, rgba(5,150,105,0.08) 0%, transparent 70%)",
        transform: "translateX(-50%)",
      }} />

      {/* Thin diagonal light streak */}
      <div className="absolute pointer-events-none hidden lg:block" style={{
        top: 0, right: "25%",
        width: "1px", height: "45%",
        background: "linear-gradient(to bottom, transparent, rgba(52,211,153,0.15), transparent)",
        transform: "rotate(15deg) translateX(50%)",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={baseTransition}
        className="relative mx-auto max-w-5xl py-24 sm:py-36 text-center lg:text-left z-10"
      >
        {/* Tagline — Dibuat lebih tegas & kontras */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6 text-[11px] sm:text-xs uppercase font-semibold text-emerald-400 tracking-[0.2em]"
        >
          Local Space Studio &nbsp;·&nbsp; Est. 2026
        </motion.p>

        {/* Heading — Tipografi diganti Sans-serif agar terasa bersih dan modern */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="font-extrabold tracking-tight text-emerald-50 leading-[1.15]"
          style={{
            fontSize: "clamp(2.5rem, 6.5vw, 4.5rem)",
            maxWidth: "56rem",
          }}
        >
          Building modern websites{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent font-black">
            for local businesses
          </span>{" "}
          that want to grow.
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-6 mb-6 origin-left lg:mx-0 mx-auto h-[1px] max-w-[280px]"
          style={{
            background: "linear-gradient(to right, rgba(52,211,153,0.5), rgba(110,231,183,0.1), transparent)",
          }}
        />

        {/* Description — Kontras warna dinaikkan sedikit (dari opacity 0.48 ke 0.7) supaya ramah pembaca */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg leading-relaxed text-emerald-100/70"
        >
          Local Space Studio membantu usaha lokal tampil lebih profesional dengan website{" "}
          <span className="text-emerald-300 font-medium">
            modern, clean,
          </span>{" "}
          dan siap meningkatkan trust bisnis Anda di mata pelanggan.
        </motion.p>

        {/* CTA Buttons — Dibuat melengkung dinamis (rounded-xl) dan interaksi super smooth */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4"
        >
          {/* Button Utama */}
          <a
            href="#portfolio"
            className="w-full sm:w-auto text-center px-8 py-4 text-sm font-bold tracking-wide rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-[#010e05] shadow-[0_4px_20px_rgba(16,185,129,0.2)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_4px_25px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-95"
          >
            View Portfolio
          </a>
          
          {/* Button Sekunder */}
          <a
            href="https://wa.me/628872235587"
            className="w-full sm:w-auto text-center px-8 py-4 text-sm font-bold tracking-wide rounded-xl border border-emerald-500/30 text-emerald-300 bg-emerald-500/[0.04] backdrop-blur-md transition-all duration-300 hover:bg-emerald-500/[0.12] hover:border-emerald-500/50 hover:text-emerald-200 active:scale-95"
          >
            Free Consultation
          </a>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 flex flex-wrap justify-center lg:justify-start gap-12 border-t border-emerald-500/10 pt-8"
        >
          {[
            { value: "50+", label: "Proyek Selesai" },
            { value: "100%", label: "Klien Puas" },
            { value: "3 Hari", label: "Estimasi Delivery" },
          ].map((stat, i) => (
            <div key={i} className="text-center lg:text-left">
              <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-emerald-200 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-wider font-medium text-emerald-100/40 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}