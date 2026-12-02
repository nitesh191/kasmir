import { notFound } from 'next/navigation'
import LadakhPillarTemplate from '@/components/LadakhPillarTemplate'
import { ladakhSpecialCollections, getLadakhEntityBySlug } from '@/lib/ladakhData'

export function generateStaticParams() {
  return ladakhSpecialCollections.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const entity = getLadakhEntityBySlug('special', slug)
  if (!entity) return { title: 'Ladakh Special Journeys | Beyond Kashir' }
  return {
    title: entity.seo.title,
    description: entity.seo.description,
  }
}

export default async function LadakhSpecialCollectionPage({ params }) {
  const { slug } = await params
  const entity = getLadakhEntityBySlug('special', slug)
  if (!entity) notFound()
  return <LadakhPillarTemplate entity={entity} />
}
