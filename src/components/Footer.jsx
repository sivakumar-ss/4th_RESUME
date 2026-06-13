import { Link } from 'react-router-dom'
import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import { profile } from '../data/resume'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Education', to: '/education' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-white font-bold text-base mb-2">Siva Kumar</div>
            <p className="text-xs leading-relaxed">Frontend Developer · React.js · TypeScript · Full Stack</p>
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Quick Links</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {quickLinks.map(({ label, to }) => (
                <Link key={to} to={to} className="text-xs hover:text-white transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Connect</div>
            <div className="flex gap-3">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0A66C2] transition-colors">
                <FiLinkedin size={14} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-600 transition-colors">
                <FiGithub size={14} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-[#0A66C2] transition-colors">
                <FiMail size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs">© {new Date().getFullYear()} Siriyala Siva Kumar. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs text-gray-500 hover:text-white transition-colors"
          >
            ↑ Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
