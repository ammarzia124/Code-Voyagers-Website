/**
 * JSON-LD structured data component
 * Renders schema.org structured data for SEO
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data, null, 2)
          // Escape < to prevent XSS
          .replace(/</g, '\\u003c')
          .replace(/>/g, '\\u003e'),
      }}
    />
  )
}
