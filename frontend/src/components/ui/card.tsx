import { cn } from '@/lib/utils'
import type { ReactNode, ElementType } from 'react'

interface CardProps {
  children: ReactNode
  as?: ElementType
  className?: string
}

export function Card({ children, as: Component = 'div', className }: CardProps) {
  return (
    <Component
      className={cn(
        'rounded-[var(--radius)] border border-line bg-paper p-8 transition-[border-color] duration-150 hover:border-ink',
        className
      )}
    >
      {children}
    </Component>
  )
}
