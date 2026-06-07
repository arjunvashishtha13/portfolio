import { motion } from 'framer-motion'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import ConnectionLines from './ConnectionLines'
import GeometricFramework from './GeometricFramework'
import HeroBlueprint from './HeroBlueprint'
import SvgLineNetwork from './SvgLineNetwork'

export default function HeroBackground() {
  const { springX, springY } = useMouseParallax(18)

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div className="absolute inset-0" style={{ x: springX, y: springY }}>
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.9) 0.5px, transparent 0.5px),
              linear-gradient(90deg, rgba(255,255,255,0.9) 0.5px, transparent 0.5px)
            `,
            backgroundSize: '72px 72px',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(232,160,191,0.6) 0.5px, transparent 0.5px),
              linear-gradient(90deg, rgba(232,160,191,0.6) 0.5px, transparent 0.5px)
            `,
            backgroundSize: '288px 288px',
          }}
        />
      </motion.div>

      <HeroBlueprint />
      <ConnectionLines />
      <GeometricFramework />
      <SvgLineNetwork />

      <motion.div
        className="absolute left-[10%] top-[20%] h-[320px] w-[320px] rounded-full opacity-[0.08]"
        style={{ background: 'radial-gradient(circle, rgba(232,160,191,0.4) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.06, 0.1, 0.06] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
