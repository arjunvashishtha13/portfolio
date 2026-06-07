import { motion } from 'framer-motion'
import { useScrollPosition } from '../hooks/useScrollPosition'

export default function ScrollProgress() {
  const { scrollProgress } = useScrollPosition()

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-[3px]"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuenow={Math.round(scrollProgress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div className="h-full origin-left bg-accent" style={{ scaleX: scrollProgress }} />
    </div>
  )
}
