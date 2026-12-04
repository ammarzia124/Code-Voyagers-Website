'use client'

import { Container, Eyebrow, Section, Reveal } from '@/components/ui'

const steps = [
  {
    number: '01',
    time: 'START',
    title: 'Counsel',
    description:
      'A free call to understand your goals, your users and what is holding you back.',
  },
  {
    number: '02',
    time: 'PLAN',
    title: 'Plan',
    description:
      'A written scope with a fixed price and a clear timeline, before any work begins.',
  },
  {
    number: '03',
    time: 'BUILD',
    title: 'Build',
    description:
      'Designers, developers and AI specialists work in short sprints. You see progress every week.',
  },
  {
    number: '04',
    time: 'LAUNCH',
    title: 'Launch and grow',
    description:
      'We launch with SEO and marketing ready, then stay with you for support and growth.',
  },
]

export function Process() {
  return (
    <Section tone="dark" id="process">
      <Container>
        <div className="mb-12 md:mb-16">
          <Eyebrow className="text-paper/80">HOW WE WORK</Eyebrow>
          <Reveal>
            <h2 className="text-h2 mt-4">Four steps. No surprises.</h2>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 60}>
              <div className="border-t border-paper/20 pt-6">
                <div className="mb-3 text-5xl font-extrabold text-paper">
                  {step.number}
                </div>
                <div className="text-mono-label mb-4 text-paper/60">
                  {step.time}
                </div>
                <h3 className="text-h3 mb-3">{step.title}</h3>
                <p className="text-base leading-relaxed text-paper/80">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
