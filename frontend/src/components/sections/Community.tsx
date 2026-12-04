import { GraduationCap, Wrench, Mic, HeartHandshake, ExternalLink } from 'lucide-react'
import { Section, Container, Eyebrow, Reveal } from '@/components/ui'
import { site } from '@/content/site'
import { isPlaceholder } from '@/lib/utils'

const offerings = [
  { icon: GraduationCap, label: 'Free bootcamps and courses' },
  { icon: Wrench, label: 'Hands-on workshops' },
  { icon: Mic, label: 'Tech talks and webinars' },
  { icon: HeartHandshake, label: 'Mentorship and internships' },
]

export function Community() {
  return (
    <Section tone="dark" id="community">
      <Container>
        <div className="mb-10 md:mb-14">
          <Eyebrow className="text-paper/80">BEYOND CLIENT WORK</Eyebrow>
          <Reveal>
            <h2 className="mt-4 text-h2">
              We don&apos;t just build tech. We build the people behind it.
            </h2>
          </Reveal>
        </div>

        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-6 text-lg leading-relaxed text-paper/80">
              Through the Code Voyagers Community, we run free bootcamps, workshops and tech
              talks for students, developers and founders across Pakistan.
            </p>

            {site.community.partnersConfirmed && (
              <p className="mb-6 text-base text-paper/70">
                Community and outreach partner for events like DevOpsDays and AWS Agentic AI.
              </p>
            )}

            <p className="mb-8 text-sm text-paper/60">
              From our hub in Peshawar to events in Islamabad and Lahore.
            </p>

            {!isPlaceholder(site.community.url) && (
              <a
                href={site.community.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-paper/30 px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-paper/10"
              >
                Visit the Community
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <div>
            <div className="grid grid-cols-2 gap-6">
              {offerings.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-paper/70" aria-hidden="true" />
                  <span className="text-sm text-paper/80">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-paper/40">
          Community programs are free and separate from our client services.
        </p>
      </Container>
    </Section>
  )
}
