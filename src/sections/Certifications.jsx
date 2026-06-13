import { motion } from 'framer-motion'
import { certifications, achievements } from '../data/resume'

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <div className="container-max">
        <div className="section-label">Credentials</div>
        <div className="section-title">Certifications</div>
        <p className="section-sub">Industry-recognised credentials across programming, AI/ML, and full-stack development.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              className="card flex gap-3 items-start hover:border-[#0A66C2] hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="w-9 h-9 bg-[#EAF4FF] rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                {cert.icon}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900 leading-snug mb-1">{cert.name}</div>
                <div className="text-xs text-gray-500">{cert.org}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <div className="section-label">Highlights</div>
        <div className="section-title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Achievements</div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              className="card hover:border-[#0A66C2] hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="text-2xl mb-3">{ach.icon}</div>
              <div className="text-sm font-bold text-gray-900 mb-2">{ach.title}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{ach.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
