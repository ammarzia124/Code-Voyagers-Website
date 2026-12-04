import * as LucideIcons from 'lucide-react'
import { Section, Container, Eyebrow, Card, Reveal } from '@/components/ui'
import { audiences } from '@/content/audiences'

type LucideIconComponent = React.ComponentType<{ className?: string }>

export function Audiences() {
  return (
    <Section tone="soft" id="audiences" aria-labelledby="audiences-heading">
      <Container>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Eyebrow className="mb-4">WHO WE WORK WITH</Eyebrow>
          <Reveal>
            <h2 id="audiences-heading" className="text-h2">
              Built for people with big plans.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {audiences.map((audience, index) => {
            const Icon = ((LucideIcons as unknown as Record<string, LucideIconComponent>)[audience.icon] ?? LucideIcons.Users)
            return (
              <Reveal key={audience.title} delay={index * 60}>
                <Card className="text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-paper-soft">
                    <Icon className="h-6 w-6 text-ink" />
                  </div>
                  <h3 className="mb-3 text-h3">{audience.title}</h3>
                  <p className="text-base leading-relaxed text-muted">{audience.description}</p>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
