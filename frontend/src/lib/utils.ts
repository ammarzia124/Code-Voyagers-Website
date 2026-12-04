import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isPlaceholder(value: string): boolean {
  return value.includes('[[ADD:')
}

export function findPlaceholders(obj: unknown, path = ''): string[] {
  const placeholders: string[] = []

  if (typeof obj === 'string' && isPlaceholder(obj)) {
    placeholders.push(`${path}: ${obj}`)
  } else if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      placeholders.push(...findPlaceholders(item, `${path}[${index}]`))
    })
  } else if (typeof obj === 'object' && obj !== null) {
    Object.entries(obj).forEach(([key, value]) => {
      const newPath = path ? `${path}.${key}` : key
      placeholders.push(...findPlaceholders(value, newPath))
    })
  }

  return placeholders
}
