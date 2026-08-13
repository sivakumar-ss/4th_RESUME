import { motion } from 'framer-motion'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }


export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-950 relative overflow-hidden transition-colors">
      
      <div className="container-max relative z-20">
        <div className="section-label">Who I Am</div>
        <div className="section-title">About Me</div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4 text-sm">
              I'm a <strong className="text-gray-800 dark:text-gray-200">Frontend Developer</strong> and third-year Computer Science Engineering student at KSRM College of Engineering, Kadapa. I build responsive, production-grade web applications using <strong className="text-gray-800 dark:text-gray-200">React.js</strong>, <strong className="text-gray-800 dark:text-gray-200">TypeScript</strong>, and modern frontend tooling.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4 text-sm">
              I have hands-on experience with full-stack integration — connecting React frontends to Spring Boot and Node.js backends via REST APIs with JWT authentication. I thrive in agile team environments and contributed to a 10-member microservices project.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-4 text-sm">
              Beyond coding, I actively organise hackathons and coding contests at KSRMCE, having coordinated <strong className="text-gray-800 dark:text-gray-200">80+ students</strong> as a Technical Club Member. I'm a hackathon finalist recognised for <strong className="text-gray-800 dark:text-gray-200">Best Backend Architecture</strong> at Campus Hackathon 2025.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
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
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                Leverage real-world frontend expertise to contribute to AI model training, software engineering, and production web application projects. Seeking internship and full-time roles where I can ship quality code and grow with the team.
              </p>
            </div>
            <div className="card">
              <h4 className="text-xs font-bold text-[#0A66C2] uppercase tracking-widest mb-3">Currently Learning</h4>
              <div className="flex flex-wrap gap-2">
                {['Advanced TypeScript', 'System Design', 'DSA on LeetCode', 'OpenAI API', 'Docker', 'CI/CD'].map((s) => (
                  <span key={s} className="tag dark:bg-blue-900/30 dark:text-blue-300">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
