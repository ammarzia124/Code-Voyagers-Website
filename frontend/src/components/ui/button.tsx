import { cn } from '@/lib/utils'
import Link from 'next/link'
import type { ReactNode } from 'react'

interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'inverse'
  children: ReactNode
  className?: string
}

type ButtonProps = BaseButtonProps &
  (
    | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: never } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  )

export function Button({
  variant = 'primary',
  children,
  className,
  href,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center gap-2 rounded-[var(--radius)] px-6 py-3.5 font-semibold transition-opacity hover:opacity-90 min-h-[44px]'

  const variants = {
    primary: 'bg-ink text-paper',
    secondary: 'border border-ink bg-paper text-ink',
    inverse: 'bg-paper text-ink',
  }

  const classes = cn(baseStyles, variants[variant], className)

  if (href) {
    // When href is present, props are anchor attributes
    const linkProps = props as React.AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    )
  }

  // When href is absent, props are button attributes
  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
