import { Container, Section, Eyebrow } from '@/components/ui'
import { ContactForm } from '@/components/forms/ContactForm'
import { site } from '@/content/site'
import { buildMetadata } from '@/lib/seo'

export const instant = false

export const metadata = buildMetadata({
  title: 'Contact Code Voyagers',
  description:
    'Tell us what you need. We reply within one working day with honest next steps about IT consulting, websites, apps, design, marketing or AI.',
  path: '/contact',
})

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const params = await searchParams
  const defaultType = params.type ?? ''

  return (
    <Section tone="dark">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text side */}
          <div>
            <Eyebrow className="text-paper/80">START HERE</Eyebrow>
            <h1 className="text-display mt-4 mb-6">
              Tell us what you need.
            </h1>
            <p className="text-lg leading-relaxed text-paper/80 mb-8">
              Share it in a few lines. We reply quickly with honest next steps,
              even if the answer is that you don&apos;t need us.
            </p>

            {site.email && (
              <div className="text-sm text-paper/60">
                Or email us directly:{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper underline hover:no-underline break-words"
                >
                  {site.email}
                </a>
              </div>
            )}
          </div>

          {/* Form side */}
          <div className="rounded-lg border border-paper/20 bg-paper p-6 md:p-8">
            <ContactForm defaultType={defaultType} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
