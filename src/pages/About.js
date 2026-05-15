import React, { useEffect } from 'react';
import teamImg from '../assets/team.png';

const About = () => {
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
    <div className="about-page">
      <header className="hero" style={{ height: '60vh' }}>
        <img src={teamImg} alt="Our Team" className="hero-bg-img" style={{ opacity: 0.3 }} />
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos>
          <h1 className="gradient-text">Our Vision</h1>
          <p>
            Born in the heart of production, ADSHOOT was built by filmmakers for filmmakers. 
            We understand the chaos of the set and the precision of the edit.
          </p>
        </div>
      </header>

      <section className="container">
        <div className="features-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div data-aos>
            <h2 style={{ fontSize: '3rem', fontFamily: 'var(--font-heading)', marginBottom: '2rem' }}>Revolutionizing Production</h2>
            <p style={{ color: 'var(--text-dim)', marginBottom: '1.5rem' }}>
              We started as a small creative agency struggling to manage drones, equipment, and client feedback. 
              The tools available were either too simple or too corporate.
            </p>
            <p style={{ color: 'var(--text-dim)' }}>
              So we built our own. A platform that speaks the language of creators. 
              From the first frame to the final export, we are here to streamline your creative soul.
            </p>
          </div>
          <div className="feature-card" style={{ padding: '0' }} data-aos>
            <img src={teamImg} alt="Studio" style={{ width: '100%', borderRadius: '20px' }} />
          </div>
        </div>
      </section>

      <section className="stats" style={{ background: 'transparent', borderY: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-title" data-aos>
            <h2>The Core Pillars</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card" data-aos>
              <h3>Creativity First</h3>
              <p>We automate the boring stuff so you can focus on the art of storytelling.</p>
            </div>
            <div className="feature-card" data-aos>
              <h3>Precision Engineering</h3>
              <p>Our platform is built for high-stakes environments where every frame counts.</p>
            </div>
            <div className="feature-card" data-aos>
              <h3>Global Collaboration</h3>
              <p>Connect directors and editors across continents with zero friction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container" style={{ textAlign: 'center' }}>
        <div className="section-title" data-aos>
          <h2>Join the Movement</h2>
          <p>Over 120+ production houses have already switched to the cinematic way of working.</p>
          <a href="/contact" className="btn-primary" style={{ marginTop: '3rem', display: 'inline-block' }}>WORK WITH US</a>
        </div>
      </section>
    </div>
  );
};

export default About;
