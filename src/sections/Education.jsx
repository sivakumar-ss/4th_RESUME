import { motion } from 'framer-motion'
import { education } from '../data/resume'

export default function Education() {
  return (
    <section id="education" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="section-label">Academic Background</div>
        <div className="section-title">Education</div>

        <div className="flex flex-col gap-0">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="grid md:grid-cols-[160px_1fr] gap-8 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="hidden md:block text-right text-sm text-gray-400 font-medium pt-5">{edu.duration}</div>
              <div className="hidden md:block absolute left-[159px] top-[22px] w-3.5 h-3.5 bg-[#0A66C2] rounded-full z-10" />
              {i < education.length - 1 && (
                <div className="hidden md:block absolute left-[165px] top-7 bottom-0 w-0.5 bg-gray-200" />
              )}

              <div className="pb-10 md:pl-6">
                <h3 className="text-base font-bold text-gray-900 mb-0.5">{edu.degree}</h3>
                <div className="text-[#0A66C2] text-sm font-medium mb-1">{edu.institution}</div>
                <div className="text-xs text-gray-400 mb-2 md:hidden">{edu.duration}</div>
                <p className="text-sm font-semibold text-gray-700 mb-2">{edu.score}</p>
                {edu.courses.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {edu.courses.map((c) => (
                      <span key={c} className="tag-tech">{c}</span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
