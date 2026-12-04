import { cn } from '@/lib/utils'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function Input({
  label,
  error,
  required,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`
  const errorId = `${inputId}-error`

  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-semibold text-ink"
      >
        {label}
        {required && <span className="ml-1 text-muted">*</span>}
      </label>
      <input
        id={inputId}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-[var(--radius)] border border-line bg-paper px-4 py-3 text-ink transition-colors min-h-[44px]',
          'placeholder:text-muted',
          'hover:border-ink',
          'focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2',
          error && 'border-red-600',
          className
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
