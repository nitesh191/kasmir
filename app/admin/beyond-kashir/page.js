'use client'

import { useState } from 'react'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import {
  beyondDestinations as initialDestinations,
  beyondJourneys as initialJourneys,
  jammuLayers,
  jammuCollections,
  JOURNEY_STATUS,
} from '@/lib/beyondKashirData'
import {
  ladakhCoreLayers as initialLadakhLayers,
  ladakhExperienceCollections as initialLadakhExperiences,
  ladakhSpecialCollections as initialLadakhSpecial,
  ladakhItineraries as initialLadakhItineraries,
  ladakhJourneyCategories,
  ladakhStories as initialLadakhStories,
} from '@/lib/ladakhData'

const STORAGE_KEY = 'kashir_wath_beyond_cms_v2'

function loadInitialCms() {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) return JSON.parse(saved)
    } catch {
      // fallback
    }
  }
  return {
    destinations: initialDestinations,
    journeys: initialJourneys,
    ladakhLayers: initialLadakhLayers,
    ladakhExperiences: initialLadakhExperiences,
    ladakhSpecials: initialLadakhSpecial,
    ladakhItineraries: initialLadakhItineraries,
    ladakhStories: initialLadakhStories,
  }
}

export default function BeyondKashirCmsPage() {
  const [cms, setCms] = useState(loadInitialCms)
  const [activeTab, setActiveTab] = useState('ladakh_itineraries')
  const [notice, setNotice] = useState('')

  // Jammu Forms
  const [newDest, setNewDest] = useState({
    name: '',
    slug: '',
    region: 'jammu',
    primaryLayer: 'devpath',
    subtitle: '',
    bestSeason: '',
    background: '',
    seoTitle: '',
  })
  const [newJourney, setNewJourney] = useState({
    title: '',
    slug: '',
    region: 'jammu',
    status: 'upcoming',
    duration: '',
    route: '',
    bestSeason: '',
    overview: '',
  })

  // Ladakh Forms
  const [newLadakhPillar, setNewLadakhPillar] = useState({
    kind: 'layer',
    name: '',
    slug: '',
    tagline: '',
    meaning: '',
    bestTime: '',
    seoTitle: '',
  })

  const [newLadakhItinerary, setNewLadakhItinerary] = useState({
    title: '',
    slug: '',
    primaryCategory: 'cultural',
    additionalCategories: ['slow'],
    layerTags: ['dharma'],
    experienceTags: ['lok'],
    specialCollections: [],
    seasonVisibility: ['Summer', 'Autumn'],
    duration: '6 Days / 5 Nights',
    status: 'active',
    featured: false,
    intro: '',
  })

  const persist = (next) => {
    setCms(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setNotice('Saved changes to Beyond Kashir & Ladakh CMS store.')
    } catch {
      setNotice('Updated in memory.')
    }
  }

  const toggleMultiTag = (field, value) => {
    setNewLadakhItinerary((prev) => {
      const exists = prev[field].includes(value)
      return {
        ...prev,
        [field]: exists ? prev[field].filter((x) => x !== value) : [...prev[field], value],
      }
    })
  }

  const handleAddLadakhItinerary = (e) => {
    e.preventDefault()
    const slug =
      newLadakhItinerary.slug.trim() ||
      newLadakhItinerary.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const record = {
      slug,
      title: newLadakhItinerary.title,
      status: newLadakhItinerary.status,
      featured: newLadakhItinerary.featured,
      primaryCategory: newLadakhItinerary.primaryCategory,
      additionalCategories: newLadakhItinerary.additionalCategories,
      layerTags: newLadakhItinerary.layerTags,
      experienceTags: newLadakhItinerary.experienceTags,
      specialCollections: newLadakhItinerary.specialCollections,
      seasonVisibility: newLadakhItinerary.seasonVisibility,
      heroImage: '/images/winter.jpg',
      intro: newLadakhItinerary.intro,
      narrative: newLadakhItinerary.intro,
      departurePoint: 'Leh Airport (IXL)',
      arrivalPoint: 'Leh (IXL)',
      duration: newLadakhItinerary.duration,
      totalDistance: 'Custom overland route',
      accommodationCategory: 'Boutique Heritage & Selected Camps',
      mealPlan: 'Breakfast & Dinner',
      transportDetails: 'Private SUV with medical oxygen support',
      specialExperiences: ['Curated cultural & Himalayan exploration'],
      bestSeason: newLadakhItinerary.seasonVisibility.join(', '),
      groupSize: 'Private (2–6 guests)',
      difficulty: 'Moderate',
      importantInfo: 'Includes acclimatisation pacing & oxygen readiness.',
      inclusions: ['Selected accommodation, private SUV & permits'],
      exclusions: ['Airfare & personal travel insurance'],
      dayWise: [],
      seo: {
        title: `${newLadakhItinerary.title} | Ladakh Beyond Kashir`,
        description: newLadakhItinerary.intro,
      },
    }
    persist({ ...cms, ladakhItineraries: [record, ...cms.ladakhItineraries] })
    setNewLadakhItinerary({
      title: '',
      slug: '',
      primaryCategory: 'cultural',
      additionalCategories: ['slow'],
      layerTags: ['dharma'],
      experienceTags: ['lok'],
      specialCollections: [],
      seasonVisibility: ['Summer', 'Autumn'],
      duration: '6 Days / 5 Nights',
      status: 'active',
      featured: false,
      intro: '',
    })
  }

  const handleAddLadakhPillar = (e) => {
    e.preventDefault()
    const slug =
      newLadakhPillar.slug.trim() ||
      newLadakhPillar.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const item = {
      slug,
      kind: newLadakhPillar.kind,
      number: 'NEW',
      name: newLadakhPillar.name,
      tagline: newLadakhPillar.tagline,
      meaning: newLadakhPillar.meaning,
      heroImage: '/images/winter.jpg',
      represents: newLadakhPillar.meaning,
      intro: [newLadakhPillar.meaning],
      discoverList: ['Custom curated experiences'],
      keyDestinations: ['Ladakh'],
      bestTime: newLadakhPillar.bestTime || 'May — October',
      relatedCollections: [],
      seo: {
        title: newLadakhPillar.seoTitle || `${newLadakhPillar.name} | Ladakh`,
        description: newLadakhPillar.meaning,
      },
    }

    if (newLadakhPillar.kind === 'layer') {
      persist({ ...cms, ladakhLayers: [...cms.ladakhLayers, item] })
    } else if (newLadakhPillar.kind === 'experience') {
      persist({ ...cms, ladakhExperiences: [...cms.ladakhExperiences, item] })
    } else {
      persist({ ...cms, ladakhSpecials: [...cms.ladakhSpecials, item] })
    }
    setNewLadakhPillar({
      kind: 'layer',
      name: '',
      slug: '',
      tagline: '',
      meaning: '',
      bestTime: '',
      seoTitle: '',
    })
  }

  const toggleLadakhFeatured = (slug) => {
    persist({
      ...cms,
      ladakhItineraries: cms.ladakhItineraries.map((it) =>
        it.slug === slug ? { ...it, featured: !it.featured } : it
      ),
    })
  }

  const updateLadakhItineraryStatus = (slug, status) => {
    persist({
      ...cms,
      ladakhItineraries: cms.ladakhItineraries.map((it) =>
        it.slug === slug ? { ...it, status } : it
      ),
    })
  }

  const deleteLadakhItinerary = (slug) => {
    persist({
      ...cms,
      ladakhItineraries: cms.ladakhItineraries.filter((it) => it.slug !== slug),
    })
  }

  const updateJourneyStatus = (slug, status) => {
    persist({
      ...cms,
      journeys: cms.journeys.map((j) => (j.slug === slug ? { ...j, status } : j)),
    })
  }

  const deleteJourney = (slug) => {
    persist({
      ...cms,
      journeys: cms.journeys.filter((j) => j.slug !== slug),
    })
  }

  const deleteDestination = (slug) => {
    persist({
      ...cms,
      destinations: cms.destinations.filter((d) => d.slug !== slug),
    })
  }

  const handleAddDestination = (e) => {
    e.preventDefault()
    const slug =
      newDest.slug.trim() ||
      newDest.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const item = {
      slug,
      region: newDest.region,
      name: newDest.name,
      primaryLayer: newDest.primaryLayer,
      collections: [],
      subtitle: newDest.subtitle,
      heroImage: '/images/discover.jpg',
      bestSeason: newDest.bestSeason || 'October — March',
      background: newDest.background,
      significance: newDest.background,
      highlights: ['Curated local exploration'],
      practicalNotes: 'Arranged upon consultation.',
      linkedJourneySlugs: [],
      seoTitle: newDest.seoTitle || `${newDest.name} — Beyond Kashir`,
    }
    persist({ ...cms, destinations: [item, ...cms.destinations] })
    setNewDest({
      name: '',
      slug: '',
      region: 'jammu',
      primaryLayer: 'devpath',
      subtitle: '',
      bestSeason: '',
      background: '',
      seoTitle: '',
    })
  }

  const handleAddJourney = (e) => {
    e.preventDefault()
    const slug =
      newJourney.slug.trim() ||
      newJourney.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const item = {
      slug,
      region: newJourney.region,
      status: newJourney.status,
      layerBadges: [newJourney.region === 'ladakh' ? 'Ladakh' : 'Jammu'],
      title: newJourney.title,
      subtitle: newJourney.route,
      duration: newJourney.duration || '4 Days / 3 Nights',
      route: newJourney.route,
      heroImage: '/images/hero.jpg',
      bestSeason: newJourney.bestSeason || 'October — March',
      accommodation: 'Curated boutique stays',
      transport: 'Private SUV',
      groupOption: 'Private or Small Group',
      overview: newJourney.overview,
      highlights: ['Curated regional experiences'],
      inclusions: ['Selected accommodation and private transport'],
      exclusions: ['Flights / rail fares'],
      authorisationNote: 'Subject to seasonal conditions & official permissions.',
    }
    persist({ ...cms, journeys: [item, ...cms.journeys] })
    setNewJourney({
      title: '',
      slug: '',
      region: 'jammu',
      status: 'upcoming',
      duration: '',
      route: '',
      bestSeason: '',
      overview: '',
    })
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'kashir-wath-beyond-cms-export.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setCms({
      destinations: initialDestinations,
      journeys: initialJourneys,
      ladakhLayers: initialLadakhLayers,
      ladakhExperiences: initialLadakhExperiences,
      ladakhSpecials: initialLadakhSpecial,
      ladakhItineraries: initialLadakhItineraries,
      ladakhStories: initialLadakhStories,
    })
    setNotice('Reset to default Beyond Kashir & Ladakh content.')
  }

  return (
    <>
      <PageHero
        image="/images/discover.jpg"
        label="Owner CMS Studio"
        title="Beyond Kashir & Ladakh CMS"
        subtitle="Manage Jammu & Ladakh layers, experiences, special collections, central multi-tagged itineraries, featured flags, and SEO metadata."
        breadcrumbs={[
          { label: 'Beyond Kashir', href: '/beyond-kashir' },
          { label: 'CMS Studio' },
        ]}
        compact
      />

      <section className="section-lg">
        <div className="container">
          {/* Toolbar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '2rem',
              paddingBottom: '1.25rem',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[
                { key: 'ladakh_itineraries', label: `Ladakh Itineraries (${cms.ladakhItineraries.length})` },
                {
                  key: 'ladakh_architecture',
                  label: `Ladakh Layers & Collections (${cms.ladakhLayers.length + cms.ladakhExperiences.length + cms.ladakhSpecials.length})`,
                },
                { key: 'journeys', label: `Jammu Journeys (${cms.journeys.length})` },
                { key: 'destinations', label: `Jammu Destinations (${cms.destinations.length})` },
                { key: 'layers', label: `Jammu Layers (${jammuLayers.length + jammuCollections.length})` },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className={`btn btn-sm ${activeTab === t.key ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleExportJson}>
                Export JSON
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                Reset Defaults
              </button>
            </div>
          </div>

          {notice && (
            <div
              style={{
                marginBottom: '1.5rem',
                padding: '0.75rem 1rem',
                background: 'rgba(197, 165, 90, 0.1)',
                border: '1px solid rgba(197, 165, 90, 0.35)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--color-gold-light)',
                fontSize: 'var(--text-sm)',
              }}
            >
              {notice}
            </div>
          )}

          {/* TAB 1: LADAKH MULTI-TAGGED ITINERARIES */}
          {activeTab === 'ladakh_itineraries' && (
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div className="card" style={{ padding: 'var(--space-6)' }}>
                <h3 className="card-title" style={{ marginBottom: '0.5rem' }}>
                  Central Ladakh Itinerary Database (Part 6 & Part 9)
                </h3>
                <p style={{ fontSize: 'var(--text-xs)', marginBottom: '1.5rem' }}>
                  Single canonical itinerary records tagged across multiple Categories, Core Layers, Experiences & Special Collections.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cms.ladakhItineraries.map((it) => {
                    const meta = JOURNEY_STATUS[it.status] || JOURNEY_STATUS.active
                    return (
                      <div
                        key={it.slug}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '1rem',
                          padding: '1rem',
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          borderRadius: 'var(--radius-md)',
                        }}
                      >
                        <div style={{ maxWidth: '620px' }}>
                          <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Primary: {it.primaryCategory} &bull; {it.duration} &bull; Seasons: {it.seasonVisibility.join(', ')}
                          </span>
                          <h4 style={{ margin: '0.25rem 0', fontSize: 'var(--text-lg)' }}>
                            {it.title}{' '}
                            {it.featured && (
                              <span style={{ fontSize: '0.68rem', color: '#0A0A0A', background: 'var(--color-gold)', padding: '2px 7px', borderRadius: '9999px', marginLeft: '0.4rem' }}>
                                FEATURED
                              </span>
                            )}
                          </h4>
                          <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: meta.color }}>
                            Layers: [{it.layerTags.join(', ')}] &bull; Experiences: [{it.experienceTags.join(', ')}]
                          </p>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            onClick={() => toggleLadakhFeatured(it.slug)}
                            className={`btn btn-sm ${it.featured ? 'btn-primary' : 'btn-outline'}`}
                          >
                            {it.featured ? 'Featured ★' : 'Set Featured'}
                          </button>
                          <select
                            aria-label={`Status for ${it.title}`}
                            value={it.status}
                            onChange={(e) => updateLadakhItineraryStatus(it.slug, e.target.value)}
                            className="form-select"
                            style={{ width: 'auto', padding: '0.4rem 0.75rem', fontSize: 'var(--text-xs)' }}
                          >
                            <option value="active">Active</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="enquiry_only">Enquiry Only</option>
                            <option value="unavailable">Temporarily Unavailable</option>
                          </select>
                          <Link
                            href={`/beyond-kashir/ladakh/journeys/${it.slug}`}
                            className="btn btn-outline btn-sm"
                          >
                            View
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteLadakhItinerary(it.slug)}
                            className="btn btn-ghost btn-sm"
                            style={{ color: '#e57373' }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Add Multi-Tagged Ladakh Itinerary */}
              <form onSubmit={handleAddLadakhItinerary} className="card" style={{ padding: 'var(--space-6)', display: 'grid', gap: '1rem' }}>
                <h3 className="card-title">Add New Multi-Tagged Ladakh Itinerary</h3>
                <div className="form-grid">
                  <input
                    required
                    className="form-input"
                    placeholder="Itinerary Name *"
                    value={newLadakhItinerary.title}
                    onChange={(e) => setNewLadakhItinerary({ ...newLadakhItinerary, title: e.target.value })}
                  />
                  <input
                    className="form-input"
                    placeholder="Editable SEO URL Slug (auto if blank)"
                    value={newLadakhItinerary.slug}
                    onChange={(e) => setNewLadakhItinerary({ ...newLadakhItinerary, slug: e.target.value })}
                  />
                </div>
                <div className="form-grid">
                  <select
                    className="form-select"
                    value={newLadakhItinerary.primaryCategory}
                    onChange={(e) => setNewLadakhItinerary({ ...newLadakhItinerary, primaryCategory: e.target.value })}
                  >
                    {ladakhJourneyCategories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        Primary Category: {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    className="form-input"
                    placeholder="Duration (e.g. 7 Days / 6 Nights)"
                    value={newLadakhItinerary.duration}
                    onChange={(e) => setNewLadakhItinerary({ ...newLadakhItinerary, duration: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  <div>
                    <span className="form-label">Associate Core Layers:</span>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                      {cms.ladakhLayers.map((l) => (
                        <button
                          key={l.slug}
                          type="button"
                          onClick={() => toggleMultiTag('layerTags', l.slug)}
                          className={`btn btn-sm ${newLadakhItinerary.layerTags.includes(l.slug) ? 'btn-primary' : 'btn-outline'}`}
                        >
                          {l.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="form-label">Associate Experience Collections:</span>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                      {cms.ladakhExperiences.map((ex) => (
                        <button
                          key={ex.slug}
                          type="button"
                          onClick={() => toggleMultiTag('experienceTags', ex.slug)}
                          className={`btn btn-sm ${newLadakhItinerary.experienceTags.includes(ex.slug) ? 'btn-primary' : 'btn-outline'}`}
                        >
                          {ex.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <textarea
                  required
                  className="form-textarea"
                  placeholder="Storytelling intro / narrative..."
                  value={newLadakhItinerary.intro}
                  onChange={(e) => setNewLadakhItinerary({ ...newLadakhItinerary, intro: e.target.value })}
                />
                <div>
                  <button type="submit" className="btn btn-primary">
                    Publish Central Itinerary Record
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: LADAKH EXTENSIBLE ARCHITECTURE (LAYERS / EXPERIENCES / SPECIALS) */}
          {activeTab === 'ladakh_architecture' && (
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div className="feature-grid">
                {[...cms.ladakhLayers, ...cms.ladakhExperiences, ...cms.ladakhSpecials].map((item) => {
                  const href =
                    item.kind === 'layer'
                      ? `/beyond-kashir/ladakh/explore/${item.slug}`
                      : item.kind === 'experience'
                      ? `/beyond-kashir/ladakh/experiences/${item.slug}`
                      : `/beyond-kashir/ladakh/special/${item.slug}`
                  return (
                    <div key={`${item.kind}-${item.slug}`} className="card" style={{ padding: 'var(--space-6)' }}>
                      <span className="card-label">
                        {item.kind.toUpperCase()} &bull; {item.tagline}
                      </span>
                      <h3 className="card-title">{item.name}</h3>
                      <p className="card-text" style={{ marginBottom: '1rem' }}>
                        {item.meaning}
                      </p>
                      <Link href={href} className="btn btn-outline btn-sm">
                        View Landing Page →
                      </Link>
                    </div>
                  )
                })}
              </div>

              <form onSubmit={handleAddLadakhPillar} className="card" style={{ padding: 'var(--space-6)', display: 'grid', gap: '1rem' }}>
                <h3 className="card-title">Add New Ladakh Layer, Experience, or Special Collection</h3>
                <div className="form-grid">
                  <select
                    className="form-select"
                    value={newLadakhPillar.kind}
                    onChange={(e) => setNewLadakhPillar({ ...newLadakhPillar, kind: e.target.value })}
                  >
                    <option value="layer">Core Layer</option>
                    <option value="experience">Experience Collection</option>
                    <option value="special">Special Journey Collection</option>
                  </select>
                  <input
                    required
                    className="form-input"
                    placeholder="Category Name *"
                    value={newLadakhPillar.name}
                    onChange={(e) => setNewLadakhPillar({ ...newLadakhPillar, name: e.target.value })}
                  />
                </div>
                <div className="form-grid">
                  <input
                    required
                    className="form-input"
                    placeholder="Tagline (e.g. Sacred Horizons) *"
                    value={newLadakhPillar.tagline}
                    onChange={(e) => setNewLadakhPillar({ ...newLadakhPillar, tagline: e.target.value })}
                  />
                  <input
                    className="form-input"
                    placeholder="Editable SEO Slug (auto if blank)"
                    value={newLadakhPillar.slug}
                    onChange={(e) => setNewLadakhPillar({ ...newLadakhPillar, slug: e.target.value })}
                  />
                </div>
                <textarea
                  required
                  className="form-textarea"
                  placeholder="Meaning & Editorial Introduction..."
                  value={newLadakhPillar.meaning}
                  onChange={(e) => setNewLadakhPillar({ ...newLadakhPillar, meaning: e.target.value })}
                />
                <div>
                  <button type="submit" className="btn btn-primary">
                    Add Ladakh Category
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: JAMMU JOURNEYS */}
          {activeTab === 'journeys' && (
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div className="card" style={{ padding: 'var(--space-6)' }}>
                <h3 className="card-title" style={{ marginBottom: '1rem' }}>
                  Jammu Journey Status Control
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cms.journeys.map((j) => {
                    const meta = JOURNEY_STATUS[j.status] || JOURNEY_STATUS.enquiry_only
                    return (
                      <div
                        key={j.slug}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '1rem',
                          padding: '1rem',
                          background: 'rgba(255,255,255,0.02)',
                          border: '1px solid rgba(255,255,255,0.07)',
                          borderRadius: 'var(--radius-md)',
                        }}
                      >
                        <div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {j.region} &bull; {j.duration} &bull; /{j.slug}
                          </span>
                          <h4 style={{ margin: '0.2rem 0', fontSize: 'var(--text-lg)' }}>{j.title}</h4>
                          <span style={{ fontSize: 'var(--text-xs)', color: meta.color }}>
                            {meta.label}
                          </span>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                          <select
                            aria-label={`Status for ${j.title}`}
                            value={j.status}
                            onChange={(e) => updateJourneyStatus(j.slug, e.target.value)}
                            className="form-select"
                            style={{ width: 'auto', padding: '0.4rem 0.75rem', fontSize: 'var(--text-xs)' }}
                          >
                            <option value="active">Active</option>
                            <option value="upcoming">Upcoming</option>
                            <option value="enquiry_only">Enquiry Only</option>
                            <option value="unavailable">Temporarily Unavailable</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteJourney(j.slug)}
                            className="btn btn-ghost btn-sm"
                            style={{ color: '#e57373' }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <form onSubmit={handleAddJourney} className="card" style={{ padding: 'var(--space-6)', display: 'grid', gap: '1rem' }}>
                <h3 className="card-title">Add New Beyond Kashir Journey</h3>
                <div className="form-grid">
                  <input
                    required
                    className="form-input"
                    placeholder="Journey Title *"
                    value={newJourney.title}
                    onChange={(e) => setNewJourney({ ...newJourney, title: e.target.value })}
                  />
                  <input
                    className="form-input"
                    placeholder="Editable URL Slug (auto if blank)"
                    value={newJourney.slug}
                    onChange={(e) => setNewJourney({ ...newJourney, slug: e.target.value })}
                  />
                </div>
                <div className="form-grid">
                  <select
                    className="form-select"
                    value={newJourney.region}
                    onChange={(e) => setNewJourney({ ...newJourney, region: e.target.value })}
                  >
                    <option value="jammu">Jammu</option>
                    <option value="ladakh">Ladakh</option>
                  </select>
                  <select
                    className="form-select"
                    value={newJourney.status}
                    onChange={(e) => setNewJourney({ ...newJourney, status: e.target.value })}
                  >
                    <option value="active">Active</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="enquiry_only">Enquiry Only</option>
                    <option value="unavailable">Temporarily Unavailable</option>
                  </select>
                </div>
                <div className="form-grid">
                  <input
                    className="form-input"
                    placeholder="Duration (e.g. 4 Days / 3 Nights)"
                    value={newJourney.duration}
                    onChange={(e) => setNewJourney({ ...newJourney, duration: e.target.value })}
                  />
                  <input
                    className="form-input"
                    placeholder="Route (e.g. Jammu · Bhaderwah · Jai)"
                    value={newJourney.route}
                    onChange={(e) => setNewJourney({ ...newJourney, route: e.target.value })}
                  />
                </div>
                <textarea
                  className="form-textarea"
                  placeholder="Journey overview & highlights..."
                  value={newJourney.overview}
                  onChange={(e) => setNewJourney({ ...newJourney, overview: e.target.value })}
                />
                <div>
                  <button type="submit" className="btn btn-primary">
                    Create Journey
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: JAMMU DESTINATIONS */}
          {activeTab === 'destinations' && (
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div className="card" style={{ padding: 'var(--space-6)' }}>
                <h3 className="card-title" style={{ marginBottom: '1rem' }}>
                  Canonical Jammu Destinations
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cms.destinations.map((d) => (
                    <div
                      key={d.slug}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        padding: '0.85rem 1rem',
                        border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {d.region} &bull; {d.primaryLayer} &bull; /{d.slug}
                        </span>
                        <h4 style={{ margin: '0.15rem 0', fontSize: 'var(--text-base)' }}>{d.name}</h4>
                        <p style={{ margin: 0, fontSize: 'var(--text-xs)' }}>{d.bestSeason}</p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link href={`/beyond-kashir/destinations/${d.slug}`} className="btn btn-outline btn-sm">
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => deleteDestination(d.slug)}
                          className="btn btn-ghost btn-sm"
                          style={{ color: '#e57373' }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={handleAddDestination} className="card" style={{ padding: 'var(--space-6)', display: 'grid', gap: '1rem' }}>
                <h3 className="card-title">Add Regional Destination</h3>
                <div className="form-grid">
                  <input
                    required
                    className="form-input"
                    placeholder="Destination Name *"
                    value={newDest.name}
                    onChange={(e) => setNewDest({ ...newDest, name: e.target.value })}
                  />
                  <input
                    className="form-input"
                    placeholder="SEO URL Slug (auto if blank)"
                    value={newDest.slug}
                    onChange={(e) => setNewDest({ ...newDest, slug: e.target.value })}
                  />
                </div>
                <div className="form-grid">
                  <select
                    className="form-select"
                    value={newDest.primaryLayer}
                    onChange={(e) => setNewDest({ ...newDest, primaryLayer: e.target.value })}
                  >
                    {jammuLayers.map((l) => (
                      <option key={l.slug} value={l.slug}>
                        Layer: {l.name}
                      </option>
                    ))}
                  </select>
                  <input
                    className="form-input"
                    placeholder="Best Season (e.g. May — October)"
                    value={newDest.bestSeason}
                    onChange={(e) => setNewDest({ ...newDest, bestSeason: e.target.value })}
                  />
                </div>
                <input
                  className="form-input"
                  placeholder="SEO Meta Title"
                  value={newDest.seoTitle}
                  onChange={(e) => setNewDest({ ...newDest, seoTitle: e.target.value })}
                />
                <textarea
                  className="form-textarea"
                  placeholder="Historical background & cultural significance..."
                  value={newDest.background}
                  onChange={(e) => setNewDest({ ...newDest, background: e.target.value })}
                />
                <div>
                  <button type="submit" className="btn btn-primary">
                    Add Destination
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 5: JAMMU LAYERS */}
          {activeTab === 'layers' && (
            <div className="feature-grid">
              {[...jammuLayers, ...jammuCollections].map((item) => (
                <div key={item.slug} className="card" style={{ padding: 'var(--space-6)' }}>
                  <span className="card-label">
                    {item.number} · {item.type.replace('_', ' ')}
                  </span>
                  <h3 className="card-title">{item.name}</h3>
                  <p className="card-text" style={{ marginBottom: '1rem' }}>
                    {item.seo.description}
                  </p>
                  <Link href={`/beyond-kashir/jammu/${item.slug}`} className="btn btn-outline btn-sm">
                    Open Layer Page →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
