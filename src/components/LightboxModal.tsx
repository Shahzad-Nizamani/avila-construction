import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { PortfolioItem } from '../types/content'

interface LightboxModalProps {
  item: PortfolioItem | null
  closeLabel: string
  previousLabel: string
  nextLabel: string
  detailsLabel: string
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}

export function LightboxModal({
  item,
  closeLabel,
  previousLabel,
  nextLabel,
  detailsLabel,
  onClose,
  onPrevious,
  onNext,
}: LightboxModalProps) {
  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/75 px-4 py-8 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative grid w-full max-w-6xl gap-6 overflow-hidden rounded-md bg-white p-4 shadow-2xl dark:bg-slate-950 lg:grid-cols-[1.2fr_0.8fr] lg:p-6"
            initial={{ scale: 0.96, y: 18 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label={closeLabel}
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/70 p-2 text-white transition hover:bg-secondary-container"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative overflow-hidden rounded-md bg-slate-100 dark:bg-slate-900">
              <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-between gap-8 p-2 lg:p-6">
              <div>
                <p className="label-kicker text-secondary-container">{item.category}</p>
                <h3 className="mt-4 text-3xl font-black tracking-[-0.04em] text-primary dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                  {item.location}
                </p>
                <p className="mt-6 text-base leading-7 text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
                <div className="mt-8">
                  <p className="label-kicker text-primary dark:text-white">{detailsLabel}</p>
                  <ul className="mt-4 grid gap-3">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="surface-panel px-4 py-3 text-sm leading-6 text-slate-700 dark:text-slate-200"
                      >
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label={previousLabel}
                  onClick={onPrevious}
                  className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-4 py-3 text-sm font-semibold text-primary transition hover:-translate-y-1 hover:bg-slate-200 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={nextLabel}
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-md bg-secondary-container px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
