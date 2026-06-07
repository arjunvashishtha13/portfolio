import { useEffect, useState } from 'react'

export function useIsMobileInteraction() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(max-width: 768px)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    )
  })

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)')
    const touchQuery = window.matchMedia('(pointer: coarse)')
    const update = () => setIsMobile(mobileQuery.matches || touchQuery.matches)

    mobileQuery.addEventListener('change', update)
    touchQuery.addEventListener('change', update)
    return () => {
      mobileQuery.removeEventListener('change', update)
      touchQuery.removeEventListener('change', update)
    }
  }, [])

  return isMobile
}
