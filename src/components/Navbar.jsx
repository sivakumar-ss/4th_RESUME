import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'


const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Life at Siva', to: '/life-at-siva' },
  { label: 'Education', to: '/education' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  
  const { scrollY } = useScroll()
  const navHeight = useTransform(scrollY, [0, 100], [80, 60])
  const navPadding = useTransform(scrollY, [0, 100], ['1rem 1.5rem', '0.5rem 1.5rem'])
  const navShadow = useTransform(scrollY, [0, 100], ['none', '0 4px 20px rgba(0,0,0,0.05)'])
  
  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const [isDark, setIsDark] = useState(false)
  
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
      setIsDark(false)
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
      setIsDark(true)
    }
  }

  return (
    <motion.nav 
      style={{ height: navHeight, boxShadow: navShadow }}
      className="sticky top-0 z-[100] bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 flex items-center transition-colors"
    >
      <div className="max-w-6xl mx-auto w-full px-6 flex items-center justify-between">
        <button 
          onClick={() => window.dispatchEvent(new Event('openProfileModal'))}
          className="font-extrabold text-[#0A66C2] text-lg tracking-tight hover:scale-105 transition-transform inline-block cursor-pointer"
        >
          Siva<span className="text-gray-900 dark:text-white">Kumar</span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-2 list-none items-center relative">
          {navLinks.map(({ label, to }) => {
            const isActive = location.pathname === to
            return (
              <li key={to} className="relative">
                <NavLink
                  to={to}
                  className={`relative z-10 px-4 py-2 text-sm font-bold transition-colors duration-300 ${
                    isActive ? 'text-[#0A66C2]' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#EAF4FF] dark:bg-[#0A66C2]/20 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>

        {/* Actions (Theme + Mobile Hamburger) */}
        <div className="flex items-center gap-4 relative z-50">
          <button 
            onClick={toggleTheme} 
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>

        {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <motion.span 
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
              className="w-5 h-0.5 bg-gray-800 dark:bg-white rounded-full" 
            />
            <motion.span 
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="w-5 h-0.5 bg-gray-800 dark:bg-white rounded-full" 
            />
            <motion.span 
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
              className="w-5 h-0.5 bg-gray-800 dark:bg-white rounded-full" 
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-gray-950/95 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `text-lg font-bold block ${
                        isActive ? 'text-[#0A66C2]' : 'text-gray-700 dark:text-gray-300 hover:text-[#0A66C2] dark:hover:text-white'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
