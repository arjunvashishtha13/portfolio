import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

const spring = { stiffness: 120, damping: 20, mass: 0.6 }

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, spring)
  const springY = useSpring(y, spring)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return undefined

    setEnabled(true)

    let rafId = null
    let pending = null

    const onMove = (e) => {
      pending = { clientX: e.clientX, clientY: e.clientY }
      if (rafId !== null) return
      rafId = requestAnimationFrame(() => {
        rafId = null
        if (!pending) return
        x.set(pending.clientX)
        y.set(pending.clientY)
      })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[250]"
      style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      aria-hidden="true"
    >
      <div
        className="h-16 w-16 rounded-full border border-accent/35 bg-accent/12"
        style={{ boxShadow: '0 0 28px rgba(232,160,191,0.22), inset 0 0 12px rgba(232,160,191,0.08)' }}
      />
      <div className="absolute inset-3 rounded-full border border-accent/20" />
    </motion.div>
  )
}
