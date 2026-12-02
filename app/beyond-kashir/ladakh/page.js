import Link from 'next/link'
import PageHero from '@/components/PageHero'
import RevealOnScroll from '@/components/RevealOnScroll'
import SectionHeader from '@/components/SectionHeader'
import CTASection from '@/components/CTASection'
import LadakhSubNav from '@/components/LadakhSubNav'
import JsonLd from '@/components/JsonLd'
import {
  ladakhCoreLayers,
  ladakhExperienceCollections,
  ladakhSpecialCollections,
  ladakhJourneyCategories,
  ladakhItineraries,
  ladakhStories,
} from '@/lib/ladakhData'
import { JOURNEY_STATUS } from '@/lib/beyondKashirData'

export const metadata = {
  title: 'Discover Ladakh — Beyond Destinations | Kashir Wath',
  description:
    'Beyond Destinations. Into Cultures, Civilisations and Extraordinary Experiences. Explore Ladakh through Dharma, Virasat, Himpath, Prakriti, and Lokjeevan.',
}

export default function LadakhBlueprintLandingPage() {
  const featuredItineraries = ladakhItineraries.filter((i) => i.featured)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: 'Ladakh — Beyond Kashir',
    description: metadata.description,
    touristType: ['Buddhist Heritage', 'Trans-Himalayan Expeditions', 'Dark Sky Astronomy', 'Snow Leopard Conservation'],
  }

  return (
    <>
      <JsonLd data={schema} />

      <PageHero
        image="/images/winter.jpg"
        label="Beyond Kashir · Ladakh"
        title="Beyond Destinations."
        subtitle="Into Cultures, Civilisations and Extraordinary Experiences — Dharma, Virasat, Himpath, Prakriti & Living Ladakh."
        breadcrumbs={[
          { label: 'Beyond Kashir', href: '/beyond-kashir' },
          { label: 'Discover Ladakh' },
        ]}
      />

      <LadakhSubNav />

      {/* Brand Positioning Statement */}
      <section className="section-lg" style={{ background: 'var(--color-black-light)' }}>
        <div className="container-narrow">
          <RevealOnScroll>
            <div style={{ textAlign: 'center' }}>
              <span className="section-label">Brand Positioning</span>
              <h2 style={{ marginTop: '0.75rem', marginBottom: '1.5rem' }}>
                Ladakh Is Not a Checklist.{' '}
                <em style={{ color: 'var(--color-gold)' }}>It Is a World Unto Itself.</em>
              </h2>
              <div className="gold-divider" />
              <p style={{ margin: '1.75rem auto 1.25rem', maxWidth: '68ch' }}>
                Ladakh is not just a destination to be crossed off a Leh–Nubra–Pangong package. It
                is a living trans-Himalayan civilisation shaped by Buddhist monastic wisdom, Silk
                Route caravanserais, stark cold-desert ecology, dark skies, and resilient Changpa,
                Balti, and Ladakhi communities.
              </p>
              <p style={{ margin: '0 auto', maxWidth: '68ch' }}>
                We organise Ladakh across <strong>Five Core Layers</strong>,{' '}
                <strong>Four Experience Collections</strong>,{' '}
                <strong>Two Special Journey Formats</strong>, and{' '}
                <strong>Eight Commercial Journey Styles</strong> — unified by one central
                multi-tagged itinerary platform.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* PART 1: FIVE CORE LAYERS */}
      <section className="section-lg">
        <div className="container">
          <RevealOnScroll>
            <SectionHeader
              label="Part 1 · Five Core Layers"
              title="Five Identities of Ladakh"
              subtitle="Discover Ladakh through its spiritual horizons, royal & Silk Route legacy, Himalayan frontier, delicate wilderness, and living communities."
            />
          </RevealOnScroll>

          <div className="feature-grid" style={{ marginTop: '3rem' }}>
            {ladakhCoreLayers.map((layer, idx) => (
              <RevealOnScroll key={layer.slug} delay={(idx % 2) + 1}>
                <Link
                  href={`/beyond-kashir/ladakh/explore/${layer.slug}`}
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                >
                  <div className="layer-card" style={{ minHeight: '420px', height: '100%' }}>
                    <div className="layer-card-bg">
                      <img src={layer.heroImage} alt={`${layer.name} — ${layer.tagline}`} loading="lazy" />
                    </div>
                    <div className="layer-card-overlay" />
                    <div className="layer-card-content">
                      <span className="layer-card-number">Layer {layer.number}</span>
                      <h3 className="layer-card-name">{layer.name}</h3>
                      <p className="layer-card-sub">{layer.tagline}</p>
                      <p className="layer-card-desc">{layer.represents}</p>
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: '1rem',
                          color: 'var(--color-gold)',
                          fontSize: 'var(--text-sm)',
                          fontWeight: 500,
                        }}
                      >
                        Explore {layer.name} →
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* PART 2: FOUR EXPERIENCE COLLECTIONS */}
      <section className="section-lg" style={{ background: 'var(--color-black-light)' }}>
        <div className="container">
          <RevealOnScroll>
            <SectionHeader
              label="Part 2 · Four Experience Collections"
              title="How You Experience Ladakh"
              subtitle="Focuses on human interactions, family hearths, seasonal transformations, and cosmic Bortle-1 dark skies."
            />
          </RevealOnScroll>

          <div className="feature-grid" style={{ marginTop: '3rem' }}>
            {ladakhExperienceCollections.map((exp, i) => (
              <RevealOnScroll key={exp.slug} delay={(i % 2) + 1}>
                <Link
                  href={`/beyond-kashir/ladakh/experiences/${exp.slug}`}
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                >
                  <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div className="card-image">
                      <img src={exp.heroImage} alt={exp.name} loading="lazy" />
                    </div>
                    <div className="card-content" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span className="card-label">
                        Experience {exp.number} &bull; {exp.tagline}
                      </span>
                      <h3 className="card-title" style={{ fontSize: 'var(--text-2xl)' }}>
                        {exp.name}
                      </h3>
                      <p className="card-text" style={{ flex: 1 }}>
                        {exp.meaning} {exp.represents}
                      </p>
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: '1.25rem',
                          color: 'var(--color-gold)',
                          fontSize: 'var(--text-sm)',
                          fontWeight: 500,
                        }}
                      >
                        Enter {exp.name} →
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* PART 3: TWO SPECIAL JOURNEY COLLECTIONS */}
      <section className="section-lg">
        <div className="container">
          <RevealOnScroll>
            <SectionHeader
              label="Part 3 · Special Journey Collections"
              title="Distinctive Travel Formats"
              subtitle="Overland Himalayan road craft and tightly limited flagship expeditions uniting Ladakh’s wildest horizons."
            />
          </RevealOnScroll>

          <div
            className="feature-grid"
            style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', marginTop: '3rem' }}
          >
            {ladakhSpecialCollections.map((sp, i) => (
              <RevealOnScroll key={sp.slug} delay={i + 1}>
                <Link
                  href={`/beyond-kashir/ladakh/special/${sp.slug}`}
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                >
                  <div
                    className="card"
                    style={{
                      padding: 'var(--space-8)',
                      height: '100%',
                      border: '1px solid rgba(197, 165, 90, 0.28)',
                    }}
                  >
                    <span className="card-label">
                      Special Collection {sp.number}
                    </span>
                    <h3 className="card-title" style={{ fontSize: 'var(--text-2xl)' }}>
                      {sp.name}
                    </h3>
                    <p style={{ color: 'var(--color-gold-light)', fontStyle: 'italic', marginBottom: '0.85rem' }}>
                      {sp.tagline}
                    </p>
                    <p className="card-text">{sp.represents}</p>
                    <span
                      style={{
                        display: 'inline-block',
                        marginTop: '1.25rem',
                        color: 'var(--color-gold)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 600,
                      }}
                    >
                      Explore {sp.name} →
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* PART 4: COMMERCIAL JOURNEY SECTION + FEATURED ITINERARIES */}
      <section className="section-lg" style={{ background: 'var(--color-black-light)' }}>
        <div className="container">
          <RevealOnScroll>
            <SectionHeader
              label="Part 4 · Commercial Journeys"
              title="Find Your Way Into Ladakh"
              subtitle="Eight curated travel styles linked to one central itinerary database — zero duplicated packages, full acclimatisation transparency."
              cta="Browse All Ladakh Journeys"
              ctaHref="/beyond-kashir/ladakh/journeys"
            />
          </RevealOnScroll>

          {/* 8 Commercial Categories Pills Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginTop: '2.5rem',
              marginBottom: '3.5rem',
            }}
          >
            {ladakhJourneyCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/beyond-kashir/ladakh/journeys?category=${cat.slug}`}
                style={{ textDecoration: 'none' }}
              >
                <div className="card" style={{ padding: '1.25rem', height: '100%' }}>
                  <span className="card-label" style={{ marginBottom: '0.35rem' }}>
                    {cat.number}
                  </span>
                  <h4 style={{ fontSize: 'var(--text-lg)', marginBottom: '0.35rem' }}>
                    {cat.name}
                  </h4>
                  <p style={{ fontSize: 'var(--text-xs)', margin: 0 }}>{cat.tagline}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Featured Flagship Itineraries */}
          <div className="feature-grid">
            {featuredItineraries.map((it) => {
              const st = JOURNEY_STATUS[it.status] || JOURNEY_STATUS.active
              return (
                <Link
                  key={it.slug}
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
                            color: st.color,
                            background: st.bg,
                            border: `1px solid ${st.border}`,
                          }}
                        >
                          {st.label}
                        </span>
                      </div>
                      <h3 className="card-title" style={{ fontSize: 'var(--text-xl)' }}>
                        {it.title}
                      </h3>
                      <p className="card-text" style={{ flex: 1 }}>
                        {it.intro}
                      </p>
                      <span style={{ display: 'inline-block', marginTop: '1rem', color: 'var(--color-gold)', fontSize: 'var(--text-sm)', fontWeight: 500 }}>
                        View Full 24-Point Itinerary →
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ladakh Journal Stories */}
      <section className="section-lg">
        <div className="container">
          <RevealOnScroll>
            <SectionHeader
              label="Editorial Writing"
              title="Stories From Ladakh"
              cta="Visit Kashir Journal"
              ctaHref="/journal"
            />
          </RevealOnScroll>
          <div className="feature-grid" style={{ marginTop: '2.5rem' }}>
            {ladakhStories.map((st) => (
              <Link key={st.slug} href="/journal" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div className="card" style={{ padding: 'var(--space-6)', height: '100%' }}>
                  <span className="card-label">{st.category} &bull; {st.readTime}</span>
                  <h3 className="card-title" style={{ fontSize: 'var(--text-lg)' }}>
                    {st.title}
                  </h3>
                  <p className="card-text">{st.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        label="Beyond Destinations"
        title="Ready to Journey Deep Into Ladakh?"
        subtitle="Craft a private, acclimatised Ladakh journey shaped around monasteries, dark skies, or distant passes."
        primaryCta="Plan Your Ladakh Journey"
        primaryHref="/plan-your-journey?region=Ladakh"
      />
    </>
  )
}
