import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { profile, stats } from '../data/resume'
import { useTypingEffect } from '../hooks/useTypingEffect'

export default function Hero() {
  const typed = useTypingEffect(profile.taglines)

  return (
    <section id="home" className="bg-gradient-to-br from-[#F0F7FF] to-white border-b border-gray-200 py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-16 items-center">
        {/* Left */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 bg-[#EAF4FF] text-[#0A66C2] px-4 py-1.5 rounded-full text-xs font-semibold mb-5">
            🚀 Open to Internships & Full-time Roles
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-3">
            Siriyala<br />
            <span className="text-[#0A66C2]">Siva Kumar</span>
          </h1>

          <p className="text-lg text-gray-500 mb-4 min-h-[28px]">
            <span className="text-[#2563EB] font-semibold">{typed}</span>
            <span className="animate-pulse">|</span>
          </p>

          <p className="text-gray-500 leading-relaxed max-w-xl mb-8 text-sm">
            {profile.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary">
              <FiLinkedin size={16} /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline">
              <FiGithub size={16} /> GitHub
            </a>
            <a href="#contact" className="btn-ghost">
              <FiMail size={16} /> Contact Me
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                className="bg-white border border-gray-200 rounded-xl p-4 text-center"
                whileHover={{ y: -3, boxShadow: '0 6px 24px rgba(10,102,194,.12)' }}
              >
                <div className="text-2xl font-extrabold text-[#0A66C2]">{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          className="hidden md:flex w-44 h-44 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#2563EB] items-center justify-center text-white text-5xl font-extrabold shadow-2xl shadow-blue-200"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          SK
        </motion.div>
      </div>
    </section>
  )
}
