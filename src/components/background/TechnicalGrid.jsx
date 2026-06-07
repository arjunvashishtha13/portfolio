import { motion } from 'framer-motion'
import { useMouseParallax } from '../../hooks/useMouseParallax'

export default function TechnicalGrid() {
  const { springX, springY } = useMouseParallax(18)

  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-[-40px] opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.9) 0.5px, transparent 0.5px),
            linear-gradient(90deg, rgba(255,255,255,0.9) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '72px 72px',
        }}
      />
      <div
        className="absolute inset-[-40px] opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(232,160,191,0.6) 0.5px, transparent 0.5px),
            linear-gradient(90deg, rgba(232,160,191,0.6) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '288px 288px',
        }}
      />
    </motion.div>
  )
}
