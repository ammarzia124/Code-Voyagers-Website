export const loadAbout = () => import('@/pages/About')
export const loadServices = () => import('@/pages/Services')
export const loadServiceDetail = () => import('@/pages/ServiceDetailPage')
export const loadPortfolio = () => import('@/pages/PortfolioPage')
export const loadBlog = () => import('@/pages/Blog')
export const loadBlogPost = () => import('@/pages/BlogPostPage')
export const loadContact = () => import('@/pages/Contact')
export const loadNotFound = () => import('@/pages/NotFoundPage')

const routeLoaders = [
  { match: (p) => p === '/about', load: loadAbout },
  { match: (p) => p === '/services', load: loadServices },
  { match: (p) => p.startsWith('/services/'), load: loadServiceDetail },
  { match: (p) => p === '/portfolio', load: loadPortfolio },
  { match: (p) => p === '/blog', load: loadBlog },
  { match: (p) => p.startsWith('/blog/'), load: loadBlogPost },
  { match: (p) => p === '/contact', load: loadContact },
]

const requested = new Set()

export function preloadRoute(pathname) {
  if (!pathname) return
  const entry = routeLoaders.find((r) => r.match(pathname))
  if (!entry || requested.has(entry.load)) return
  requested.add(entry.load)
  entry.load().catch(() => {
    requested.delete(entry.load)
  })
}