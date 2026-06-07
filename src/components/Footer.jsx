import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-text-dark/8 section-padding py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-display text-lg font-semibold">
          AV<span className="text-accent">.</span>
        </motion.p>
        <p className="text-sm text-text-dark/40">&copy; {year} Arjun Vashishtha. Crafted with React &amp; Framer Motion.</p>
        <a href="#hero" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          className="text-sm text-text-dark/40 transition-colors hover:text-accent">Back to top</a>
      </div>
    </footer>
  )
}
