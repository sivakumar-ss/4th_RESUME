import { useState, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { profile, stats } from '../data/resume'
import { useTypingEffect } from '../hooks/useTypingEffect'

export default function Hero() {
  const typed = useTypingEffect(profile.taglines)
  
  // Mini Rocket Toy
  const [rocketLaunching, setRocketLaunching] = useState(false)
  const rocketControls = useAnimation()
  
  useEffect(() => {
    if (!rocketLaunching) {
      rocketControls.start({ y: [0, -15, 0], transition: { repeat: Infinity, duration: 3, ease: 'easeInOut' } })
    }
  }, [rocketLaunching, rocketControls])

  const handleRocketClick = async () => {
    if (rocketLaunching) return
    setRocketLaunching(true)
    
    // Blast off
    await rocketControls.start({ y: -1000, x: 200, scale: 1.5, transition: { duration: 1.5, ease: 'easeIn' } })
    
    // Hide and reset
    rocketControls.set({ opacity: 0, y: 50, x: 0, scale: 1 })
    
    // Wait for respawn
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Respawn
    await rocketControls.start({ opacity: 1, y: 0, transition: { duration: 1 } })
    
    setRocketLaunching(false)
  }

  return (
    <section id="home" className="relative bg-[#F0F7FF] border-b border-gray-200 py-24 px-6 overflow-hidden">
      
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-16 items-center">
        {/* Left */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <motion.span 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-[#EAF4FF]/80 backdrop-blur-md text-[#0A66C2] px-4 py-1.5 rounded-full text-xs font-semibold mb-5 shadow-sm border border-blue-100"
          >
            🚀 Open to Internships & Full-time Roles
          </motion.span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-3">
            Siriyala
            <br />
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
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary relative overflow-hidden group">
              <span className="relative z-10 flex items-center gap-2"><FiLinkedin size={16} /> LinkedIn</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline group hover:text-white hover:border-transparent relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2"><FiGithub size={16} /> GitHub</span>
              <div className="absolute inset-0 bg-[#0A66C2] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#contact" className="btn-ghost group relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2"><FiMail size={16} /> Contact Me</span>
              <div className="absolute inset-0 bg-gray-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="bg-white/60 backdrop-blur-md border border-gray-200/50 rounded-xl p-4 text-center relative overflow-hidden"
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10 text-2xl font-extrabold text-[#0A66C2]">{s.value}</div>
                <div className="relative z-10 text-xs text-gray-500 mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          className="hidden md:flex w-56 h-56 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#2563EB] items-center justify-center text-white text-6xl font-extrabold shadow-2xl shadow-blue-300/50 relative"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
          whileHover={{ scale: 1.05 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Inner Glow */}
          <div className="absolute inset-0 rounded-full border-2 border-white/20 blur-sm" />
          
          <div style={{ transform: 'translateZ(30px)' }}>SK</div>

          {/* Floating Planets */}
          <motion.div 
            className="absolute top-[-10px] left-[-20px] text-3xl drop-shadow-xl select-none pointer-events-none"
            style={{ transform: 'translateZ(50px)' }}
            animate={{ rotate: 360, x: [0, 10, 0], y: [0, 15, 0] }}
            transition={{ rotate: { repeat: Infinity, duration: 20, ease: "linear" }, x: { repeat: Infinity, duration: 4, ease: "easeInOut" }, y: { repeat: Infinity, duration: 5, ease: "easeInOut" } }}
          >
            🪐
          </motion.div>
          <motion.div 
            className="absolute bottom-[-5px] right-[-30px] text-4xl drop-shadow-xl select-none pointer-events-none"
            style={{ transform: 'translateZ(80px)' }}
            animate={{ rotate: -360, x: [0, -15, 0], y: [0, -10, 0] }}
            transition={{ rotate: { repeat: Infinity, duration: 25, ease: "linear" }, x: { repeat: Infinity, duration: 5, ease: "easeInOut" }, y: { repeat: Infinity, duration: 6, ease: "easeInOut" } }}
          >
            🌍
          </motion.div>
        </motion.div>
      </div>

      {/* Mini Rocket Toy */}
      <motion.div
        className="absolute bottom-16 right-12 md:right-[30%] z-[100] cursor-pointer text-5xl select-none drop-shadow-2xl hidden sm:block"
        animate={rocketControls}
        whileHover={{ scale: 1.2, rotate: 15 }}
        onClick={handleRocketClick}
        title="Ready for launch!"
      >
        🚀
      </motion.div>
    </section>
  )
}
