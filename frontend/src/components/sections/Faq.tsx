import { ChevronDown } from 'lucide-react'
import { Container, Eyebrow, Section, Reveal } from '@/components/ui'
import { faq } from '@/content/faq'

export function Faq() {
  return (
    <Section tone="light" id="faq">
      <Container>
        <div className="mb-12 md:mb-16">
          <Eyebrow>FAQ</Eyebrow>
          <Reveal>
            <h2 className="text-h2 mt-4">Common questions.</h2>
          </Reveal>
        </div>

        <div className="mx-auto max-w-3xl">
          {faq.map((item, index) => (
            <details
              key={index}
              className="group border-b border-line py-6 first:pt-0 last:border-b-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 hover:text-ink/70">
                <h3 className="text-lg font-bold md:text-xl">
                  {item.question}
                </h3>
                <ChevronDown className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="mt-4 text-base leading-relaxed text-muted md:text-lg">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  )
}
