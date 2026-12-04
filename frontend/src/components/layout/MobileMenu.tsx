'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/content/site'
import { isPlaceholder } from '@/lib/utils'

const routes = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/#community', label: 'Community' },
]

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Auto-close on navigation
  useEffect(() => {
    onClose()
  }, [pathname, onClose])

  // Body scroll lock + Escape key handler
  useEffect(() => {
    if (!isOpen) return

    // Lock body scroll
    document.body.style.overflow = 'hidden'

    // Escape key handler
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)

    // Focus close button when menu opens
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  // Focus trap
  useEffect(() => {
    if (!isOpen || !menuRef.current) return

    const focusableElements = menuRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )

    if (focusableElements.length === 0) return

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return

      if (e.shiftKey) {
        // Shift+Tab
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }

    menuRef.current.addEventListener('keydown', handleTab)
    const menuRefCurrent = menuRef.current

    return () => {
      menuRefCurrent?.removeEventListener('keydown', handleTab)
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      id="mobile-menu"
      ref={menuRef}
      className="fixed inset-0 z-50 flex flex-col bg-ink text-paper lg:hidden"
    >
      {/* Header */}
      <div className="flex h-[72px] items-center justify-between border-b border-paper/10 px-5">
        <span className="font-sans text-lg font-extrabold tracking-tight">
          CODE VOYAGERS
        </span>
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="flex items-center justify-center min-h-[44px] min-w-[44px]"
          aria-label="Close menu"
        >
          <X size={24} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-1 flex-col justify-center gap-6 px-5" aria-label="Mobile navigation">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className="text-[32px] font-extrabold transition-opacity hover:opacity-70"
          >
            {route.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="space-y-4 border-t border-paper/10 p-5">
        <Button href="/contact?type=consultation" variant="inverse" className="w-full">
          Get free advice
        </Button>
        {!isPlaceholder(site.email) && (
          <a
            href={`mailto:${site.email}`}
            className="block text-center text-sm text-paper/70 transition-colors hover:text-paper"
          >
            {site.email}
          </a>
        )}
      </div>
    </div>
  )
}
