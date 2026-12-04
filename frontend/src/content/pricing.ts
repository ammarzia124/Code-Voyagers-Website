import type { PricingPlan } from '@/types/content'

export const pricing: PricingPlan[] = [
  {
    id: 'consultation',
    name: 'Free IT Consultation',
    price: 'Free',
    description: 'A 30-minute call with an expert. Honest advice, no pressure.',
    features: [
      'Understand your goals',
      'Spot quick wins',
      'Clear next steps',
    ],
    cta: 'Book free call',
    ctaHref: '/contact?type=consultation',
  },
  {
    id: 'project',
    name: 'Fixed-Price Project',
    price: 'Fixed quote',
    description: 'Websites, apps, design and AI. You know the cost before we start.',
    features: [
      'Written scope and timeline',
      'Weekly progress updates',
      'You own everything we build',
      'Support after launch',
    ],
    cta: 'Start a project',
    ctaHref: '/contact?type=project',
    highlighted: true,
  },
  {
    id: 'growth',
    name: 'Monthly Growth Plan',
    price: 'Monthly',
    description: 'SEO, social media and ongoing support to keep you growing.',
    features: [
      'Monthly SEO and content',
      'Social media management',
      'Monthly report',
      'Technical support',
    ],
    cta: 'Talk to us',
    ctaHref: '/contact?type=growth',
  },
]
