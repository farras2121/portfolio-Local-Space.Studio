"use client"

import { motion } from "framer-motion"
import { Globe, Zap, Briefcase } from "lucide-react" // Ikon profesional

export default function Services() {
  // Varian animasi untuk parent container (Stagger effect) dengan as const
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  } as const

  // Varian animasi untuk masing-masing kartu dengan as const agar TypeScript jinak
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  } as const

  // Data layanan disesuaikan dengan tema ikon warna Emerald/Mint yang segar
  const servicesData = [
    {
      icon: <Globe className="h-6 w-6 text-emerald-400 group-hover:text-[#010e05] transition-colors duration-300" />,
      title: "Website Design",
      desc: "Modern website design untuk usaha lokal agar bisnis terlihat jauh lebih terpercaya, estetik, dan relevan dengan tren masa kini.",
    },
    {
      icon: <Zap className="h-6 w-6 text-emerald-400 group-hover:text-[#010e05] transition-colors duration-300" />,
      title: "Fast Performance",
      desc: "Website yang dioptimasi penuh agar super cepat, ringan, dan sangat mobile-friendly untuk kenyamanan pelanggan Anda.",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-emerald-400 group-hover:text-[#010e05] transition-colors duration-300" />,
      title: "Business Branding",
      desc: "Membantu usaha lokal naik kelas dengan tampilan visual digital yang premium guna meningkatkan value dan trust di mata customer.",
    },
  ]

  return (
    <section 
      id="services" 
      className="text-white px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative overflow-hidden font-sans"
      style={{ background: "#020f08" }} // Menyatu sempurna dengan bagian bawah komponen Hero
    >
      <div className="mx-auto max-w-7xl relative z-10">

        {/* Heading Section */}
        <div className="max-w-3xl text-center lg:text-left">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-emerald-400 font-semibold"
          >
            Our Services
          </motion.p>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.2] bg-gradient-to-b from-emerald-50 to-emerald-200 bg-clip-text text-transparent"
          >
            Helping local brands look <br className="hidden sm:inline" />
            more professional online.
          </motion.h2>
        </div>

        {/* Cards Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -6, 
                backgroundColor: "rgba(16, 185, 129, 0.06)", // Efek hover pendaran mint tipis yang friendly
                borderColor: "rgba(52, 211, 153, 0.25)"
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-8 backdrop-blur-md transition-all duration-300"
            >
              {/* Icon Container — Transisi warna berubah jadi solid emerald yang memuaskan */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-teal-500 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold tracking-tight text-emerald-50 group-hover:text-emerald-300 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description — Kontras warna dinaikkan agar lebih user-friendly */}
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-emerald-100/60 group-hover:text-emerald-100/80 transition-colors duration-300">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}