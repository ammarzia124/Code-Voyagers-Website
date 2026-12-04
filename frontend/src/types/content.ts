export type Pillar = 'advise' | 'build' | 'grow'

export interface SiteConfig {
  name: string
  tagline: string
  description: string
  email: string
  phone: string
  city: string
  address: string
  country: string
  foundedYear: number
  community: CommunityInfo
  socials: {
    linkedin?: string
    github?: string
    twitter?: string
  }
}

export interface CommunityInfo {
  url: string
  tagline: string
  offerings: string[]
  partners: string[]
  partnersConfirmed: boolean
}

export interface PillarDef {
  id: Pillar
  label: string
  title: string
  description: string
}

export interface Audience {
  title: string
  description: string
  icon: string
}

export interface Service {
  slug: string
  title: string
  description: string
  icon: string
  pillar: Pillar
  headline: string
  intro: string
  whoItsFor: string[]
  whatYouGet: string[]
  examples: string[]
  timeline: string
  startingPrice: string
}

export interface WorkItem {
  slug: string
  client: string
  clientType: string
  isInternalBuild: boolean
  problem: string
  whatWeBuilt: string
  result: string
  liveUrl?: string
  image?: string
  tags: string[]
  featured?: boolean
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  linkedinUrl?: string
  photo?: string
}

export interface PricingPlan {
  id: string
  name: string
  price: string
  description: string
  features: string[]
  cta: string
  ctaHref: string
  highlighted?: boolean
}

export interface FaqItem {
  question: string
  answer: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  author: string
  tags: string[]
  draft?: boolean
  coverImage?: string
  content: string
}
