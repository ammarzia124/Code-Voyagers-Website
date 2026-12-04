'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import * as LucideIcons from 'lucide-react'
import { Section, Container, Eyebrow, Card, Reveal } from '@/components/ui'
import { services } from '@/content/services'
import { pillars } from '@/content/pillars'

type LucideIconComponent = React.ComponentType<{ className?: string }>

function getIcon(name: string): LucideIconComponent {
  return (LucideIcons as unknown as Record<string, LucideIconComponent>)[name] ?? LucideIcons.HelpCircle
}

export function Services() {
  return (
    <Section tone="light" id="services" aria-labelledby="services-heading">
      <Container>
        <div className="mb-12">
          <Eyebrow>WHAT WE DO</Eyebrow>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <h2 id="services-heading" className="text-h2">
                Everything you need to plan, build and grow.
              </h2>
            </Reveal>
            <p className="hidden text-base text-muted md:block md:max-w-xs">
              Most companies hire three or four vendors. You only need one.
            </p>
          </div>
        </div>

        {/* 3-pillar grid: ADVISE(1 col) | BUILD(2 cols) | GROW(1 col) on a 4-col grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          {pillars.map((pillar) => {
            const pillarServices = services.filter((s) => s.pillar === pillar.id)
            const isBuild = pillar.id === 'build'

            return (
              <div key={pillar.id} className={isBuild ? 'md:col-span-2' : 'md:col-span-1'}>
                {/* Pillar header */}
                <div className="mb-6 border-b border-line pb-5">
                  <Eyebrow className="mb-2">{pillar.label}</Eyebrow>
                  <h3 className="text-h3 mb-1">{pillar.title}</h3>
                  <p className="text-sm text-muted">{pillar.description}</p>
                </div>

                {/* Service cards */}
                <div className={isBuild ? 'grid grid-cols-1 gap-4 sm:grid-cols-2' : 'flex flex-col gap-4'}>
                  {pillarServices.map((service, index) => {
                    const Icon = getIcon(service.icon)
                    return (
                      <Reveal key={service.slug} delay={index * 60}>
                        <Link href={`/services/${service.slug}`} className="group block h-full">
                          <Card className="h-full">
                            <div className="flex h-full flex-col">
                              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-paper-soft">
                                <Icon className="h-5 w-5 text-ink" />
                              </div>
                              <h4 className="mb-2 text-base font-bold">{service.title}</h4>
                              <p className="flex-1 text-sm leading-relaxed text-muted">
                                {service.description}
                              </p>
                              <div className="mt-4 flex items-center gap-1 text-sm font-semibold">
                                <span>Learn more</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-[3px]" />
                              </div>
                            </div>
                          </Card>
                        </Link>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* AI edge note */}
        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted">
          <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Every project can include AI where it genuinely helps.</span>
        </div>
      </Container>
    </Section>
  )
}
