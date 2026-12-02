import Link from 'next/link'

const marqueeItems = [
  {
    region: 'Kashir',
    title: 'Dal Lake & Heritage Houseboats',
    tag: 'Kashir Vaas',
    href: '/discover/kashir-vaas',
  },
  {
    region: 'Kashir',
    title: 'Kheer Bhawani & Sacred Springs',
    tag: 'Panun Kashir',
    href: '/panun-kashir/sacred-kashir',
  },
  {
    region: 'Ladakh',
    title: 'Hanle Dark Sky & Changthang Expedition',
    tag: '8 Days · Signature',
    href: '/beyond-kashir/ladakh/journeys/ultimate-changthang-dark-sky-expedition',
  },
  {
    region: 'Jammu',
    title: 'Shri Mata Vaishno Devi & Shiv Khori',
    tag: 'Devpath · 5 Days',
    href: '/beyond-kashir/journeys/sacred-shivalik-trikuta-pilgrimage',
  },
  {
    region: 'Ladakh',
    title: 'Alchi, Thiksey & Lamayuru Monasteries',
    tag: 'Dharma · 6 Days',
    href: '/beyond-kashir/ladakh/journeys/sacred-horizons-ladakh-monastic-trail',
  },
  {
    region: 'Jammu',
    title: 'Mubarak Mandi, Krimchi & Basohli Art',
    tag: 'Virasat · 4 Days',
    href: '/beyond-kashir/journeys/dogra-heritage-shivalik-trail',
  },
  {
    region: 'Ladakh',
    title: 'Zanskar & Shinkula Frontier',
    tag: 'Himpath · 9 Days',
    href: '/beyond-kashir/ladakh/journeys/zanskar-beyond-the-ordinary-shinkula',
  },
  {
    region: 'Jammu',
    title: 'Bhaderwah, Jai Valley & Padri Pass',
    tag: 'Parvat Path · 5 Days',
    href: '/beyond-kashir/journeys/bhaderwah-alpine-slow-retreat',
  },
  {
    region: 'Ladakh',
    title: 'Turtuk Balti Villages & Sham Valley',
    tag: 'Lokjeevan · 7 Days',
    href: '/beyond-kashir/ladakh/journeys/turtuk-balti-sham-cultural-immersion',
  },
  {
    region: 'Kashir',
    title: 'Wazwan & Heritage Culinary Trails',
    tag: 'Zayka',
    href: '/experiences/food-culinary',
  },
]

export default function HeroMarquee() {
  return (
    <div className="hero-marquee-wrapper" aria-label="Curated Tours and Destinations">
      <div className="hero-marquee-badge">Curated Routes</div>
      <div className="hero-marquee-viewport">
        <div className="hero-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <Link key={`${item.title}-${idx}`} href={item.href} className="hero-marquee-item">
              <span className="hero-marquee-region">{item.region}</span>
              <span className="hero-marquee-title">{item.title}</span>
              <span className="hero-marquee-tag">{item.tag}</span>
              <span className="hero-marquee-sep" aria-hidden="true">
                &#10022;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
