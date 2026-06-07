import { motion } from 'framer-motion'

const timeline = [
  { type: 'education', title: 'B.Tech Information Technology', organization: 'NSUT Delhi', period: '2024 — Present', description: 'Pursuing a Bachelor of Technology in Information Technology with focus on software engineering, data structures, web development, and system design.' },
  { type: 'experience', title: 'Full Stack Development', organization: 'Personal Projects', period: '', description: 'Building full-stack applications with React, Node.js, and MongoDB — from REST APIs and authentication systems to responsive, animated frontends.' },
  { type: 'experience', title: 'Open Source Contributor', organization: 'GitHub', period: '', description: 'Contributing to open-source projects, maintaining repositories, and collaborating with developers on real-world software solutions.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Experience() {
  return (
    <section id="experience" className="section-spacing section-padding" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-7xl">
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} className="mb-4 text-sm font-medium tracking-[0.3em] text-accent uppercase">Journey</motion.p>
        <motion.h2 id="experience-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} custom={1}
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-semibold tracking-tight">
          Experience &amp; <span className="text-gradient">Education</span>
        </motion.h2>
        <div className="relative mt-16">
          <div className="absolute top-0 bottom-0 left-[11px] w-[2px] bg-accent-secondary-dark md:left-1/2 md:-translate-x-px" aria-hidden="true" />
          {timeline.map((item, index) => (
            <motion.article key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUp} custom={index}
              className={`relative mb-12 flex items-start gap-8 md:mb-16 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="hidden flex-1 md:block" />
              <motion.div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center md:absolute md:left-1/2 md:-translate-x-1/2"
                whileInView={{ scale: [0, 1.2, 1] }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                <span className="absolute h-6 w-6 rounded-full bg-accent/20" />
                <span className="relative h-3 w-3 rounded-full bg-accent" />
              </motion.div>
              <div className={`flex-1 rounded-2xl border border-text-dark/8 bg-accent-secondary-dark/20 p-6 md:max-w-md ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                <span className="text-xs font-medium tracking-[0.2em] text-accent uppercase">{item.type}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-text-dark/50">{item.organization} · {item.period}</p>
                <p className="mt-3 text-sm leading-relaxed text-text-dark/60">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
