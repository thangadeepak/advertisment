import React, { useEffect } from 'react';

const Pricing = () => {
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
    <div className="pricing-page">
      <header className="hero" style={{ height: '40vh' }}>
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos>
          <h1 className="gradient-text">Transparent Pricing</h1>
          <p>Choose the plan that fits your production scale. No hidden fees.</p>
        </div>
      </header>

      <section className="container">
        <div className="pricing-grid">
          <div className="pricing-card" data-aos>
            <h4>Basic</h4>
            <div className="price">$199<span>/mo</span></div>
            <ul style={{listStyle: 'none', textAlign: 'left', marginBottom: '2rem', color: 'var(--text-dim)'}}>
              <li>Up to 5 Active Shoots</li>
              <li>Team Management (3 Seats)</li>
              <li>Basic Analytics</li>
              <li>50GB Media Storage</li>
              <li>Community Support</li>
            </ul>
            <a href="#choose" className="btn-secondary" style={{width: '100%', display: 'block'}}>CHOOSE BASIC</a>
          </div>
          <div className="pricing-card featured" data-aos>
            <div className="badge" style={{background: 'var(--accent)', color: 'black', padding: '0.3rem 1rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 800, marginBottom: '1rem', display: 'inline-block'}}>MOST POPULAR</div>
            <h4>Pro</h4>
            <div className="price">$499<span>/mo</span></div>
            <ul style={{listStyle: 'none', textAlign: 'left', marginBottom: '2rem', color: 'var(--text-dim)'}}>
              <li>Unlimited Shoots</li>
              <li>Full Team Access</li>
              <li>Advanced Drone Tracking</li>
              <li>500GB Media Storage</li>
              <li>Priority 24/7 Support</li>
              <li>Custom Call Sheets</li>
            </ul>
            <a href="#choose" className="btn-primary" style={{width: '100%', display: 'block'}}>CHOOSE PRO</a>
          </div>
          <div className="pricing-card" data-aos>
            <h4>Enterprise</h4>
            <div className="price">CUSTOM</div>
            <ul style={{listStyle: 'none', textAlign: 'left', marginBottom: '2rem', color: 'var(--text-dim)'}}>
              <li>White-labeled Portal</li>
              <li>API Integration</li>
              <li>On-premise Storage Option</li>
              <li>Dedicated Account Manager</li>
              <li>Custom Legal Templates</li>
            </ul>
            <a href="#choose" className="btn-secondary" style={{width: '100%', display: 'block'}}>CONTACT SALES</a>
          </div>
        </div>
      </section>

      <section className="container" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="section-title" data-aos>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="features-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <div className="feature-card" data-aos>
            <h3>Can I upgrade anytime?</h3>
            <p>Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>What is Media Storage?</h3>
            <p>This is the high-speed storage used for RAW footage and project exports. You can purchase additional storage as needed.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>Do you offer team training?</h3>
            <p>Pro and Enterprise plans include a dedicated onboarding session to get your creative team up to speed.</p>
          </div>
          <div className="feature-card" data-aos>
            <h3>Is my data secure?</h3>
            <p>We use industry-standard encryption and high-security servers to ensure your footage and client data are protected.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
