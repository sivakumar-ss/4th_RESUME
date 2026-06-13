import { motion } from 'framer-motion'
import { skills } from '../data/resume'

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="container-max">
        <div className="section-label">Technical Stack</div>
        <div className="section-title">Skills</div>
        <p className="section-sub">Technologies and tools I work with across the full stack.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              className="card hover:border-[#0A66C2] hover:shadow-lg hover:shadow-blue-100 transition-all duration-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <h4 className="text-xs font-bold text-[#0A66C2] uppercase tracking-widest mb-4">{group.category}</h4>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
