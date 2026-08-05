import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Magnetic from './Magnetic'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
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

  return (
    <motion.nav 
      style={{ height: navHeight, boxShadow: navShadow }}
      className="sticky top-0 z-[100] bg-white/80 backdrop-blur-xl border-b border-gray-100 flex items-center transition-colors"
    >
      <div className="max-w-6xl mx-auto w-full px-6 flex items-center justify-between">
        <Magnetic>
          <Link to="/" className="font-extrabold text-[#0A66C2] text-lg tracking-tight hover:scale-105 transition-transform inline-block">
            Siva<span className="text-gray-900">Kumar</span>
          </Link>
        </Magnetic>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-2 list-none items-center relative">
          {navLinks.map(({ label, to }) => {
            const isActive = location.pathname === to
            return (
              <li key={to} className="relative">
                <NavLink
                  to={to}
                  className={`relative z-10 px-4 py-2 text-sm font-bold transition-colors duration-300 ${
                    isActive ? 'text-[#0A66C2]' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#EAF4FF] rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 relative z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span 
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
            className="w-5 h-0.5 bg-gray-800 rounded-full" 
          />
          <motion.span 
            animate={{ opacity: menuOpen ? 0 : 1 }}
            className="w-5 h-0.5 bg-gray-800 rounded-full" 
          />
          <motion.span 
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
            className="w-5 h-0.5 bg-gray-800 rounded-full" 
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 overflow-hidden shadow-2xl"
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
                        isActive ? 'text-[#0A66C2]' : 'text-gray-700 hover:text-[#0A66C2]'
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
