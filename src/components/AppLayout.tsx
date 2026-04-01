import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router'
import { Moon, Sun, Menu, X, ArrowRight } from 'lucide-react'
import { portfolioData } from '../lib/content'
import { useTheme } from '../hooks/useTheme'
import { useMotionSettings } from '../hooks/useMotionSettings'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const { navigation, footer, socialLinks, contact, ui } = portfolioData
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const settings = useMotionSettings()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const footerAddress = useMemo(() => contact.addressLines.join(', '), [contact.addressLines])

  return (
    <div className="min-h-screen bg-surface text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <a href="#main-content" className="sr-only focus:not-sr-only">
        {ui.skipToContent}
      </a>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
        <motion.nav
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-7"
        >
          <Link to="/" className="text-sm font-black uppercase tracking-[0.24em] text-primary dark:text-white md:text-base">
            {navigation.logoLabel}
          </Link>
          <div className="hidden items-center gap-6 lg:flex">
            {navigation.links.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-[0.22em] transition ${
                    isActive
                      ? 'text-secondary-container'
                      : 'text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              aria-label={navigation.themeLabel}
              onClick={toggleTheme}
              whileHover={{ y: -2, scale: settings.hoverScale }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full bg-slate-100 p-3 text-primary transition dark:bg-slate-900 dark:text-white"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.button>
            <Link
              to={navigation.cta.href}
              className="hidden items-center gap-3 rounded-sm bg-secondary-container px-5 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-white transition hover:-translate-y-1 md:inline-flex"
            >
              <span>{navigation.cta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? navigation.closeLabel : navigation.menuLabel}
              onClick={() => setMobileOpen((current) => !current)}
              className="rounded-full bg-slate-100 p-3 text-primary transition dark:bg-slate-900 dark:text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[85vw] max-w-sm flex-col gap-8 bg-white p-6 shadow-2xl dark:bg-slate-950"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-sm font-black uppercase tracking-[0.24em] text-primary dark:text-white">
                {navigation.logoLabel}
              </p>
              <div className="grid gap-4">
                {navigation.links.map((link) => (
                  <NavLink
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-sm px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] ${
                        isActive
                          ? 'bg-primary text-white dark:bg-secondary-container'
                          : 'bg-slate-100 text-primary dark:bg-slate-900 dark:text-white'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
              <Link
                to={navigation.cta.href}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-3 rounded-sm bg-secondary-container px-5 py-4 text-xs font-extrabold uppercase tracking-[0.22em] text-white"
              >
                <span>{navigation.cta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {children}

      <footer className="border-t border-slate-200/70 bg-slate-100/90 px-4 py-14 dark:border-slate-800 dark:bg-slate-950 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg font-black uppercase tracking-[0.24em] text-primary dark:text-white">
              {portfolioData.studio.name}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              {footer.blurb}
            </p>
          </div>
          <div>
            <p className="label-kicker text-primary dark:text-white">{footer.navigationTitle}</p>
            <div className="mt-4 grid gap-3">
              {navigation.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-slate-600 transition hover:text-secondary-container dark:text-slate-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="label-kicker text-primary dark:text-white">{footer.contactTitle}</p>
            <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
              <p>{footerAddress}</p>
              <a href={`tel:+${contact.phone}`} className="transition hover:text-secondary-container">
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="transition hover:text-secondary-container">
                {contact.email}
              </a>
            </div>
            <p className="label-kicker mt-8 text-primary dark:text-white">{footer.socialTitle}</p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="rounded-sm bg-white px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-primary transition hover:-translate-y-1 hover:bg-secondary-container hover:text-white dark:bg-slate-900 dark:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-slate-200/80 pt-8 text-xs uppercase tracking-[0.18em] text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex gap-4">
            {footer.legalLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-secondary-container">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
