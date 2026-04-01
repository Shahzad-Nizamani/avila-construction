import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { FAQItem } from '../types/content'

interface FaqAccordionProps {
  items: FAQItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState(items[0]?.id ?? '')

  return (
    <div className="grid gap-4">
      {items.map((item, index) => {
        const open = openId === item.id

        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setOpenId(open ? '' : item.id)}
            className="surface-panel text-left"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between gap-6">
              <span className="text-lg font-bold text-primary dark:text-white">{item.question}</span>
              <motion.span animate={{ rotate: open ? 180 : 0 }}>
                <ChevronDown className="h-5 w-5 text-secondary-container" />
              </motion.span>
            </div>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.p
                  key={item.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden pt-4 text-left text-slate-600 dark:text-slate-300"
                >
                  {item.answer}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.button>
        )
      })}
    </div>
  )
}
