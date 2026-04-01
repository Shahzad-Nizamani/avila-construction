import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { HeroAction } from '../types/content'
import { useMotionSettings } from '../hooks/useMotionSettings'

interface HeroActionsProps {
  actions: HeroAction[]
}

export function HeroActions({ actions }: HeroActionsProps) {
  const settings = useMotionSettings()

  return (
    <div className="flex flex-wrap gap-4">
      {actions.map((action) => {
        const tone =
          action.variant === 'primary'
            ? 'bg-secondary-container text-white'
            : action.variant === 'secondary'
              ? 'glass-panel text-primary dark:text-white'
              : 'text-primary dark:text-white'

        return (
          <motion.div
            key={`${action.href}-${action.label}`}
            whileHover={{ y: -6, scale: settings.hoverScale }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to={action.href}
              className={`inline-flex items-center gap-3 px-6 py-4 text-xs font-extrabold uppercase tracking-[0.28em] transition-colors ${tone}`}
            >
              <span>{action.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}
