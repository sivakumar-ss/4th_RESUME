import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiGithub } from 'react-icons/fi'
import { Tilt } from 'react-tilt'
import { projects } from '../data/resume'

const allTech = ['All', 'React', 'Python', 'Spring Boot', 'Node.js', 'PostgreSQL', 'ServiceNow']

const tiltOptions = {
  reverse: false,
  max: 10,
  perspective: 1000,
  scale: 1.02,
  speed: 1000,
  transition: true,
  axis: null,
  reset: true,
  easing: "cubic-bezier(.03,.98,.52,.99)",
}

function ProjectCard({ proj, i }) {
  const cardRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.1, type: 'spring', bounce: 0.3 }}
      className="project-card h-full"
    >
      <Tilt options={tiltOptions} className="h-full">
        <div 
          ref={cardRef}
          onMouseMove={handleMouseMove}
          className="relative h-full bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-200/50 transition-shadow duration-500 flex flex-col group"
        >
          {/* Border Glow */}
          <div 
            className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(10,102,194,0.1), transparent 40%)`
            }}
          />

          {/* Header */}
          <div className={`relative z-10 bg-gradient-to-r ${proj.color} p-6 text-white overflow-hidden`}>
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay pointer-events-none" />
            
            <motion.h3 className="font-bold text-lg mb-1.5">{proj.title}</motion.h3>
            <p className="text-sm opacity-90 leading-relaxed font-medium">{proj.description}</p>
            {proj.highlight && (
              <span className="inline-block mt-3 bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-bold shadow-sm">
                {proj.highlight}
              </span>
            )}
          </div>

          {/* Body */}
          <div className="relative z-10 p-6 flex-1 flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              {proj.features.map((f, idx) => (
                <motion.span 
                  key={f}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + idx * 0.05 }}
                  viewport={{ once: true }}
                  className="text-xs text-gray-600 bg-gray-50/80 border border-gray-200 px-2.5 py-1 rounded-md shadow-sm"
                >
                  {f}
                </motion.span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-auto pt-4">
              {proj.tech.map((t, idx) => (
                <motion.span 
                  key={t}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  viewport={{ once: true }}
                  className="tag-tech shadow-sm"
                >
                  {t}
                </motion.span>
              ))}
            </div>

            <div className="mt-2 overflow-hidden relative h-8">
              <motion.a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="absolute left-0 bottom-0 inline-flex items-center gap-1.5 text-[#0A66C2] text-sm font-bold hover:text-[#0854a8]"
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ x: 5 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <FiGithub size={16} /> View Source Code
              </motion.a>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  )
}

function LaptopMascot() {
  return (
    <div className="absolute top-10 right-10 z-0 hidden lg:block" title="Ready to code!">
      <motion.div 
        className="relative group cursor-pointer drop-shadow-xl"
        whileHover={{ scale: 1.1, rotate: -5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Screen */}
        <div className="w-32 h-20 bg-gray-900 rounded-t-lg border-[6px] border-gray-800 relative overflow-hidden transition-all duration-500 group-hover:bg-blue-950 group-hover:border-gray-700 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]">
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
          {/* Animated Code lines */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 opacity-20 group-hover:opacity-100 transition-opacity duration-300">
            <motion.div className="w-16 h-1.5 bg-green-400 rounded" animate={{ width: ['4rem', '5rem', '4rem'] }} transition={{ repeat: Infinity, duration: 2 }} />
            <motion.div className="w-10 h-1.5 bg-blue-400 rounded" animate={{ width: ['2.5rem', '4rem', '2.5rem'] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} />
            <motion.div className="w-20 h-1.5 bg-yellow-400 rounded" animate={{ width: ['5rem', '3rem', '5rem'] }} transition={{ repeat: Infinity, duration: 2.5, delay: 0.1 }} />
            <motion.div className="w-12 h-1.5 bg-pink-400 rounded" animate={{ width: ['3rem', '4.5rem', '3rem'] }} transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }} />
          </div>
        </div>
        {/* Base / Keyboard area */}
        <div className="w-40 h-3 bg-gray-400 rounded-b-xl -ml-4 relative border-t border-gray-500 shadow-xl transition-colors duration-300 group-hover:bg-gray-300">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-500 rounded-b-md" />
          {/* Glowing Keyboard */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-28 h-2 bg-transparent blur-md transition-all duration-300 group-hover:bg-cyan-400/80" />
        </div>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(filter.toLowerCase())))

  return (
    <section id="projects" className="section-padding bg-gray-50/50 relative overflow-hidden">
      <LaptopMascot />
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label">What I've Built</div>
          <div className="section-title">Projects</div>
          <p className="section-sub">Production-grade projects spanning full-stack, AI, and e-commerce domains.</p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div 
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 shadow-sm ${
                filter === t
                  ? 'bg-[#0A66C2] text-white shadow-blue-200'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-[#EAF4FF] hover:text-[#0A66C2] hover:border-blue-200 hover:shadow-md'
              }`}
            >
              {t}
            </button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((proj, i) => (
            <ProjectCard key={proj.title} proj={proj} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
