import { useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'

const pointerSpring = { stiffness: 120, damping: 22, mass: 0.55 }
const velocitySpring = { stiffness: 200, damping: 30 }

export function useCardPointer(cardRef, enabled) {
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const velocity = useMotionValue(0)
  const angle = useMotionValue(0)

  const springX = useSpring(pointerX, pointerSpring)
  const springY = useSpring(pointerY, pointerSpring)
  const springNormX = useSpring(normX, pointerSpring)
  const springNormY = useSpring(normY, pointerSpring)
  const springVelocity = useSpring(velocity, velocitySpring)
  const springAngle = useSpring(angle, velocitySpring)

  const rafRef = useRef(null)
  const pendingRef = useRef(null)
  const prevRef = useRef({ x: 0, y: 0, time: 0 })

  useEffect(() => {
    if (!enabled) return undefined

    const card = cardRef.current
    if (!card) return undefined

    const onMove = (e) => {
      pendingRef.current = { clientX: e.clientX, clientY: e.clientY, time: performance.now() }

      if (rafRef.current !== null) return

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null
        const pending = pendingRef.current
        if (!pending) return

        const rect = card.getBoundingClientRect()
        const localX = pending.clientX - rect.left
        const localY = pending.clientY - rect.top

        pointerX.set(localX)
        pointerY.set(localY)
        normX.set(localX / rect.width - 0.5)
        normY.set(localY / rect.height - 0.5)

        const prev = prevRef.current
        const dt = Math.max(pending.time - prev.time, 1)
        const vx = localX - prev.x
        const vy = localY - prev.y
        const speed = Math.min(Math.hypot(vx, vy) / dt, 2.5) / 2.5

        velocity.set(speed)
        angle.set((Math.atan2(vy, vx) * 180) / Math.PI)

        prevRef.current = { x: localX, y: localY, time: pending.time }
      })
    }

    const onLeave = () => {
      normX.set(0)
      normY.set(0)
      velocity.set(0)
    }

    card.addEventListener('mousemove', onMove, { passive: true })
    card.addEventListener('mouseleave', onLeave)

    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [enabled, cardRef, pointerX, pointerY, normX, normY, velocity, angle])

  return {
    springX,
    springY,
    springNormX,
    springNormY,
    springVelocity,
    springAngle,
  }
}
