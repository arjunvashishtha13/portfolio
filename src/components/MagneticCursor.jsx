import { AnimatePresence, motion, useTransform } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi2'

export default function MagneticCursor({
  visible,
  springX,
  springY,
  springVelocity,
  springAngle,
}) {
  const cursorX = useTransform(springX, (v) => v - 30)
  const cursorY = useTransform(springY, (v) => v - 30)
  const stretch = useTransform(springVelocity, [0, 1], [1, 1.14])
  const arrowX = useTransform(springVelocity, [0, 1], [0, 5])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.85 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="pointer-events-none absolute top-0 left-0 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full border border-white/30 bg-white/8 backdrop-blur-[2px]"
          style={{
            x: cursorX,
            y: cursorY,
            rotate: springAngle,
            scaleX: stretch,
          }}
          aria-hidden="true"
        >
          <span className="flex items-center gap-1 font-display text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
            View
            <motion.span style={{ x: arrowX }}>
              <HiArrowRight className="h-3 w-3" />
            </motion.span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
