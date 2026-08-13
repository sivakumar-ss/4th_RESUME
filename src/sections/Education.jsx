import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { education } from '../data/resume'

export default function Education() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  // Glow line height
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section id="education" className="section-padding bg-gray-50/50 dark:bg-gray-950 relative overflow-hidden transition-colors">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
      
      <div className="container-max relative z-10" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label">Academic Background</div>
          <div className="section-title">Education</div>
        </motion.div>

        <div className="flex flex-col gap-0 relative mt-10">
          
          {/* Animated Background Line */}
          <div className="hidden md:block absolute left-[165px] top-7 bottom-10 w-0.5 bg-gray-200 dark:bg-gray-800" />
          
          {/* Glowing Animated Line */}
          <motion.div 
            className="hidden md:block absolute left-[165px] top-7 w-0.5 bg-gradient-to-b from-blue-400 via-blue-600 to-purple-600 shadow-[0_0_10px_rgba(37,99,235,0.8)] origin-top z-0" 
            style={{ height: lineHeight }}
          />

          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="grid md:grid-cols-[160px_1fr] gap-8 relative z-10"
              initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
            >
              <div className="hidden md:block text-right text-sm text-gray-400 font-bold pt-5 tracking-wide uppercase">{edu.duration}</div>
              
              {/* Glowing Dot */}
              <motion.div 
                className="hidden md:block absolute left-[159px] top-[22px] w-3.5 h-3.5 bg-white dark:bg-gray-900 border-2 border-[#0A66C2] rounded-full z-10 shadow-[0_0_15px_rgba(10,102,194,0.6)]"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.5, backgroundColor: "#0A66C2" }}
              />

              <motion.div 
                className="pb-10 md:pl-8 border-l-0"
                whileHover={{ x: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-blue-100/50 dark:hover:shadow-blue-900/20 transition-all duration-300">
                  <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-1">{edu.degree}</h3>
                  <div className="text-[#0A66C2] text-sm font-bold mb-3">{edu.institution}</div>
                  <div className="text-xs text-gray-400 mb-4 md:hidden font-bold tracking-wide uppercase">{edu.duration}</div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4 inline-block bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-800/50">{edu.score}</p>
                  
                  {edu.courses.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {edu.courses.map((c, idx) => (
                        <motion.span 
                          key={c} 
                          className="tag-tech dark:bg-blue-900/30 dark:text-blue-300 shadow-sm"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + idx * 0.05 }}
                          viewport={{ once: true }}
                        >
                          {c}
                        </motion.span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
