import { useCallback, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Calendar, Share2, Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { blogPosts } from '@/data/blogPosts'
import { useSEO } from '@/utils/seo'
import { useTheme } from '@/context/ThemeContext'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text) {
  return escapeHtml(text).replace(/\*\*(.*?)\*\*/g, '<strong class="text-text-primary">$1</strong>')
}

function PostNotFound() {
  return (
    <main className="pt-24">
      <article className="section-padding">
        <div className="container-width mx-auto max-w-2xl text-center py-16">
          <p className="text-display-xl font-display font-bold text-brand mb-4">404</p>
          <h1 className="text-display-md font-display font-bold text-text-primary mb-4">Post not found</h1>
          <p className="text-text-body mb-8">
            We could not find that article. It may have been moved, renamed, or never existed.
          </p>
          <Button asChild>
            <Link to="/blog">
              <ArrowLeft className="w-4 h-4" />
              Back to blog
            </Link>
          </Button>
        </div>
      </article>
    </main>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const { reducedMotion } = useTheme()
  const [share, setShare] = useState({ slug: '', status: 'idle' })
  const shareStatus = share.slug === slug ? share.status : 'idle'

  const post = blogPosts.find((p) => p.slug === slug)

  useSEO({
    title: post ? post.title : 'Post not found',
    description: post
      ? post.excerpt
      : 'We could not find that article. Browse all of our latest posts on IT, design, AI, and digital marketing.',
    path: post ? `/blog/${post.slug}` : '/blog',
  })

  useEffect(() => {
    if (shareStatus === 'idle') return
    const timer = setTimeout(() => setShare({ slug, status: 'idle' }), 2500)
    return () => clearTimeout(timer)
  }, [shareStatus, slug])

  const handleShare = useCallback(async () => {
    if (!post) return
    const url = window.location.href
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ title: post.title, text: post.excerpt, url })
        setShare({ slug, status: 'shared' })
        return
      }
      await navigator.clipboard.writeText(url)
      setShare({ slug, status: 'copied' })
    } catch {
      setShare({ slug, status: 'idle' })
    }
  }, [post, slug])

  if (!post) return <PostNotFound />

  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3)

  const shareLabel =
    shareStatus === 'copied' ? 'Copied!' : shareStatus === 'shared' ? 'Shared!' : 'Share'

  return (
    <main className="pt-24">
      <article className="section-padding">
        <div className="container-width mx-auto max-w-3xl">
          <motion.div initial={reducedMotion ? false : { opacity: 0, y: 20 }} animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-brand transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" /> Back to blog
            </Link>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reducedMotion ? undefined : { delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-brand-light text-brand border border-brand/20">
                {post.category}
              </span>
            </div>
            <h1 className="text-display-lg font-display font-bold text-text-primary mb-6 leading-tight">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-muted mb-12">
              <span>{post.author}</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" aria-hidden="true" /> {post.readTime} min read
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reducedMotion ? undefined : { delay: 0.2 }}
            className="max-w-none"
          >
            {post.content
              .trim()
              .split('\n\n')
              .map((rawBlock, i) => {
                const block = rawBlock.trim()
                if (block.startsWith('## ')) {
                  return <h2 key={i} className="text-display-md font-display font-bold text-text-primary mt-12 mb-4">{block.replace('## ', '')}</h2>
                }
                if (block.startsWith('- ')) {
                  return (
                    <ul key={i} className="space-y-2 mb-6 ml-4">
                      {block.split('\n').map((li, j) => (
                        <li key={j} className="text-text-body flex items-start gap-2">
                          <span className="text-brand mt-1.5" aria-hidden="true">•</span>
                          <span dangerouslySetInnerHTML={{ __html: renderInline(li.replace(/^- /, '')) }} />
                        </li>
                      ))}
                    </ul>
                  )
                }
                return <p key={i} className="text-text-body mb-4" dangerouslySetInnerHTML={{ __html: renderInline(block) }} />
              })}
          </motion.div>

          <div className="mt-16 pt-8 border-t border-border">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button variant="outline" className="group" asChild>
                <Link to="/blog">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  All Posts
                </Link>
              </Button>
              <button
                type="button"
                onClick={handleShare}
                aria-label={
                  shareStatus === 'idle' ? `Share ${post.title}` : `${shareLabel} — share this article`
                }
                className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded-md px-2 py-1"
              >
                {shareStatus === 'idle' ? (
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Check className="w-4 h-4 text-brand" aria-hidden="true" />
                )}
                <span aria-live="polite">{shareLabel}</span>
              </button>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16 pt-8 border-t border-border" aria-labelledby="related-posts">
              <h2 id="related-posts" className="text-display-md font-display font-bold text-text-primary mb-6">
                Keep reading
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/blog/${item.slug}`}
                    className="group flex flex-col rounded-lg border border-border bg-surface shadow-card hover:shadow-elevated transition-shadow p-5"
                  >
                    <span className="self-start px-3 py-1 rounded-full bg-brand-light text-brand text-xs font-medium mb-3">
                      {item.category}
                    </span>
                    <span className="text-lg font-semibold font-display text-text-primary group-hover:text-brand transition-colors leading-snug mb-2">
                      {item.title}
                    </span>
                    <span className="text-body-sm text-text-muted mt-auto inline-flex items-center gap-1 text-brand font-medium">
                      Read article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </main>
  )
}