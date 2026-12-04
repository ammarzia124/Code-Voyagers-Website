import { cn } from '@/lib/utils'
import { useId } from 'react'

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  rows?: number
}

export function Textarea({
  label,
  error,
  required,
  rows = 4,
  className,
  id,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id || generatedId
  const errorId = `${textareaId}-error`

  return (
    <div className="w-full">
      <label
        htmlFor={textareaId}
        className="mb-2 block text-sm font-semibold text-ink"
      >
        {label}
        {required && (
          <span className="ml-1 text-muted" aria-label="required">
            *
          </span>
        )}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-[var(--radius)] border border-line bg-paper px-4 py-3 text-ink transition-colors min-h-[88px]',
          'placeholder:text-muted',
          'hover:border-ink',
          'focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
          className
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
