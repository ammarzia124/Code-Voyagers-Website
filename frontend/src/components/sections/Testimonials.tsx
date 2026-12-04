'use client'

import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { Section, Container, Eyebrow, Card, Reveal } from '@/components/ui'
import { testimonials } from '@/content/testimonials'

export function Testimonials() {
  // Filter for valid testimonials (must have full name, role, company)
  const validTestimonials = testimonials
    .filter((t) => t.name && t.role && t.company)
    .slice(0, 3)

  // Hide section if no valid testimonials
  if (validTestimonials.length === 0) return null

  return (
    <Section tone="light" id="testimonials" aria-labelledby="testimonials-heading">
      <Container>
        <div className="mb-12">
          <Eyebrow>CLIENTS</Eyebrow>
          <Reveal>
            <h2 id="testimonials-heading" className="text-h2">
              In their words.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {validTestimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 60}>
              <Card className="h-full flex flex-col">
                {/* Quote */}
                <blockquote className="text-lg font-medium mb-6 grow">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-3 mt-auto">
                  {/* Photo */}
                  {testimonial.photo && (
                    <Image
                      src={testimonial.photo}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  )}

                  {/* Name and Title */}
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-ink truncate">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted truncate">
                      {testimonial.role} · {testimonial.company}
                    </div>
                  </div>

                  {/* LinkedIn Link */}
                  {testimonial.linkedinUrl && (
                    <a
                      href={testimonial.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${testimonial.name} on LinkedIn`}
                      className="text-muted hover:text-ink transition-colors shrink-0 flex items-center justify-center min-h-[44px] min-w-[44px]"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
