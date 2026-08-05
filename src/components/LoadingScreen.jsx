import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + Math.floor(Math.random() * 15) + 5
      })
    }, 100)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-gray-900 flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0, filter: 'blur(10px)', transition: { duration: 0.8, ease: 'easeInOut' } }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A66C2]/20 to-purple-600/20 opacity-50 blur-3xl" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-[#0A66C2] to-[#2563EB] rounded-2xl flex items-center justify-center text-white text-3xl font-extrabold shadow-2xl shadow-blue-500/50 mb-8">
          SK
        </div>
        
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-[#0A66C2]"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ type: 'spring', stiffness: 50, damping: 10 }}
          />
        </div>
        <div className="text-gray-400 text-xs font-medium tracking-widest mt-4 uppercase">
          {progress < 100 ? 'Initializing Experience...' : 'Ready'}
        </div>
      </motion.div>
    </motion.div>
  )
}
