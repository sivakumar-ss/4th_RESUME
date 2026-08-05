import { motion } from 'framer-motion'
import { skills } from '../data/resume'

function SkillItem({ item, idx }) {
  // Generate random floating values for a natural look
  const duration = Math.random() * 2 + 3
  const yOffset = Math.random() * 10 + 5

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.05, type: 'spring' }}
    >
      <motion.div
        animate={{ y: [0, -yOffset, 0] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.15, rotate: 5 }}
        className="relative z-10 bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-300 rounded-full px-4 py-2 flex items-center justify-center overflow-hidden transition-colors"
      >
        <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 relative z-10">{item}</span>
        
        {/* Hover Explosion background */}
        <div className="absolute inset-0 bg-blue-50 transform scale-0 group-hover:scale-150 transition-transform duration-500 rounded-full z-0" />
      </motion.div>

      {/* Progress Ring animation on hover */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none scale-125 opacity-0 group-hover:opacity-100 transition-opacity duration-300" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="48" fill="none" stroke="#EAF4FF" strokeWidth="4" />
        <motion.circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="#0A66C2"
          strokeWidth="4"
          strokeDasharray="301.59"
          strokeDashoffset="301.59"
          strokeLinecap="round"
          className="origin-center -rotate-90"
          whileHover={{ strokeDashoffset: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-white to-[#F8FAFC] relative overflow-hidden">
      
      {/* Background Floating shapes */}
      <motion.div 
        className="absolute top-20 right-20 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none"
        animate={{ x: [0, 50, 0], y: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-72 h-72 bg-purple-100 rounded-full blur-3xl opacity-50 pointer-events-none"
        animate={{ x: [0, -50, 0], y: [0, -50, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      />

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label">Technical Stack</div>
          <div className="section-title">Skills & Expertise</div>
          <p className="section-sub">Technologies and tools I work with across the full stack.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              className="bg-white/40 backdrop-blur-md border border-gray-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-100/50 transition-all duration-300 rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <h4 className="text-sm font-extrabold text-[#0A66C2] uppercase tracking-widest mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-4">
                {group.items.map((item, idx) => (
                  <SkillItem key={item} item={item} idx={idx} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
