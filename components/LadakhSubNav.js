'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ladakhCoreLayers,
  ladakhExperienceCollections,
  ladakhSpecialCollections,
  ladakhJourneyCategories,
} from '@/lib/ladakhData'

export default function LadakhSubNav() {
  const pathname = usePathname()

  const isActive = (href) => {
    if (href === '/beyond-kashir/ladakh') return pathname === href
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <div
      style={{
        background: 'rgba(14, 14, 14, 0.96)',
        borderTop: '1px solid rgba(197, 165, 90, 0.14)',
        borderBottom: '1px solid rgba(197, 165, 90, 0.18)',
        position: 'sticky',
        top: '72px',
        zIndex: 90,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <div className="container" style={{ padding: '0.65rem var(--space-6)' }}>
        <nav
          aria-label="Ladakh Brand Architecture Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <Link
              href="/beyond-kashir/ladakh"
              className={`ladakh-pill ${pathname === '/beyond-kashir/ladakh' ? 'active' : ''}`}
            >
              Ladakh Overview
            </Link>

            <div className="ladakh-nav-group">
              <span className={`ladakh-pill ${pathname.includes('/ladakh/explore/') ? 'active' : ''}`}>
                Explore Ladakh &#9662;
              </span>
              <div className="ladakh-nav-menu">
                {ladakhCoreLayers.map((l) => (
                  <Link key={l.slug} href={`/beyond-kashir/ladakh/explore/${l.slug}`}>
                    <strong>{l.name}</strong> &mdash; {l.tagline}
                  </Link>
                ))}
              </div>
            </div>

            <div className="ladakh-nav-group">
              <span className={`ladakh-pill ${pathname.includes('/ladakh/experiences/') ? 'active' : ''}`}>
                Experiences &#9662;
              </span>
              <div className="ladakh-nav-menu">
                {ladakhExperienceCollections.map((ex) => (
                  <Link key={ex.slug} href={`/beyond-kashir/ladakh/experiences/${ex.slug}`}>
                    <strong>{ex.name}</strong> &mdash; {ex.tagline}
                  </Link>
                ))}
              </div>
            </div>

            <div className="ladakh-nav-group">
              <span className={`ladakh-pill ${pathname.includes('/ladakh/special/') ? 'active' : ''}`}>
                Special Journeys &#9662;
              </span>
              <div className="ladakh-nav-menu">
                {ladakhSpecialCollections.map((sp) => (
                  <Link key={sp.slug} href={`/beyond-kashir/ladakh/special/${sp.slug}`}>
                    <strong>{sp.name}</strong> &mdash; {sp.tagline}
                  </Link>
                ))}
              </div>
            </div>

            <div className="ladakh-nav-group">
              <Link
                href="/beyond-kashir/ladakh/journeys"
                className={`ladakh-pill ${isActive('/beyond-kashir/ladakh/journeys') ? 'active' : ''}`}
              >
                Journeys &#9662;
              </Link>
              <div className="ladakh-nav-menu">
                <Link href="/beyond-kashir/ladakh/journeys">
                  <strong>All Journeys</strong> &mdash; Find Your Way Into Ladakh
                </Link>
                {ladakhJourneyCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/beyond-kashir/ladakh/journeys?category=${cat.slug}`}
                  >
                    <strong>{cat.shortName}</strong> &mdash; {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link
              href="/plan-your-journey?region=Ladakh"
              className="btn btn-primary btn-sm"
              style={{ padding: '0.4rem 0.9rem', fontSize: '0.72rem' }}
            >
              Bespoke Ladakh
            </Link>
          </div>
        </nav>
      </div>
    </div>
  )
}
