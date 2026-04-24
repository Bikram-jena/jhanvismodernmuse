import { useState, useEffect } from 'react'
import logo from '../assets/logo.png'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Collections', 'Gallery', 'Custom Order', 'About', 'Contact']

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#hero" className="nav-logo">
          <img src={logo} alt="Jhanvi's Modern Muse" />
        </a>
        <div className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(' ', '-')}`} onClick={() => setOpen(false)}>
              {l}
            </a>
          ))}
          <a href="https://wa.me/919909562220" className="nav-whatsapp" target="_blank" rel="noreferrer">
            WhatsApp Us
          </a>
        </div>
        <button className="hamburger" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
