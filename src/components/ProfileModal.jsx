import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'

export default function ProfileModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleOpen = () => setIsOpen(true)
    window.addEventListener('openProfileModal', handleOpen)
    return () => window.removeEventListener('openProfileModal', handleOpen)
  }, [])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-sm bg-white dark:bg-gray-900 border border-white/20 dark:border-gray-700 p-8 rounded-3xl shadow-2xl overflow-hidden flex flex-col items-center text-center"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <FiX size={16} />
            </button>
            
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#0A66C2] to-[#2563EB] flex items-center justify-center text-white text-4xl font-extrabold shadow-xl mb-6 border-4 border-white dark:border-gray-800">
              SK
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Hey! Hi 👋</h3>
            <h4 className="text-[#0A66C2] dark:text-blue-400 font-semibold mb-4">Nice meeting you!</h4>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
              I'm Siva, a passionate frontend developer and aspiring software engineer. Let's build something amazing together.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
