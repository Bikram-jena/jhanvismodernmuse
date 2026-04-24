import unicornClock from '../assets/unicorn-clock.png'
import hulkClock from '../assets/hulk-clock.png'
import legoTable from '../assets/lego-table.png'
import hotwheelsClock from '../assets/hotwheels-clock.png'
import doubleClock from '../assets/double-sided-clock.png'
import traySet from '../assets/tray-set.png'
import coasters from '../assets/coasters.png'
import './Collections.css'

const collections = [
  {
    title: 'Kids Theme Clocks',
    subtitle: 'Unicorn, Hulk & More',
    desc: 'Whimsical, vibrant resin clocks crafted to delight young hearts — from dreamy unicorns to bold superheroes.',
    img: unicornClock,
    tag: 'Bestseller',
  },
  {
    title: 'Superhero Clocks',
    subtitle: 'For the Bold & Brave',
    desc: 'Dramatic resin wall clocks featuring iconic superhero themes with cracked-wall effects and gold foil accents.',
    img: hulkClock,
    tag: 'Fan Favourite',
  },
  {
    title: 'Hot Wheels Clock',
    subtitle: 'Speed & Style',
    desc: 'A dream piece for every car enthusiast — real Hot Wheels cars set as hour markers around a premium resin face.',
    img: hotwheelsClock,
    tag: 'Unique',
  },
  {
    title: 'Luxury Marble Clocks',
    subtitle: 'Timeless Elegance',
    desc: 'Double-sided marble finish resin clocks with gold crystal borders — the ultimate statement piece for any space.',
    img: doubleClock,
    tag: 'Premium',
  },
  {
    title: 'Resin Tray Sets',
    subtitle: 'Floral & Botanical',
    desc: 'Elegant tray and coaster sets with delicate floral prints — perfect for gifting or adorning your dining table.',
    img: traySet,
    tag: 'Gift Ready',
  },
  {
    title: 'Luxury Coasters',
    subtitle: 'Black, Gold & Marble',
    desc: 'Black marble swirl with real gold foil coasters in gold-plated frames — pure luxury for your coffee table.',
    img: coasters,
    tag: 'Luxury',
  },
  {
    title: 'Kids Learning Games',
    subtitle: 'Fun & Educational',
    desc: 'Playful resin-embedded game pieces and activity trays that help children learn, explore and grow together.',
    img: legoTable,
    tag: 'Educational',
  },
]

export default function Collections() {
  return (
    <section id="collections" className="collections">
      <div className="collections-inner">
        <div className="collections-header">
          <span className="section-label">Our Collections</span>
          <h2 className="section-title">Crafted for Every<br /><em>Personality & Space</em></h2>
          <div className="gold-divider" />
          <p className="collections-sub">
            From playful children's rooms to sophisticated living spaces — discover our curated range of bespoke resin art.
          </p>
        </div>
        <div className="collections-grid">
          {collections.map((c, i) => (
            <div key={i} className="collection-card">
              <div className="card-img">
                <img src={c.img} alt={c.title} />
                <div className="card-tag">{c.tag}</div>
              </div>
              <div className="card-body">
                <h3>{c.title}</h3>
                <p className="card-sub">{c.subtitle}</p>
                <p className="card-desc">{c.desc}</p>
                <a href="#custom-order" className="card-cta">Inquire Now →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
