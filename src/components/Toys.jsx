import { useEffect, useState, useRef } from 'react'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

function DeveloperBoy() {
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const [sleeping, setSleeping] = useState(false)
  const idleTimer = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      setSleeping(false)
      
      clearTimeout(idleTimer.current)
      idleTimer.current = setTimeout(() => {
        setSleeping(true)
      }, 15000)
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(idleTimer.current)
    }
  }, [])

  const boyX = typeof window !== 'undefined' ? window.innerWidth - 60 : 0
  const boyY = typeof window !== 'undefined' ? window.innerHeight - 60 : 0
  
  const angle = Math.atan2(mousePos.y - boyY, mousePos.x - boyX)
  const dist = Math.sqrt(Math.pow(mousePos.x - boyX, 2) + Math.pow(mousePos.y - boyY, 2))
  
  const eyeX = sleeping ? 0 : Math.cos(angle) * 4
  const eyeY = sleeping ? 0 : Math.sin(angle) * 4
  const isNear = dist < 150 && !sleeping

  return (
    <div className="fixed bottom-4 right-4 z-[90] pointer-events-none select-none group">
      <motion.div 
        className="relative w-20 h-20 bg-gradient-to-b from-gray-100 to-gray-200 rounded-2xl shadow-xl border-2 border-white flex flex-col items-center justify-center overflow-hidden pointer-events-auto cursor-pointer"
        animate={{ y: sleeping ? 0 : [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        whileHover={{ scale: 1.1 }}
      >
        {/* Face */}
        <div className="w-12 h-10 bg-orange-100 rounded-xl relative mt-2 shadow-inner">
          {/* Eyes */}
          <div className="absolute top-3 left-2 flex gap-3">
            <div className="w-2.5 h-2.5 bg-gray-800 rounded-full overflow-hidden relative">
              {!sleeping && (
                <motion.div 
                  className="w-1 h-1 bg-white rounded-full absolute top-0.5 left-0.5"
                  animate={{ x: eyeX, y: eyeY }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              )}
              {sleeping && <div className="absolute top-1 left-0 w-full h-0.5 bg-gray-800" />}
            </div>
            <div className="w-2.5 h-2.5 bg-gray-800 rounded-full overflow-hidden relative">
              {!sleeping && (
                <motion.div 
                  className="w-1 h-1 bg-white rounded-full absolute top-0.5 left-0.5"
                  animate={{ x: eyeX, y: eyeY }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              )}
              {sleeping && <div className="absolute top-1 left-0 w-full h-0.5 bg-gray-800" />}
            </div>
          </div>
          {/* Mouth */}
          <div className="absolute bottom-2 left-4 w-4 h-1.5 bg-gray-800 transition-all duration-300" style={{ borderRadius: sleeping ? '4px' : '0 0 10px 10px' }} />
        </div>
        
        {/* Laptop */}
        <div className="absolute bottom-0 w-14 h-4 bg-gray-800 rounded-t-md border-t-2 border-gray-600 shadow-[0_-5px_15px_rgba(59,130,246,0.3)]">
          <div className="w-full h-full bg-blue-500/10 rounded-t-md animate-pulse" />
        </div>

        {/* Waving Hand */}
        <AnimatePresence>
          {isNear && (
            <motion.div
              initial={{ opacity: 0, rotate: -45, scale: 0 }}
              animate={{ opacity: 1, rotate: [0, 20, -20, 20, 0], scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ rotate: { repeat: Infinity, duration: 1 } }}
              className="absolute top-4 -right-2 text-xl"
            >
              👋
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Zzz */}
        <AnimatePresence>
          {sleeping && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], y: -30, x: 10, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute top-0 right-0 font-bold text-blue-500 text-sm drop-shadow-md"
            >
              Zzz
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

function RobotCompanion({ forceDance }) {
  const [walking, setWalking] = useState(false)
  const controls = useAnimation()
  
  const triggerWalk = async () => {
    if (walking || forceDance) return
    setWalking(true)
    
    // Start from left offscreen
    controls.set({ x: -100, rotate: 0 })
    
    // Walk to center
    await controls.start({ x: window.innerWidth / 2, transition: { duration: 6, ease: 'linear' } })
    
    // Wave
    await controls.start({ rotate: [0, 20, -20, 20, 0], transition: { duration: 1.5 } })
    
    // Continue walk
    await controls.start({ x: window.innerWidth + 100, transition: { duration: 6, ease: 'linear' } })
    
    setWalking(false)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      triggerWalk()
    }, 30000)
    return () => clearInterval(interval)
  }, [walking, forceDance])

  useEffect(() => {
    if (forceDance) {
      controls.start({
        x: window.innerWidth / 2,
        y: [0, -50, 0],
        rotate: [0, 360],
        scale: [1, 1.5, 1],
        transition: { repeat: Infinity, duration: 1.5, ease: 'easeInOut' }
      })
    }
  }, [forceDance])

  return (
    <motion.div
      animate={controls}
      initial={{ x: -100 }}
      className="fixed bottom-10 left-0 z-[80] text-5xl cursor-pointer select-none drop-shadow-2xl"
      onClick={() => {
        if (!forceDance) {
          controls.start({ rotate: [0, 360, 0], scale: [1, 1.5, 1], transition: { duration: 1 } })
        }
      }}
      title="Beep boop!"
    >
      🤖
    </motion.div>
  )
}

function RubberDuck() {
  return (
    <motion.div
      drag
      dragSnapToOrigin={true}
      dragElastic={0.5}
      className="fixed bottom-32 left-10 z-[100] cursor-grab active:cursor-grabbing text-5xl select-none drop-shadow-xl"
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
      title="Debugging duck (Drag me!)"
    >
      🦆
    </motion.div>
  )
}

export default function Toys() {
  const [konamiIndex, setKonamiIndex] = useState(0)
  const [devMode, setDevMode] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === KONAMI_CODE[konamiIndex]) {
        if (konamiIndex === KONAMI_CODE.length - 1) {
          activateDevMode()
        } else {
          setKonamiIndex(prev => prev + 1)
        }
      } else {
        setKonamiIndex(0)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [konamiIndex])

  const activateDevMode = () => {
    setDevMode(true)
    setKonamiIndex(0)
    
    // Confetti explosion
    const duration = 4000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 8,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#0f0', '#0A66C2', '#fff']
      });
      confetti({
        particleCount: 8,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#0f0', '#0A66C2', '#fff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }

  // Prevent render on mobile
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      <AnimatePresence>
        {devMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 pointer-events-none z-[999] border-8 border-green-500 bg-green-900/10 mix-blend-difference"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 text-green-500 p-8 rounded-2xl border border-green-500 text-center font-mono shadow-[0_0_80px_rgba(34,197,94,0.4)] backdrop-blur-md">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]">🚀 Welcome, Fellow Developer!</h2>
              <p className="text-xl animate-pulse">Developer Mode Activated</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DeveloperBoy />
      <RobotCompanion forceDance={devMode} />
      <RubberDuck />
    </>
  )
}
