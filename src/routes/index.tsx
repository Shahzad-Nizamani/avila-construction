import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { Star } from 'lucide-react'
import { portfolioData } from '../lib/content'
import { createFadeUp, createStagger } from '../lib/motion'
import { useMotionSettings } from '../hooks/useMotionSettings'
import { PageShell } from '../components/PageShell'
import { SectionHeading } from '../components/SectionHeading'
import { AnimatedReveal } from '../components/AnimatedReveal'
import { HeroActions } from '../components/HeroActions'
import { FaqAccordion } from '../components/FaqAccordion'
import { resolveIcon } from '../lib/icons'

export default function HomePage() {
  const { home, about, artists, portfolioItems, services, reviews } = portfolioData
  const settings = useMotionSettings()
  const featuredPortfolio = portfolioItems.slice(0, 3)
  const featuredServices = services.slice(0, 3)
  const featuredReviews = reviews.slice(0, 3)

  return (
    <PageShell title={home.seo.title} description={home.seo.description}>
      <section className="relative isolate overflow-hidden px-4 pb-16 pt-8 md:px-6">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <img
          src={home.hero.backgroundImage}
          alt={portfolioData.studio.name}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(4,18,37,0.96),rgba(4,18,37,0.8),rgba(4,18,37,0.35))]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <motion.div
            className="max-w-3xl py-16 md:py-24"
            variants={createStagger(settings, 0.12)}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={createFadeUp(settings)} className="label-kicker text-secondary-container">
              {home.hero.eyebrow}
            </motion.p>
            <motion.h1
              variants={createFadeUp(settings, 0.06)}
              className="mt-5 text-5xl font-black leading-none tracking-[-0.06em] text-white md:text-7xl"
            >
              {home.hero.title}
            </motion.h1>
            <motion.p
              variants={createFadeUp(settings, 0.12)}
              className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl"
            >
              {home.hero.description}
            </motion.p>
            <motion.div variants={createFadeUp(settings, 0.18)} className="mt-10">
              <HeroActions actions={home.hero.actions} />
            </motion.div>
          </motion.div>
          <motion.div
            className="grid gap-4 self-stretch pb-6 lg:grid-cols-1 lg:pb-16"
            initial="hidden"
            animate="visible"
            variants={createStagger(settings, 0.24)}
          >
            {home.hero.metrics.map((metric) => {
              const Icon = resolveIcon(metric.icon)

              return (
                <motion.div
                  key={metric.label}
                  variants={createFadeUp(settings)}
                  whileHover={{ y: -8, scale: settings.hoverScale }}
                  className="glass-panel flex items-center gap-4 px-5 py-5 text-white"
                >
                  <div className="rounded-sm bg-secondary-container/15 p-3 text-secondary-container">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-black tracking-[-0.05em]">{metric.value}</p>
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-200">{metric.label}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow={home.sections.aboutPreview.eyebrow}
            title={home.sections.aboutPreview.title}
            description={home.sections.aboutPreview.description}
          />
          <AnimatedReveal className="grid gap-6 md:grid-cols-2">
            {about.values.map((value, index) => {
              const Icon = resolveIcon(value.icon)

              return (
                <motion.article
                  key={value.id}
                  className="surface-panel"
                  whileHover={{ y: -8, scale: settings.hoverScale }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-sm bg-secondary-container/15 text-secondary-container">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-2xl font-black tracking-[-0.04em] text-primary dark:text-white">
                    {value.title}
                  </p>
                  <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {value.description}
                  </p>
                </motion.article>
              )
            })}
            <motion.div
              whileHover={{ y: -8 }}
              className="surface-panel bg-primary text-white dark:bg-slate-900"
            >
              <p className="label-kicker text-secondary-container">{portfolioData.studio.founded}</p>
              <p className="mt-5 text-3xl font-black tracking-[-0.05em]">
                {home.sections.aboutPreview.highlight}
              </p>
              <Link
                to={home.sections.aboutPreview.cta.href}
                className="mt-8 inline-flex text-sm font-extrabold uppercase tracking-[0.22em] text-secondary-container"
              >
                {home.sections.aboutPreview.cta.label}
              </Link>
            </motion.div>
          </AnimatedReveal>
        </div>
      </section>

      <section className="section-wrap bg-surface-muted">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={home.sections.portfolioPreview.eyebrow}
            title={home.sections.portfolioPreview.title}
            description={home.sections.portfolioPreview.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredPortfolio.map((item, index) => (
              <motion.article
                key={item.id}
                whileHover={{ y: -10, scale: settings.hoverScale }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.52, delay: index * 0.08 }}
                className="group overflow-hidden rounded-md bg-white shadow-[0_30px_80px_rgba(4,18,37,0.08)] dark:bg-slate-900"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute left-4 top-4 bg-primary px-3 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-white dark:bg-slate-950">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                    {item.location}
                  </p>
                  <h3 className="mt-3 text-2xl font-black tracking-[-0.04em] text-primary dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="mt-10">
            <Link to={home.sections.portfolioPreview.cta.href} className="ghost-link">
              {home.sections.portfolioPreview.cta.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={home.sections.servicesPreview.eyebrow}
            title={home.sections.servicesPreview.title}
            description={home.sections.servicesPreview.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredServices.map((service, index) => {
              const Icon = resolveIcon(service.icon)

              return (
                <motion.article
                  key={service.id}
                  className="surface-panel group overflow-hidden"
                  whileHover={{ y: -10, scale: settings.hoverScale }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <div className="relative h-48 overflow-hidden rounded-sm">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div className="rounded-sm bg-secondary-container/15 p-3 text-secondary-container">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-black uppercase tracking-[0.22em] text-secondary-container">
                      {service.price}
                    </p>
                  </div>
                  <h3 className="mt-5 text-2xl font-black tracking-[-0.04em] text-primary dark:text-white">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {service.summary}
                  </p>
                </motion.article>
              )
            })}
          </div>
          <div className="mt-10">
            <Link to={home.sections.servicesPreview.cta.href} className="ghost-link">
              {home.sections.servicesPreview.cta.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-wrap bg-primary text-white dark:bg-slate-900">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={home.sections.artists.eyebrow}
            title={home.sections.artists.title}
            description={home.sections.artists.description}
            tone="inverse"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {artists.map((artist, index) => (
              <motion.article
                key={artist.id}
                className="glass-panel overflow-hidden"
                whileHover={{ y: -10, scale: settings.hoverScale }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.52, delay: index * 0.08 }}
              >
                <img src={artist.photo} alt={artist.name} className="h-64 w-full object-cover grayscale transition duration-700 hover:grayscale-0" />
                <div className="p-6">
                  <p className="label-kicker text-secondary-container">{artist.role}</p>
                  <h3 className="mt-4 text-2xl font-black tracking-[-0.04em] text-white">
                    {artist.name}
                  </h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-slate-300">
                    {artist.specialty}
                  </p>
                  <p className="mt-4 text-base leading-7 text-slate-200">{artist.bio}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={home.sections.testimonials.eyebrow}
            title={home.sections.testimonials.title}
            description={home.sections.testimonials.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredReviews.map((review, index) => (
              <motion.article
                key={review.id}
                whileHover={{ y: -8, scale: settings.hoverScale }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="surface-panel"
              >
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, starIndex) => (
                    <Star key={`${review.id}-${starIndex}`} className="h-4 w-4 fill-secondary-container text-secondary-container" />
                  ))}
                </div>
                <p className="mt-5 text-lg leading-8 text-slate-700 dark:text-slate-200">{review.text}</p>
                <p className="mt-5 text-xl font-black tracking-[-0.04em] text-primary dark:text-white">
                  {review.customerName}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                  {review.location} | {review.serviceType}
                </p>
              </motion.article>
            ))}
          </div>
          <div className="mt-10">
            <Link to={home.sections.testimonials.cta.href} className="ghost-link">
              {home.sections.testimonials.cta.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-wrap bg-surface-muted">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow={home.sections.faq.eyebrow}
            title={home.sections.faq.title}
            description={home.sections.faq.description}
          />
          <FaqAccordion items={portfolioData.faq} />
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="relative overflow-hidden rounded-md bg-primary px-8 py-12 text-center text-white md:px-14 md:py-20"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-grid absolute inset-0 opacity-20" />
            <div className="relative">
              <SectionHeading
                eyebrow={home.sections.cta.eyebrow}
                title={home.sections.cta.title}
                description={home.sections.cta.description}
                align="center"
                tone="inverse"
              />
              <div className="mt-10 flex justify-center">
                <HeroActions actions={home.sections.cta.actions} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageShell>
  )
}
