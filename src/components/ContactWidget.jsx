import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPhone, FiMail, FiInstagram, FiLinkedin, FiGithub, FiMessageSquare } from 'react-icons/fi'

const contactLinks = [
  { icon: <FiPhone size={18} />, label: 'Call', value: '+91 7799666552', href: 'tel:+917799666552', color: 'bg-green-500' },
  { icon: <FiMail size={18} />, label: 'Mail', value: 'Thekarthek@gmail.com', href: 'mailto:Thekarthek@gmail.com', color: 'bg-red-500' },
  { icon: <FiInstagram size={18} />, label: 'Instagram', value: '@thekarthek', href: 'https://www.instagram.com/thekarthek', color: 'bg-pink-500' },
  { icon: <FiLinkedin size={18} />, label: 'LinkedIn', value: 'thekarthek', href: 'https://www.linkedin.com/in/thekarthek', color: 'bg-blue-600' },
  { icon: <FiGithub size={18} />, label: 'GitHub', value: 'thekarthek', href: 'https://github.com/thekarthek', color: 'bg-gray-800 dark:bg-gray-700' }
]

export default function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const widgetRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (widgetRef.current && !widgetRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={widgetRef} className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="flex flex-col gap-2 mb-2 w-64"
          >
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-lg rounded-2xl p-3 hover:scale-[1.02] transition-transform group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md ${link.color}`}>
                  {link.icon}
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900 dark:text-white">{link.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors">{link.value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 shadow-xl rounded-full px-5 py-3 text-sm font-bold text-gray-900 dark:text-white"
      >
        <FiMessageSquare size={18} className="text-[#0A66C2]" />
        Contact
      </motion.button>
    </div>
  )
}
