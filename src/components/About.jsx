import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
}

const cards = [
  { number: '01', title: 'Passion for Code', text: 'I am driven by the craft of building software — turning complex problems into elegant, user-centered solutions that make a real impact.' },
  { number: '02', title: 'Full-Stack Focus', text: 'From responsive frontends to robust APIs and databases, I specialize in end-to-end development with modern JavaScript ecosystems.' },
  { number: '03', title: 'Continuous Growth', text: 'Always learning, always building. I stay current with industry trends and best practices to deliver production-ready applications.' },
]

export default function About() {
  return (
    <section id="about" className="section-spacing section-padding" aria-labelledby="about-heading">
      <div className="mx-auto max-w-7xl">
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} className="mb-4 text-sm font-medium tracking-[0.3em] text-accent uppercase">About Me</motion.p>
        <motion.h2 id="about-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} custom={1}
          className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-semibold tracking-tight">
          Crafting digital<br /><span className="text-gradient">experiences</span> with purpose
        </motion.h2>
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} custom={2}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-text-dark/60">
          I&apos;m Arjun Vashishtha, a Full Stack Developer passionate about creating performant, accessible, and visually refined web applications.
        </motion.p>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.article key={card.number} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUp} custom={i}
              whileHover={{ y: -6 }} className="group rounded-2xl border border-text-dark/8 bg-accent-secondary-dark/30 p-8 transition-shadow hover:shadow-xl hover:shadow-accent/10">
              <span className="font-display text-3xl font-semibold text-accent/40 transition-colors group-hover:text-accent">{card.number}</span>
              <h3 className="mt-4 font-display text-xl font-semibold">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-text-dark/55">{card.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
