import Link from 'next/link'
import { Link as LinkIcon, Mail, ExternalLink } from 'lucide-react'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'
import { services } from '@/content/services'
import { isPlaceholder } from '@/lib/utils'

const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/#community', label: 'Community' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
]

export function Footer() {
  const currentYear = 2026 // TODO: Make dynamic with 'use client' or use cache
  const isDev = process.env.NODE_ENV === 'development'

  return (
    <Section tone="dark" className="pt-16 md:pt-24">
      <Container>
        {/* CTA Section */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-h2 mb-6">Got a tech problem? Let&apos;s talk.</h2>
          <Button href="/contact?type=consultation" variant="inverse">
            Get free advice
          </Button>
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-12 border-t border-paper/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company Info */}
          <div>
            <div className="mb-4 font-sans text-lg font-extrabold tracking-tight">
              {site.name}
            </div>
            <p className="text-sm text-paper/70">
              {site.tagline}. Based in {site.city}, serving clients worldwide.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Contact</h3>
            <ul className="space-y-2">
              {/* Email */}
              {isDev && isPlaceholder(site.email) ? (
                <li>
                  <span
                    className="text-sm text-yellow-400"
                    title="Replace in src/content/site.ts"
                  >
                    {site.email}
                  </span>
                </li>
              ) : !isPlaceholder(site.email) ? (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-paper/70 transition-colors hover:text-paper break-words"
                  >
                    {site.email}
                  </a>
                </li>
              ) : null}

              {/* Phone */}
              {isDev && isPlaceholder(site.phone) ? (
                <li>
                  <span
                    className="text-sm text-yellow-400"
                    title="Replace in src/content/site.ts"
                  >
                    {site.phone}
                  </span>
                </li>
              ) : !isPlaceholder(site.phone) ? (
                <li>
                  <a
                    href={`tel:${site.phone}`}
                    className="text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {site.phone}
                  </a>
                </li>
              ) : null}

              {/* Location */}
              <li>
                <span className="text-sm text-paper/70">
                  {site.city}, {site.country}
                </span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="mt-4 flex gap-4">
              {/* LinkedIn */}
              {isDev && site.socials.linkedin && isPlaceholder(site.socials.linkedin) ? (
                <span className="text-yellow-400" title="Replace in src/content/site.ts">
                  <LinkIcon size={20} />
                </span>
              ) : site.socials.linkedin && !isPlaceholder(site.socials.linkedin) ? (
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/70 transition-colors hover:text-paper"
                  aria-label="LinkedIn"
                >
                  <LinkIcon size={20} />
                </a>
              ) : null}

              {/* GitHub */}
              {site.socials.github && !isPlaceholder(site.socials.github) && (
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/70 transition-colors hover:text-paper"
                  aria-label="GitHub"
                >
                  <ExternalLink size={20} />
                </a>
              )}

              {/* Twitter/X */}
              {site.socials.twitter && !isPlaceholder(site.socials.twitter) && (
                <a
                  href={site.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/70 transition-colors hover:text-paper"
                  aria-label="X (Twitter)"
                >
                  <Mail size={20} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-paper/10 py-6 text-sm text-paper/70 sm:flex-row">
          <p>© {currentYear} {site.name}. All rights reserved.</p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-paper"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
