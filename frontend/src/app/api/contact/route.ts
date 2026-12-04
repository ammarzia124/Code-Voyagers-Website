import { NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validation'

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validate request body
    const result = contactFormSchema.safeParse(body)

    if (!result.success) {
      const errors: Record<string, string> = {}
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as string
        if (field) {
          errors[field] = issue.message
        }
      })

      return NextResponse.json(
        { success: false, errors },
        { status: 400 }
      )
    }

    // Forward to backend API
    const backendResponse = await fetch(`${BACKEND_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(result.data),
    })

    const backendData = await backendResponse.json()

    // Return same status and data from backend
    return NextResponse.json(backendData, {
      status: backendResponse.status,
    })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Return 405 for other methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function PUT() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function DELETE() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}
