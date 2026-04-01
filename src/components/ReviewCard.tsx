import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import type { Review } from '../types/content'
import { useMotionSettings } from '../hooks/useMotionSettings'

interface ReviewCardProps {
  review: Review
  index: number
}

export function ReviewCard({ review, index }: ReviewCardProps) {
  const settings = useMotionSettings()

  return (
    <motion.article
      className="mb-6 break-inside-avoid surface-panel"
      initial={{ opacity: 0, y: settings.distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: settings.duration, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: settings.hoverScale }}
    >
      <div className="flex items-center gap-4">
        {review.photo ? (
          <img src={review.photo} alt={review.customerName} className="h-14 w-14 rounded-sm object-cover" />
        ) : null}
        <div>
          <p className="text-lg font-black tracking-[-0.03em] text-primary dark:text-white">
            {review.customerName}
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
            {review.location} | {review.serviceType}
          </p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-1">
        {Array.from({ length: review.rating }).map((_, starIndex) => (
          <Star key={`${review.id}-${starIndex}`} className="h-4 w-4 fill-secondary-container text-secondary-container" />
        ))}
      </div>
      <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">{review.text}</p>
      <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
        {review.date} | {review.category}
      </p>
    </motion.article>
  )
}
