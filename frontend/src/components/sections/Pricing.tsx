'use client'

import { Check } from 'lucide-react'
import { Section, Container, Eyebrow, Badge, Card, Button, Reveal } from '@/components/ui'
import { pricing } from '@/content/pricing'
import { cn } from '@/lib/utils'

export function Pricing() {
  return (
    <Section tone="light" id="pricing">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Eyebrow className="mb-4">WAYS TO WORK WITH US</Eyebrow>
          <Reveal>
            <h2 className="text-h2 mb-4">Start small or go all in.</h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {pricing.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 60}>
              <Card
                className={cn(
                  'h-full flex flex-col p-8',
                  plan.highlighted && 'border-ink border-2'
                )}
              >
                {plan.highlighted && (
                  <Badge className="mb-4 self-start">Recommended</Badge>
                )}

                <h3 className="text-h3 mb-2">{plan.name}</h3>

                <div className="text-3xl font-bold mb-2">{plan.price}</div>

                <p className="text-muted mb-8">{plan.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  href={plan.ctaHref}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Every project starts with a free consultation. Starting prices for each service are on the{' '}
          <a href="/pricing" className="underline hover:no-underline">Pricing page</a>.
        </p>
      </Container>
    </Section>
  )
}
