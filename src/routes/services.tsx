import { motion } from 'framer-motion'
import { portfolioData } from '../lib/content'
import { PageShell } from '../components/PageShell'
import { SectionHeading } from '../components/SectionHeading'
import { resolveIcon } from '../lib/icons'
import { useMotionSettings } from '../hooks/useMotionSettings'

export default function ServicesPage() {
  const { servicesPage, services } = portfolioData
  const settings = useMotionSettings()
  const combinedTimeline = services[0]?.processSteps ?? []
  const combinedAftercare = Array.from(new Set(services.flatMap((service) => service.aftercare)))

  return (
    <PageShell title={servicesPage.seo.title} description={servicesPage.seo.description}>
      <section className="relative isolate overflow-hidden px-4 py-12 md:px-6">
        <img
          src={servicesPage.intro.backgroundImage}
          alt={servicesPage.intro.title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(4,18,37,0.93),rgba(10,47,90,0.8),rgba(4,18,37,0.92))]" />
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl py-20">
          <SectionHeading
            eyebrow={servicesPage.intro.eyebrow}
            title={servicesPage.intro.title}
            description={servicesPage.intro.description}
            tone="inverse"
          />
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto grid max-w-7xl gap-8">
          {services.map((service, index) => {
            const Icon = resolveIcon(service.icon)

            return (
              <motion.article
                key={service.id}
                className="overflow-hidden rounded-md bg-white shadow-[0_30px_80px_rgba(4,18,37,0.08)] dark:bg-slate-900 lg:grid lg:grid-cols-[0.9fr_1.1fr]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className="relative min-h-[320px] overflow-hidden">
                  <img src={service.image} alt={service.name} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,37,0.15),rgba(4,18,37,0.8))]" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="label-kicker text-secondary-container">{service.price}</p>
                      <h2 className="mt-4 text-4xl font-black tracking-[-0.05em]">{service.name}</h2>
                    </div>
                    <div className="rounded-sm bg-white/10 p-3 text-secondary-container backdrop-blur-md">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                <div className="grid gap-8 p-8 md:p-10">
                  <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">{service.description}</p>
                  <div className="grid gap-6 md:grid-cols-3">
                    <div>
                      <p className="label-kicker text-primary dark:text-white">{servicesPage.featuresLabel}</p>
                      <ul className="mt-4 grid gap-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="text-sm leading-7 text-slate-600 dark:text-slate-300">
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                      <p className="label-kicker text-primary dark:text-white">{servicesPage.processLabel}</p>
                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {service.processSteps.map((step, stepIndex) => (
                          <motion.div
                            key={step}
                            whileHover={{ y: -4 }}
                            className="surface-panel px-4 py-4 text-sm leading-7 text-slate-700 dark:text-slate-200"
                          >
                            <span className="text-secondary-container">0{stepIndex + 1}</span> {step}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="section-wrap bg-surface-muted">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={servicesPage.timeline.eyebrow}
            title={servicesPage.timeline.title}
            description={servicesPage.timeline.description}
          />
          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {combinedTimeline.map((step, index) => (
              <motion.div
                key={step}
                className="surface-panel"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -6, scale: settings.hoverScale }}
              >
                <p className="text-4xl font-black tracking-[-0.05em] text-slate-200 dark:text-slate-800">
                  0{index + 1}
                </p>
                <p className="mt-5 text-base leading-7 text-primary dark:text-white">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={servicesPage.aftercare.eyebrow}
            title={servicesPage.aftercare.title}
            description={servicesPage.aftercare.description}
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {combinedAftercare.map((item, index) => (
              <motion.div
                key={item}
                className="surface-panel"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6, scale: settings.hoverScale }}
              >
                <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
