import Link from 'next/link'
import { Section, Container, Eyebrow, Badge } from '@/components/ui'
import { getAllPosts, formatDate } from '@/lib/blog'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Blog - Code Voyagers',
  description:
    'Insights on AI agents, workflow automation, and practical AI implementation. Written by the Code Voyagers team.',
  path: '/blog',
})

export default function BlogPage() {
  const allPosts = getAllPosts()

  // Filter out drafts in production
  const posts =
    process.env.NODE_ENV === 'production'
      ? allPosts.filter((post) => !post.draft)
      : allPosts

  return (
    <>
      <Section tone="light" className="pt-32 pb-16">
        <Container>
          <Eyebrow>BLOG</Eyebrow>
          <h1 className="mt-4 text-h1">Notes on AI that actually works.</h1>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          {posts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-lg text-muted">First articles coming soon.</p>
            </div>
          ) : (
            <div className="space-y-12 max-w-3xl">
              {posts.map((post) => (
                <article key={post.slug} className="group">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="space-y-3">
                      <p className="font-mono text-xs text-muted uppercase tracking-wider">
                        {formatDate(post.date)}
                      </p>
                      <h2 className="text-h3 group-hover:underline">
                        {post.title}
                      </h2>
                      <p className="text-body text-muted">{post.description}</p>
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <Badge key={tag}>{tag}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}
