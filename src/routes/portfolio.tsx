import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { portfolioData } from '../lib/content'
import { PageShell } from '../components/PageShell'
import { SectionHeading } from '../components/SectionHeading'
import { FilterPills } from '../components/FilterPills'
import { LightboxModal } from '../components/LightboxModal'
import { useMotionSettings } from '../hooks/useMotionSettings'

export default function PortfolioPage() {
  const { portfolioPage, portfolioItems, ui } = portfolioData
  const settings = useMotionSettings()
  const [filter, setFilter] = useState(portfolioPage.allFilterLabel)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filters = useMemo(
    () => [portfolioPage.allFilterLabel, ...new Set(portfolioItems.map((item) => item.category))],
    [portfolioItems, portfolioPage.allFilterLabel],
  )

  const visibleItems = useMemo(
    () =>
      filter === portfolioPage.allFilterLabel
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === filter),
    [filter, portfolioItems, portfolioPage.allFilterLabel],
  )

  const activeItem = activeIndex === null ? null : visibleItems[activeIndex]

  return (
    <PageShell title={portfolioPage.seo.title} description={portfolioPage.seo.description}>
      <section className="relative isolate overflow-hidden px-4 py-12 md:px-6">
        <img
          src={portfolioPage.intro.backgroundImage}
          alt={portfolioPage.intro.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,37,0.72),rgba(4,18,37,0.92))]" />
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl py-20">
          <SectionHeading
            eyebrow={portfolioPage.intro.eyebrow}
            title={portfolioPage.intro.title}
            description={portfolioPage.intro.description}
            tone="inverse"
          />
        </div>
      </section>

      <section className="sticky top-[92px] z-30 border-y border-slate-200/70 bg-white/90 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <FilterPills
            label={portfolioPage.filtersLabel}
            options={filters}
            value={filter}
            onChange={setFilter}
          />
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            {visibleItems.length}
          </p>
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              aria-label={ui.openLightboxLabel}
              onClick={() => setActiveIndex(index)}
              className={`group text-left ${index % 3 === 0 ? 'xl:col-span-2' : ''}`}
              initial={{ opacity: 0, y: settings.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: settings.duration, delay: index * 0.04 }}
              whileHover={{ y: -8, scale: settings.hoverScale }}
            >
              <article className="overflow-hidden rounded-md bg-white shadow-[0_30px_80px_rgba(4,18,37,0.08)] dark:bg-slate-900">
                <div className={`relative overflow-hidden ${index % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute left-4 top-4 bg-secondary-container px-3 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-white">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    {item.location}
                  </p>
                  <h2 className="mt-3 text-3xl font-black tracking-[-0.05em] text-primary dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            </motion.button>
          ))}
        </div>
      </section>

      <LightboxModal
        item={activeItem}
        closeLabel={ui.closeLightboxLabel}
        previousLabel={ui.previousLabel}
        nextLabel={ui.nextLabel}
        detailsLabel={portfolioPage.modalDetailsLabel}
        onClose={() => setActiveIndex(null)}
        onPrevious={() =>
          setActiveIndex((current) =>
            current === null ? null : (current - 1 + visibleItems.length) % visibleItems.length,
          )
        }
        onNext={() =>
          setActiveIndex((current) => (current === null ? null : (current + 1) % visibleItems.length))
        }
      />
    </PageShell>
  )
}
