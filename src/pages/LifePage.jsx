import { motion } from 'framer-motion'
import { FiCamera, FiCode, FiAward } from 'react-icons/fi'

const lifeHighlights = [
  {
    icon: <FiCode size={24} />,
    title: 'Hackathon Organizer',
    description: 'Organized hackathons and coding contests at KSRMCE, coordinating 80+ students as a Technical Club Member.',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-500/10'
  },
  {
    icon: <FiAward size={24} />,
    title: 'Award Winner',
    description: 'Recognized for Best Backend Architecture at Campus Hackathon 2025.',
    color: 'text-green-500',
    bg: 'bg-green-50 dark:bg-green-500/10'
  },
  {
    icon: <FiCamera size={24} />,
    title: 'Continuous Learner',
    description: 'Currently exploring AI/ML evaluation and prompt engineering to build intelligent products.',
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-500/10'
  }
]

export default function LifePage() {
  return (
    <div className="pt-24 min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <div className="max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Life at <span className="text-[#0A66C2]">Siva</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            A glimpse into my life beyond the screen. Engineering, leading, and constantly learning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {lifeHighlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-lg shadow-gray-200/20 dark:shadow-none hover:-translate-y-1 transition-transform"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${item.bg} ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Gallery Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 p-8 text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 mb-4">
            <FiCamera size={24} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Moments & Memories</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-lg mx-auto">
            Photos from hackathons, college events, and everyday life. (Coming soon)
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse" />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
