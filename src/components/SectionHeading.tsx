import { motion } from 'framer-motion'
import { createFadeUp } from '../lib/motion'
import { useMotionSettings } from '../hooks/useMotionSettings'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
  tone?: 'default' | 'inverse'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
}: SectionHeadingProps) {
  const settings = useMotionSettings()
  const alignment = align === 'center' ? 'mx-auto text-center' : ''
  const titleTone = tone === 'inverse' ? 'text-white' : 'text-primary dark:text-white'
  const copyTone = tone === 'inverse' ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'

  return (
    <motion.div
      className={`max-w-3xl ${alignment}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={createFadeUp(settings)}
    >
      <p className="label-kicker text-secondary-container">{eyebrow}</p>
      <h2 className={`mt-4 max-w-4xl text-4xl font-black tracking-[-0.04em] md:text-6xl ${titleTone}`}>
        {title}
      </h2>
      <p className={`mt-5 text-base leading-7 md:text-lg ${copyTone}`}>
        {description}
      </p>
    </motion.div>
  )
}
