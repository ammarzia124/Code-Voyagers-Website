import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: SelectOption[]
  error?: string
}

export function Select({
  label,
  options,
  error,
  required,
  className,
  id: providedId,
  ...rest
}: SelectProps) {
  const id = providedId || `select-${label.toLowerCase().replace(/\s+/g, '-')}`
  const errorId = `${id}-error`

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-ink"
      >
        {label}
        {required && <span className="ml-1 text-muted">*</span>}
      </label>

      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          required={required}
          className={cn(
            'w-full appearance-none rounded-[var(--radius)] border bg-paper px-4 py-3.5 pr-12 text-base text-ink transition-colors',
            'min-h-[44px]',
            'focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-60',
            error
              ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
              : 'border-line hover:border-muted',
            className
          )}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      </div>

      {error && (
        <p id={errorId} className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
