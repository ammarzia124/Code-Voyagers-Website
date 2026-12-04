import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Problem } from '@/components/sections/Problem'
import { Services } from '@/components/sections/Services'
import { Audiences } from '@/components/sections/Audiences'
import { Process } from '@/components/sections/Process'
import { Work } from '@/components/sections/Work'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { Founder } from '@/components/sections/Founder'
import { Faq } from '@/components/sections/Faq'
import { Community } from '@/components/sections/Community'
import { FinalCta } from '@/components/sections/FinalCta'
import { JsonLd } from '@/components/ui/JsonLd'
import { site } from '@/content/site'
import { buildMetadata } from '@/lib/seo'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata = buildMetadata({
  title: `${site.name} | ${site.tagline}`,
  description:
    'Code Voyagers helps startups, businesses and institutions plan, build and grow with technology. IT advice, websites, apps, design, marketing and AI, from Peshawar to the world.',
  path: '/',
})

export default function HomePage() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: baseUrl,
    description: site.description,
    foundingDate: String(site.foundedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      addressLocality: 'Peshawar',
      addressRegion: 'Khyber Pakhtunkhwa',
      addressCountry: 'PK',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: baseUrl,
  }

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={websiteSchema} />
      <Hero />
      <TrustBar />
      <Problem />
      <Services />
      <Audiences />
      <Process />
      <Work />
      <Testimonials />
      <Pricing />
      <Founder />
      <Faq />
      <Community />
      <FinalCta />
    </>
  )
}
