import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Let's Create<br /><em>Something Beautiful</em></h2>
          <div className="gold-divider" style={{ margin: '1.5rem 0' }} />
          <p>Whether you have a vision for a custom piece, a question about an order, or simply want to say hello — Jhanvi would love to hear from you.</p>
          <div className="contact-details">
            <a href="https://wa.me/919909562220" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-item-icon">💬</div>
              <div>
                <h4>WhatsApp</h4>
                <span>+91 9909562220</span>
              </div>
            </a>
            <a href="mailto:jhanvishah22@gmail.com" className="contact-item">
              <div className="contact-item-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <span>jhanvishah22@gmail.com</span>
              </div>
            </a>
            <a href="https://www.instagram.com/jhanvis_modern_muse" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-item-icon">📸</div>
              <div>
                <h4>Instagram</h4>
                <span>@jhanvis_modern_muse</span>
              </div>
            </a>
            <div className="contact-item no-link">
              <div className="contact-item-icon">⏰</div>
              <div>
                <h4>Response Time</h4>
                <span>Within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-right">
          <div className="contact-card">
            <h3>Send a Message</h3>
            <p>Fill in your details and we'll get back to you within 24 hours. For faster response, WhatsApp us directly.</p>
            <div className="contact-form">
              <div className="cf-group">
                <label>Full Name</label>
                <input type="text" placeholder="Your name" />
              </div>
              <div className="cf-group">
                <label>Email / WhatsApp</label>
                <input type="text" placeholder="your@email.com or +91 XXXXXXXXXX" />
              </div>
              <div className="cf-group">
                <label>Subject</label>
                <input type="text" placeholder="Custom order, Query, Collaboration..." />
              </div>
              <div className="cf-group">
                <label>Message</label>
                <textarea rows="4" placeholder="Tell us what you have in mind..." />
              </div>
              <div className="cf-btns">
                <a href="https://wa.me/919909562220" target="_blank" rel="noreferrer" className="btn-gold">
                  💬 WhatsApp Us
                </a>
                <a href="mailto:jhanvishah22@gmail.com" className="btn-outline">
                  Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
