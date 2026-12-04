import { Section, Container, Eyebrow } from '@/components/ui'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { FinalCta } from '@/components/sections/FinalCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Services | Code Voyagers',
  description:
    'IT counseling, websites, mobile apps, AI solutions, design and digital marketing. One team for every part of your tech, from Peshawar.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <Section tone="light" className="pt-24 pb-16 md:pt-32 md:pb-20">
        <Container>
          <Eyebrow>SERVICES</Eyebrow>
          <h1 className="mt-4 text-[36px] leading-tight font-extrabold tracking-tight md:text-[56px] md:leading-[1.05] md:tracking-[-0.02em]">
            One team for every part of your tech.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Advice, building and growth. Pick one service or let us handle it all.
          </p>
        </Container>
      </Section>
      <Services />
      <Process />
      <FinalCta />
    </>
  )
}
