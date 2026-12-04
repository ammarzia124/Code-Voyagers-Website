import { Section, Container, Eyebrow } from '@/components/ui'
import { Work } from '@/components/sections/Work'
import { FinalCta } from '@/components/sections/FinalCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Work | Code Voyagers',
  description:
    'Real projects from Code Voyagers — websites, apps, AI solutions, design and marketing. Every project is real. Live links where the client allows it.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <>
      <Section tone="light">
        <Container>
          <Eyebrow>WORK</Eyebrow>
          <h1 className="text-display">Real projects, running today.</h1>
          <p className="text-lg text-muted mt-6">
            Every project here is real. Live links where the client allows it.
          </p>
        </Container>
      </Section>
      <Work />
      <FinalCta />
    </>
  )
}
