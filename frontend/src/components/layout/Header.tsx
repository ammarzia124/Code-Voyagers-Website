'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { ScrollProgress } from './ScrollProgress'
import { MobileMenu } from './MobileMenu'

const routes = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/#community', label: 'Community' },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href.startsWith('/#')) return false // Hash links never active
    return pathname?.startsWith(href)
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <Container>
          <div className="flex h-[72px] items-center justify-between">
            {/* Wordmark */}
            <Link
              href="/"
              className="font-sans text-lg font-extrabold tracking-tight"
              style={{ letterSpacing: '-0.01em' }}
            >
              CODE VOYAGERS
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
              {routes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className={cn(
                    'text-[15px] font-semibold transition-opacity hover:opacity-70',
                    isActive(route.href) && 'border-b-2 border-ink'
                  )}
                  aria-current={isActive(route.href) ? 'page' : undefined}
                >
                  {route.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button href="/contact?type=consultation" variant="primary">
                Get free advice
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="flex items-center justify-center min-h-[44px] min-w-[44px] lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </Container>

        <ScrollProgress />
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
