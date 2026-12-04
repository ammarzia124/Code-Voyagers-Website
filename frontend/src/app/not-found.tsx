import { Container } from '@/components/ui/container'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>404</Eyebrow>
          <h1 className="text-display mt-4">This page took a wrong turn.</h1>
          <p className="text-muted mt-4 text-lg">
            The page you are looking for does not exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/" variant="primary">
              Go home
            </Button>
            <Button href="/services" variant="secondary">
              See our services
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
