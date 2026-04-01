import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'
import { createFadeUp } from '../lib/motion'
import { useMotionSettings } from '../hooks/useMotionSettings'

interface AnimatedRevealProps extends PropsWithChildren {
  className?: string
  delay?: number
}

export function AnimatedReveal({ children, className, delay = 0 }: AnimatedRevealProps) {
  const settings = useMotionSettings()

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={createFadeUp(settings, delay)}
    >
      {children}
    </motion.div>
  )
}
