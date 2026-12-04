'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { Section, Container, Eyebrow, Badge, StatusDot, Card, Button, Reveal } from '@/components/ui'
import { work } from '@/content/work'

export function Work() {
  // CRITICAL: Hide section completely if no work exists (honesty rule)
  if (work.length === 0) return null

  const displayedWork = work.slice(0, 4)

  return (
    <Section tone="soft" id="work">
      <Container>
        <div>
          <Eyebrow>Selected Work</Eyebrow>
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-ink mt-3 mb-12">
              Real projects, running today.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8 mb-12">
          {displayedWork.map((item, index) => (
            <Reveal key={item.slug} delay={index * 60}>
              <Card className="overflow-hidden h-full flex flex-col">
                {/* Image or Fallback */}
                {item.image ? (
                  <div className="aspect-16/10 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.client}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-16/10 bg-ink flex items-center justify-center">
                    <h3 className="text-paper text-2xl font-extrabold">
                      {item.client}
                    </h3>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <Eyebrow>{item.clientType}</Eyebrow>
                    {item.liveUrl && <StatusDot label="Live" />}
                  </div>

                  {/* Badge */}
                  {item.isInternalBuild && (
                    <div className="mb-4">
                      <Badge>Internal build</Badge>
                    </div>
                  )}

                  {/* Client Name */}
                  <h3 className="text-xl md:text-2xl font-bold text-ink mb-4">
                    {item.client}
                  </h3>

                  {item.tags.length > 0 && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>
                  )}

                  {/* Details */}
                  <div className="space-y-3 mb-6 flex-1">
                    <div>
                      <p className="text-sm font-semibold text-muted uppercase tracking-wider mb-1">
                        Problem
                      </p>
                      <p className="text-base text-ink">{item.problem}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted uppercase tracking-wider mb-1">
                        What we built
                      </p>
                      <p className="text-base text-ink">{item.whatWeBuilt}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-muted uppercase tracking-wider mb-1">
                        Result
                      </p>
                      <p className="text-base text-ink">{item.result}</p>
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-3 mt-auto">
                    <Link
                      href={`/work/${item.slug}`}
                      className="text-sm font-semibold text-ink hover:text-muted transition-colors"
                    >
                      Read the case study →
                    </Link>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-ink hover:text-muted transition-colors inline-flex items-center gap-1"
                      >
                        Visit live
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>

        {/* See All Button */}
        {work.length > 4 && (
          <Reveal delay={240}>
            <div className="flex justify-center">
              <Button href="/work" variant="secondary">
                See all work
              </Button>
            </div>
          </Reveal>
        )}
      </Container>
    </Section>
  )
}
