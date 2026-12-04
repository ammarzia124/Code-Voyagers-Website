import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { Eyebrow } from '@/components/ui/eyebrow'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusDot } from '@/components/ui/status-dot'
import { Divider } from '@/components/ui/divider'
import { ArrowRight, Mail } from 'lucide-react'

export default function StyleguidePage() {
  return (
    <main>
      {/* Design Tokens */}
      <Section tone="light">
        <Container>
          <h1 className="text-display mb-8">Code Voyagers Style Guide</h1>
          <p className="text-lg text-muted">
            Design system for the Code Voyagers website rebuild
          </p>
        </Container>
      </Section>

      {/* Colors */}
      <Section tone="soft">
        <Container>
          <h2 className="text-h2 mb-8">Color Tokens</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ColorSwatch name="Ink" value="#0A0A0A" bg="bg-ink" text="text-paper" />
            <ColorSwatch name="Paper" value="#FFFFFF" bg="bg-paper" text="text-ink" border />
            <ColorSwatch
              name="Paper Soft"
              value="#F5F5F3"
              bg="bg-paper-soft"
              text="text-ink"
            />
            <ColorSwatch name="Line" value="#E5E5E5" bg="bg-line" text="text-ink" />
            <ColorSwatch name="Muted" value="#6B6B6B" bg="bg-muted" text="text-paper" />
            <ColorSwatch name="Live" value="#16A34A" bg="bg-live" text="text-paper" />
          </div>
        </Container>
      </Section>

      {/* Typography */}
      <Section tone="light">
        <Container>
          <h2 className="text-h2 mb-8">Typography</h2>
          <div className="space-y-8">
            <div>
              <Eyebrow>Display (Hero H1)</Eyebrow>
              <h1 className="text-display">One tech team. Everything your business needs.</h1>
              <p className="text-mono-label mt-2">
                80px → 44px / weight 800 / -0.03em spacing
              </p>
            </div>
            <Divider />
            <div>
              <Eyebrow>H2 (Section headings)</Eyebrow>
              <h2 className="text-h2">IT consulting and services</h2>
              <p className="text-mono-label mt-2">
                48px → 32px / weight 800 / -0.02em spacing
              </p>
            </div>
            <Divider />
            <div>
              <Eyebrow>H3 (Card headings)</Eyebrow>
              <h3 className="text-h3">Workflow Automation</h3>
              <p className="text-mono-label mt-2">22px → 20px / weight 700</p>
            </div>
            <Divider />
            <div>
              <Eyebrow>Body Large</Eyebrow>
              <p className="text-lg">
                Owners, founders and operations leads at small and mid-sized businesses who
                lose hours every week to manual work.
              </p>
              <p className="text-mono-label mt-2">20px → 18px / weight 400</p>
            </div>
            <Divider />
            <div>
              <Eyebrow>Body</Eyebrow>
              <p className="text-base">
                We help startups, businesses and institutions plan, build and grow
                with technology.
              </p>
              <p className="text-mono-label mt-2">18px → 16px / weight 400</p>
            </div>
            <Divider />
            <div>
              <Eyebrow>Eyebrow Label</Eyebrow>
              <p className="text-eyebrow">Our Services</p>
              <p className="text-mono-label mt-2">
                13px → 12px / weight 700 / uppercase / 0.18em spacing
              </p>
            </div>
            <Divider />
            <div>
              <Eyebrow>Mono Label</Eyebrow>
              <p className="text-mono-label">Internal Build</p>
              <p className="text-mono-label mt-2">
                12px / JetBrains Mono / weight 400 / uppercase
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Components - Light */}
      <Section tone="light">
        <Container>
          <h2 className="text-h2 mb-8">Components (Light Tone)</h2>

          <div className="space-y-12">
            {/* Eyebrow */}
            <div>
              <h3 className="text-h3 mb-4">Eyebrow</h3>
              <Eyebrow>Our Services</Eyebrow>
            </div>

            {/* Buttons */}
            <div>
              <h3 className="text-h3 mb-4">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="primary">
                  Get Started <ArrowRight size={16} />
                </Button>
                <Button variant="secondary">Learn More</Button>
                <Button variant="primary">
                  <Mail size={16} />
                  Contact Us
                </Button>
                <Button variant="primary" href="/services">
                  View Services <ArrowRight size={16} />
                </Button>
              </div>
            </div>

            {/* Cards */}
            <div>
              <h3 className="text-h3 mb-4">Card</h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <Card>
                  <Eyebrow>AI Agents</Eyebrow>
                  <h3 className="text-h3 mb-2 mt-3">Intelligent Automation</h3>
                  <p className="text-muted">
                    Agents that read, decide and act inside your tools, with human approval
                    where it matters.
                  </p>
                </Card>
                <Card as="article">
                  <Badge>Internal Build</Badge>
                  <h3 className="text-h3 mb-2 mt-3">Example Project</h3>
                  <p className="text-muted">
                    Workflow automation for a SaaS company, processing 1000+ requests per
                    day.
                  </p>
                  <StatusDot label="Live" className="mt-4" />
                </Card>
              </div>
            </div>

            {/* Badges */}
            <div>
              <h3 className="text-h3 mb-4">Badges</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>Internal Build</Badge>
                <Badge>E-commerce</Badge>
                <Badge>SaaS</Badge>
                <Badge>Automation</Badge>
              </div>
            </div>

            {/* Status Dots */}
            <div>
              <h3 className="text-h3 mb-4">Status Dot</h3>
              <div className="flex flex-wrap gap-6">
                <StatusDot label="Live" />
                <StatusDot label="Active" animate={false} />
              </div>
            </div>

            {/* Divider */}
            <div>
              <h3 className="text-h3 mb-4">Divider</h3>
              <Divider />
            </div>
          </div>
        </Container>
      </Section>

      {/* Components - Soft */}
      <Section tone="soft">
        <Container>
          <h2 className="text-h2 mb-8">Components (Soft Tone)</h2>
          <Card>
            <h3 className="text-h3 mb-2">Card on Soft Background</h3>
            <p className="text-muted mb-4">
              Cards maintain white backgrounds across all section tones.
            </p>
            <Button variant="primary">
              Learn More <ArrowRight size={16} />
            </Button>
          </Card>
        </Container>
      </Section>

      {/* Components - Dark */}
      <Section tone="dark">
        <Container>
          <h2 className="text-h2 mb-8">Components (Dark Tone)</h2>

          <div className="space-y-8">
            <div>
              <Eyebrow className="text-paper-soft">On Dark Backgrounds</Eyebrow>
              <h3 className="text-h3 mt-3">White text, high contrast</h3>
              <p className="text-paper-soft mt-2">
                All text automatically switches to white on dark sections. Buttons use the
                inverse variant.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="inverse">
                Get Started <ArrowRight size={16} />
              </Button>
              <Button variant="secondary" className="border-paper text-paper">
                Learn More
              </Button>
            </div>

            <Card>
              <Badge>Example</Badge>
              <h3 className="text-h3 mb-2 mt-3">Card on Dark Section</h3>
              <p className="text-muted">
                Cards keep their white backgrounds and dark text even on dark sections.
              </p>
            </Card>

            <div>
              <p className="text-mono-label mb-2 text-paper-soft">
                Focus visible test (tab to buttons above)
              </p>
              <p className="text-sm text-paper-soft">
                Keyboard focus outline is white on dark sections for visibility.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Accessibility */}
      <Section tone="light">
        <Container>
          <h2 className="text-h2 mb-8">Accessibility</h2>
          <div className="space-y-4">
            <Card>
              <h3 className="text-h3 mb-2">Keyboard Focus</h3>
              <p className="text-muted mb-4">
                All interactive elements have visible focus indicators. Try tabbing through
                the buttons above.
              </p>
              <p className="text-mono-label">
                2px outline / 3px offset / ink on light / white on dark
              </p>
            </Card>
            <Card>
              <h3 className="text-h3 mb-2">Reduced Motion</h3>
              <p className="text-muted mb-4">
                Animations respect prefers-reduced-motion. StatusDot pulse is automatically
                disabled.
              </p>
              <p className="text-mono-label">All animations under 400ms</p>
            </Card>
            <Card>
              <h3 className="text-h3 mb-2">Contrast</h3>
              <p className="text-muted mb-4">
                All text meets WCAG AA standards. Muted text (#6B6B6B) only appears on
                white or paper-soft backgrounds.
              </p>
              <p className="text-mono-label">
                Ink on paper: 19.56:1 / Muted on paper: 4.63:1
              </p>
            </Card>
          </div>
        </Container>
      </Section>
    </main>
  )
}

function ColorSwatch({
  name,
  value,
  bg,
  text,
  border,
}: {
  name: string
  value: string
  bg: string
  text: string
  border?: boolean
}) {
  return (
    <div className={`rounded-[var(--radius)] ${border ? 'border border-line' : ''}`}>
      <div className={`${bg} ${text} h-24 rounded-t-[var(--radius)] p-4`}>
        <p className="font-mono text-xs">{value}</p>
      </div>
      <div className="border-t border-line bg-paper p-4">
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-mono-label mt-1">var(--color-{name.toLowerCase().replace(' ', '-')})</p>
      </div>
    </div>
  )
}
