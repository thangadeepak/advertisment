import React, { useEffect } from 'react';

const Contact = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
    window.scrollTo(0, 0);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="contact-page">
      <header className="hero" style={{ height: '40vh' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos>
          <h1 className="gradient-text">Let's Create Together</h1>
          <p>Have a question or ready to scale your production? Reach out to our team.</p>
        </div>
      </header>

      <section className="container">
        <div className="features-grid" style={{ gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem' }}>
          <div className="feature-card" data-aos>
            <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: '2rem' }}>Send a Message</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input type="text" placeholder="Full Name" style={inputStyle} />
                <input type="email" placeholder="Email Address" style={inputStyle} />
              </div>
              <input type="text" placeholder="Subject" style={inputStyle} />
              <textarea placeholder="Tell us about your production..." rows="6" style={inputStyle}></textarea>
              <button type="submit" className="btn-primary" style={{ border: 'none', cursor: 'pointer' }}>SEND MESSAGE</button>
            </form>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="feature-card" data-aos>
              <h3 style={{ color: 'var(--accent)' }}>Headquarters</h3>
              <p style={{ color: 'var(--text-dim)' }}>123 Cinematic Plaza, Studio City, CA 90210</p>
            </div>
            <div className="feature-card" data-aos>
              <h3 style={{ color: 'var(--accent)' }}>Contact Info</h3>
              <p style={{ color: 'var(--text-dim)' }}>Email: hello@adshoot.pro</p>
              <p style={{ color: 'var(--text-dim)' }}>Phone: +1 (555) 000-1111</p>
            </div>
            <div className="feature-card" data-aos>
              <h3 style={{ color: 'var(--accent)' }}>Support</h3>
              <p style={{ color: 'var(--text-dim)' }}>24/7 technical assistance for Pro & Enterprise clients.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const inputStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  padding: '1rem',
  borderRadius: '8px',
  color: 'white',
  fontSize: '1rem',
  fontFamily: 'inherit',
  width: '100%'
};

export default Contact;
