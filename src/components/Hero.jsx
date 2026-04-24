import unicornClock from '../assets/unicorn-clock.png'
import hulkClock from '../assets/hulk-clock.png'
import coasters from '../assets/coasters.png'
import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg-pattern" />
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-eyebrow">✦ Bespoke Resin Creations ✦</span>
          <h1 className="hero-title">
            Where Art Meets<br />
            <em>Luxury & Inspiration</em>
          </h1>
          <p className="hero-sub">
            Handcrafted premium resin art — custom clocks, trays, coasters & home décor.<br />
            Every piece is a one-of-a-kind creation, shipped globally with love.
          </p>
          <div className="hero-actions">
            <a href="#collections" className="btn-primary">Explore Collection</a>
            <a href="#custom-order" className="btn-outline">Custom Order</a>
            <a href="https://wa.me/919909562220" className="btn-gold" target="_blank" rel="noreferrer">
              💬 WhatsApp Us
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">671+</span><span className="stat-label">Happy Followers</span></div>
            <div className="stat-div" />
            <div className="stat"><span className="stat-num">67+</span><span className="stat-label">Creations Shared</span></div>
            <div className="stat-div" />
            <div className="stat"><span className="stat-num">Global</span><span className="stat-label">Shipping</span></div>
          </div>
        </div>
        <div className="hero-images">
          <div className="hero-img-main">
            <img src={unicornClock} alt="Unicorn Resin Clock" />
          </div>
          <div className="hero-img-secondary">
            <img src={hulkClock} alt="Hulk Resin Clock" />
          </div>
          <div className="hero-img-third">
            <img src={coasters} alt="Luxury Coasters" />
          </div>
          <div className="hero-float-badge">
            <span>✦</span>
            <p>Handcrafted<br />with Love</p>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll to explore</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
