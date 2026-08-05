import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [clicked, setClicked] = useState(false)
  const [linkHovered, setLinkHovered] = useState(false)
  const [viewHovered, setViewHovered] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Check if device supports hover (ignore touch devices)
    if (window.matchMedia('(pointer: coarse)').matches) return

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }
    
    const handleMouseDown = () => setClicked(true)
    const handleMouseUp = () => setClicked(false)

    window.addEventListener('mousemove', moveCursor)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    const handleMouseOver = (e) => {
      const target = e.target
      const isLink = target.closest('a, button, input, textarea, .cursor-pointer')
      const isProject = target.closest('.project-card')
      
      setLinkHovered(!!isLink && !isProject)
      setViewHovered(!!isProject)
    }
    
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [cursorX, cursorY])

  // Don't render on mobile
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 z-[99999] pointer-events-none rounded-full mix-blend-difference flex items-center justify-center font-bold text-white text-[10px]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          width: viewHovered ? 64 : linkHovered ? 48 : 32,
          height: viewHovered ? 64 : linkHovered ? 48 : 32,
          backgroundColor: 'white',
        }}
        animate={{
          scale: clicked ? 0.8 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {viewHovered && 'VIEW'}
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 z-[99998] pointer-events-none rounded-full border border-gray-400 opacity-50 mix-blend-difference"
        style={{
          x: useSpring(cursorX, { damping: 40, stiffness: 200 }),
          y: useSpring(cursorY, { damping: 40, stiffness: 200 }),
          width: 32,
          height: 32,
        }}
        animate={{
          scale: clicked ? 1.5 : viewHovered ? 2.5 : linkHovered ? 1.8 : 1,
          opacity: clicked ? 0 : 0.5
        }}
      />
    </>
  )
}
