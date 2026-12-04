import type { Metadata } from 'next'

interface BuildMetadataParams {
  title: string
  description: string
  path: string
  image?: string
}

const SITE_NAME = 'Code Voyagers'
const DEFAULT_OG_IMAGE = '/og-image.png'

export function buildMetadata({
  title,
  description,
  path,
  image,
}: BuildMetadataParams): Metadata {
  const url =
    (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000') + path
  const ogImage = image || DEFAULT_OG_IMAGE

  // Validation warnings (dev only)
  if (process.env.NODE_ENV === 'development') {
    if (title.length > 60) {
      console.warn(`SEO: Title too long (${title.length} chars): "${title}"`)
    }
    if (description.length < 120 || description.length > 160) {
      console.warn(
        `SEO: Description ${description.length < 120 ? 'too short' : 'too long'} (${description.length} chars): "${description}"`
      )
    }
  }

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

interface ArticleJsonLdParams {
  title: string
  description: string
  datePublished: string
  author: string
  url: string
}

export function buildArticleJsonLd({
  title,
  description,
  datePublished,
  author,
  url,
}: ArticleJsonLdParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    datePublished,
    author: {
      '@type': 'Organization',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  }
}
