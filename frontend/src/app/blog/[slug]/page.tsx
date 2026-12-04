import { notFound } from 'next/navigation'
import Image from 'next/image'
import { marked } from 'marked'
import { Container, Badge } from '@/components/ui'
import { FinalCta } from '@/components/sections'
import {
  getAllPosts,
  getPostBySlug,
  formatDate,
  getReadingTime,
} from '@/lib/blog'
import { site } from '@/content/site'
import { buildMetadata, buildArticleJsonLd } from '@/lib/seo'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return buildMetadata({
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
      path: `/blog/${slug}`,
    })
  }

  return buildMetadata({
    title: `${post.title} - Code Voyagers`,
    description: post.description,
    path: `/blog/${slug}`,
    image: post.coverImage,
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const readingTime = getReadingTime(post.content)
  const htmlContent = await marked.parse(post.content)

  const jsonLd = buildArticleJsonLd({
    title: post.title,
    description: post.description,
    datePublished: post.date,
    author: post.author,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/blog/${slug}`,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        <div className="bg-paper-soft py-16 md:py-24">
          <Container>
            <div className="mx-auto max-w-[720px]">
              <h1 className="text-h1 mb-6">{post.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted mb-6">
                <time className="font-mono uppercase tracking-wider">
                  {formatDate(post.date)}
                </time>
                <span>·</span>
                <span>{readingTime}</span>
              </div>
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              )}
            </div>
          </Container>
        </div>

        <div className="bg-paper py-16 md:py-24">
          <Container>
            <div className="mx-auto max-w-[720px]">
              {post.coverImage && (
                <div className="mb-12 relative aspect-video">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            </div>
          </Container>
        </div>

        <div className="bg-paper-soft py-16 md:py-24">
          <Container>
            <div className="mx-auto max-w-[720px]">
              <div className="rounded-lg border border-line bg-paper p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-muted uppercase tracking-wider mb-2">
                      Written by
                    </p>
                    <p className="text-xl font-bold mb-2">{post.author}</p>
                    <p className="text-muted">
                      {site.name} · {site.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </article>

      <FinalCta />
    </>
  )
}
