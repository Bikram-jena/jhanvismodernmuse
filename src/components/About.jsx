import logo from '../assets/logo.png'
import doubleClock from '../assets/double-sided-clock.png'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-inner">
        <div className="about-img-col">
          <div className="about-img-wrap">
            <img src={doubleClock} alt="Double Sided Resin Clock" />
            <div className="about-img-badge">
              <img src={logo} alt="Logo" />
            </div>
          </div>
          <div className="about-quote">
            <p>"Every creation is a piece of my soul, crafted with intention and love."</p>
            <span>— Jhanvi Shah</span>
          </div>
        </div>
        <div className="about-text">
          <span className="section-label">Our Story</span>
          <h2 className="section-title">Art Born From<br /><em>Passion & Purpose</em></h2>
          <div className="gold-divider" style={{ margin: '1.5rem 0' }} />
          <p>
            Jhanvi's Modern Muse is a labour of love — a creative studio where luxury meets artistry.
            Founded by Jhanvi Shah, every resin piece is handcrafted with meticulous care, transforming
            raw materials into breathtaking home décor that tells a story.
          </p>
          <p>
            Inspired by the elegance of marble aesthetics, the vibrancy of children's imaginations,
            and the sophistication of modern luxury interiors — each creation is a fusion of art and
            function. From whimsical unicorn clocks for the little dreamer's room to bold Hulk clocks
            for superhero fans, to refined marble-finish coasters for the discerning host — we craft
            pieces that truly reflect who you are.
          </p>
          <p>
            We also believe in the joy of learning through play — our fun game pieces for children
            ensure that creativity, learning, and laughter always go hand in hand.
          </p>
          <div className="about-values">
            <div className="value-item">
              <span className="value-icon">✦</span>
              <div>
                <h4>100% Handmade</h4>
                <p>No mass production. Each piece is crafted by hand with premium resin.</p>
              </div>
            </div>
            <div className="value-item">
              <span className="value-icon">✦</span>
              <div>
                <h4>Bespoke Creations</h4>
                <p>Personalized to your theme, color, name & occasion.</p>
              </div>
            </div>
            <div className="value-item">
              <span className="value-icon">✦</span>
              <div>
                <h4>Ships Worldwide ✈️</h4>
                <p>Luxury packaging, global delivery. Order 20 days prior.</p>
              </div>
            </div>
          </div>
          <a href="#custom-order" className="btn-primary">Start a Custom Order</a>
        </div>
      </div>
    </section>
  )
}
