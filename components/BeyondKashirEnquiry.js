'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function BeyondKashirEnquiry({
  contextTitle,
  region = 'Jammu',
  journeySlug = '',
  mode = 'journey', // 'journey' | 'bespoke'
}) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [dates, setDates] = useState('')
  const [pace, setPace] = useState('Slow & Immersive')
  const [notes, setNotes] = useState('')

  const whatsappText = encodeURIComponent(
    `Namaskar Kashir Wath, I would like to enquire about ${contextTitle} (${region}) under Beyond Kashir.`
  )
  const whatsappHref = `https://wa.me/919999999999?text=${whatsappText}`

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div
      className="card"
      style={{
        padding: 'clamp(1.5rem, 4vw, 2.5rem)',
        border: '1px solid rgba(197, 165, 90, 0.28)',
        background:
          'linear-gradient(180deg, rgba(20, 20, 20, 0.98) 0%, rgba(12, 12, 12, 0.98) 100%)',
      }}
    >
      <div style={{ marginBottom: '1.75rem' }}>
        <span
          className="section-label"
          style={{ paddingLeft: 0, justifyContent: 'flex-start', marginBottom: '0.5rem' }}
        >
          {mode === 'bespoke' ? 'Bespoke Curation' : 'Journey Enquiry'}
        </span>
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            fontWeight: 400,
            color: '#FFFFFF',
            marginBottom: '0.6rem',
            lineHeight: 1.25,
          }}
        >
          {mode === 'bespoke'
            ? `Enquire for a Bespoke Journey: ${contextTitle}`
            : `Plan ${contextTitle}`}
        </h3>
        <p style={{ fontSize: 'var(--text-sm)', margin: 0, maxWidth: '62ch' }}>
          Pricing is shaped around your preferred travel dates, accommodation tier, and private
          arrangements. Share your details below or connect directly via WhatsApp.
        </p>
      </div>

      {sent ? (
        <div
          style={{
            padding: 'var(--space-6)',
            background: 'rgba(197, 165, 90, 0.08)',
            border: '1px solid rgba(197, 165, 90, 0.35)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <p style={{ color: 'var(--color-gold-light)', fontWeight: 500, marginBottom: '0.5rem' }}>
            Enquiry Received — {contextTitle}
          </p>
          <p style={{ fontSize: 'var(--text-sm)', marginBottom: '1.25rem' }}>
            Thank you, {name || 'Traveller'}. Our Beyond Kashir curation desk will respond within
            24 hours with a tailored route and availability note.
          </p>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setSent(false)}
          >
            Send Another Note
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
        >
          <div className="form-grid" style={{ gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor={`bk-name-${journeySlug || 'custom'}`}>
                Full Name *
              </label>
              <input
                id={`bk-name-${journeySlug || 'custom'}`}
                type="text"
                required
                className="form-input"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor={`bk-email-${journeySlug || 'custom'}`}>
                Email Address *
              </label>
              <input
                id={`bk-email-${journeySlug || 'custom'}`}
                type="email"
                required
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid" style={{ gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor={`bk-phone-${journeySlug || 'custom'}`}>
                Phone / WhatsApp *
              </label>
              <input
                id={`bk-phone-${journeySlug || 'custom'}`}
                type="tel"
                required
                className="form-input"
                placeholder="+91 98..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor={`bk-dates-${journeySlug || 'custom'}`}>
                Preferred Window &amp; Guests
              </label>
              <input
                id={`bk-dates-${journeySlug || 'custom'}`}
                type="text"
                className="form-input"
                placeholder="e.g. October · 4 Guests"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`bk-pace-${journeySlug || 'custom'}`}>
              Preferred Travel Style
            </label>
            <select
              id={`bk-pace-${journeySlug || 'custom'}`}
              className="form-select"
              value={pace}
              onChange={(e) => setPace(e.target.value)}
            >
              <option value="Slow & Immersive">Slow &amp; Immersive</option>
              <option value="Private Heritage & Culture">Private Heritage &amp; Culture</option>
              <option value="Spiritual & Contemplative">Spiritual &amp; Contemplative</option>
              <option value="Luxury Glamping & Retreats">Luxury Glamping &amp; Retreats</option>
              <option value="Overland Expedition">Overland Expedition</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`bk-notes-${journeySlug || 'custom'}`}>
              What draws you to this journey?
            </label>
            <textarea
              id={`bk-notes-${journeySlug || 'custom'}`}
              className="form-textarea"
              rows={4}
              placeholder="Share pace, spiritual or heritage interests, or accommodation preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div
            style={{
              display: 'flex',
              gap: '0.85rem',
              flexWrap: 'wrap',
              alignItems: 'center',
              paddingTop: '0.5rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <button type="submit" className="btn btn-primary">
              Request Curated Proposal
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              WhatsApp Enquiry
            </a>
            <Link
              href={`/plan-your-journey?region=${encodeURIComponent(region)}${
                journeySlug ? `&journey=${encodeURIComponent(journeySlug)}` : ''
              }`}
              className="btn btn-ghost"
            >
              Full Journey Planner →
            </Link>
          </div>
        </form>
      )}
    </div>
  )
}
