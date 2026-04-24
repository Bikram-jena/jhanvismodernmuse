import { useState } from 'react'
import './FAQ.css'

const faqs = [
  { q: 'How long does it take to create a custom piece?', a: 'Each handcrafted piece takes 15–20 days to create, depending on complexity. Please place your order at least 20 days before your required date to ensure timely delivery.' },
  { q: 'Can I fully customize the design?', a: 'Absolutely! Every piece at Jhanvi\'s Modern Muse is bespoke. You can customize the theme, color palette, size, name, photo, and occasion. Simply reach out via WhatsApp or our custom order form.' },
  { q: 'Do you ship internationally?', a: 'Yes! We ship globally ✈️ — India, UAE, USA, UK, Europe, Southeast Asia, and beyond. Each shipment includes a tracking number and luxury packaging.' },
  { q: 'How do I place a bulk or corporate order?', a: 'For bulk orders (10+ pieces) or corporate gifting, please WhatsApp us or email jhanvishah22@gmail.com. We offer special pricing and dedicated timelines for large orders.' },
  { q: 'Are all products 100% handmade?', a: 'Yes — every single piece is handcrafted by Jhanvi herself using premium epoxy resin. No two pieces are ever identical, making each creation genuinely one-of-a-kind.' },
  { q: 'What resin materials do you use?', a: 'We use professional-grade, high-quality epoxy resin with real gold foil, crystal embeds, premium pigments, and UV-resistant finishes for a long-lasting, glass-like appearance.' },
  { q: 'What if my order arrives damaged?', a: 'We take immense care in packaging. In the rare event of transit damage, please photograph the item and contact us immediately on WhatsApp — we\'ll resolve it promptly.' },
  { q: 'Do you make educational or children\'s products?', a: 'Yes! We create fun, resin-based game pieces and learning tools for children — combining creativity, play, and education in beautiful, safe handmade pieces.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="faq">
      <div className="faq-inner">
        <div className="faq-header">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Everything You<br /><em>Need to Know</em></h2>
          <div className="gold-divider" />
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div key={i} className={`faq-item ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? null : i)}>
              <div className="faq-q">
                <span>{f.q}</span>
                <div className="faq-arrow">{open === i ? '−' : '+'}</div>
              </div>
              {open === i && <div className="faq-a">{f.a}</div>}
            </div>
          ))}
        </div>
        <div className="faq-bottom">
          <p>Still have questions?</p>
          <a href="https://wa.me/919909562220" target="_blank" rel="noreferrer" className="btn-primary">
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
