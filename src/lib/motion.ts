import type { Variants } from 'framer-motion'

export interface MotionSettings {
  distance: number
  duration: number
  stagger: number
  hoverScale: number
}

export function createFadeUp(settings: MotionSettings, delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: settings.distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: settings.duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }
}

export function createStagger(settings: MotionSettings, delay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: settings.stagger,
        delayChildren: delay,
      },
    },
  }
}

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 24, filter: 'blur(10px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -18,
    filter: 'blur(10px)',
    transition: { duration: 0.4, ease: [0.4, 0, 1, 1] },
  },
}
