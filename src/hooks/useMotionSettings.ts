import { useEffect, useState } from 'react'
import type { MotionSettings } from '../lib/motion'

function readState() {
  if (typeof window === 'undefined') {
    return { isMobile: false, reducedMotion: false }
  }

  return {
    isMobile: window.innerWidth < 768,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  }
}

export function useMotionSettings(): MotionSettings {
  const [state, setState] = useState(readState)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setState(readState())

    window.addEventListener('resize', onChange)
    media.addEventListener('change', onChange)

    return () => {
      window.removeEventListener('resize', onChange)
      media.removeEventListener('change', onChange)
    }
  }, [])

  if (state.reducedMotion) {
    return { distance: 0, duration: 0.2, stagger: 0.04, hoverScale: 1.01 }
  }

  if (state.isMobile) {
    return { distance: 24, duration: 0.42, stagger: 0.07, hoverScale: 1.015 }
  }

  return { distance: 44, duration: 0.72, stagger: 0.12, hoverScale: 1.03 }
}
