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
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  } as const

  const servicesData = [
    {
      icon: <Globe className="h-6 w-6 text-indigo-400 group-hover:text-white transition-colors duration-300" />,
      title: "Website Design",
      desc: "Modern website design untuk UMKM agar bisnis terlihat jauh lebih terpercaya, estetik, dan relevan dengan tren masa kini.",
    },
    {
      icon: <Zap className="h-6 w-6 text-indigo-400 group-hover:text-white transition-colors duration-300" />,
      title: "Fast Performance",
      desc: "Website yang dioptimasi penuh agar super cepat, ringan, dan sangat mobile-friendly untuk kenyamanan pelanggan Anda.",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-indigo-400 group-hover:text-white transition-colors duration-300" />,
      title: "Business Branding",
      desc: "Membantu UMKM naik kelas dengan tampilan visual digital yang premium guna meningkatkan value dan trust di mata customer.",
    },
  ]

  return (
    <section 
      id="services" 
      className="bg-black text-white px-4 sm:px-6 lg:px-8 py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl relative z-10">

        {/* Heading Section */}
        <div className="max-w-3xl text-center lg:text-left">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-indigo-400 font-medium"
          >
            Our Services
          </motion.p>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.2] bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent"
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
                y: -8, 
                backgroundColor: "rgba(255, 255, 255, 0.07)",
                borderColor: "rgba(255, 255, 255, 0.2)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group rounded-3xl border border-white/5 bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-600">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight group-hover:text-indigo-300 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}