'use client'

import { Users, MousePointerClick, HelpCircle, type LucideIcon } from 'lucide-react'
import { Section, Container, Eyebrow, Reveal } from '@/components/ui'

interface ProblemCard {
  icon: LucideIcon
  title: string
  description: string
}

const problems: ProblemCard[] = [
  {
    icon: Users,
    title: 'Too many freelancers, no one in charge.',
    description: 'One builds the site, another designs the logo, a third runs your ads. Nothing fits together.',
  },
  {
    icon: MousePointerClick,
    title: "A website that doesn't bring clients.",
    description: 'It looks fine, but nobody finds it and nobody calls.',
  },
  {
    icon: HelpCircle,
    title: 'You know AI matters, but not where to start.',
    description: 'Everyone talks about it. Nobody shows you what it can do for your business.',
  },
]

export function Problem() {
  return (
    <Section tone="soft" id="problem" aria-labelledby="problem-heading">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow className="mb-4">THE PROBLEM</Eyebrow>
          <Reveal>
            <h2 id="problem-heading" className="text-h2">
              Tech should help you grow. Too often, it slows you down.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-12">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <Reveal key={index} delay={index * 60}>
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-paper">
                    <Icon className="h-6 w-6 text-ink" strokeWidth={2} />
                  </div>
                  <h3 className="mb-3 text-h3">{problem.title}</h3>
                  <p className="text-base leading-relaxed text-muted md:text-lg">
                    {problem.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
