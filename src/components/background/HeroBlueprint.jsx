import { motion } from 'framer-motion'

const blueprintPaths = [
  'M10 20 H90',
  'M10 20 V80',
  'M90 20 V80',
  'M10 80 H90',
  'M10 50 H55',
  'M55 20 V50',
  'M30 50 V80',
  'M70 35 H90',
  'M70 35 V65',
  'M50 50 H70',
  'M50 50 V65',
]

export default function HeroBlueprint() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.svg
        className="absolute inset-0 h-full w-full opacity-[0.06]"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      >
        {blueprintPaths.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="0.18"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { duration: 2.2, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.6, delay: 0.4 + i * 0.12 },
            }}
          />
        ))}

        <motion.circle
          cx="55"
          cy="50"
          r="2.5"
          stroke="rgba(232,160,191,0.5)"
          strokeWidth="0.2"
          fill="none"
          initial={{ pathLength: 0, scale: 0 }}
          animate={{ pathLength: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.svg>

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 0.5px, transparent 0.5px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  )
}
