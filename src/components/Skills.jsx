import { motion } from 'framer-motion'
import { skillCategories } from '../data/skills'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Skills() {
  return (
    <section id="skills" className="section-spacing section-padding" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-7xl">
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} className="mb-4 text-sm font-medium tracking-[0.3em] text-accent uppercase">Expertise</motion.p>
        <motion.h2 id="skills-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} custom={1}
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-semibold tracking-tight">
          Skills &amp; <span className="text-gradient">Technologies</span>
        </motion.h2>
        <div className="mt-16 space-y-12">
          {skillCategories.map((category, catIndex) => (
            <motion.div key={category.title} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUp} custom={catIndex}>
              <h3 className="mb-6 font-display text-lg font-medium tracking-wide text-text-dark/40 uppercase">{category.title}</h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {category.skills.map((skill, i) => {
                  const Icon = skill.icon
                  return (
                    <motion.div key={skill.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.05}
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="group relative overflow-hidden rounded-2xl border border-text-dark/8 bg-accent-secondary-dark/20 p-6 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/10">
                      <Icon className="relative h-8 w-8 transition-transform group-hover:scale-110" style={{ color: skill.color }} aria-hidden="true" />
                      <p className="relative mt-4 font-medium">{skill.name}</p>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
