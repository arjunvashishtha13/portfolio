import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { HiXMark } from 'react-icons/hi2'
import WelcomeAvatar from './WelcomeAvatar'

const spring = { type: 'spring', stiffness: 220, damping: 28 }

const line = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...spring, delay: 0.25 + i * 0.1 },
  }),
}

const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 7.5) % 84}%`,
  top: `${10 + (i * 11) % 80}%`,
  size: 2 + (i % 3),
  duration: 6 + (i % 4) * 2,
  delay: i * 0.3,
}))

function ModalGrid() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.05]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.8) 0.5px, transparent 0.5px),
          linear-gradient(90deg, rgba(255,255,255,0.8) 0.5px, transparent 0.5px)
        `,
        backgroundSize: '56px 56px',
      }}
      aria-hidden="true"
    />
  )
}

export default function WelcomeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[400] flex items-center justify-center p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
        >
          <motion.button
            className="absolute inset-0 bg-bg-dark/75 backdrop-blur-[3px]"
            onClick={onClose}
            aria-label="Close welcome modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <ModalGrid />

          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="pointer-events-none absolute rounded-full bg-accent/30"
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{ y: [0, -18, 0], opacity: [0.15, 0.45, 0.15] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
              aria-hidden="true"
            />
          ))}

          <motion.div
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-bg-dark/90 p-8 shadow-2xl shadow-black/50 backdrop-blur-md md:p-10"
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={spring}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-text-dark/60 transition-colors hover:border-accent hover:text-accent"
              aria-label="Close"
            >
              <HiXMark className="h-5 w-5" />
            </button>

            <WelcomeAvatar />

            <motion.div
              className="mt-8 text-center"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } }}
            >
              <motion.h2
                id="welcome-title"
                variants={line}
                custom={0}
                className="font-display flex items-center justify-center gap-2 text-2xl font-semibold tracking-tight md:text-3xl"
              >
                GLAD YOU&apos;RE HERE
                <motion.span
                  animate={{ rotate: [0, 18, -8, 18, 0] }}
                  transition={{ duration: 1.2, delay: 0.8, repeat: Infinity, repeatDelay: 2.5 }}
                  aria-hidden="true"
                >
                  👋
                </motion.span>
              </motion.h2>

              <motion.p variants={line} custom={1} className="mt-4 text-sm leading-relaxed text-text-dark/60 md:text-base">
                Thanks for stopping by.
                <br />
                Take a look around and explore my work.
              </motion.p>

              <motion.div variants={line} custom={2} className="mt-6">
                <p className="text-xs font-medium tracking-[0.25em] text-accent uppercase">Full Stack Developer</p>
                <p className="mt-2 text-sm text-text-dark/50">React • Node.js • MongoDB</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
