'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import PageHero from '@/components/PageHero'
import RevealOnScroll from '@/components/RevealOnScroll'
import LadakhSubNav from '@/components/LadakhSubNav'
import BeyondKashirEnquiry from '@/components/BeyondKashirEnquiry'
import {
  ladakhItineraries,
  ladakhJourneyCategories,
  ladakhCoreLayers,
  ladakhExperienceCollections,
} from '@/lib/ladakhData'
import { JOURNEY_STATUS } from '@/lib/beyondKashirData'

function LadakhJourneysExplorer() {
  const searchParams = useSearchParams()
  const initialCat = searchParams.get('category') || 'all'
  const [categoryFilter, setCategoryFilter] = useState(initialCat)
  const [seasonFilter, setSeasonFilter] = useState('all')
  const [layerFilter, setLayerFilter] = useState('all')

  const filtered = ladakhItineraries.filter((it) => {
    if (
      categoryFilter !== 'all' &&
      it.primaryCategory !== categoryFilter &&
      !it.additionalCategories.includes(categoryFilter)
    ) {
      return false
    }
    if (seasonFilter !== 'all' && !it.seasonVisibility.includes(seasonFilter)) {
      return false
    }
    if (layerFilter !== 'all' && !it.layerTags.includes(layerFilter)) {
      return false
    }
    return true
  })

  return (
    <section className="section-lg">
      <div className="container">
        {/* Category Filters (8 Commercial Categories) */}
        <div
          style={{
            marginBottom: '2rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <span className="section-label" style={{ paddingLeft: 0, justifyContent: 'flex-start', marginBottom: '0.75rem' }}>
            Journey Categories
          </span>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`btn btn-sm ${categoryFilter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            >
              All ({ladakhItineraries.length})
            </button>
            {ladakhJourneyCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategoryFilter(cat.slug)}
                className={`btn btn-sm ${categoryFilter === cat.slug ? 'btn-primary' : 'btn-outline'}`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>

          {/* Season & Core Layer Cross-Filtering */}
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warm-gray)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Season:
              </span>
              {['all', 'Spring', 'Summer', 'Autumn', 'Winter'].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeasonFilter(s)}
                  className={`btn btn-sm ${seasonFilter === s ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ padding: '0.35rem 0.7rem', fontSize: '0.72rem' }}
                >
                  {s === 'all' ? 'All Seasons' : s}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warm-gray)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Layer:
              </span>
              <select
                aria-label="Filter by Ladakh Core Layer"
                value={layerFilter}
                onChange={(e) => setLayerFilter(e.target.value)}
                className="form-select"
                style={{ width: 'auto', padding: '0.35rem 0.85rem', fontSize: '0.75rem' }}
              >
                <option value="all">All Layers</option>
                {ladakhCoreLayers.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {l.name} ({l.tagline})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Multi-Tagged Cards Grid */}
        {filtered.length > 0 ? (
          <div className="feature-grid">
            {filtered.map((it, idx) => {
              const statusMeta = JOURNEY_STATUS[it.status] || JOURNEY_STATUS.active
              return (
                <RevealOnScroll key={it.slug} delay={(idx % 2) + 1}>
                  <Link
                    href={`/beyond-kashir/ladakh/journeys/${it.slug}`}
                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  >
                    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <div className="card-image">
                        <img src={it.heroImage} alt={it.title} loading="lazy" />
                      </div>
                      <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                          <span className="card-label" style={{ margin: 0 }}>
                            {it.primaryCategory.toUpperCase()} &bull; {it.duration}
                          </span>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 600,
                              padding: '0.2rem 0.6rem',
                              borderRadius: '9999px',
                              color: statusMeta.color,
                              background: statusMeta.bg,
                              border: `1px solid ${statusMeta.border}`,
                            }}
                          >
                            {statusMeta.label}
                          </span>
                        </div>
                        <h3 className="card-title" style={{ fontSize: 'var(--text-xl)' }}>
                          {it.title}
                        </h3>
                        <p className="card-text" style={{ flex: 1 }}>
                          {it.intro}
                        </p>

                        {/* Multi-tag badges showing Central Linking */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '1rem' }}>
                          {it.layerTags.map((t) => (
                            <span
                              key={t}
                              style={{
                                fontSize: '0.65rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                padding: '0.2rem 0.55rem',
                                border: '1px solid rgba(197, 165, 90, 0.3)',
                                borderRadius: '9999px',
                                color: 'var(--color-gold-light)',
                              }}
                            >
                              {t}
                            </span>
                          ))}
                          {it.experienceTags.map((t) => {
                            const ex = ladakhExperienceCollections.find((e) => e.slug === t)
                            return (
                              <span
                                key={t}
                                style={{
                                  fontSize: '0.65rem',
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.08em',
                                  padding: '0.2rem 0.55rem',
                                  border: '1px solid rgba(255,255,255,0.14)',
                                  borderRadius: '9999px',
                                  color: 'var(--color-warm-gray)',
                                }}
                              >
                                {ex?.name || t}
                              </span>
                            )
                          })}
                        </div>

                        <span style={{ display: 'inline-block', marginTop: '1.1rem', color: 'var(--color-gold)', fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                          Explore Full 24-Point Itinerary →
                        </span>
                      </div>
                    </div>
                  </Link>
                </RevealOnScroll>
              )
            })}
          </div>
        ) : (
          <div className="card" style={{ padding: 'var(--space-10)', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Custom Category Match</h3>
            <p style={{ margin: '0 auto 1.25rem' }}>
              No active itinerary matches that exact combination of filters — however, any of our
              8 Ladakh journey formats can be bespoke-crafted for your dates.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setCategoryFilter('all')
                setSeasonFilter('all')
                setLayerFilter('all')
              }}
            >
              Reset All Filters
            </button>
          </div>
        )}

        <div style={{ maxWidth: '820px', margin: '4rem auto 0' }}>
          <BeyondKashirEnquiry
            contextTitle="Custom Ladakh Journey"
            region="Ladakh"
            mode="bespoke"
          />
        </div>
      </div>
    </section>
  )
}

export default function LadakhCommercialJourneysPage() {
  return (
    <>
      <PageHero
        image="/images/hero.jpg"
        label="Ladakh Commercial Collection"
        title="Find Your Way Into Ladakh"
        subtitle="Classic, Premium, Luxury, Cultural, Seasonal, Slow, Expedition & Signature Journeys — unified through one central itinerary database."
        breadcrumbs={[
          { label: 'Beyond Kashir', href: '/beyond-kashir' },
          { label: 'Ladakh', href: '/beyond-kashir/ladakh' },
          { label: 'Journeys' },
        ]}
      />

      <LadakhSubNav />

      <Suspense
        fallback={
          <section className="section-lg">
            <div className="container">
              <p>Loading Ladakh curated journeys...</p>
            </div>
          </section>
        }
      >
        <LadakhJourneysExplorer />
      </Suspense>
    </>
  )
}
