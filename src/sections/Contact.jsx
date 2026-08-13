import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from 'emailjs-com'

import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin, FiSend } from 'react-icons/fi'
import { profile } from '../data/resume'

const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

const contactInfo = [
  { icon: <FiMail size={16} />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: <FiPhone size={16} />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: <FiLinkedin size={16} />, label: 'LinkedIn', value: 'linkedin.com/in/siva-kumar', href: profile.linkedin },
  { icon: <FiGithub size={16} />, label: 'GitHub', value: 'github.com/sivakumar-ss', href: profile.github },
  { icon: <FiMapPin size={16} />, label: 'Location', value: profile.location, href: null },
]

function InputField({ label, name, type, required, placeholder, isTextarea }) {
  const [isFocused, setIsFocused] = useState(false)
  const Component = isTextarea ? 'textarea' : 'input'

  return (
    <div className="flex flex-col gap-1 relative group">
      <label className={`text-xs font-semibold transition-colors ${isFocused ? 'text-[#0A66C2] dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}`}>
        {label}
      </label>
      <div className="relative">
        <Component 
          name={name} 
          type={type} 
          required={required} 
          placeholder={placeholder} 
          rows={isTextarea ? 5 : undefined}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`w-full bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm border rounded-lg px-4 py-3 text-sm outline-none transition-all duration-300 resize-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
            ${isFocused ? 'border-[#0A66C2] dark:border-blue-500 shadow-[0_0_15px_rgba(10,102,194,0.15)] dark:shadow-[0_0_15px_rgba(10,102,194,0.3)] bg-white dark:bg-gray-900' : 'border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'}
          `}
        />
        {/* Animated Underline */}
        <motion.div 
          className="absolute bottom-0 left-0 h-[2px] bg-[#0A66C2] dark:bg-blue-500 rounded-b-lg pointer-events-none"
          initial={{ width: '0%' }}
          animate={{ width: isFocused ? '100%' : '0%' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}


export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState(null)
  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('sent')
        formRef.current.reset()
      })
      .catch(() => {
        setStatus('error')
      })
  }

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-[#F8FAFC] to-white dark:from-gray-950 dark:to-gray-900 relative overflow-hidden transition-colors">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 dark:bg-blue-900/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />

      <div className="container-max relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative inline-block group"
        >
          <div className="section-label">Get In Touch</div>
          <div className="section-title flex items-center gap-4">
            Contact
            <div className="text-[#0A66C2] dark:text-blue-500 inline-block">
              <FiSend size={32} />
            </div>
          </div>
          <p className="section-sub">Open to internships, full-time roles, freelance projects, and collaboration.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start mt-6">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', bounce: 0.4 }}
          >
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              Let's connect
            </h3>
            <div className="flex flex-col gap-6">
              {contactInfo.map(({ icon, label, value, href }, i) => (
                <motion.div 
                  key={label} 
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div>
                    <div className="w-12 h-12 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm rounded-xl flex items-center justify-center text-[#0A66C2] dark:text-blue-400 flex-shrink-0 group-hover:bg-[#0A66C2] dark:group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300 cursor-pointer">
                      {icon}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-gray-400 mb-1 uppercase">{label}</div>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="text-sm text-gray-800 dark:text-gray-200 font-semibold group-hover:text-[#0A66C2] dark:group-hover:text-blue-400 transition-colors relative inline-block">
                        {value}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0A66C2] dark:bg-blue-400 group-hover:w-full transition-all duration-300" />
                      </a>
                    ) : (
                      <span className="text-sm text-gray-800 dark:text-gray-200 font-semibold">{value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="flex flex-col gap-5 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md border border-gray-100 dark:border-gray-800 rounded-3xl p-8 shadow-xl shadow-gray-200/40 dark:shadow-none relative overflow-hidden"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <InputField label="Name" name="from_name" type="text" required placeholder="Your name" />
              <InputField label="Email" name="reply_to" type="email" required placeholder="your@email.com" />
            </div>
            <InputField label="Subject" name="subject" type="text" required placeholder="Internship / Collaboration" />
            <InputField label="Message" name="message" required placeholder="Hi Siva, I'd like to discuss..." isTextarea />

            <div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full relative overflow-hidden bg-[#0A66C2] text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:bg-[#0854a8] hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-60 group flex items-center justify-center gap-2"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out pointer-events-none" />
                <span className="relative z-10">{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                {status !== 'sending' && <FiSend className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </div>

            <div className="h-6 mt-2 text-center">
              {status === 'sent' && (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-green-600 font-bold">
                  Message sent! I'll get back to you soon. 🎉
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-500 font-bold">
                  Something went wrong. Please email me directly at {profile.email}.
                </motion.p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
