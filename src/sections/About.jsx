import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

function CoffeeCup() {
  const [aroma, setAroma] = useState([])

  const handleClick = () => {
    const id = Date.now()
    setAroma(prev => [...prev, id])
    setTimeout(() => {
      setAroma(prev => prev.filter(a => a !== id))
    }, 2000)
  }

  return (
    <div className="absolute top-4 right-4 md:right-10 md:top-10 z-10 cursor-pointer" onClick={handleClick} title="Grab a coffee!">
      <motion.div 
        className="relative text-5xl drop-shadow-xl select-none"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        ☕
        {/* Steam */}
        <motion.div 
          className="absolute -top-4 left-4 w-1 h-5 bg-gray-300 rounded-full blur-[1px]"
          animate={{ y: [0, -10, -20], opacity: [0, 0.8, 0], scaleY: [1, 1.5, 1], rotate: [0, 10, 20] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
        <motion.div 
          className="absolute -top-3 left-7 w-1.5 h-4 bg-gray-300 rounded-full blur-[1px]"
          animate={{ y: [0, -15, -25], opacity: [0, 0.6, 0], scaleY: [1, 1.2, 1], rotate: [0, -10, -20] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut', delay: 0.5 }}
        />
        
        {/* Click Aroma particles */}
        <AnimatePresence>
          {aroma.map((id) => (
            <motion.div
              key={id}
              initial={{ opacity: 1, y: 0, scale: 0.5, x: 0 }}
              animate={{ opacity: 0, y: -60, scale: 1.5, x: (Math.random() - 0.5) * 40 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="absolute top-0 left-4 text-2xl"
            >
              🤎
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50 relative overflow-hidden">
      <CoffeeCup />
      
      <div className="container-max relative z-20">
        <div className="section-label">Who I Am</div>
        <div className="section-title">About Me</div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-gray-500 leading-relaxed mb-4 text-sm">
              I'm a <strong className="text-gray-800">Frontend Developer</strong> and third-year Computer Science Engineering student at KSRM College of Engineering, Kadapa. I build responsive, production-grade web applications using <strong className="text-gray-800">React.js</strong>, <strong className="text-gray-800">TypeScript</strong>, and modern frontend tooling.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4 text-sm">
              I have hands-on experience with full-stack integration — connecting React frontends to Spring Boot and Node.js backends via REST APIs with JWT authentication. I thrive in agile team environments and contributed to a 10-member microservices project.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4 text-sm">
              Beyond coding, I actively organise hackathons and coding contests at KSRMCE, having coordinated <strong className="text-gray-800">80+ students</strong> as a Technical Club Member. I'm a hackathon finalist recognised for <strong className="text-gray-800">Best Backend Architecture</strong> at Campus Hackathon 2025.
            </p>
            <p className="text-gray-500 leading-relaxed text-sm">
              Currently exploring AI/ML evaluation and prompt engineering, with active interest in roles at the intersection of software engineering and applied AI.
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="card">
              <h4 className="text-xs font-bold text-[#0A66C2] uppercase tracking-widest mb-3">Career Objective</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Leverage real-world frontend expertise to contribute to AI model training, software engineering, and production web application projects. Seeking internship and full-time roles where I can ship quality code and grow with the team.
              </p>
            </div>
            <div className="card">
              <h4 className="text-xs font-bold text-[#0A66C2] uppercase tracking-widest mb-3">Currently Learning</h4>
              <div className="flex flex-wrap gap-2">
                {['Advanced TypeScript', 'System Design', 'DSA on LeetCode', 'OpenAI API', 'Docker', 'CI/CD'].map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
