import './Shipping.css'

const zones = [
  { region: 'India', time: '5–7 business days', icon: '🇮🇳' },
  { region: 'UAE & Middle East', time: '7–12 business days', icon: '🇦🇪' },
  { region: 'USA & Canada', time: '10–15 business days', icon: '🇺🇸' },
  { region: 'UK & Europe', time: '10–14 business days', icon: '🇬🇧' },
  { region: 'Southeast Asia', time: '8–12 business days', icon: '🌏' },
  { region: 'Rest of World', time: '12–18 business days', icon: '🌍' },
]

export default function Shipping() {
  return (
    <section id="shipping" className="shipping">
      <div className="shipping-inner">
        <div className="shipping-header">
          <span className="section-label">Worldwide Delivery</span>
          <h2 className="section-title">We Ship Your Art<br /><em>Across the Globe ✈️</em></h2>
          <div className="gold-divider" />
          <p className="shipping-sub">
            Each piece is lovingly packaged and dispatched with tracking — from our studio to your door, wherever you are.
          </p>
        </div>
        <div className="shipping-content">
          <div className="shipping-zones">
            {zones.map((z, i) => (
              <div key={i} className="zone-card">
                <span className="zone-flag">{z.icon}</span>
                <div>
                  <h4>{z.region}</h4>
                  <p>{z.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="shipping-features">
            <div className="ship-feat">
              <div className="ship-feat-icon">📦</div>
              <h4>Luxury Packaging</h4>
              <p>Every piece is bubble-wrapped, foam-padded, and placed in a premium gift box before dispatch.</p>
            </div>
            <div className="ship-feat">
              <div className="ship-feat-icon">🔍</div>
              <h4>Full Tracking</h4>
              <p>You'll receive a tracking number as soon as your order ships — monitor it every step of the way.</p>
            </div>
            <div className="ship-feat">
              <div className="ship-feat-icon">⏳</div>
              <h4>Order in Advance</h4>
              <p>Please place your custom order at least 20 days before your required date for timely delivery.</p>
            </div>
            <div className="ship-feat">
              <div className="ship-feat-icon">🛡️</div>
              <h4>Safe Delivery</h4>
              <p>In the rare case of damage in transit, we'll work with you to resolve it — your satisfaction is our priority.</p>
            </div>
          </div>
        </div>
        <div className="shipping-cta">
          <p>Have a shipping query? We're just a message away.</p>
          <a href="https://wa.me/919909562220" target="_blank" rel="noreferrer" className="btn-gold">
            💬 Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
