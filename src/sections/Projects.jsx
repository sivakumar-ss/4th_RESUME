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
          className="relative h-full bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-200/50 dark:hover:shadow-blue-900/20 transition-shadow duration-500 flex flex-col group"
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
                  className="text-xs text-gray-600 dark:text-gray-300 bg-gray-50/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 px-2.5 py-1 rounded-md shadow-sm"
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
                  className="tag-tech dark:bg-blue-900/30 dark:text-blue-300 shadow-sm"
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
                className="absolute left-0 bottom-0 inline-flex items-center gap-1.5 text-[#0A66C2] dark:text-blue-400 text-sm font-bold hover:text-[#0854a8] dark:hover:text-blue-300"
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


export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(filter.toLowerCase())))

  return (
    <section id="projects" className="section-padding bg-gray-50/50 dark:bg-gray-950 relative overflow-hidden transition-colors">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 dark:bg-blue-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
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
                  ? 'bg-[#0A66C2] text-white shadow-blue-200 dark:shadow-blue-900'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-[#EAF4FF] dark:hover:bg-blue-900/30 hover:text-[#0A66C2] dark:hover:text-blue-300 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-md'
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
