import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [skip] = useState(() => sessionStorage.getItem('visited') === 'true')
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(skip)

  useEffect(() => {
    if (skip) {
      onComplete?.()
      return
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setDone(true)
            sessionStorage.setItem('visited', 'true')
            onComplete?.()
          }, 400)
          return 100
        }
        return prev + 4
      })
    }, 30)

    return () => clearInterval(interval)
  }, [skip, onComplete])

  if (skip) return null

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg-dark"
          role="status"
          aria-label="Loading portfolio"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-semibold tracking-tight md:text-5xl"
          >
            AV
          </motion.p>
          <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-accent-secondary-dark">
            <motion.div className="h-full bg-accent" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-4 text-sm tracking-widest text-text-dark/50 uppercase">Loading</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
