import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { portfolioData } from '../lib/content'
import { PageShell } from '../components/PageShell'
import { SectionHeading } from '../components/SectionHeading'
import { FilterPills } from '../components/FilterPills'
import { ReviewCard } from '../components/ReviewCard'

export default function ReviewsPage() {
  const { reviewsPage, reviews } = portfolioData
  const [filter, setFilter] = useState(reviewsPage.allFilterLabel)
  const [visibleCount, setVisibleCount] = useState(4)

  const filters = useMemo(
    () => [
      reviewsPage.allFilterLabel,
      ...new Set(reviews.flatMap((review) => [review.category, review.serviceType])),
    ],
    [reviews, reviewsPage.allFilterLabel],
  )

  const filtered = useMemo(
    () =>
      filter === reviewsPage.allFilterLabel
        ? reviews
        : reviews.filter((review) => review.category === filter || review.serviceType === filter),
    [filter, reviews, reviewsPage.allFilterLabel],
  )

  const visibleReviews = filtered.slice(0, visibleCount)
  const average = (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1)

  return (
    <PageShell title={reviewsPage.seo.title} description={reviewsPage.seo.description}>
      <section className="relative isolate overflow-hidden px-4 py-12 md:px-6">
        <img
          src={reviewsPage.intro.backgroundImage}
          alt={reviewsPage.intro.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,37,0.65),rgba(4,18,37,0.9))]" />
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl py-20">
          <SectionHeading
            eyebrow={reviewsPage.intro.eyebrow}
            title={reviewsPage.intro.title}
            description={reviewsPage.intro.description}
            tone="inverse"
          />
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="surface-panel flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <p className="label-kicker text-secondary-container">{reviewsPage.summaryLabel}</p>
              <h2 className="mt-4 text-5xl font-black tracking-[-0.06em] text-primary dark:text-white">
                {average}
              </h2>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-5 w-5 fill-secondary-container text-secondary-container" />
              ))}
            </div>
            <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              {reviews.length}
            </p>
          </motion.div>

          <div className="mt-10">
            <FilterPills
              label={reviewsPage.allFilterLabel}
              options={filters}
              value={filter}
              onChange={(value) => {
                setFilter(value)
                setVisibleCount(4)
              }}
            />
          </div>

          <div className="mt-12 columns-1 gap-6 md:columns-2 xl:columns-3">
            {visibleReviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>

          {visibleCount < filtered.length ? (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + 3)}
                className="rounded-sm bg-secondary-container px-6 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-white transition hover:-translate-y-1"
              >
                {reviewsPage.loadMoreLabel}
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </PageShell>
  )
}
