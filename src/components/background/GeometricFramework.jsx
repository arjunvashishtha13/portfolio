import { motion } from 'framer-motion'

const shapes = [
  { type: 'rect', className: 'left-[6%] top-[12%] h-[220px] w-[320px]', duration: 38 },
  { type: 'rect', className: 'right-[4%] top-[42%] h-[180px] w-[260px]', duration: 44 },
  { type: 'circle', className: 'left-[18%] bottom-[22%] h-[200px] w-[200px]', duration: 50 },
  { type: 'circle', className: 'right-[16%] bottom-[8%] h-[140px] w-[140px]', duration: 42 },
  { type: 'rect', className: 'left-[42%] top-[58%] h-[120px] w-[180px]', duration: 36 },
]

export default function GeometricFramework() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute border border-white/[0.06] ${shape.className} ${
            shape.type === 'circle' ? 'rounded-full' : 'rounded-sm'
          }`}
          animate={{
            x: [0, 14, -10, 0],
            y: [0, -12, 8, 0],
            rotate: [0, 1.5, -1, 0],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 2,
          }}
        />
      ))}
    </div>
  )
}
