import { motion } from 'framer-motion'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="section-label">Work History</div>
        <div className="section-title">Experience</div>
        <p className="section-sub">Internship and professional experience.</p>

        <div className="flex flex-col gap-0">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              className="grid md:grid-cols-[160px_1fr] gap-8 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Date */}
              <div className="hidden md:block text-right text-sm text-gray-400 font-medium pt-5">{exp.duration}</div>

              {/* Dot + Line */}
              <div className="hidden md:block absolute left-[159px] top-[22px] w-3.5 h-3.5 bg-[#0A66C2] rounded-full z-10" />
              {i < experience.length - 1 && (
                <div className="hidden md:block absolute left-[165px] top-7 bottom-0 w-0.5 bg-gray-200" />
              )}

              {/* Body */}
              <div className="pb-10 md:pl-6 border-l-0">
                <h3 className="text-base font-bold text-gray-900 mb-0.5">{exp.role}</h3>
                <div className="text-[#0A66C2] text-sm font-medium mb-1">
                  {exp.company} · {exp.location}
                </div>
                <div className="text-xs text-gray-400 mb-3 md:hidden">{exp.duration}</div>
                <ul className="list-disc list-inside space-y-1.5">
                  {exp.responsibilities.map((r, j) => (
                    <li key={j} className="text-gray-500 text-sm leading-relaxed">{r}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((t) => (
                    <span key={t} className="tag-tech">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
