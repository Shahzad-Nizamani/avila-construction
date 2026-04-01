import { motion } from 'framer-motion'
import { portfolioData } from '../lib/content'
import { PageShell } from '../components/PageShell'
import { SectionHeading } from '../components/SectionHeading'
import { AnimatedReveal } from '../components/AnimatedReveal'
import { resolveIcon } from '../lib/icons'
import { useMotionSettings } from '../hooks/useMotionSettings'

export default function AboutPage() {
  const { aboutPage, about, artists } = portfolioData
  const settings = useMotionSettings()

  return (
    <PageShell title={aboutPage.seo.title} description={aboutPage.seo.description}>
      <section className="relative isolate overflow-hidden px-4 py-12 md:px-6">
        <img
          src={aboutPage.intro.backgroundImage}
          alt={aboutPage.intro.title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(4,18,37,0.95),rgba(10,47,90,0.88),rgba(248,95,0,0.15))]" />
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl py-20">
          <SectionHeading
            eyebrow={aboutPage.intro.eyebrow}
            title={aboutPage.intro.title}
            description={aboutPage.intro.description}
            tone="inverse"
          />
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow={aboutPage.story.eyebrow}
            title={aboutPage.story.title}
            description={aboutPage.story.paragraphs[0]}
          />
          <AnimatedReveal className="grid gap-6">
            {aboutPage.story.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="surface-panel text-base leading-8 text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </AnimatedReveal>
        </div>
      </section>

      <section className="section-wrap bg-surface-muted">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={aboutPage.values.eyebrow}
            title={aboutPage.values.title}
            description={aboutPage.values.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {about.values.map((value, index) => {
              const Icon = resolveIcon(value.icon)

              return (
                <motion.article
                  key={value.id}
                  className="surface-panel"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.48, delay: index * 0.06 }}
                  whileHover={{ y: -8, scale: settings.hoverScale }}
                >
                  <p className="text-6xl font-black tracking-[-0.06em] text-slate-200 dark:text-slate-800">
                    0{index + 1}
                  </p>
                  <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-sm bg-secondary-container/15 text-secondary-container">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-2xl font-black tracking-[-0.04em] text-primary dark:text-white">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {value.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={aboutPage.team.eyebrow}
            title={aboutPage.team.title}
            description={aboutPage.team.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {artists.map((artist, index) => (
              <motion.article
                key={artist.id}
                className="overflow-hidden rounded-md bg-white shadow-[0_30px_80px_rgba(4,18,37,0.08)] dark:bg-slate-900"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: settings.hoverScale }}
              >
                <img src={artist.photo} alt={artist.name} className="h-72 w-full object-cover" />
                <div className="p-6">
                  <p className="label-kicker text-secondary-container">{artist.role}</p>
                  <h3 className="mt-4 text-2xl font-black tracking-[-0.04em] text-primary dark:text-white">
                    {artist.name}
                  </h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    {artist.specialty}
                  </p>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                    {artist.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap bg-surface-muted">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={aboutPage.gallery.eyebrow}
            title={aboutPage.gallery.title}
            description={aboutPage.gallery.description}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {about.gallery.map((item, index) => (
              <motion.figure
                key={item.id}
                className={`overflow-hidden rounded-md ${index % 3 === 0 ? 'xl:col-span-2' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.52, delay: index * 0.06 }}
                whileHover={{ y: -8, scale: settings.hoverScale }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full object-cover ${index % 3 === 0 ? 'h-[420px]' : 'h-[320px]'}`}
                />
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}
