import './WhyUs.css'

const reasons = [
  { icon: '✦', title: '100% Handmade', desc: 'Every piece is crafted entirely by hand — no machines, no shortcuts. Pure artisan quality in every creation.' },
  { icon: '🎨', title: 'Premium Resin Quality', desc: 'We use only professional-grade epoxy resin for a crystal-clear, glass-like finish that lasts a lifetime.' },
  { icon: '✈️', title: 'Global Shipping', desc: 'We ship worldwide with secure, padded luxury packaging to ensure your piece arrives in perfect condition.' },
  { icon: '✏️', title: 'Fully Customizable', desc: 'Your theme, your colors, your name — we bring your exact vision to life with bespoke precision.' },
  { icon: '📦', title: 'Luxury Packaging', desc: 'Each order is wrapped with care in premium packaging — gift-ready straight from our studio to your door.' },
  { icon: '💎', title: 'One-of-a-Kind Pieces', desc: 'No two creations are ever identical. You receive a truly unique work of art made exclusively for you.' },
  { icon: '⭐', title: 'Attention to Detail', desc: 'Gold foil, crystal embeds, hand-placed accents — every millimetre is crafted with obsessive precision.' },
  { icon: '💬', title: 'Dedicated Support', desc: 'From order to delivery, Jhanvi personally ensures your experience is seamless, warm, and wonderful.' },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="whyus">
      <div className="whyus-inner">
        <div className="whyus-header">
          <span className="section-label">Why Choose Us</span>
          <h2 className="section-title">The Jhanvi's Modern Muse<br /><em>Promise</em></h2>
          <div className="gold-divider" />
          <p className="whyus-sub">
            We don't just make décor — we craft heirlooms. Every promise we make is embedded in every piece we create.
          </p>
        </div>
        <div className="whyus-grid">
          {reasons.map((r, i) => (
            <div key={i} className="why-card">
              <div className="why-icon">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
