import './Process.css'

const steps = [
  { num: '01', title: 'Choose Your Design', desc: 'Browse our collections or share your dream theme — from superheroes to luxury marble aesthetics.' },
  { num: '02', title: 'Customize the Details', desc: 'Pick your colors, size, occasion, and any personal touches — names, photos, or special requests.' },
  { num: '03', title: 'Handcrafted Creation', desc: 'Jhanvi personally crafts your piece with premium resin, gold foil accents, and artisan precision over 15–20 days.' },
  { num: '04', title: 'Packed with Love', desc: 'Your creation is wrapped in luxury packaging — padded, protected, and gift-ready for any occasion.' },
  { num: '05', title: 'Delivered to Your Door', desc: 'Shipped worldwide with tracking. Your bespoke masterpiece arrives safely, wherever you are in the world.' },
]

export default function Process() {
  return (
    <section id="process" className="process">
      <div className="process-inner">
        <div className="process-header">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">From Vision to<br /><em>Your Doorstep</em></h2>
          <div className="gold-divider" />
          <p className="process-sub">Five seamless steps from your idea to a handcrafted masterpiece in your hands.</p>
        </div>
        <div className="process-steps">
          {steps.map((s, i) => (
            <div key={i} className="process-step">
              <div className="step-num">{s.num}</div>
              {i < steps.length - 1 && <div className="step-connector" />}
              <div className="step-content">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="process-note">
          <span>⏰</span>
          <p>Please order <strong>at least 20 days</strong> in advance to ensure your piece is crafted and delivered on time.</p>
        </div>
      </div>
    </section>
  )
}
