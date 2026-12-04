import { Container } from '@/components/ui/container'

export function TrustBar() {
  const items = [
    'Since 2022',
    'Peshawar, Pakistan',
    'Clients across Pakistan and worldwide',
    'IT advice to launch, one team',
  ]

  return (
    <div className="border-y border-line py-4">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm font-semibold text-muted">
          {items.map((item, index) => (
            <span key={item} className="flex items-center gap-2">
              {index > 0 && <span className="text-line" aria-hidden="true">·</span>}
              {item}
            </span>
          ))}
        </div>
      </Container>
    </div>
  )
}
