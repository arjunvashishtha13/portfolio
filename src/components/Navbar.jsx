import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { navLinks } from '../data/navigation'
import { useScrollPosition } from '../hooks/useScrollPosition'

export default function Navbar() {
  const { scrolled } = useScrollPosition(60)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = navLinks.map((link) => document.querySelector(link.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-text-dark/8 bg-bg-dark/80 py-3 backdrop-blur-xl' : 'bg-transparent py-5'
        }`}
        aria-label="Main navigation"
      >
        <div className="section-padding mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
            className="font-display text-xl font-semibold tracking-tight"
            aria-label="Arjun Vashishtha — Home"
          >
            AV<span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`relative text-sm font-medium tracking-wide transition-colors ${
                    activeSection === link.href ? 'text-accent' : 'text-text-dark/70 hover:text-text-dark'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href && (
                    <motion.span layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-text-dark/10 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <HiX className="h-5 w-5" /> : <HiMenuAlt3 className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-text-dark/5 md:hidden"
            >
              <ul className="section-padding flex flex-col gap-1 py-4" role="list">
                {navLinks.map((link, i) => (
                  <motion.li key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <button onClick={() => handleNavClick(link.href)} className="w-full py-3 text-left font-display text-2xl font-medium">
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
