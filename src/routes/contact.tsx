import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { portfolioData } from '../lib/content'
import { PageShell } from '../components/PageShell'
import { SectionHeading } from '../components/SectionHeading'

function fillTemplate(template: string, values: Record<string, string>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{{${key}}}`, value),
    template,
  )
}

export default function ContactPage() {
  const { contactPage, contact, contactEmail, studio } = portfolioData
  const subject = fillTemplate(contactEmail.defaultSubject, { studioName: studio.name })
  const body = fillTemplate(contactEmail.emailBodyTemplate, { studioName: studio.name })
  const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  return (
    <PageShell title={contactPage.seo.title} description={contactPage.seo.description}>
      <section className="relative isolate overflow-hidden px-4 py-12 md:px-6">
        <img
          src={contactPage.intro.backgroundImage}
          alt={contactPage.intro.title}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(4,18,37,0.92),rgba(10,47,90,0.78),rgba(4,18,37,0.9))]" />
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl py-20">
          <SectionHeading
            eyebrow={contactPage.intro.eyebrow}
            title={contactPage.intro.title}
            description={contactPage.intro.description}
            tone="inverse"
          />
        </div>
      </section>

      <section className="section-wrap">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            className="surface-panel"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <p className="label-kicker text-secondary-container">{contactPage.detailsTitle}</p>
            <div className="mt-8 grid gap-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 text-secondary-container" />
                <div className="grid gap-1">
                  {contact.addressLines.map((line) => (
                    <p key={line} className="text-base leading-7 text-slate-700 dark:text-slate-200">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 text-secondary-container" />
                <a href={`tel:+${contact.phone}`} className="text-base leading-7 text-slate-700 transition hover:text-secondary-container dark:text-slate-200">
                  {contact.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 text-secondary-container" />
                <a href={`mailto:${contact.email}`} className="text-base leading-7 text-slate-700 transition hover:text-secondary-container dark:text-slate-200">
                  {contact.email}
                </a>
              </div>
              <div className="grid gap-2">
                {contact.hours.map((hour) => (
                  <p key={hour} className="text-base leading-7 text-slate-700 dark:text-slate-200">
                    {hour}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="surface-panel bg-primary text-white dark:bg-slate-900"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <p className="label-kicker text-secondary-container">{contactPage.emailButtonLabel}</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em]">{studio.tagline}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200">{contactPage.emailHint}</p>
            <a
              href={mailtoLink}
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-secondary-container px-6 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-white transition hover:-translate-y-1"
            >
              {contactPage.emailButtonLabel}
            </a>
          </motion.div>
        </div>
      </section>

      <section className="section-wrap bg-surface-muted">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={contactPage.mapTitle}
              title={contact.mapLabel}
              description={studio.location}
            />
            <a
              href={contact.mapLink}
              target="_blank"
              rel="noreferrer"
              className="ghost-link"
            >
              {contactPage.mapActionLabel}
            </a>
          </div>
          <div className="overflow-hidden rounded-md shadow-[0_30px_80px_rgba(4,18,37,0.1)]">
            <iframe
              title={contact.mapLabel}
              src={contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[520px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </PageShell>
  )
}
