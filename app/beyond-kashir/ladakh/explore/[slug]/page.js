import { notFound } from 'next/navigation'
import LadakhPillarTemplate from '@/components/LadakhPillarTemplate'
import { ladakhCoreLayers, getLadakhEntityBySlug } from '@/lib/ladakhData'

export function generateStaticParams() {
  return ladakhCoreLayers.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const entity = getLadakhEntityBySlug('layer', slug)
  if (!entity) return { title: 'Explore Ladakh | Beyond Kashir' }
  return {
    title: entity.seo.title,
    description: entity.seo.description,
  }
}

export default async function LadakhCoreLayerPage({ params }) {
  const { slug } = await params
  const entity = getLadakhEntityBySlug('layer', slug)
  if (!entity) notFound()
  return <LadakhPillarTemplate entity={entity} />
}
