import { useState } from 'react'
import './CustomOrder.css'

export default function CustomOrder() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', theme: '', color: '', size: '', occasion: '', notes: '', bulk: false
  })

  const themes = ['Unicorn / Fantasy', 'Superhero', 'Hot Wheels / Cars', 'Marble / Luxury', 'Floral / Botanical', 'Educational / Kids Games', 'Custom Theme']
  const occasions = ['Birthday', 'Anniversary', 'Wedding Gift', 'Baby Room', 'Return Gifts', 'Festival', 'Home Décor', 'Other']

  const handleWA = () => {
    const msg = `Hello Jhanvi! I'd like to place a custom order.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0ATheme: ${form.theme}%0AColor Preference: ${form.color}%0ASize: ${form.size}%0AOccasion: ${form.occasion}%0ABulk Order: ${form.bulk ? 'Yes' : 'No'}%0ADetails: ${form.notes}`
    window.open(`https://wa.me/919909562220?text=${msg}`, '_blank')
  }

  return (
    <section id="custom-order" className="custom-order">
      <div className="co-inner">
        <div className="co-left">
          <span className="section-label">Bespoke Creations</span>
          <h2 className="section-title">Design Your<br /><em>Dream Piece</em></h2>
          <div className="gold-divider" style={{ margin: '1.5rem 0' }} />
          <p>Tell us your vision and we'll bring it to life. Every custom order is a collaborative
          journey between you and our artisan — from concept to creation.</p>
          <div className="co-notes">
            <div className="co-note"><span>🎨</span><p>Share your theme, color palette, and inspiration</p></div>
            <div className="co-note"><span>📏</span><p>Choose your preferred size and format</p></div>
            <div className="co-note"><span>📦</span><p>Order at least 20 days in advance for timely delivery</p></div>
            <div className="co-note"><span>✈️</span><p>Global shipping with secure premium packaging</p></div>
          </div>
        </div>
        <div className="co-right">
          <div className="co-form">
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Jhanvi Shah" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Phone / WhatsApp</label>
                <input type="text" placeholder="+91 99095 62220" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Choose Theme</label>
                <select value={form.theme} onChange={e => setForm({...form, theme: e.target.value})}>
                  <option value="">Select a theme</option>
                  {themes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Occasion</label>
                <select value={form.occasion} onChange={e => setForm({...form, occasion: e.target.value})}>
                  <option value="">Select occasion</option>
                  {occasions.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Color Preference</label>
                <input type="text" placeholder="e.g. Pink & Gold" value={form.color} onChange={e => setForm({...form, color: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Size / Dimensions</label>
                <input type="text" placeholder="e.g. 12 inch round" value={form.size} onChange={e => setForm({...form, size: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label>Additional Details</label>
              <textarea rows="3" placeholder="Any special requirements, name to engrave, etc." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
            </div>
            <label className="bulk-check">
              <input type="checkbox" checked={form.bulk} onChange={e => setForm({...form, bulk: e.target.checked})} />
              <span>This is a bulk order (10+ pieces)</span>
            </label>
            <div className="form-btns">
              <button className="btn-gold" onClick={handleWA}>Send via WhatsApp 💬</button>
              <a href="mailto:jhanvishah22@gmail.com" className="btn-outline">Send via Email</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
