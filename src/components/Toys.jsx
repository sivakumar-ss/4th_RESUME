import { useEffect, useState } from 'react'
import { motion, useAnimation } from 'framer-motion'

const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export default function Toys() {
  const [konamiIndex, setKonamiIndex] = useState(0)
  const [devMode, setDevMode] = useState(false)
  
  const rocketControls = useAnimation()

  // Konami Code Logic
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === KONAMI_CODE[konamiIndex]) {
        if (konamiIndex === KONAMI_CODE.length - 1) {
          setDevMode(true)
          setKonamiIndex(0)
          alert('🚀 Developer Mode Activated! Welcome to the Matrix.')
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

  // Fly Rocket on Click
  const handleRocketClick = async () => {
    await rocketControls.start({ y: -1000, x: 500, transition: { duration: 1.5, ease: 'easeIn' } })
    rocketControls.set({ y: 0, x: 0 })
  }

  return (
    <>
      {/* Dev Mode Overlay */}
      {devMode && (
        <div className="fixed inset-0 pointer-events-none z-[999] border-4 border-green-500 bg-green-500/5 mix-blend-overlay">
          <div className="absolute top-4 right-4 text-green-500 font-mono text-xs font-bold animate-pulse">DEV MODE ACTIVE // 60FPS</div>
        </div>
      )}

      {/* Floating Duck */}
      <motion.div
        drag
        dragConstraints={{ left: 0, right: window.innerWidth - 50, top: 0, bottom: window.innerHeight - 50 }}
        className="fixed bottom-20 left-10 z-[100] cursor-grab active:cursor-grabbing text-4xl select-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        title="I help with debugging!"
      >
        🦆
      </motion.div>

      {/* Mini Rocket */}
      <motion.div
        className="fixed bottom-10 right-10 z-[100] cursor-pointer text-4xl select-none"
        animate={rocketControls}
        whileHover={{ scale: 1.2, rotate: 15 }}
        onClick={handleRocketClick}
        title="Ready for launch"
      >
        🚀
      </motion.div>

      {/* Robot Assistant */}
      <motion.div
        className="fixed top-24 left-5 z-[100] text-3xl select-none"
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, repeatDelay: 5 }}
        whileHover={{ scale: 1.3, rotate: 360 }}
      >
        🤖
      </motion.div>
      
      {/* Pixel Astronaut */}
      <motion.div
        className="fixed top-1/4 right-5 z-[10] text-2xl select-none opacity-40 mix-blend-luminosity pointer-events-none"
        animate={{ y: [0, -50, 0], x: [0, 20, 0], rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
      >
        🧑‍🚀
      </motion.div>
    </>
  )
}
