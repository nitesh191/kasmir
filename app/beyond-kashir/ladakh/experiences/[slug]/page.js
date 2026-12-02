import { notFound } from 'next/navigation'
import LadakhPillarTemplate from '@/components/LadakhPillarTemplate'
import { ladakhExperienceCollections, getLadakhEntityBySlug } from '@/lib/ladakhData'

export function generateStaticParams() {
  return ladakhExperienceCollections.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const entity = getLadakhEntityBySlug('experience', slug)
  if (!entity) return { title: 'Ladakh Experiences | Beyond Kashir' }
  return {
    title: entity.seo.title,
    description: entity.seo.description,
  }
}

export default async function LadakhExperiencePage({ params }) {
  const { slug } = await params
  const entity = getLadakhEntityBySlug('experience', slug)
  if (!entity) notFound()
  return <LadakhPillarTemplate entity={entity} />
}
