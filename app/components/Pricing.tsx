"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"

export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "500K",
      desc: "Cocok untuk validasi ide bisnis atau profil UMKM baru.",
      features: ["Landing Page Standard", "Mobile Responsive", "Basic SEO & Optimization", "Domain & Hosting 1 Tahun"],
      isPopular: false,
      ctaText: "Pilih Paket Starter",
      ctaLink: "https://wa.me/628872235587?text=Halo,%20saya%20tertarik%20paket%20Starter"
    },
    {
      name: "Business",
      price: "1.5JT",
      desc: "Paket lengkap untuk bisnis profesional yang siap berkembang.",
      features: ["Premium Custom Design", "Ultra Fast Performance", "WhatsApp & Chat Integration", "SEO & Analytics Ready", "Priority Support 3 Bulan"],
      isPopular: true,
      ctaText: "Mulai Sekarang (Populer)",
      ctaLink: "https://wa.me/628872235587?text=Halo,%20saya%20tertarik%20paket%20Business"
    },
    {
      name: "Custom",
      price: "Hubungi Kami",
      desc: "Solusi web aplikasi dengan fitur kompleks sesuai kebutuhan.",
      features: ["Custom Web & Feature", "CMS / Admin Dashboard", "Advanced UI/UX Design", "Dedicated Maintenance"],
      isPopular: false,
      ctaText: "Konsultasi Custom",
      ctaLink: "https://wa.me/628872235587?text=Halo,%20saya%20ingin%20konsultasi%20paket%20Custom"
    }
  ]

  return (
    <section 
      id="pricing"
      className="text-white px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative overflow-hidden font-sans"
      style={{ background: "#020f08" }} // Sinkron sempurna dengan background global agensi kamu
    >
      <div className="mx-auto max-w-7xl relative z-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-emerald-400 font-semibold"
          >
            Pricing Plans
          </motion.p>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight bg-gradient-to-b from-emerald-50 to-emerald-200 bg-clip-text text-transparent"
          >
            Simple pricing for growing businesses.
          </motion.h2>
        </div>

        {/* Pricing Cards Grid — Dioptimasi lebih user-friendly & aman di mata */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col justify-between h-full transition-all duration-300 ${
                tier.isPopular 
                  ? "bg-emerald-950/20 text-white border-2 border-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.15)] lg:scale-105 z-10" 
                  : "bg-emerald-500/[0.02] text-white border border-emerald-500/10 backdrop-blur-sm"
              }`}
            >
              {/* Badge Populer — Menggunakan gradasi emerald-teal cerah */}
              {tier.isPopular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-1 text-xs font-bold tracking-wider text-[#010e05] uppercase shadow-lg">
                  Most Popular
                </span>
              )}

              {/* Atas Card */}
              <div>
                <h3 className={`text-xl font-bold tracking-tight ${tier.isPopular ? "text-emerald-400" : "text-emerald-100/80"}`}>
                  {tier.name}
                </h3>
                
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-black tracking-tight sm:text-5xl text-emerald-50">
                    {tier.price}
                  </span>
                  {tier.price !== "Hubungi Kami" && (
                    <span className="ml-1 text-sm font-medium text-emerald-100/40">
                      /proyek
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-emerald-100/60">
                  {tier.desc}
                </p>

                {/* Garis Pembatas */}
                <div className={`my-6 h-px w-full ${tier.isPopular ? "bg-emerald-500/20" : "bg-emerald-500/10"}`} />

                {/* Fitur */}
                <ul className="space-y-4 text-sm sm:text-base">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        tier.isPopular ? "bg-emerald-400/20 text-emerald-300" : "bg-emerald-500/10 text-emerald-400"
                      }`}>
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                      <span className="text-emerald-100/70 text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tombol CTA — Transisi hover interaktif super mulus */}
              <div className="mt-8">
                <a
                  href={tier.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center rounded-xl py-4 text-sm font-bold tracking-wide transition-all duration-300 active:scale-95 ${
                    tier.isPopular
                      ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-[#010e05] font-bold shadow-[0_4px_15px_rgba(16,185,129,0.2)] hover:brightness-110 hover:shadow-[0_4px_20px_rgba(16,185,129,0.35)]"
                      : "bg-emerald-500/[0.04] text-emerald-300 border border-emerald-500/20 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-teal-600 hover:text-[#010e05] hover:border-transparent"
                  }`}
                >
                  {tier.ctaText}
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}