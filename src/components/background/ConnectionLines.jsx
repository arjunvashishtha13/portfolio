import { motion } from 'framer-motion'

const lines = [
  { x1: 0, y1: 18, x2: 100, y2: 22, duration: 48, delay: 0 },
  { x1: 0, y1: 52, x2: 100, y2: 48, duration: 56, delay: 6 },
  { x1: 0, y1: 78, x2: 100, y2: 82, duration: 52, delay: 12 },
  { x1: 22, y1: 0, x2: 26, y2: 100, duration: 60, delay: 3 },
  { x1: 74, y1: 0, x2: 70, y2: 100, duration: 54, delay: 9 },
  { x1: 40, y1: 10, x2: 62, y2: 90, duration: 64, delay: 15 },
]

export default function ConnectionLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {lines.map((line, i) => (
        <motion.line
          key={i}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="0.15"
          vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0.2, 0.6, 0.3, 0.5],
          }}
          transition={{
            duration: line.duration,
            delay: line.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </svg>
  )
}
