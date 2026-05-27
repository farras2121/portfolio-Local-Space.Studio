"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, X, Play, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function Portfolio() {
  const projects = [
    {
      title: "Elegant Minimalist Website",
      desc: "Konsep website premium untuk coffee & creative space dengan estetika earth-tone yang tenang, tipografi editorial yang mewah, dan navigasi yang clean.",
      tag: "Demo Elegant Minimalist Website",
      type: "image",
      src: "/projects/SIMPLEDESAIN.png",
      linkedinUrl: null,
      embedSrc: null
    },
    {
      title: "Neobrutalism Website",
      desc: "Landing page platform e-commerce fungsional dengan gaya visual berani, warna kontras tinggi, border tebal, dan layout asimetris yang mendobrak batasan visual modern.",
      tag: "Live on LinkedIn",
      type: "linkedin-video", 
      src: "/projects/NEOBRUTALISM.png", 
      embedSrc: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7465009867658006529",
      linkedinUrl: "https://www.linkedin.com/posts/farras-ghalyandra-644304387_mendobrak-batasan-visual-lewat-web-style-ugcPost-7465009867658006529-wHdS"
    },
  ]

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  return (
    <section 
      id="portfolio"
      className="px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden font-sans"
      style={{ background: "#010d05" }} // Menyatu secara estetik dengan section Services
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-emerald-500/10 pb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-emerald-400 font-semibold">
              Portfolio
            </p>

            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight leading-[1.2] sm:text-4xl md:text-5xl bg-gradient-to-b from-emerald-50 to-emerald-200 bg-clip-text text-transparent">
              Selected projects crafted <br className="hidden sm:inline" /> with strategy & design.
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-sm sm:text-base text-emerald-100/60 leading-relaxed text-left"
          >
            Showcase website modern yang kami rancang khusus untuk membantu UMKM, brand lokal, dan bisnis kreatif tampil menonjol secara digital.
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 -mx-4 px-4 flex overflow-x-auto gap-6 scrollbar-hide snap-x snap-mandatory md:mx-0 md:px-0 md:grid md:grid-cols-2 md:overflow-visible">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative min-w-[85vw] sm:min-w-[60vw] md:min-w-0 snap-center overflow-hidden rounded-2xl border border-emerald-500/10 bg-emerald-950/20 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/30"
            >
              
              {/* Media Container */}
              <div 
                onClick={() => setSelectedProject(project)}
                className="relative h-[280px] sm:h-[350px] md:h-[400px] w-full overflow-hidden cursor-pointer bg-emerald-950/40"
              >
                {project.type === "image" || project.type === "linkedin-video" ? (
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill 
                    sizes="(max-w-7xl) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]" 
                    priority={index === 0} 
                  />
                ) : (
                  <video
                    src={project.src}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="auto"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
                
                {/* Overlay Hover — Menggunakan tema pendaran warna Emerald */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="flex items-center gap-2 text-xs font-bold tracking-wider bg-emerald-500/20 backdrop-blur-md text-emerald-200 border border-emerald-400/30 px-5 py-2.5 rounded-xl shadow-lg">
                    {project.type === "linkedin-video" ? <Play className="h-3 w-3 fill-current" /> : <ExternalLink className="h-3 w-3" />}
                    {project.type === "linkedin-video" ? "Play Video" : "View Image"}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#010e05] via-transparent to-transparent opacity-90 pointer-events-none" />
              </div>

              {/* Detail Konten */}
              <div className="p-6 sm:p-8 relative bg-[#010e05]">
                <span className="text-xs font-bold tracking-wider text-emerald-400 uppercase">
                  {project.tag}
                </span>
                
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-50 group-hover:text-emerald-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  {project.linkedinUrl ? (
                    <a 
                      href={project.linkedinUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-2 rounded-xl hover:bg-emerald-500/10 transition-colors"
                      onClick={(e) => e.stopPropagation()} 
                    >
                      <ArrowUpRight className="h-5 w-5 text-emerald-500/60 transition-all duration-300 group-hover:text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <div className="p-2">
                      <ArrowUpRight className="h-5 w-5 text-emerald-500/60 transition-all duration-300 group-hover:text-emerald-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  )}
                </div>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-emerald-100/60 min-h-[72px]">
                  {project.desc}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md cursor-zoom-out"
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-[110] flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 transition hover:bg-emerald-500/20 hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative w-full max-w-4xl aspect-[16/10] sm:aspect-[16/11] md:aspect-[16/10] overflow-hidden rounded-xl border border-emerald-500/10 shadow-2xl bg-[#010e05] p-1"
              onClick={(e) => e.stopPropagation()} 
            >
              {selectedProject.embedSrc ? (
                <iframe 
                  src={selectedProject.embedSrc} 
                  height="100%" 
                  width="100%" 
                  frameBorder="0" 
                  allowFullScreen={true} 
                  title="Embedded LinkedIn Post"
                  className="rounded-lg bg-white"
                />
              ) : selectedProject.type === "video" ? (
                <video
                  src={selectedProject.src}
                  controls
                  autoPlay
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={selectedProject.src}
                  alt={selectedProject.title}
                  fill
                  className="object-contain"
                  quality={100}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}