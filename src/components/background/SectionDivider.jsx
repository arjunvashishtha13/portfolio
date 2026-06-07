import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function SectionDivider() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'start 60%'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 0.07])
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.2, 1])

  return (
    <div ref={ref} className="section-padding pointer-events-none relative z-0 mx-auto max-w-7xl" aria-hidden="true">
      <motion.div className="h-px w-full origin-left bg-white" style={{ opacity, scaleX }} />
    </div>
  )
}
