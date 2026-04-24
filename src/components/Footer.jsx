import logo from '../assets/logo.png'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src={logo} alt="Jhanvi's Modern Muse" />
          <p>Where Art Meets Luxury and Inspiration. Premium handcrafted resin art, shipped globally with love and care.</p>
          <div className="footer-social">
            <a href="https://www.instagram.com/jhanvis_modern_muse" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://wa.me/919909562220" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="mailto:jhanvishah22@gmail.com">Email</a>
          </div>
        </div>
        <div className="footer-col">
          <h5>Collections</h5>
          <a href="#collections">Wall Clocks</a>
          <a href="#collections">Kids Theme Clocks</a>
          <a href="#collections">Luxury Marble Art</a>
          <a href="#collections">Trays & Coasters</a>
          <a href="#collections">Candles</a>
          <a href="#collections">Return Gifts</a>
        </div>
        <div className="footer-col">
          <h5>Services</h5>
          <a href="#custom-order">Custom Orders</a>
          <a href="#custom-order">Bulk Orders</a>
          <a href="#shipping">Global Shipping</a>
          <a href="#custom-order">Corporate Gifting</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="footer-col">
          <h5>Contact</h5>
          <a href="https://wa.me/919909562220" target="_blank" rel="noreferrer">+91 9909562220</a>
          <a href="mailto:jhanvishah22@gmail.com">jhanvishah22@gmail.com</a>
          <a href="https://www.instagram.com/jhanvis_modern_muse" target="_blank" rel="noreferrer">@jhanvis_modern_muse</a>
          <div className="footer-note">
            <span>⏰ Order 20 days in advance</span>
            <span>✈️ Ships Globally</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {year} Jhanvi's Modern Muse. All rights reserved. Handcrafted with ❤️</p>
        <p className="footer-tagline">Where Art Meets Luxury & Inspiration</p>
      </div>
    </footer>
  )
}
