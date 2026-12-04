import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium',
        className
      )}
    >
      {children}
    </span>
  )
}
