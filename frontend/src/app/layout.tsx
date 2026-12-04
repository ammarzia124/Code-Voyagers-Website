import type { Metadata } from 'next'
import { Suspense } from 'react'
import { jakarta, jetbrainsMono } from '@/lib/fonts'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SkipLink } from '@/components/layout/SkipLink'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
  title: {
    template: '%s | Code Voyagers',
    default: 'Code Voyagers | IT Consulting, Software and AI Services in Pakistan',
  },
  description:
    'Code Voyagers helps startups and businesses plan, build and grow with tech. IT advice, websites, mobile apps, design, marketing and AI, from Peshawar to the world.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SkipLink />
        <Suspense fallback={<div className="h-20" />}>
          <Header />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
