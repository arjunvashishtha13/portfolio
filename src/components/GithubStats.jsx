import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { HiCodeBracket, HiCube, HiRocketLaunch } from 'react-icons/hi2'

const stats = [
  {
    label: 'Public Repos',
    value: '10+',
    icon: HiCodeBracket,
    color: '#E8A0BF',
  },
  {
    label: 'Projects',
    value: '15+',
    icon: HiCube,
    color: '#B366FF',
  },
  {
    label: 'Contributions',
    value: '50+',
    icon: HiRocketLaunch,
    color: '#00D9FF',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function GithubStats() {
  return (
    <section className="section-padding relative min-h-screen flex items-center" aria-label="GitHub Stats">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="mx-auto w-full max-w-7xl"
      >
        <motion.div variants={itemVariants} className="mb-16 text-center">
          <h2 className="font-display text-5xl font-semibold md:text-6xl mb-6">GitHub Activity</h2>
          <p className="text-text-dark/60 text-lg max-w-2xl mx-auto">
            Check out my GitHub profile to see my projects and contributions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.a
                key={i}
                variants={itemVariants}
                href="https://github.com/arjunvashishtha13"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 hover:bg-white/5 hover:border-accent/30"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <Icon className="h-8 w-8" style={{ color: stat.color }} />
                  <FaGithub className="h-5 w-5 text-text-dark/30 group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-display text-3xl font-semibold mb-2">{stat.value}</h3>
                <p className="text-text-dark/60 text-sm">{stat.label}</p>
              </motion.a>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
