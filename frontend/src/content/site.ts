import type { SiteConfig } from '@/types/content'

export const site: SiteConfig = {
  name: 'Code Voyagers',
  tagline: 'IT consulting and services',
  description:
    'Code Voyagers is an IT consulting and services company in Peshawar, Pakistan. We help startups, businesses and institutions plan, build and grow with technology.',
  email: '[[ADD: business email]]',
  phone: '[[ADD: business phone]]',
  city: 'Peshawar, Pakistan',
  address: 'University Town, Peshawar, Khyber Pakhtunkhwa, Pakistan',
  country: 'Pakistan',
  foundedYear: 2022,
  community: {
    url: '[[ADD: community platform URL]]',
    tagline: 'Free tech learning for students and developers',
    offerings: [
      'Free bootcamps and courses',
      'Hands-on workshops',
      'Tech talks and webinars',
      'Mentorship and internships',
    ],
    partners: ['DevOpsDays', 'AWS Agentic AI events'],
    partnersConfirmed: false,
  },
  socials: {
    linkedin: '[[ADD: LinkedIn URL]]',
  },
}
