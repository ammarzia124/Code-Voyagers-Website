import { Section, Container, Eyebrow } from '@/components/ui'
import { Pricing } from '@/components/sections/Pricing'
import { Faq } from '@/components/sections/Faq'
import { FinalCta } from '@/components/sections/FinalCta'
import { buildMetadata } from '@/lib/seo'
import { services } from '@/content/services'
import { pillars } from '@/content/pillars'
import { isPlaceholder } from '@/lib/utils'

export const metadata = buildMetadata({
  title: 'Pricing | Code Voyagers',
  description:
    'Clear prices for IT consulting, websites, apps, design, marketing and AI. Every project gets a fixed quote before we start.',
  path: '/pricing',
})

export default function PricingPage() {
  return (
    <>
      <Section tone="light" className="pt-24 pb-16 md:pt-32 md:pb-20">
        <Container>
          <Eyebrow>PRICING</Eyebrow>
          <h1 className="mt-4 text-display">Clear prices. No surprises.</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Every project gets a fixed quote before we start. Here is where each service begins.
          </p>
        </Container>
      </Section>

      <Pricing />

      <Section tone="soft">
        <Container>
          <h2 className="mb-8 text-h2">Starting prices</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line">
                  <th className="py-3 pr-8 text-sm font-bold uppercase tracking-wider text-muted">
                    Service
                  </th>
                  <th className="py-3 pr-8 text-sm font-bold uppercase tracking-wider text-muted">
                    Pillar
                  </th>
                  <th className="py-3 text-sm font-bold uppercase tracking-wider text-muted">
                    Starting from
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => {
                  const pillar = pillars.find((p) => p.id === service.pillar)
                  return (
                    <tr key={service.slug} className="border-b border-line last:border-0">
                      <td className="py-4 pr-8 font-semibold">{service.title}</td>
                      <td className="py-4 pr-8 text-sm text-muted">{pillar?.label ?? '—'}</td>
                      <td className="py-4 text-sm">
                        {isPlaceholder(service.startingPrice)
                          ? 'Quote on request'
                          : service.startingPrice}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Faq />
      <FinalCta />
    </>
  )
}
