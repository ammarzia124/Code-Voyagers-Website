import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Section, Container, Eyebrow, Card } from '@/components/ui'
import { Founder } from '@/components/sections/Founder'
import { FinalCta } from '@/components/sections/FinalCta'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About | Code Voyagers',
  description:
    'Code Voyagers is an IT consulting and services company in Peshawar, Pakistan. Developers, designers, AI specialists and marketers, working since 2022.',
  path: '/about',
})

export default function AboutPage() {
  const principles = [
    {
      title: 'Honest first',
      description: "If you don't need something, we tell you.",
    },
    {
      title: 'You own it',
      description: 'Code, designs and accounts stay with you.',
    },
    {
      title: 'Progress you can see',
      description: 'You see real work every week.',
    },
  ]

  return (
    <>
      <Section tone="light" className="pt-24 pb-16 md:pt-32 md:pb-20">
        <Container>
          <Eyebrow>ABOUT</Eyebrow>
          <h1 className="mt-4 text-display">A tech partner, not just a vendor.</h1>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <h2 className="mb-8 text-h2">How we think</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <Card key={p.title}>
                <h3 className="mb-3 text-h3">{p.title}</h3>
                <p className="text-muted">{p.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Founder />

      <Section tone="light">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow className="mb-4">COMMUNITY</Eyebrow>
            <h2 className="mb-4 text-h2">Beyond client work.</h2>
            <p className="mb-6 text-lg text-muted">
              Through the Code Voyagers Community, we run free bootcamps, workshops and tech
              talks for students and developers across Pakistan.
            </p>
            <Link
              href="/#community"
              className="group inline-flex items-center gap-2 font-semibold text-ink transition-opacity hover:opacity-70"
            >
              Learn about the community
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]" />
            </Link>
          </div>
        </Container>
      </Section>

      <FinalCta />
    </>
  )
}
