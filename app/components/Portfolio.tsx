"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, X, Play, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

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

  return (
    <section 
      id="portfolio"
      className="bg-black text-white px-4 sm:px-6 lg:px-8 py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-white/5 pb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs sm:text-sm uppercase tracking-[0.25em] text-indigo-400 font-medium">
              Portfolio
            </p>

            <h2 className="max-w-2xl text-3xl font-bold tracking-tight leading-[1.2] sm:text-4xl md:text-5xl bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
              Selected projects crafted <br className="hidden sm:inline" /> with strategy & design.
            </h2>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-sm sm:text-base text-gray-400 leading-relaxed text-left"
          >
            Showcase website modern yang kami rancang khusus untuk membantu UMKM, brand lokal, dan bisnis kreatif tampil menonjol secara digital.
          </motion.p>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 -mx-4 px-4 flex overflow-x-auto gap-6 scrollbar-hide snap-x snap-mandatory md:mx-0 md:px-0 md:grid md:grid-cols-2 md:overflow-visible">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative min-w-[85vw] sm:min-w-[60vw] md:min-w-0 snap-center overflow-hidden rounded-3xl border border-white/5 bg-zinc-950/40 backdrop-blur-sm transition-all duration-300 hover:border-white/10"
            >
              
              {/* Media Container */}
              <div 
                onClick={() => setSelectedProject(project)}
                className="relative h-[280px] sm:h-[350px] md:h-[400px] w-full overflow-hidden cursor-pointer bg-zinc-900"
              >
                {/* PERBAIKAN: Jika tipenya image ATAU linkedin-video, tampilkan komponen Next Image */}
                {project.type === "image" || project.type === "linkedin-video" ? (
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill 
                    sizes="(max-w-7xl) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105" 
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
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
                
                {/* Overlay Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="flex items-center gap-2 text-xs tracking-wider bg-white/10 backdrop-blur-md text-white border border-white/20 px-4 py-2 rounded-full">
                    {project.type === "linkedin-video" ? <Play className="h-3 w-3 fill-current" /> : <ExternalLink className="h-3 w-3" />}
                    {project.type === "linkedin-video" ? "Play Video" : "View Image"}
                  </span>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 pointer-events-none" />
              </div>

              {/* Detail Konten */}
              <div className="p-6 sm:p-8 relative bg-zinc-950">
                <span className="text-xs font-medium tracking-wider text-indigo-400 uppercase">
                  {project.tag}
                </span>
                
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-indigo-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  {project.linkedinUrl ? (
                    <a 
                      href={project.linkedinUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center p-1 rounded-full hover:bg-white/5 transition-colors"
                      onClick={(e) => e.stopPropagation()} // Biar pas klik panah ga memicu modal kebuka
                    >
                      <ArrowUpRight className="h-5 w-5 text-gray-500 transition-all duration-300 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  ) : (
                    <ArrowUpRight className="h-5 w-5 text-gray-500 transition-all duration-300 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1" />
                  )}
                </div>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-400 min-h-[72px]">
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
              className="absolute top-6 right-6 z-[110] flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white border border-white/10 transition hover:bg-white/20 hover:scale-105"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl aspect-[16/10] sm:aspect-[16/11] md:aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-zinc-950 p-1"
              onClick={(e) => e.stopPropagation()} 
            >
              {/* Jika proyek memiliki embedSrc (tipe linkedin-video), tampilkan iframe LinkedIn */}
              {selectedProject.embedSrc ? (
                <iframe 
                  src={selectedProject.embedSrc} 
                  height="100%" 
                  width="100%" 
                  frameBorder="0" 
                  allowFullScreen={true} 
                  title="Embedded LinkedIn Post"
                  className="rounded-xl bg-white"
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