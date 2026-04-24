import unicornClock from '../assets/unicorn-clock.png'
import hulkClock from '../assets/hulk-clock.png'
import legoTable from '../assets/lego-table.png'
import hotwheelsClock from '../assets/hotwheels-clock.png'
import doubleClock from '../assets/double-sided-clock.png'
import traySet from '../assets/tray-set.png'
import coasters from '../assets/coasters.png'
import './Gallery.css'

const items = [
  { img: unicornClock, title: 'Rainbow Unicorn Clock', size: 'large' },
  { img: hulkClock, title: 'Hulk Smash Resin Clock', size: 'normal' },
  { img: coasters, title: 'Black Marble Gold Coasters', size: 'normal' },
  { img: hotwheelsClock, title: 'Hot Wheels Car Clock', size: 'normal' },
  { img: traySet, title: 'Floral Tray & Coaster Set', size: 'large' },
  { img: doubleClock, title: 'Double-Sided Luxury Clock', size: 'normal' },
  { img: legoTable, title: 'Lego Resin Table', size: 'normal' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="gallery-inner">
        <div className="gallery-header">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">A Glimpse Into<br /><em>Our Atelier</em></h2>
          <div className="gold-divider" />
          <p className="gallery-sub">Each piece photographed is handcrafted — no two are ever exactly alike.</p>
        </div>
        <div className="gallery-masonry">
          {items.map((item, i) => (
            <div key={i} className={`gallery-item ${item.size}`}>
              <img src={item.img} alt={item.title} />
              <div className="gallery-overlay">
                <span>{item.title}</span>
                <a href="#custom-order">Order Similar →</a>
              </div>
            </div>
          ))}
        </div>
        <div className="gallery-cta">
          <p>Follow us on Instagram for the latest creations</p>
          <a href="https://www.instagram.com/jhanvis_modern_muse" target="_blank" rel="noreferrer" className="btn-outline">
            @jhanvis_modern_muse
          </a>
        </div>
      </div>
    </section>
  )
}
