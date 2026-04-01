export interface LinkItem {
  label: string
  href: string
}

export interface IconLink extends LinkItem {
  icon: string
}

export interface ContactInfo {
  email: string
  phone: string
  phoneDisplay: string
  addressLines: string[]
  hours: string[]
  mapLabel: string
  mapEmbedUrl: string
  mapLink: string
}

export interface HeroMetric {
  value: string
  label: string
  icon: string
}

export interface HeroAction {
  label: string
  href: string
  variant: 'primary' | 'secondary' | 'ghost'
}

export interface HeroContent {
  eyebrow: string
  title: string
  description: string
  backgroundImage: string
  actions: HeroAction[]
  metrics: HeroMetric[]
}

export interface AboutValue {
  id: string
  title: string
  description: string
  icon: string
}

export interface Artist {
  id: string
  name: string
  role: string
  specialty: string
  bio: string
  photo: string
  social: IconLink[]
}

export interface PortfolioItem {
  id: string
  title: string
  category: string
  location: string
  image: string
  description: string
  details: string[]
}

export interface Service {
  id: string
  name: string
  price: string
  summary: string
  description: string
  icon: string
  image: string
  features: string[]
  processSteps: string[]
  aftercare: string[]
}

export interface Review {
  id: string
  customerName: string
  serviceType: string
  category: string
  rating: number
  date: string
  text: string
  photo?: string
  location: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface SeoEntry {
  title: string
  description: string
}

export interface PageIntro {
  eyebrow: string
  title: string
  description: string
  backgroundImage?: string
}

export interface HomePageContent {
  seo: SeoEntry
  hero: HeroContent
  sections: {
    aboutPreview: PageIntro & { highlight: string; cta: HeroAction }
    portfolioPreview: PageIntro & { cta: HeroAction }
    servicesPreview: PageIntro & { cta: HeroAction }
    artists: PageIntro
    testimonials: PageIntro & { cta: HeroAction }
    faq: PageIntro
    cta: PageIntro & { actions: HeroAction[] }
  }
}

export interface PortfolioPageContent {
  seo: SeoEntry
  intro: PageIntro
  filtersLabel: string
  allFilterLabel: string
  modalDetailsLabel: string
}

export interface AboutPageContent {
  seo: SeoEntry
  intro: PageIntro
  story: {
    eyebrow: string
    title: string
    paragraphs: string[]
  }
  values: PageIntro
  team: PageIntro
  gallery: PageIntro
}

export interface ServicesPageContent {
  seo: SeoEntry
  intro: PageIntro
  timeline: PageIntro
  aftercare: PageIntro
  featuresLabel: string
  processLabel: string
}

export interface ReviewsPageContent {
  seo: SeoEntry
  intro: PageIntro
  summaryLabel: string
  allFilterLabel: string
  loadMoreLabel: string
}

export interface ContactPageContent {
  seo: SeoEntry
  intro: PageIntro
  detailsTitle: string
  mapTitle: string
  mapActionLabel: string
  emailButtonLabel: string
  emailHint: string
}

export interface NavigationContent {
  logoLabel: string
  menuLabel: string
  closeLabel: string
  themeLabel: string
  links: LinkItem[]
  cta: HeroAction
}

export interface FooterContent {
  blurb: string
  navigationTitle: string
  socialTitle: string
  contactTitle: string
  legalLinks: LinkItem[]
  copyright: string
}

export interface UiContent {
  skipToContent: string
  openLightboxLabel: string
  closeLightboxLabel: string
  previousLabel: string
  nextLabel: string
  testimonialLabel: string
  ratingLabel: string
  allCategoryLabel: string
}

export interface EmailConfig {
  defaultSubject: string
  emailBodyTemplate: string
}

export interface PortfolioData {
  studio: {
    name: string
    shortName: string
    tagline: string
    founded: string
    location: string
  }
  navigation: NavigationContent
  footer: FooterContent
  ui: UiContent
  contact: ContactInfo
  socialLinks: IconLink[]
  home: HomePageContent
  portfolioPage: PortfolioPageContent
  aboutPage: AboutPageContent
  servicesPage: ServicesPageContent
  reviewsPage: ReviewsPageContent
  contactPage: ContactPageContent
  about: {
    values: AboutValue[]
    gallery: { id: string; image: string; title: string }[]
  }
  artists: Artist[]
  portfolioItems: PortfolioItem[]
  services: Service[]
  reviews: Review[]
  faq: FAQItem[]
  contactEmail: EmailConfig
}
