import { useMotionValue, useSpring } from 'framer-motion'
import { useEffect } from 'react'

const springConfig = { stiffness: 40, damping: 28, mass: 0.8 }

export function useMouseParallax(intensity = 20) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return undefined

    const onMove = (e) => {
      x.set((e.clientX / window.innerWidth - 0.5) * intensity)
      y.set((e.clientY / window.innerHeight - 0.5) * intensity)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y, intensity])

  return { springX, springY }
}
