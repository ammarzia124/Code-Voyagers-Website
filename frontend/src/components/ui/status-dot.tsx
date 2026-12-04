'use client'

import { cn } from '@/lib/utils'

interface StatusDotProps {
  label?: string
  animate?: boolean
  className?: string
}

export function StatusDot({ label, animate = true, className }: StatusDotProps) {
  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative flex h-2 w-2">
        {animate && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75 motion-reduce:hidden" />
        )}
        <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
      </span>
      {label && <span className="text-sm font-medium">{label}</span>}
    </div>
  )
}
