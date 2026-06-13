import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from 'emailjs-com'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin } from 'react-icons/fi'
import { profile } from '../data/resume'

// Configure your EmailJS IDs here after creating an account at emailjs.com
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

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState(null) // 'sending' | 'sent' | 'error'

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setStatus('sent')
        formRef.current.reset()
      })
      .catch(() => setStatus('error'))
  }

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container-max">
        <div className="section-label">Get In Touch</div>
        <div className="section-title">Contact</div>
        <p className="section-sub">Open to internships, full-time roles, freelance projects, and collaboration.</p>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-6">Let's connect</h3>
            <div className="flex flex-col gap-4">
              {contactInfo.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-[#EAF4FF] rounded-lg flex items-center justify-center text-[#0A66C2] flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="text-sm text-[#0A66C2] font-medium hover:underline">
                        {value}
                      </a>
                    ) : (
                      <span className="text-sm text-gray-700">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700">Name</label>
                <input name="from_name" type="text" required placeholder="Your name" className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0A66C2] transition-colors" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-gray-700">Email</label>
                <input name="reply_to" type="email" required placeholder="your@email.com" className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0A66C2] transition-colors" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-700">Subject</label>
              <input name="subject" type="text" required placeholder="Internship / Collaboration / Other" className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0A66C2] transition-colors" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-700">Message</label>
              <textarea name="message" required rows={5} placeholder="Hi Siva, I'd like to discuss..." className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#0A66C2] transition-colors resize-y" />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary justify-center w-full disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message ✉️'}
            </button>

            {status === 'sent' && (
              <p className="text-sm text-green-600 font-medium text-center">Message sent! I'll get back to you soon. 🎉</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-500 text-center">Something went wrong. Please email me directly at {profile.email}.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
