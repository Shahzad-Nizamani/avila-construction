import { motion } from 'framer-motion'

interface FilterPillsProps {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

export function FilterPills({ label, options, value, onChange }: FilterPillsProps) {
  return (
    <div aria-label={label} className="flex flex-wrap gap-3">
      {options.map((option) => {
        const active = option === value

        return (
          <motion.button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            className={`rounded-sm px-4 py-2 text-[11px] font-bold uppercase tracking-[0.24em] transition ${
              active
                ? 'bg-primary text-white dark:bg-secondary-container'
                : 'bg-slate-100 text-primary hover:bg-secondary-container hover:text-white dark:bg-slate-900 dark:text-slate-100'
            }`}
          >
            {option}
          </motion.button>
        )
      })}
    </div>
  )
}
