import { Section, Container } from '@/components/ui'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Privacy Policy - Code Voyagers',
  description:
    'How Code Voyagers handles your data. Learn what we collect, how we use it, your privacy rights, and our commitment to data security.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <Section tone="light">
      <Container className="max-w-3xl">
        <h1 className="text-display mb-8">Privacy Policy</h1>

        {process.env.NODE_ENV === 'development' && (
          <div className="mb-8 rounded-lg border border-line bg-paper-soft p-4 text-sm">
            <strong>Development Notice:</strong> Draft. Have this reviewed by a legal professional before launch.
          </div>
        )}

        <div className="prose prose-lg">
          <p className="text-lg mb-6">Last updated: November 2026</p>

          <h2>What we collect</h2>
          <p>When you submit the contact form, we collect:</p>
          <ul>
            <li>Your name</li>
            <li>Your email address</li>
            <li>The service you&apos;re interested in</li>
            <li>Your message</li>
          </ul>

          <h2>How we use it</h2>
          <p>We use this information to:</p>
          <ul>
            <li>Reply to your inquiry</li>
            <li>Understand what services you need</li>
            <li>Keep a record of our conversation</li>
          </ul>
          <p>We do not sell, rent, or share your information with third parties.</p>

          <h2>How we store it</h2>
          <p>Contact form submissions are sent via email through Resend and stored in our email system. We keep these records for as long as necessary to serve you, then delete them.</p>

          <h2>Cookies and tracking</h2>
          <p>This website does not use tracking cookies or analytics by default. If we add analytics in the future, we will update this policy and ask for your consent where required.</p>

          <h2>Your rights</h2>
          <p>You can request to:</p>
          <ul>
            <li>See what data we have about you</li>
            <li>Correct any errors</li>
            <li>Delete your data entirely</li>
          </ul>
          <p>Contact us at the email below to exercise these rights.</p>

          <h2>Contact</h2>
          <p>Questions about this policy? Email us at: <a href="mailto:[[ADD: business email]]" className="text-ink underline">[[ADD: business email]]</a></p>
        </div>
      </Container>
    </Section>
  )
}
