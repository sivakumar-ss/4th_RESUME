import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'
import { projects } from '../data/resume'

const allTech = ['All', 'React', 'Python', 'Spring Boot', 'Node.js', 'PostgreSQL', 'ServiceNow']

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(filter.toLowerCase())))

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <div className="section-label">What I've Built</div>
        <div className="section-title">Projects</div>
        <p className="section-sub">Production-grade projects spanning full-stack, AI, and e-commerce domains.</p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === t
                  ? 'bg-[#0A66C2] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-[#EAF4FF] hover:text-[#0A66C2]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((proj, i) => (
            <motion.div
              key={proj.title}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#0A66C2] hover:shadow-xl hover:shadow-blue-100 transition-all duration-200 flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${proj.color} p-6 text-white`}>
                <h3 className="font-bold text-base mb-1.5">{proj.title}</h3>
                <p className="text-xs opacity-85 leading-relaxed">{proj.description}</p>
                {proj.highlight && (
                  <span className="inline-block mt-3 bg-white/20 text-white text-xs px-3 py-0.5 rounded-full font-semibold">
                    {proj.highlight}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {proj.features.map((f) => (
                    <span key={f} className="text-xs text-gray-500 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {proj.tech.map((t) => (
                    <span key={t} className="tag-tech">{t}</span>
                  ))}
                </div>

                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0A66C2] text-sm font-semibold hover:underline mt-1"
                >
                  <FiGithub size={14} /> View on GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
