import { notFound } from 'next/navigation'
import * as LucideIcons from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Section, Container, Eyebrow, Card, Button } from '@/components/ui'
import { services } from '@/content/services'
import { pillars } from '@/content/pillars'
import { buildMetadata } from '@/lib/seo'
import { isPlaceholder } from '@/lib/utils'
import { JsonLd } from '@/components/ui/JsonLd'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) {
    return buildMetadata({
      title: 'Service Not Found',
      description: 'The requested service could not be found.',
      path: `/services/${slug}`,
    })
  }
  const titleText = `${service.title} in Pakistan`
  return buildMetadata({
    title: titleText.length <= 60 ? titleText : service.title,
    description: service.intro,
    path: `/services/${slug}`,
  })
}

type LucideIconComponent = React.ComponentType<{ className?: string }>

function getIcon(name: string): LucideIconComponent {
  return (
    (LucideIcons as unknown as Record<string, LucideIconComponent>)[name] ??
    LucideIcons.HelpCircle
  )
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()

  const pillar = pillars.find((p) => p.id === service.pillar)
  const ServiceIcon = getIcon(service.icon)

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.intro,
    provider: {
      '@type': 'Organization',
      name: 'Code Voyagers',
      url: baseUrl,
    },
    areaServed: 'PK',
    url: `${baseUrl}/services/${service.slug}`,
  }

  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* Hero */}
      <Section tone="light" className="pt-24 pb-16 md:pt-32 md:pb-20">
        <Container>
          <div className="max-w-3xl">
            {pillar && <Eyebrow className="mb-4">{pillar.label}</Eyebrow>}
            <h1 className="text-display mb-6">{service.headline}</h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted">{service.intro}</p>
            <Button href="/contact?type=consultation" variant="primary">
              Get free IT advice
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Container>
      </Section>

      {/* Who it's for */}
      <Section tone="soft">
        <Container>
          <Eyebrow className="mb-6">WHO IT&apos;S FOR</Eyebrow>
          <div className="grid gap-6 md:grid-cols-3">
            {service.whoItsFor.map((item, i) => (
              <Card key={i}>
                <p className="text-base">{item}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* What you get */}
      <Section tone="light">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow className="mb-6">WHAT YOU GET</Eyebrow>
            <ul className="space-y-4">
              {service.whatYouGet.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <ServiceIcon className="mt-0.5 h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Examples */}
      <Section tone="soft">
        <Container>
          <Eyebrow className="mb-6">EXAMPLE PROJECTS</Eyebrow>
          <div className="grid gap-6 md:grid-cols-3">
            {service.examples.map((example, i) => (
              <Card key={i}>
                <p className="text-sm leading-relaxed text-muted">{example}</p>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">
            Example scenarios. Real results vary by project scope.
          </p>
        </Container>
      </Section>

      {/* Timeline + Price */}
      <Section tone="light">
        <Container>
          <div className="grid max-w-2xl gap-8 md:grid-cols-2">
            <div>
              <Eyebrow className="mb-3">TYPICAL TIMELINE</Eyebrow>
              <p className="text-base">{service.timeline}</p>
            </div>
            <div>
              <Eyebrow className="mb-3">STARTING FROM</Eyebrow>
              <p className="text-base">
                {isPlaceholder(service.startingPrice)
                  ? 'Quote on request after a free consultation.'
                  : service.startingPrice}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section tone="dark">
        <Container>
          <div className="max-w-2xl">
            <h2 className="mb-4 text-h2">Ready to get started?</h2>
            <p className="mb-8 text-lg text-paper/80">
              Book a free 30-minute consultation. We&apos;ll understand your goals and give you
              honest next steps.
            </p>
            <Button href="/contact?type=consultation" variant="primary">
              Get free IT advice
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
