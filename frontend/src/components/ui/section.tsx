import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  tone?: 'light' | 'soft' | 'dark'
  id?: string
  className?: string
  'aria-labelledby'?: string
}

export function Section({
  children,
  tone = 'light',
  id,
  className,
  'aria-labelledby': ariaLabelledby,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      data-tone={tone}
      className={cn(
        'py-16 md:py-24',
        {
          'bg-paper text-ink': tone === 'light',
          'bg-paper-soft text-ink': tone === 'soft',
          'bg-ink text-paper': tone === 'dark',
        },
        className
      )}
    >
      {children}
    </section>
  )
}
