import { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { profile, stats } from '../data/resume'
import { useTypingEffect } from '../hooks/useTypingEffect'
import Magnetic from '../components/Magnetic'

export default function Hero() {
  const typed = useTypingEffect(profile.taglines)
  const containerRef = useRef(null)
  
  // Spotlight
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Profile Tilt
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-100, 100], [15, -15])
  const rotateY = useTransform(x, [-100, 100], [-15, 15])

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      const { left, top, width, height } = containerRef.current.getBoundingClientRect()
      
      mouseX.set(clientX - left)
      mouseY.set(clientY - top)
      
      const centerX = left + width / 2
      const centerY = top + height / 2
      x.set(clientX - centerX)
      y.set(clientY - centerY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY, x, y])

  const nameVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  }
  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  const nameText = 'Siriyala'.split('')
  const surnameText = 'Siva Kumar'.split('')

  return (
    <section ref={containerRef} id="home" className="relative bg-[#F0F7FF] border-b border-gray-200 py-24 px-6 overflow-hidden">
      
      {/* Animated Background Mesh & Blobs */}
      <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-400 rounded-full blur-[100px] opacity-30"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0], x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[30%] -right-[10%] w-[40%] h-[60%] bg-purple-400 rounded-full blur-[120px] opacity-20"
        />
      </div>

      {/* Spotlight */}
      <motion.div 
        className="absolute inset-0 pointer-events-none opacity-60 hidden md:block mix-blend-overlay"
        style={{
          background: useSpring(`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.4), transparent 40%)`, { damping: 40, stiffness: 200 })
        }}
      />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-500 rounded-full opacity-20"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * 800 
            }}
            animate={{ 
              y: [null, Math.random() * -200],
              opacity: [0.2, 0.8, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: 'linear'
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-[1fr_auto] gap-16 items-center">
        {/* Left */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
          <motion.span 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 bg-[#EAF4FF]/80 backdrop-blur-md text-[#0A66C2] px-4 py-1.5 rounded-full text-xs font-semibold mb-5 shadow-sm border border-blue-100"
          >
            🚀 Open to Internships & Full-time Roles
          </motion.span>

          <motion.h1 
            variants={nameVariants} initial="hidden" animate="visible"
            className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-3 flex flex-wrap"
          >
            {nameText.map((char, i) => (
              <motion.span key={`n-${i}`} variants={letterVariants}>{char}</motion.span>
            ))}
            <div className="w-full h-0" />
            <span className="text-[#0A66C2] flex mt-2">
              {surnameText.map((char, i) => (
                <motion.span key={`s-${i}`} variants={letterVariants}>{char === ' ' ? '\u00A0' : char}</motion.span>
              ))}
            </span>
          </motion.h1>

          <p className="text-lg text-gray-500 mb-4 min-h-[28px]">
            <span className="text-[#2563EB] font-semibold">{typed}</span>
            <span className="animate-pulse">|</span>
          </p>

          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="text-gray-500 leading-relaxed max-w-xl mb-8 text-sm"
          >
            {profile.summary}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-3"
          >
            <Magnetic>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary relative overflow-hidden group">
                <span className="relative z-10 flex items-center gap-2"><FiLinkedin size={16} /> LinkedIn</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline group hover:text-white hover:border-transparent relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2"><FiGithub size={16} /> GitHub</span>
                <div className="absolute inset-0 bg-[#0A66C2] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-ghost group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2"><FiMail size={16} /> Contact Me</span>
                <div className="absolute inset-0 bg-gray-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
            </Magnetic>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10"
          >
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
          </motion.div>
        </motion.div>

        {/* Avatar with 3D Tilt */}
        <motion.div
          className="hidden md:flex w-56 h-56 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#2563EB] items-center justify-center text-white text-6xl font-extrabold shadow-2xl shadow-blue-300/50 relative"
          style={{ rotateX, rotateY, perspective: 1000 }}
          initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
          whileHover={{ scale: 1.05 }}
        >
          {/* Inner Glow */}
          <div className="absolute inset-0 rounded-full border-2 border-white/20 blur-sm" />
          SK
        </motion.div>
      </div>
    </section>
  )
}
