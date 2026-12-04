import { z } from 'zod'

/**
 * Contact form validation schema
 * Matches backend expectations for /api/contact endpoint
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name must be at most 80 characters')
    .trim(),

  email: z
    .string()
    .email('Please enter a valid email address')
    .trim()
    .toLowerCase(),

  helpType: z.string().optional(),

  serviceInterested: z
    .string()
    .min(1, 'Please select a service'),

  message: z
    .string()
    .min(20, 'Message must be at least 20 characters')
    .max(2000, 'Message must be at most 2000 characters')
    .trim(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
