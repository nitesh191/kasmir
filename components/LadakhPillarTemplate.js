import Link from 'next/link'
import PageHero from '@/components/PageHero'
import RevealOnScroll from '@/components/RevealOnScroll'
import SectionHeader from '@/components/SectionHeader'
import BeyondKashirEnquiry from '@/components/BeyondKashirEnquiry'
import LadakhSubNav from '@/components/LadakhSubNav'
import JsonLd from '@/components/JsonLd'
import {
  ladakhCoreLayers,
  ladakhExperienceCollections,
  ladakhSpecialCollections,
  getItinerariesForEntity,
  getStoriesForEntity,
} from '@/lib/ladakhData'
import { JOURNEY_STATUS } from '@/lib/beyondKashirData'

const ALL_ENTITIES = [
  ...ladakhCoreLayers,
  ...ladakhExperienceCollections,
  ...ladakhSpecialCollections,
]

export default function LadakhPillarTemplate({ entity }) {
  const relatedJourneys = getItinerariesForEntity(entity.kind, entity.slug)
  const relatedStories = getStoriesForEntity(entity.slug)
  const relatedLinks = ALL_ENTITIES.filter((e) =>
    entity.relatedCollections?.includes(e.slug)
  )

  const kindLabel =
    entity.kind === 'layer'
      ? `Core Layer ${entity.number}`
      : entity.kind === 'experience'
      ? `Experience ${entity.number}`
      : `Special Collection ${entity.number}`

  const kindCrumb =
    entity.kind === 'layer'
      ? 'Explore Ladakh'
      : entity.kind === 'experience'
      ? 'Experiences'
      : 'Special Journeys'

  const getEntityHref = (item) =>
    item.kind === 'layer'
      ? `/beyond-kashir/ladakh/explore/${item.slug}`
      : item.kind === 'experience'
      ? `/beyond-kashir/ladakh/experiences/${item.slug}`
      : `/beyond-kashir/ladakh/special/${item.slug}`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${entity.name} — ${entity.tagline} | Beyond Kashir Ladakh`,
    description: entity.seo?.description || entity.meaning,
  }

  return (
    <>
      <JsonLd data={schema} />

      {/* 1 & 2: Name, Tagline & Hero Image */}
      <PageHero
        image={entity.heroImage}
        label={`Ladakh · ${kindLabel}`}
        title={`${entity.name} — ${entity.tagline}`}
        subtitle={entity.meaning}
        breadcrumbs={[
          { label: 'Beyond Kashir', href: '/beyond-kashir' },
          { label: 'Ladakh', href: '/beyond-kashir/ladakh' },
          { label: kindCrumb },
          { label: entity.name },
        ]}
      />

      <LadakhSubNav />

      {/* 3 & 4: Introduction / Editorial Story + What This Collection Represents */}
      <section className="section-lg">
        <div className="container">
          <div className="content-split">
            <RevealOnScroll>
              <div>
                <span className="section-label" style={{ paddingLeft: 0, justifyContent: 'flex-start' }}>
                  Editorial Story · {entity.name}
                </span>
                <h2 style={{ marginTop: '0.75rem', marginBottom: '1.25rem' }}>
                  {entity.tagline}
                </h2>
                <div className="gold-divider gold-divider-left" />
                {entity.intro.map((para, i) => (
                  <p key={i} style={{ marginTop: '1.25rem' }}>
                    {para}
                  </p>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={2}>
              <div
                className="card"
                style={{
                  padding: 'var(--space-8)',
                  border: '1px solid rgba(197, 165, 90, 0.28)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <span className="card-label">What This Represents</span>
                  <p style={{ color: 'var(--color-ivory)', fontSize: 'var(--text-base)', margin: 0 }}>
                    {entity.represents}
                  </p>
                </div>

                {entity.differentNote && (
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}>
                    <span className="card-label">What Makes It Different</span>
                    <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>{entity.differentNote}</p>
                  </div>
                )}

                {/* 10: Best Time to Explore */}
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}>
                  <span className="card-label">Best Time to Explore</span>
                  <p style={{ fontSize: 'var(--text-sm)', margin: 0, color: 'var(--color-gold-light)' }}>
                    {entity.bestTime}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 5 & 6: What Travellers Can Discover & Key Destinations */}
      <section className="section-lg" style={{ background: 'var(--color-black-light)' }}>
        <div className="container">
          <div className="content-split">
            <RevealOnScroll>
              <div className="card" style={{ padding: 'var(--space-8)', height: '100%' }}>
                <span className="card-label">What Travellers Can Discover</span>
                <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
                  Curated Scope of {entity.name}
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {entity.discoverList.map((item) => (
                    <li
                      key={item}
                      style={{
                        color: 'var(--color-ivory-warm)',
                        fontSize: 'var(--text-sm)',
                        display: 'flex',
                        gap: '0.6rem',
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        paddingBottom: '0.55rem',
                      }}
                    >
                      <span style={{ color: 'var(--color-gold)' }}>&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={2}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                {/* 6: Key Destinations and Regions */}
                <div className="card" style={{ padding: 'var(--space-8)' }}>
                  <span className="card-label">Key Destinations & Regions</span>
                  <h3 className="card-title" style={{ marginBottom: '1rem' }}>
                    Where {entity.name} Comes Alive
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {entity.keyDestinations.map((dest) => (
                      <span
                        key={dest}
                        style={{
                          fontSize: '0.78rem',
                          padding: '0.35rem 0.85rem',
                          borderRadius: '9999px',
                          border: '1px solid rgba(197, 165, 90, 0.35)',
                          background: 'rgba(197, 165, 90, 0.08)',
                          color: 'var(--color-gold-light)',
                        }}
                      >
                        {dest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 7: Featured Experiences */}
                {entity.featuredExperiences && (
                  <div className="card" style={{ padding: 'var(--space-8)' }}>
                    <span className="card-label">Featured Experiences</span>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '0.5rem' }}>
                      {entity.featuredExperiences.map((exp) => (
                        <li
                          key={exp}
                          style={{
                            fontSize: 'var(--text-sm)',
                            color: 'var(--color-ivory-warm)',
                            display: 'flex',
                            gap: '0.6rem',
                          }}
                        >
                          <span style={{ color: 'var(--color-gold)' }}>&#10022;</span>
                          <span>{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {entity.seasonsBreakdown && (
                  <div className="card" style={{ padding: 'var(--space-8)' }}>
                    <span className="card-label">Four-Season Rhythm</span>
                    <div style={{ display: 'grid', gap: '0.85rem', marginTop: '0.5rem' }}>
                      {entity.seasonsBreakdown.map((sb) => (
                        <div key={sb.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.65rem' }}>
                          <strong style={{ color: 'var(--color-gold-light)', fontSize: 'var(--text-sm)' }}>
                            {sb.name}
                          </strong>
                          <p style={{ margin: '0.2rem 0 0', fontSize: 'var(--text-xs)' }}>
                            {sb.highlights.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 8: Related Journeys (Central Linking System) */}
      <section className="section-lg">
        <div className="container">
          <RevealOnScroll>
            <SectionHeader
              label="Central Itinerary Links"
              title={`Curated Journeys Tagged Under ${entity.name}`}
              subtitle="Each itinerary maintains one canonical page and appears seamlessly across every connected Ladakh layer and experience."
              cta="All Ladakh Journeys"
              ctaHref="/beyond-kashir/ladakh/journeys"
            />
          </RevealOnScroll>

          {relatedJourneys.length > 0 ? (
            <div className="feature-grid" style={{ marginTop: '3rem' }}>
              {relatedJourneys.map((itinerary) => {
                const statusMeta = JOURNEY_STATUS[itinerary.status] || JOURNEY_STATUS.active
                return (
                  <Link
                    key={itinerary.slug}
                    href={`/beyond-kashir/ladakh/journeys/${itinerary.slug}`}
                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  >
                    <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <div className="card-image">
                        <img src={itinerary.heroImage} alt={itinerary.title} loading="lazy" />
                      </div>
                      <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                          <span className="card-label" style={{ margin: 0 }}>
                            {itinerary.primaryCategory.toUpperCase()} &bull; {itinerary.duration}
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
                          {itinerary.title}
                        </h3>
                        <p className="card-text" style={{ flex: 1 }}>
                          {itinerary.intro}
                        </p>
                        <span style={{ display: 'inline-block', marginTop: '1rem', color: 'var(--color-gold)', fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                          Explore 24-Point Itinerary →
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="card" style={{ padding: 'var(--space-8)', textAlign: 'center', marginTop: '2.5rem' }}>
              <p style={{ margin: '0 auto 1rem' }}>
                This collection is currently crafted primarily as a bespoke custom itinerary.
              </p>
              <Link href="/beyond-kashir/ladakh/journeys" className="btn btn-outline">
                Browse All Ladakh Journeys
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 9 & 11: Related Stories & Related Collections */}
      <section className="section-lg" style={{ background: 'var(--color-black-light)' }}>
        <div className="container">
          {relatedStories.length > 0 && (
            <div style={{ marginBottom: 'var(--space-16)' }}>
              <RevealOnScroll>
                <SectionHeader
                  label="Ladakh Journal Stories"
                  title="Related Stories & Essays"
                  cta="Read Kashir Journal"
                  ctaHref="/journal"
                />
              </RevealOnScroll>
              <div className="feature-grid" style={{ marginTop: '2.5rem' }}>
                {relatedStories.map((story) => (
                  <Link
                    key={story.slug}
                    href="/journal"
                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  >
                    <div className="card" style={{ padding: 'var(--space-6)', height: '100%' }}>
                      <span className="card-label">
                        {story.category} &bull; {story.readTime}
                      </span>
                      <h3 className="card-title" style={{ fontSize: 'var(--text-lg)' }}>
                        {story.title}
                      </h3>
                      <p className="card-text">{story.excerpt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedLinks.length > 0 && (
            <div>
              <span className="section-label" style={{ paddingLeft: 0, justifyContent: 'flex-start' }}>
                Continue Exploring Ladakh
              </span>
              <h3 style={{ marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                Related Layers & Collections
              </h3>
              <div className="feature-grid">
                {relatedLinks.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={getEntityHref(rel)}
                    style={{ textDecoration: 'none', display: 'block' }}
                  >
                    <div className="card" style={{ padding: 'var(--space-6)' }}>
                      <span className="card-label">{rel.tagline}</span>
                      <h4 className="card-title" style={{ marginBottom: '0.4rem' }}>
                        {rel.name}
                      </h4>
                      <p className="card-text" style={{ fontSize: 'var(--text-sm)' }}>
                        {rel.meaning}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 12: Enquiry / Discover Journeys CTA */}
      <section className="section-lg">
        <div className="container" style={{ maxWidth: '820px' }}>
          <BeyondKashirEnquiry
            contextTitle={`${entity.name} — ${entity.tagline}`}
            region="Ladakh"
            mode="bespoke"
          />
        </div>
      </section>
    </>
  )
}
