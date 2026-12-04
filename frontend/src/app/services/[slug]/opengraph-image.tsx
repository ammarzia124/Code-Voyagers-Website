import { ImageResponse } from 'next/og'
import { services } from '@/content/services'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export const alt = 'Code Voyagers Service'

export default async function Image({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug)

  if (!service) {
    return new Response('Not found', { status: 404 })
  }

  const fontBold = fetch(
    'https://fonts.gstatic.com/s/plusjakartasans/v8/LDI1apSSOBg7S-QT7pbYF8Og2-ogvbT8eA.woff'
  ).then((res) => res.arrayBuffer())

  const fontExtraBold = fetch(
    'https://fonts.gstatic.com/s/plusjakartasans/v8/LDI1apSSOBg7S-QT7pbYF8Og0-sgvbT8eA.woff'
  ).then((res) => res.arrayBuffer())

  const [bold, extraBold] = await Promise.all([fontBold, fontExtraBold])

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0A',
          padding: '80px',
        }}
      >
        <div
          style={{
            fontSize: '24px',
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: '#FFFFFF',
            opacity: 0.6,
          }}
        >
          CODE VOYAGERS
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            maxWidth: '900px',
          }}
        >
          <div
            style={{
              fontSize: '72px',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: '#FFFFFF',
            }}
          >
            {service.title}
          </div>
          <div
            style={{
              fontSize: '28px',
              fontWeight: 700,
              lineHeight: 1.4,
              color: '#FFFFFF',
              opacity: 0.8,
            }}
          >
            {service.description}
          </div>
        </div>

        <div
          style={{
            fontSize: '22px',
            fontWeight: 700,
            color: '#FFFFFF',
            opacity: 0.7,
          }}
        >
          IT consulting and services · Peshawar, Pakistan
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'Plus Jakarta Sans',
          data: bold,
          weight: 700,
        },
        {
          name: 'Plus Jakarta Sans',
          data: extraBold,
          weight: 800,
        },
      ],
    }
  )
}
