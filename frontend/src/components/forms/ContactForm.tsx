'use client'

import { useState, useRef } from 'react'
import { services } from '@/content/services'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { contactFormSchema } from '@/lib/validation'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

interface FieldError {
  name?: string
  email?: string
  helpType?: string
  serviceInterested?: string
  message?: string
}

interface ContactFormProps {
  defaultType?: string
}

const helpTypeOptions = [
  { value: '', label: 'What do you need help with? (optional)' },
  { value: 'consultation', label: 'Free IT advice / consultation' },
  { value: 'project', label: 'Start a fixed-price project' },
  { value: 'growth', label: 'Monthly growth plan' },
  { value: 'general', label: 'Not sure yet' },
]

export function ContactForm({ defaultType = '' }: ContactFormProps) {
  const [formState, setFormState] = useState<FormState>('idle')
  const [fieldErrors, setFieldErrors] = useState<FieldError>({})
  const [errorMessage, setErrorMessage] = useState<string>('')
  const formRef = useRef<HTMLFormElement>(null)

  const serviceOptions = [
    { value: '', label: 'Select a service...' },
    ...services.map((service) => ({
      value: service.slug,
      label: service.title,
    })),
    { value: 'general', label: 'General inquiry' },
  ]

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFieldErrors({})
    setErrorMessage('')

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      helpType: formData.get('helpType') as string,
      serviceInterested: formData.get('serviceInterested') as string,
      message: formData.get('message') as string,
    }

    // Client-side validation
    const result = contactFormSchema.safeParse(data)

    if (!result.success) {
      const errors: FieldError = {}
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FieldError
        if (field) {
          errors[field] = issue.message
        }
      })
      setFieldErrors(errors)

      // Focus first error field
      const firstErrorField = Object.keys(errors)[0]
      if (firstErrorField && formRef.current) {
        const element = formRef.current.querySelector(
          `[name="${firstErrorField}"]`
        ) as HTMLElement
        element?.focus()
      }
      return
    }

    // Submit to API
    setFormState('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(result.data),
      })

      const responseData = await response.json()

      if (response.ok) {
        setFormState('success')
      } else if (response.status === 400 && responseData.errors) {
        // Backend validation errors
        setFieldErrors(responseData.errors)
        setFormState('idle')
      } else if (response.status === 429) {
        // Rate limit exceeded
        setErrorMessage(
          'Too many requests. Please try again in a few minutes.'
        )
        setFormState('error')
      } else {
        // Other errors
        setErrorMessage('Something went wrong. Please try again or email us directly.')
        setFormState('error')
      }
    } catch (error) {
      console.error('Contact form error:', error)
      setErrorMessage('Something went wrong. Please try again or email us directly.')
      setFormState('error')
    }
  }

  // Success message
  if (formState === 'success') {
    return (
      <div className="rounded-lg border border-line bg-paper-soft p-8 text-center">
        <h3 className="text-h3 mb-3">Thanks! We got your message.</h3>
        <p className="text-muted">We&apos;ll reply soon.</p>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      {errorMessage && (
        <div
          className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          {errorMessage}
        </div>
      )}

      <Input
        label="Name"
        name="name"
        type="text"
        required
        disabled={formState === 'submitting'}
        error={fieldErrors.name}
        autoComplete="name"
      />

      <Input
        label="Work email"
        name="email"
        type="email"
        required
        disabled={formState === 'submitting'}
        error={fieldErrors.email}
        autoComplete="email"
      />

      <Select
        label="What do you need help with?"
        name="helpType"
        options={helpTypeOptions}
        defaultValue={defaultType}
        disabled={formState === 'submitting'}
        error={fieldErrors.helpType}
      />

      <Select
        label="Which service?"
        name="serviceInterested"
        options={serviceOptions}
        required
        disabled={formState === 'submitting'}
        error={fieldErrors.serviceInterested}
      />

      <Textarea
        label="Tell us what you need"
        name="message"
        rows={6}
        required
        disabled={formState === 'submitting'}
        error={fieldErrors.message}
        placeholder="Describe your situation in a few lines. What are you trying to do, and what is making it hard?"
      />

      <Button
        type="submit"
        variant="primary"
        disabled={formState === 'submitting'}
        className="w-full md:w-auto"
      >
        {formState === 'submitting' ? 'Sending...' : 'Send message'}
      </Button>
    </form>
  )
}
