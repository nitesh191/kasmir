import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHero from '@/components/PageHero'
import RevealOnScroll from '@/components/RevealOnScroll'
import BeyondKashirEnquiry from '@/components/BeyondKashirEnquiry'
import LadakhSubNav from '@/components/LadakhSubNav'
import JsonLd from '@/components/JsonLd'
import {
  ladakhItineraries,
  ladakhCoreLayers,
  ladakhExperienceCollections,
  ladakhSpecialCollections,
  getLadakhItineraryBySlug,
} from '@/lib/ladakhData'
import { JOURNEY_STATUS } from '@/lib/beyondKashirData'

export function generateStaticParams() {
  return ladakhItineraries.map((it) => ({ slug: it.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const itinerary = getLadakhItineraryBySlug(slug)
  if (!itinerary) return { title: 'Ladakh Journey | Beyond Kashir' }
  return {
    title: itinerary.seo.title,
    description: itinerary.seo.description,
  }
}

export default async function LadakhItineraryDetailPage({ params }) {
  const { slug } = await params
  const it = getLadakhItineraryBySlug(slug)
  if (!it) notFound()

  const statusMeta = JOURNEY_STATUS[it.status] || JOURNEY_STATUS.active

  // Cross-linked Related Journeys (23)
  const related = ladakhItineraries
    .filter(
      (other) =>
        other.slug !== it.slug &&
        (other.primaryCategory === it.primaryCategory ||
          other.layerTags.some((t) => it.layerTags.includes(t)))
    )
    .slice(0, 3)

  const overnightLocations = Array.from(
    new Set(
      it.dayWise
        .map((d) => d.stay)
        .filter((s) => s && s.toLowerCase() !== 'departure')
    )
  )

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: it.title,
    description: it.narrative,
    itinerary: it.dayWise.map((d) => ({
      '@type': 'Action',
      name: `Day ${d.day}: ${d.title}`,
      description: `${d.altitude} | ${d.distance} | Stay: ${d.stay}`,
    })),
  }

  return (
    <>
      <JsonLd data={schema} />

      {/* 1, 2 & 3: Journey Name, Category & Intro */}
      <PageHero
        image={it.heroImage}
        label={`Ladakh · ${it.primaryCategory.toUpperCase()} JOURNEY · ${it.duration}`}
        title={it.title}
        subtitle={it.intro}
        breadcrumbs={[
          { label: 'Beyond Kashir', href: '/beyond-kashir' },
          { label: 'Ladakh', href: '/beyond-kashir/ladakh' },
          { label: 'Journeys', href: '/beyond-kashir/ladakh/journeys' },
          { label: it.title },
        ]}
      />

      <LadakhSubNav />

      <section className="section-lg">
        <div className="container">
          {/* Top Commercial Status & Cross-Tags Bar */}
          <div
            className="card"
            style={{
              padding: 'var(--space-6) var(--space-8)',
              marginBottom: 'var(--space-10)',
              border: '1px solid rgba(197, 165, 90, 0.28)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <span className="card-label" style={{ marginBottom: '0.35rem' }}>
                Connected Identity Tags
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    padding: '0.25rem 0.7rem',
                    borderRadius: '9999px',
                    background: 'rgba(197,165,90,0.18)',
                    color: 'var(--color-gold-light)',
                  }}
                >
                  Primary: {it.primaryCategory}
                </span>
                {it.layerTags.map((lSlug) => {
                  const l = ladakhCoreLayers.find((x) => x.slug === lSlug)
                  if (!l) return null
                  return (
                    <Link
                      key={l.slug}
                      href={`/beyond-kashir/ladakh/explore/${l.slug}`}
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.25rem 0.7rem',
                        borderRadius: '9999px',
                        border: '1px solid rgba(197, 165, 90, 0.35)',
                        color: 'var(--color-gold)',
                      }}
                    >
                      Layer: {l.name}
                    </Link>
                  )
                })}
                {it.experienceTags.map((eSlug) => {
                  const ex = ladakhExperienceCollections.find((x) => x.slug === eSlug)
                  if (!ex) return null
                  return (
                    <Link
                      key={ex.slug}
                      href={`/beyond-kashir/ladakh/experiences/${ex.slug}`}
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.25rem 0.7rem',
                        borderRadius: '9999px',
                        border: '1px solid rgba(255,255,255,0.18)',
                        color: 'var(--color-ivory-warm)',
                      }}
                    >
                      Experience: {ex.name}
                    </Link>
                  )
                })}
                {it.specialCollections.map((sSlug) => {
                  const sp = ladakhSpecialCollections.find((x) => x.slug === sSlug)
                  if (!sp) return null
                  return (
                    <Link
                      key={sp.slug}
                      href={`/beyond-kashir/ladakh/special/${sp.slug}`}
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.25rem 0.7rem',
                        borderRadius: '9999px',
                        border: '1px solid rgba(197, 165, 90, 0.4)',
                        color: 'var(--color-gold-light)',
                      }}
                    >
                      {sp.name}
                    </Link>
                  )
                })}
              </div>
            </div>

            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '0.35rem 0.9rem',
                borderRadius: '9999px',
                color: statusMeta.color,
                background: statusMeta.bg,
                border: `1px solid ${statusMeta.border}`,
              }}
            >
              {statusMeta.label}
            </span>
          </div>

          <div className="content-split">
            {/* LEFT COLUMN: 4. Narrative, 9-12. Day-wise + Distance + Altitude + Overnight, 16. Special Experiences, 17-18. Inclusions/Exclusions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' }}>
              {/* 4: Storytelling Narrative */}
              <RevealOnScroll>
                <div>
                  <span className="section-label" style={{ paddingLeft: 0, justifyContent: 'flex-start' }}>
                    Travel Narrative
                  </span>
                  <h2 style={{ marginTop: '0.65rem', marginBottom: '1rem' }}>
                    Why This Route Moves Slowly
                  </h2>
                  <div className="gold-divider gold-divider-left" />
                  <p style={{ marginTop: '1.25rem' }}>{it.narrative}</p>
                </div>
              </RevealOnScroll>

              {/* 16: Special Experiences */}
              <RevealOnScroll>
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                  <span className="card-label">Special Experiences</span>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.5rem' }}>
                    {it.specialExperiences.map((exp) => (
                      <li key={exp} style={{ color: 'var(--color-ivory-warm)', fontSize: 'var(--text-sm)', display: 'flex', gap: '0.6rem' }}>
                        <span style={{ color: 'var(--color-gold)' }}>&#10022;</span>
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>

              {/* 9, 10, 11, 12: Day-Wise Itinerary with Daily Distance, Daily Altitude Profile & Overnight Stays */}
              <RevealOnScroll>
                <div>
                  <span className="section-label" style={{ paddingLeft: 0, justifyContent: 'flex-start' }}>
                    Day-By-Day Blueprint &amp; Altitude Profile
                  </span>
                  <h2 style={{ marginTop: '0.65rem', marginBottom: '1.5rem' }}>
                    Detailed Itinerary
                  </h2>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {it.dayWise.map((d) => (
                      <div
                        key={d.day}
                        className="card"
                        style={{
                          padding: 'var(--space-6)',
                          borderLeft: '3px solid var(--color-gold)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <span style={{ color: 'var(--color-gold)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                            Day {String(d.day).padStart(2, '0')}
                          </span>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '0.72rem', color: 'var(--color-ivory-warm)', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                              Distance: {d.distance}
                            </span>
                            <span style={{ fontSize: '0.72rem', color: 'var(--color-gold-light)', background: 'rgba(197,165,90,0.1)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                              Altitude: {d.altitude}
                            </span>
                          </div>
                        </div>

                        <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: '0.5rem' }}>
                          {d.title}
                        </h3>
                        <p style={{ fontSize: 'var(--text-sm)', marginBottom: '0.6rem' }}>
                          {d.summary}
                        </p>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warm-gray)' }}>
                          <strong style={{ color: 'var(--color-ivory)' }}>Overnight Stay:</strong> {d.stay}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>

              {/* 17 & 18: Inclusions & Exclusions */}
              <div className="form-grid" style={{ gap: '1.25rem' }}>
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                  <span className="card-label">17 · Inclusions</span>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {it.inclusions.map((inc) => (
                      <li key={inc} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-warm-gray)' }}>
                        + {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card" style={{ padding: 'var(--space-6)' }}>
                  <span className="card-label">18 · Exclusions</span>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {it.exclusions.map((exc) => (
                      <li key={exc} style={{ fontSize: 'var(--text-sm)', color: 'var(--color-warm-gray)' }}>
                        &minus; {exc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: 5–8, 12–15, 19–22 Specifications + Acclimatisation + 24 Enquiry */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div className="card" style={{ padding: 'var(--space-8)', border: '1px solid rgba(197, 165, 90, 0.25)' }}>
                <span className="card-label">Journey Specifications (24-Point Standard)</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '1rem' }}>
                  {[
                    { label: 'Departure & Arrival Point', val: `${it.departurePoint} → ${it.arrivalPoint}` },
                    { label: 'Duration & Total Distance', val: `${it.duration} · ${it.totalDistance}` },
                    { label: 'Overnight Stay Locations', val: overnightLocations.join(' · ') },
                    { label: 'Accommodation Category', val: it.accommodationCategory },
                    { label: 'Meal Plan & Food Details', val: it.mealPlan },
                    { label: 'Transport & Support', val: it.transportDetails },
                    { label: 'Best Travel Season', val: it.bestSeason },
                    { label: 'Group Size', val: it.groupSize },
                    { label: 'Physical Difficulty / Level', val: it.difficulty },
                    { label: 'Additional Category Tags', val: [it.primaryCategory, ...it.additionalCategories].join(', ').toUpperCase() },
                  ].map((row) => (
                    <div key={row.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.65rem' }}>
                      <strong style={{ color: 'var(--color-gold-light)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block' }}>
                        {row.label}
                      </strong>
                      <p style={{ margin: '0.2rem 0 0', fontSize: 'var(--text-sm)' }}>{row.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 22: Important Travel Info — Acclimatisation, Medical & Emergency Precautions */}
              <div
                className="card"
                style={{
                  padding: 'var(--space-6)',
                  background: 'rgba(197, 165, 90, 0.06)',
                  border: '1px solid rgba(197, 165, 90, 0.35)',
                }}
              >
                <span className="card-label">22 · Important Travel, Altitude & Medical Information</span>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ivory-warm)', margin: 0, lineHeight: 1.7 }}>
                  {it.importantInfo}
                </p>
              </div>

              {/* 24: Enquiry / Booking CTA */}
              <BeyondKashirEnquiry
                contextTitle={it.title}
                region="Ladakh"
                journeySlug={it.slug}
                mode="journey"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 23: Related Journeys */}
      {related.length > 0 && (
        <section className="section-lg" style={{ background: 'var(--color-black-light)' }}>
          <div className="container">
            <span className="section-label" style={{ paddingLeft: 0, justifyContent: 'flex-start' }}>
              23 · Continue Discovering
            </span>
            <h2 style={{ marginTop: '0.5rem', marginBottom: '2rem' }}>
              Related Ladakh Journeys
            </h2>
            <div className="feature-grid">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/beyond-kashir/ladakh/journeys/${rel.slug}`}
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                >
                  <div className="card" style={{ padding: 'var(--space-6)', height: '100%' }}>
                    <span className="card-label">{rel.primaryCategory.toUpperCase()} &bull; {rel.duration}</span>
                    <h3 className="card-title" style={{ fontSize: 'var(--text-lg)' }}>
                      {rel.title}
                    </h3>
                    <p className="card-text">{rel.intro}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
