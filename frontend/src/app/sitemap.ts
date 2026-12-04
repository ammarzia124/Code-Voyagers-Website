import { MetadataRoute } from 'next'
import { services } from '@/content/services'
import { work } from '@/content/work'
import { getAllPosts } from '@/lib/blog'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  // Static routes
  const routes = [
    '',
    '/services',
    '/work',
    '/pricing',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/blog',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Service pages
  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Work case studies
  const workRoutes = work.map((item) => ({
    url: `${baseUrl}/work/${item.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Blog posts (non-draft only in production)
  const posts = getAllPosts()
  const blogRoutes = posts
    .filter(post => process.env.NODE_ENV !== 'production' || !post.draft)
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }))

  return [...routes, ...serviceRoutes, ...workRoutes, ...blogRoutes]
}
