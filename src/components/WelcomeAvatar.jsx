import { motion } from 'framer-motion'
import { useState } from 'react'

const DEFAULT_SRC = '/bitmoji.png'
const FALLBACK_SRC = '/profile.png'
const PLACEHOLDER_SRC = '/avatar-placeholder.svg'

export default function WelcomeAvatar({ src = DEFAULT_SRC, alt = 'Arjun Vashishtha avatar' }) {
  const [imgSrc, setImgSrc] = useState(src)
  const [isLoaded, setIsLoaded] = useState(false)

  const handleImageError = () => {
    // Try profile.png if bitmoji fails
    if (imgSrc === DEFAULT_SRC) {
      setImgSrc(FALLBACK_SRC)
    } else {
      // Fall back to placeholder if all else fails
      setImgSrc(PLACEHOLDER_SRC)
    }
  }

  return (
    <motion.div
      className="relative mx-auto"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.15 }}
    >
      {/* Outer glow effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-20 scale-150 rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(232,160,191,0.5) 0%, rgba(232,160,191,0.2) 50%, transparent 100%)',
        }}
        animate={{ scale: [1.4, 1.65, 1.4], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      {/* Inner rotating halo */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10 rounded-full opacity-30"
        style={{
          background: 'conic-gradient(from 0deg, #e8a0bf, #f5d0dd, #e8a0bf)',
          boxShadow: '0 0 40px rgba(232,160,191,0.3)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />

      {/* Floating animation */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* Premium border frame */}
        <div className="rounded-3xl border-2 border-white/20 bg-gradient-to-br from-white/10 to-white/5 p-3 shadow-2xl shadow-black/60 backdrop-blur-xl">
          {/* Inner accent border */}
          <div className="rounded-2xl border border-accent/50 p-1 bg-white/[0.02]">
            {/* Image container with aspect ratio */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/10 to-purple-500/10">
              <img
                src={imgSrc}
                alt={alt}
                onError={handleImageError}
                onLoad={() => setIsLoaded(true)}
                className={`h-72 w-72 object-cover transition-all duration-500 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Loading skeleton */}
              {!isLoaded && (
                <div className="absolute inset-0 h-72 w-72 animate-pulse bg-gradient-to-br from-accent/20 to-purple-500/20" />
              )}

              {/* Shine effect overlay */}
              <motion.div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['20%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom accent dots */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-6 flex gap-2"
          animate={{ y: [24, 32, 24] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-2 w-2 rounded-full bg-accent/60"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
