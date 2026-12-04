import { notFound } from 'next/navigation'
import { work } from '@/content/work'
import { buildMetadata } from '@/lib/seo'

// Allow blocking route for now (work detail page is not implemented yet)
export const instant = false

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = work.find((w) => w.slug === slug)

  if (!item) {
    return buildMetadata({
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
      path: `/work/${slug}`,
    })
  }

  return buildMetadata({
    title: `${item.client} - Code Voyagers`,
    description: item.problem,
    path: `/work/${slug}`,
  })
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = work.find((w) => w.slug === slug)

  if (!item) {
    notFound()
  }

  return <div>Work: {slug}</div>
}
