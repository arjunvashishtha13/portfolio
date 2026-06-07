import { motion } from 'framer-motion'

const glows = [
  { className: 'left-[10%] top-[8%] h-[420px] w-[420px]', opacity: 0.12 },
  { className: 'right-[5%] top-[38%] h-[360px] w-[360px]', opacity: 0.08 },
  { className: 'left-[30%] top-[62%] h-[400px] w-[500px]', opacity: 0.1 },
  { className: 'right-[20%] bottom-[5%] h-[320px] w-[320px]', opacity: 0.07 },
]

export default function AmbientGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {glows.map((glow, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${glow.className}`}
          style={{
            background: 'radial-gradient(circle, rgba(232,160,191,0.35) 0%, transparent 70%)',
          }}
          animate={{ opacity: [glow.opacity * 0.6, glow.opacity, glow.opacity * 0.6], scale: [1, 1.04, 1] }}
          transition={{ duration: 12 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
        />
      ))}
    </div>
  )
}
