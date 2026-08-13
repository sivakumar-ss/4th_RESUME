import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail, FiVolume2 } from 'react-icons/fi'
import { profile, stats } from '../data/resume'
import { useTypingEffect } from '../hooks/useTypingEffect'

export default function Hero() {
  const typed = useTypingEffect(profile.taglines)

  return (
    <section id="home" className="relative bg-[#F0F7FF] dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 py-24 px-6 overflow-hidden transition-colors">
      
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-16 items-center">
        {/* Left */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <motion.span 
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 bg-[#EAF4FF]/80 dark:bg-blue-900/30 backdrop-blur-md text-[#0A66C2] dark:text-blue-400 px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm border border-blue-100 dark:border-blue-800/50"
            >
              🚀 Open to Internships & Full-time Roles
            </motion.span>
            
            <motion.a
              href="https://syncwaveform.netlify.app/waveforms-intro"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-1.5 rounded-full text-xs font-semibold shadow-sm border border-gray-200 dark:border-gray-700 hover:text-[#0A66C2] dark:hover:text-blue-400 transition-colors group cursor-pointer"
            >
              <FiVolume2 className="animate-pulse" /> Audio Intro
              <div className="flex items-end gap-0.5 h-3">
                <div className="w-0.5 bg-[#0A66C2] dark:bg-blue-400 h-full animate-wave" />
                <div className="w-0.5 bg-[#0A66C2] dark:bg-blue-400 h-2/3 animate-wave" style={{ animationDelay: '0.2s' }} />
                <div className="w-0.5 bg-[#0A66C2] dark:bg-blue-400 h-1/2 animate-wave" style={{ animationDelay: '0.4s' }} />
                <div className="w-0.5 bg-[#0A66C2] dark:bg-blue-400 h-full animate-wave" style={{ animationDelay: '0.6s' }} />
              </div>
            </motion.a>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-3">
            Siriyala
            <br />
            <span className="text-[#0A66C2]">Siva Kumar</span>
          </h1>

          <p className="text-lg text-gray-500 dark:text-gray-400 mb-4 min-h-[28px]">
            <span className="text-[#2563EB] font-semibold">{typed}</span>
            <span className="animate-pulse">|</span>
          </p>

          <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl mb-8 text-sm">
            {profile.summary}
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary relative overflow-hidden group">
              <span className="relative z-10 flex items-center gap-2"><FiLinkedin size={16} /> LinkedIn</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline group hover:text-white hover:border-transparent relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2"><FiGithub size={16} /> GitHub</span>
              <div className="absolute inset-0 bg-[#0A66C2] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#contact" className="btn-ghost dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2"><FiMail size={16} /> Contact Me</span>
              <div className="absolute inset-0 bg-gray-100 dark:bg-gray-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border border-gray-200/50 dark:border-gray-800/50 rounded-xl p-4 text-center relative overflow-hidden cursor-default"
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 dark:from-blue-900/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 text-2xl font-extrabold text-[#0A66C2] dark:text-blue-400">{s.value}</div>
                <div className="relative z-10 text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          onClick={() => window.dispatchEvent(new Event('openProfileModal'))}
          className="hidden md:flex w-56 h-56 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#2563EB] items-center justify-center text-white text-6xl font-extrabold shadow-2xl shadow-blue-300/50 dark:shadow-blue-900/20 relative cursor-pointer"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
          whileHover={{ scale: 1.05 }}
          style={{ transformStyle: 'preserve-3d' }}
          title="View Profile"
        >
          {/* Inner Glow */}
          <div className="absolute inset-0 rounded-full border-2 border-white/20 blur-sm" />
          
          <div style={{ transform: 'translateZ(30px)' }}>SK</div>
        </motion.div>
      </div>
    </section>
  )
}
