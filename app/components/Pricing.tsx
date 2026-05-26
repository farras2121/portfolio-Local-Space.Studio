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
      className="bg-black text-white px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl relative z-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-indigo-400 font-medium"
          >
            Pricing Plans
          </motion.p>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
          >
            Simple pricing for growing businesses.
          </motion.h2>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-center">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between h-full transition-all duration-300 ${
                tier.isPopular 
                  ? "bg-white text-black border-2 border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.25)] lg:scale-105 z-10" 
                  : "bg-zinc-950/50 text-white border border-white/5 backdrop-blur-sm"
              }`}
            >
              {/* Badge Populer */}
              {tier.isPopular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-1 text-xs font-semibold tracking-wider text-white uppercase shadow-md">
                  Most Popular
                </span>
              )}

              {/* Atas Card */}
              <div>
                <h3 className={`text-xl font-bold tracking-tight ${tier.isPopular ? "text-indigo-600" : "text-gray-200"}`}>
                  {tier.name}
                </h3>
                
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {tier.price}
                  </span>
                  {tier.price !== "Hubungi Kami" && (
                    <span className={`ml-1 text-sm font-medium ${tier.isPopular ? "text-gray-500" : "text-gray-400"}`}>
                      /proyek
                    </span>
                  )}
                </div>

                <p className={`mt-3 text-sm leading-relaxed ${tier.isPopular ? "text-gray-600" : "text-gray-400"}`}>
                  {tier.desc}
                </p>

                {/* Garis Pembatas */}
                <div className={`my-6 h-px w-full ${tier.isPopular ? "bg-gray-200" : "bg-white/5"}`} />

                {/* Fitur */}
                <ul className="space-y-4 text-sm sm:text-base">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        tier.isPopular ? "bg-indigo-100 text-indigo-600" : "bg-white/5 text-indigo-400"
                      }`}>
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <span className={tier.isPopular ? "text-gray-700" : "text-gray-300"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tombol CTA */}
              <div className="mt-8">
                <a
                  href={tier.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center rounded-2xl py-4 text-sm font-semibold transition-all duration-300 active:scale-98 ${
                    tier.isPopular
                      ? "bg-black text-white hover:bg-zinc-900 hover:shadow-lg"
                      : "bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black"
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