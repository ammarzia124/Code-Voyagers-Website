'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Section, Container, Eyebrow, Reveal } from '@/components/ui'

export function Founder() {
  return (
    <Section tone="soft">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="mb-4">WHO WE ARE</Eyebrow>

          <Reveal>
            <h2 className="mb-8 text-h2">
              Built in Peshawar. Trusted across Pakistan and beyond.
            </h2>
          </Reveal>

          <div className="space-y-4 text-lg text-muted">
            <p>
              Since 2022, Code Voyagers has helped startups, businesses and institutions build
              with technology. Our developers, designers, AI specialists and marketers work from
              our hub in University Town, Peshawar, with clients across Pakistan and around the
              world.
            </p>

            <p>
              We are a technology partner, not just a vendor. We start by listening, we explain
              things in plain words, and we stay with you after launch.
            </p>
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 text-ink transition-opacity hover:opacity-60"
          >
            More about our team
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]" />
          </Link>
        </div>
      </Container>
    </Section>
  )
}
