import { useState, useRef } from 'react'
import { motion, useAnimation } from 'framer-motion'
import emailjs from 'emailjs-com'
import confetti from 'canvas-confetti'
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
      <label className={`text-xs font-semibold transition-colors ${isFocused ? 'text-[#0A66C2]' : 'text-gray-700'}`}>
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
          className={`w-full bg-white/60 backdrop-blur-sm border rounded-lg px-4 py-3 text-sm outline-none transition-all duration-300 resize-none
            ${isFocused ? 'border-[#0A66C2] shadow-[0_0_15px_rgba(10,102,194,0.15)] bg-white' : 'border-gray-200 hover:border-gray-300'}
          `}
        />
        {/* Animated Underline */}
        <motion.div 
          className="absolute bottom-0 left-0 h-[2px] bg-[#0A66C2] rounded-b-lg pointer-events-none"
          initial={{ width: '0%' }}
          animate={{ width: isFocused ? '100%' : '0%' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

function PaperPlaneToy() {
  const controls = useAnimation()
  
  useEffect(() => {
    controls.start({
      x: [0, 300, 600, 300, 0, -300, -600, -300, 0],
      y: [0, -150, 0, 150, 0, -150, 0, 150, 0],
      rotate: [0, 30, 90, 150, 180, 210, 270, 330, 360],
      transition: { repeat: Infinity, duration: 30, ease: 'linear' }
    })
  }, [controls])
  
  const handleClick = async () => {
    controls.stop()
    await controls.start({
      x: window.innerWidth,
      y: -window.innerHeight,
      scale: 1.5,
      transition: { duration: 1.5, ease: 'easeIn' }
    })
    controls.set({ x: -500, y: 200, scale: 1 })
    controls.start({
      x: [0, 300, 600, 300, 0, -300, -600, -300, 0],
      y: [0, -150, 0, 150, 0, -150, 0, 150, 0],
      rotate: [0, 30, 90, 150, 180, 210, 270, 330, 360],
      transition: { repeat: Infinity, duration: 30, ease: 'linear' }
    })
  }

  return (
    <motion.div
      animate={controls}
      onClick={handleClick}
      whileHover={{ scale: 1.2 }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] text-[#0A66C2] opacity-20 hover:opacity-100 cursor-pointer drop-shadow-lg hidden md:block"
      title="Catch me!"
    >
      <FiSend size={80} />
    </motion.div>
  )
}

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState(null)
  const planeControls = useAnimation()

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    
    // Animate plane taking off
    planeControls.start({
      x: [0, 50, 100, 300],
      y: [0, -20, -50, -200],
      opacity: [1, 1, 0, 0],
      rotate: [0, 15, 45, 45],
      transition: { duration: 1, ease: 'easeIn' }
    })

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('sent')
        formRef.current.reset()
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0A66C2', '#2563EB', '#60A5FA', '#3B82F6']
        })
        setTimeout(() => planeControls.set({ x: 0, y: 0, opacity: 1, rotate: 0 }), 2000)
      })
      .catch(() => {
        setStatus('error')
        planeControls.set({ x: 0, y: 0, opacity: 1, rotate: 0 })
      })
  }

  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      
      <PaperPlaneToy />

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
            {/* Inline Airplane */}
            <motion.div 
              animate={planeControls}
              whileHover={{ y: -5, rotate: -15, scale: 1.1 }}
              className="text-[#0A66C2] inline-block"
            >
              <FiSend size={32} />
            </motion.div>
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
            <h3 className="text-xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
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
                    <div className="w-12 h-12 bg-white border border-gray-100 shadow-sm rounded-xl flex items-center justify-center text-[#0A66C2] flex-shrink-0 group-hover:bg-[#0A66C2] group-hover:text-white transition-colors duration-300 cursor-pointer">
                      {icon}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-widest text-gray-400 mb-1 uppercase">{label}</div>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="text-sm text-gray-800 font-semibold group-hover:text-[#0A66C2] transition-colors relative inline-block">
                        {value}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0A66C2] group-hover:w-full transition-all duration-300" />
                      </a>
                    ) : (
                      <span className="text-sm text-gray-800 font-semibold">{value}</span>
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
            className="flex flex-col gap-5 bg-white/40 backdrop-blur-md border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-200/40 relative overflow-hidden"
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
